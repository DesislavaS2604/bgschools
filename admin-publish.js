/* Вход и публикуване на съдържанието през GitHub.
   Ключът се пази само в браузъра на редактора и се изпраща единствено към api.github.com. */
const GITHUB_API="https://api.github.com";
const TOKEN_KEY="bsa_admin_token";
const REPO_KEY="bsa_admin_repo";
const CONTENT_FILE="content.js";
const CONTENT_HEAD="/* Публикувано съдържание. Този файл се обновява автоматично от панела за редакция. */\nwindow.BSA_PUBLISHED=";
let session=null;

function isLocalCopy(){
  return location.protocol==="file:"||["localhost","127.0.0.1"].includes(location.hostname);
}
function guessRepo(){
  const saved=localStorage.getItem(REPO_KEY);
  if(saved) return saved;
  const match=location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  if(!match) return "";
  const parts=location.pathname.split("/").filter(Boolean);
  return parts.length>1?`${match[1]}/${parts[0]}`:`${match[1]}/${match[1]}.github.io`;
}
async function github(path,{token=session.token,method="GET",body,raw=false}={}){
  let response;
  try{
    response=await fetch(GITHUB_API+path,{
      method,
      cache:"no-store",
      headers:{
        Accept:raw?"application/vnd.github.raw+json":"application/vnd.github+json",
        Authorization:`Bearer ${token}`,
        "X-GitHub-Api-Version":"2022-11-28"
      },
      body:body?JSON.stringify(body):undefined
    });
  }catch(error){
    throw new Error("Няма връзка с GitHub. Проверете интернета и опитайте пак.");
  }
  if(!response.ok){
    const messages={
      401:"Ключът не е валиден или е изтекъл.",
      403:"Ключът няма право да променя този сайт.",
      404:"Хранилището не е намерено или ключът няма достъп до него.",
      409:"Сайтът беше променен междувременно. Опитайте пак.",
      422:"Сайтът беше променен междувременно. Опитайте пак."
    };
    const error=new Error(messages[response.status]||`GitHub отговори с грешка ${response.status}.`);
    error.status=response.status;
    throw error;
  }
  return raw?response.text():response.json();
}
function parseContentFile(text){
  const start=text.indexOf("window.BSA_PUBLISHED=");
  if(start<0) throw new Error("Файлът със съдържанието е повреден.");
  return JSON.parse(text.slice(start+"window.BSA_PUBLISHED=".length).trim().replace(/;$/,""));
}
async function fetchPublished(ref){
  try{
    return parseContentFile(await github(`/repos/${session.repo}/contents/${CONTENT_FILE}?ref=${encodeURIComponent(ref)}`,{raw:true}));
  }catch(error){
    if(error.status===404) return null;
    throw error;
  }
}
async function login(repo,token){
  if(!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error("Напишете хранилището така: потребител/хранилище.");
  const info=await github(`/repos/${repo}`,{token});
  if(!info.permissions?.push) throw new Error("Ключът няма право да променя този сайт.");
  return {repo:info.full_name,token,branch:info.default_branch};
}

/* Качените снимки стават отделни файлове, а в съдържанието остава само пътят до тях. */
function extractImages(data){
  const files=new Map();
  const extensions={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif","image/svg+xml":"svg","video/mp4":"mp4","video/webm":"webm","application/pdf":"pdf","application/zip":"zip","application/x-zip-compressed":"zip",
    "application/msword":"doc","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"docx",
    "application/vnd.ms-powerpoint":"ppt","application/vnd.openxmlformats-officedocument.presentationml.presentation":"pptx",
    "application/vnd.ms-excel":"xls","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":"xlsx"};
  const stamp=Date.now().toString(36);
  // Facebook чете картинката за споделяне от постоянен адрес, затова тя заменя стария файл.
  if(data.images?.share){
    files.set("share",{path:"assets/images/site/share.jpg",base64:data.images.share.split(",")[1]});
    const {share,...images}=data.images;
    data={...data,images};
  }
  const walk=value=>{
    if(typeof value==="string"){
      const match=value.match(/^data:([^;,]+);base64,(.+)$/s);
      if(!match||!extensions[match[1]]) return value;
      if(!files.has(value)) files.set(value,{path:`assets/uploads/${stamp}-${files.size+1}.${extensions[match[1]]}`,base64:match[2]});
      return files.get(value).path;
    }
    if(Array.isArray(value)) return value.map(walk);
    if(value&&typeof value==="object") return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,walk(item)]));
    return value;
  };
  return {content:walk(data),files:[...files.values()]};
}
/* Карта на сайта за Google: основните страници и всяка новина, проект и профил. */
function siteAddress(){
  if(/^https?:$/.test(location.protocol)&&!["localhost","127.0.0.1"].includes(location.hostname)) return new URL(".",location.href).href;
  const [owner,name]=session.repo.split("/");
  return `https://${owner.toLowerCase()}.github.io/${name}/`;
}
function buildSitemap(data,address){
  const item=(page,param,value)=>`${page}?${param}=${encodeURIComponent(value)}`;
  const paths=["","news.html","resources.html","igri.html","nagradi.html","projects.html","products.html","partners.html","gallery.html","parents.html","about.html","contacts.html","privacy.html",
    ...(data.news||[]).filter(news=>news.id).map(news=>item("news-detail.html","news",news.id)),
    ...(data.projects||[]).filter(project=>project.slug).map(project=>item("project-detail.html","project",project.slug)),
    ...(data.team||[]).filter(member=>member.slug).map(member=>item("team-profile.html","member",member.slug))];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(path=>`<url><loc>${escapeHtml(address+path)}</loc></url>`).join("\n")}\n</urlset>\n`;
}
/* Обединяване: ако сайтът е променен, докато има чернова, пазим и двете. Сравняваме черновата (mine) и сайта (live)
   с версията, от която е започнала черновата (base). При промяна на едно и също място остава черновата. */
function sameValue(a,b){
  const sorted=value=>Array.isArray(value)?value.map(sorted):value&&typeof value==="object"
    ?Object.fromEntries(Object.keys(value).sort().filter(key=>value[key]!==undefined).map(key=>[key,sorted(value[key])])):value;
  return JSON.stringify(sorted(a))===JSON.stringify(sorted(b));
}
function mergeContent(base,mine,live){
  if(sameValue(mine,live)||sameValue(live,base)) return mine;
  if(sameValue(mine,base)) return live;
  const isList=value=>Array.isArray(value)&&value.every(item=>item&&typeof item==="object"&&item.id);
  if([mine,live].every(isList)){
    const find=(list,id)=>(Array.isArray(list)?list:[]).find(item=>item.id===id);
    const result=mine
      .filter(item=>!(find(base,item.id)&&!find(live,item.id)&&sameValue(item,find(base,item.id))))
      .map(item=>find(live,item.id)?mergeContent(find(base,item.id),item,find(live,item.id)):item);
    live.forEach((item,index)=>{
      if(find(mine,item.id)||find(base,item.id)) return;
      const before=live.slice(0,index).reverse().find(entry=>find(result,entry.id));
      result.splice(before?result.findIndex(entry=>entry.id===before.id)+1:0,0,item);
    });
    return result;
  }
  const isObject=value=>value&&typeof value==="object"&&!Array.isArray(value);
  if(isObject(mine)&&isObject(live)){
    const result={};
    new Set([...Object.keys(mine),...Object.keys(live)]).forEach(key=>{
      const value=mergeContent(isObject(base)?base[key]:undefined,mine[key],live[key]);
      if(value!==undefined) result[key]=value;
    });
    return result;
  }
  return mine;
}
/* Намира в историята на GitHub версията, от която е започнала черновата. */
async function findRevision(revision){
  const commits=await github(`/repos/${session.repo}/commits?path=${CONTENT_FILE}&sha=${encodeURIComponent(session.branch)}&per_page=30`);
  for(const commit of commits){
    const version=await fetchPublished(commit.sha);
    if(version?.revision===revision) return version;
  }
  return null;
}
async function mergeWithLive(draft,live){
  if(!draft.revision||!live?.revision||draft.revision===live.revision) return null;
  const base=await findRevision(draft.revision);
  if(!base) return null;
  const merged=mergeContent(normalizeData(base),normalizeData(draft),normalizeData(live));
  merged.revision=live.revision;
  return merged;
}

async function publish(){
  const base=`/repos/${session.repo}/git`;
  const head=(await github(`${base}/ref/heads/${session.branch}`)).object.sha;
  const live=await fetchPublished(head);
  const merged=await mergeWithLive(adminData,live);
  if(merged) adminData=merged;
  else if((live?.revision||"")!==(adminData.revision||"")&&
    !confirm("Някой друг е публикувал промени, след като сте започнали. Ако продължите, неговите промени ще бъдат заменени. Да продължа ли?")) return false;

  const {content,files}=extractImages(adminData);
  content.revision=new Date().toISOString();
  const tree=[];
  for(const file of files){
    const blob=await github(`${base}/blobs`,{method:"POST",body:{content:file.base64,encoding:"base64"}});
    tree.push({path:file.path,mode:"100644",type:"blob",sha:blob.sha});
  }
  tree.push({path:CONTENT_FILE,mode:"100644",type:"blob",content:`${CONTENT_HEAD}${JSON.stringify(content,null,1)};\n`});
  tree.push({path:"sitemap.xml",mode:"100644",type:"blob",content:buildSitemap(content,siteAddress())});
  const parent=await github(`${base}/commits/${head}`);
  const newTree=await github(`${base}/trees`,{method:"POST",body:{base_tree:parent.tree.sha,tree}});
  const commit=await github(`${base}/commits`,{method:"POST",body:{message:"Обновено съдържание от панела",tree:newTree.sha,parents:[head]}});
  await github(`${base}/refs/heads/${session.branch}`,{method:"PATCH",body:{sha:commit.sha,force:false}});
  adminData=content;
  draftOverflow=false;
  localStorage.removeItem(DRAFT_KEY);
  return true;
}

/* След „Публикувай“ GitHub обновява сайта за минута-две. Изчакваме новата версия и казваме, когато е готова;
   заявката с cache:"reload" подменя и старото копие, което браузърът пази. */
let waitingRevision="";
async function waitForSite(revision){
  waitingRevision=revision;
  for(let attempt=0;attempt<40&&waitingRevision===revision;attempt+=1){
    await new Promise(resolve=>setTimeout(resolve,attempt?10000:4000));
    try{
      const response=await fetch(CONTENT_FILE,{cache:"reload"});
      if(response.ok&&parseContentFile(await response.text()).revision===revision){
        if(waitingRevision!==revision) return;
        waitingRevision="";
        refreshPublishBar();
        showToast("Готово! Промените вече са на сайта.");
        return;
      }
    }catch(error){ /* опитваме пак */ }
  }
  if(waitingRevision===revision){ waitingRevision=""; refreshPublishBar(); }
}

function refreshPublishBar(){
  const draft=hasDraft()||draftOverflow;
  document.getElementById("publishTitle").textContent=draft?"Имате непубликувани промени":"Всичко е публикувано";
  document.getElementById("publishText").textContent=!session
    ?"Пробен режим: промените се виждат само на този компютър. За да ги видят всички, влезте с ключ."
    :draft?"Посетителите ще ги видят, след като натиснете „Публикувай“.":"Посетителите виждат последната версия.";
  if(waitingRevision&&!draft){
    document.getElementById("publishTitle").textContent="Публикувано, сайтът се обновява...";
    document.getElementById("publishText").textContent="Отнема около минута-две. Дотогава сайтът показва старата версия.";
  }
  if(!session&&!draft) document.getElementById("publishTitle").textContent="Няма направени промени";
  document.getElementById("publishButton").hidden=!session;
  document.getElementById("publishButton").disabled=!draft;
  document.getElementById("resetData").disabled=!draft;
}

document.addEventListener("DOMContentLoaded",()=>{
  const byId=id=>document.getElementById(id);
  const status=byId("loginStatus");

  function open(published){
    byId("adminLogin").hidden=true;
    byId("adminWorkspace").hidden=false;
    startAdmin(normalizeData(readStoredJson(DRAFT_KEY)||published));
    byId("importLegacy").hidden=!localStorage.getItem(LEGACY_KEY);
    refreshPublishBar();
  }
  async function enter(repo,token,remember){
    byId("loginSubmit").disabled=true;
    status.textContent="Проверявам...";
    try{
      session=await login(repo,token);
      const published=await fetchPublished(session.branch);
      const draft=readStoredJson(DRAFT_KEY);
      const merged=draft&&await mergeWithLive(draft,published).catch(()=>null);
      if(merged) try{ saveData(merged); }catch(error){ /* остава старата чернова и се обединява при публикуване */ }
      localStorage.setItem(REPO_KEY,session.repo);
      (remember?localStorage:sessionStorage).setItem(TOKEN_KEY,token);
      status.textContent="";
      open(published);
    }catch(error){
      session=null;
      if(error.status===401){ localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(TOKEN_KEY); }
      status.textContent=error.message;
    }finally{
      byId("loginSubmit").disabled=false;
    }
  }
  function replaceContent(source,message){
    const revision=adminData.revision;
    const next=normalizeData(source);
    if(revision) next.revision=revision; else delete next.revision;
    try{
      saveData(next);
    }catch(error){
      showToast("Копието е твърде голямо за този браузър.");
      return;
    }
    alert(message);
    location.reload();
  }

  byId("loginRepo").value=guessRepo();
  byId("loginLocal").hidden=!isLocalCopy();
  byId("loginLocal").addEventListener("click",()=>open(window.BSA_PUBLISHED));
  byId("adminLoginForm").addEventListener("submit",event=>{
    event.preventDefault();
    enter(byId("loginRepo").value.trim(),byId("loginToken").value.trim(),byId("loginRemember").checked);
  });
  byId("logoutButton").addEventListener("click",()=>{
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    location.reload();
  });
  byId("publishButton").addEventListener("click",async event=>{
    const button=event.currentTarget;
    button.disabled=true;
    button.textContent="Публикувам...";
    try{
      if(await publish()){
        showToast("Публикувано. Сайтът се обновява до минута-две.");
        waitForSite(adminData.revision);
      }
    }catch(error){
      showToast(error.message);
    }
    button.textContent="Публикувай";
    refreshPublishBar();
    renderAdminLists();
  });
  byId("resetData").addEventListener("click",()=>{
    if(!confirm("Да изтрия ли промените, които още не са публикувани?")) return;
    localStorage.removeItem(DRAFT_KEY);
    location.reload();
  });
  byId("exportData").addEventListener("click",()=>{
    const link=document.createElement("a");
    link.href=URL.createObjectURL(new Blob([JSON.stringify(adminData,null,1)],{type:"application/json"}));
    link.download=`sadarzhanie-${new Date().toISOString().slice(0,10)}.json`;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  });
  byId("importData").addEventListener("click",()=>byId("importFile").click());
  byId("importFile").addEventListener("change",async event=>{
    const file=event.target.files[0];
    event.target.value="";
    if(!file) return;
    let data=null;
    try{ data=JSON.parse(await file.text()); }catch(error){ data=null; }
    if(!data?.settings||!Array.isArray(data.news)) return showToast("Това не е копие от панела.");
    if(confirm("Копието ще замени съдържанието в панела. Да продължа ли?")) replaceContent(data,"Копието е заредено като чернова.");
  });
  byId("importLegacy").addEventListener("click",()=>{
    const data=readStoredJson(LEGACY_KEY);
    if(!data) return showToast("Няма запазени промени от старата версия.");
    if(confirm("Съдържанието от старата версия ще замени това в панела. Да продължа ли?")) replaceContent(data,"Промените са заредени като чернова.");
  });

  const token=sessionStorage.getItem(TOKEN_KEY)||localStorage.getItem(TOKEN_KEY);
  if(token&&guessRepo()) enter(guessRepo(),token,Boolean(localStorage.getItem(TOKEN_KEY)));
});
