/* Раздели „Текстове“ и „Лого, снимки и видео“ и допълнителните полета към проекти, ресурси, новини и слайдер. */
const HERO_SCRIPT="Достъпно учебно съдържание за българските училища зад граница";
const OTHER_LANGUAGES=[["en","Английски"],["es","Испански"],["it","Италиански"],["el","Гръцки"]];
const SETTINGS_TRANSLATED=[["siteName","Име на сайта"],["siteSubtitle","Подзаглавие"],["heroScript","Текст, който се изписва в началото"],["heroTitle","Основно заглавие"],["heroText","Основен текст"],["heroButton","Текст на бутона"]];
const MAX_FILE_MB=20;

const IMAGE_SLOTS=[
  {group:"Лого",items:[
    {id:"logo",name:"Лого в менюто (цветно)",original:"assets/images/site/logo.svg",kind:"logo"},
    {id:"logoWhite",name:"Лого най-долу (бяло, за тъмен фон)",original:"assets/images/site/logo-white.svg",kind:"logo",dark:true},
    {id:"icon",name:"Иконка в браузъра (квадратна)",original:"assets/images/site/icon-180.png",kind:"logo"},
    {id:"share",name:"Картинка при споделяне във Facebook",original:"assets/images/site/share.jpg",kind:"share"}
  ]},
  {group:"Видео или снимка в началото на страниците",items:[
    {id:"video-home",name:"Начало",original:"assets/videos/6035647_Portrait_Children_1280x720.mp4",kind:"video"},
    {id:"video-news",name:"Новини",original:"assets/videos/news-background.mp4",kind:"video"},
    {id:"video-resources",name:"Ресурси",original:"assets/videos/resources-background.mp4",kind:"video"},
    {id:"video-projects",name:"Реализирани проекти",original:"assets/videos/projects-background.mp4",kind:"video"},
    {id:"video-partners",name:"Партньори",original:"assets/videos/partners-map-transparent.webm",kind:"video"},
    {id:"video-parents",name:"За родители",original:"assets/videos/parents-background.mp4",kind:"video"}
  ]},
  {group:"Снимки на началната страница",items:[
    {id:"home-sheet-1",name:"Ресурси – лист 1",original:"assets/images/resources/balgarski-tradicii-praznici.jpg"},
    {id:"home-sheet-2",name:"Ресурси – лист 2",original:"assets/images/resources/raboten-list-bulgaria-europe.jpg"},
    {id:"home-sheet-3",name:"Ресурси – лист 3",original:"assets/images/resources/balgarski-vazrozhdentsi.jpg"},
    {id:"home-projects",name:"Реализирани проекти",original:"assets/images/news/burgos-ishirkov-03.jpg"},
    {id:"home-gallery",name:"Галерия",original:"assets/images/news/ishirkov-cyprus-04.jpg"},
    {id:"slide-events",name:"Слайд „Нашите събития“",original:"assets/images/projects/bulgarian-cypriot-diplomacy.jpg"}
  ]},
  {group:"Снимките на конеца в „Галерия“",items:["erasmus-week","cyprus-forum","ishirkov-burgos","pomagalo","st-john-rila","maestro-miroslav"]
    .map((name,index)=>({id:`gallery-${index+1}`,name:`Снимка ${index+1}`,original:`assets/images/gallery/${name}.jpg`}))}
];

const lines=value=>String(value||"").split(/\r?\n/).map(item=>item.trim()).filter(Boolean);

/* Файл без промяна: PDF, Word, PowerPoint или видео. */
async function readFile(input){
  const file=input?.files?.[0];
  if(!file) return "";
  if(file.size>MAX_FILE_MB*1024*1024){
    showToast(`Файлът е по-голям от ${MAX_FILE_MB} MB. Намалете го и опитайте пак.`);
    return "";
  }
  return fileToDataUrl(file);
}
async function readLogo(file){
  if(file.type==="image/svg+xml") return fileToDataUrl(file);
  return drawImage(file,{max:900,type:"image/png"});
}
/* Facebook иска JPG 1200×630. */
async function readShareImage(file){
  const bitmap=await createImageBitmap(file);
  const canvas=document.createElement("canvas");
  canvas.width=1200; canvas.height=630;
  const scale=Math.max(1200/bitmap.width,630/bitmap.height);
  const context=canvas.getContext("2d");
  context.fillStyle="#fff"; context.fillRect(0,0,1200,630);
  context.drawImage(bitmap,(1200-bitmap.width*scale)/2,(630-bitmap.height*scale)/2,bitmap.width*scale,bitmap.height*scale);
  return canvas.toDataURL("image/jpeg",.86);
}

/* --- Текстове --- */
const standardTexts={};
function standardText(language,original){
  standardTexts[language]=standardTexts[language]||window.siteStandardTexts(language);
  return standardTexts[language][original]?.[0]||"";
}
function setSiteText(original,language,value){
  adminData.texts=adminData.texts||{};
  const entry={...(adminData.texts[original]||{})};
  const clean=String(value||"").trim();
  const standard=language==="bg"?original:standardText(language,original);
  if(clean&&clean!==standard) entry[language]=clean; else delete entry[language];
  if(Object.keys(entry).length) adminData.texts[original]=entry; else delete adminData.texts[original];
}
function textField(original,language,label){
  const value=adminData.texts?.[original]?.[language]||(language==="bg"?original:standardText(language,original));
  return `<textarea class="form-control" rows="${Math.min(8,Math.ceil(Math.max(value.length,1)/70))}" data-text="${escapeHtml(original)}" data-language="${language}" aria-label="${escapeHtml(label)}">${escapeHtml(value)}</textarea>`;
}
function textRow(original){
  const changed=Boolean(adminData.texts?.[original]);
  return `<div class="text-row ${changed?"changed":""}" data-row="${escapeHtml(original)}">
    ${textField(original,"bg",original)}
    <div class="text-row-tools">
      <details><summary>Други езици</summary></details>
      <button type="button" data-text-reset ${changed?"":"hidden"}>Върни първоначалния</button>
    </div>
  </div>`;
}
function renderTexts(){
  const select=document.getElementById("textPage");
  if(!select.options.length) select.innerHTML=SITE_TEXTS.map((group,index)=>`<option value="${index}">${escapeHtml(group.name)}</option>`).join("");
  const query=document.getElementById("textSearch").value.trim().toLowerCase();
  const groups=query?SITE_TEXTS:[SITE_TEXTS[Number(select.value)||0]];
  const matches=original=>!query||[original,...Object.values(adminData.texts?.[original]||{})].some(text=>text.toLowerCase().includes(query));
  const html=groups.map(group=>{
    const texts=group.texts.filter(matches);
    return texts.length?`<h3>${escapeHtml(group.name)}</h3>${texts.map(textRow).join("")}`:"";
  }).join("");
  document.getElementById("textList").innerHTML=html||`<div class="empty-state">Няма такъв надпис тук. Ако е част от новина, проект или друг запис, потърсете го в неговия раздел.</div>`;
}
function startTextsPanel(){
  const list=document.getElementById("textList");
  document.getElementById("textPage").addEventListener("change",()=>{ document.getElementById("textSearch").value=""; renderTexts(); });
  document.getElementById("textSearch").addEventListener("input",renderTexts);
  list.addEventListener("toggle",event=>{
    const details=event.target;
    if(!details.open||details.children.length>1) return;
    const original=details.closest("[data-row]").dataset.row;
    details.insertAdjacentHTML("beforeend",OTHER_LANGUAGES.map(([code,name])=>`<label><span>${name}</span>${textField(original,code,name)}</label>`).join(""));
  },true);
  list.addEventListener("change",event=>{
    const field=event.target.closest("[data-text]");
    if(!field) return;
    const {text,language}=field.dataset;
    setSiteText(text,language,field.value);
    if(!field.value.trim()) field.value=language==="bg"?text:standardText(language,text);
    const row=field.closest("[data-row]");
    const changed=Boolean(adminData.texts[text]);
    row.classList.toggle("changed",changed);
    row.querySelector("[data-text-reset]").hidden=!changed;
    if(text===HERO_SCRIPT) fillSettingsExtras();
    saveAdmin("Надписът е запазен като чернова.");
  });
  list.addEventListener("click",event=>{
    const row=event.target.closest("[data-text-reset]")?.closest("[data-row]");
    if(!row) return;
    delete adminData.texts[row.dataset.row];
    if(row.dataset.row===HERO_SCRIPT) fillSettingsExtras();
    row.outerHTML=textRow(row.dataset.row);
    saveAdmin("Върнат е първоначалният надпис.");
  });
  renderTexts();
}

/* --- Основни настройки: изписващият се текст и другите езици --- */
function settingTranslation(language,key){
  if(key==="heroScript") return adminData.texts?.[HERO_SCRIPT]?.[language]||standardText(language,HERO_SCRIPT);
  return adminData.settingsTranslations?.[language]?.[key]||SITE_CONTENT_TRANSLATIONS.settings[language]?.[key]||"";
}
function fillSettingsExtras(){
  setFormValue(document.getElementById("settingsForm"),"heroScript",adminData.texts?.[HERO_SCRIPT]?.bg||HERO_SCRIPT);
  document.getElementById("settingsLanguages").innerHTML=OTHER_LANGUAGES.map(([code,name])=>`<details><summary>${name}</summary>${SETTINGS_TRANSLATED.map(([key,label])=>`
    <div class="form-group"><label>${label}</label><textarea class="form-control" rows="${key==="heroText"?3:1}" data-setting="${key}" data-language="${code}">${escapeHtml(settingTranslation(code,key))}</textarea></div>`).join("")}</details>`).join("");
}
function saveSettingsExtras(form){
  setSiteText(HERO_SCRIPT,"bg",form.elements.namedItem("heroScript").value);
  adminData.settingsTranslations=adminData.settingsTranslations||{};
  form.querySelectorAll("[data-setting]").forEach(field=>{
    const {setting,language}=field.dataset, value=field.value.trim();
    if(setting==="heroScript") return setSiteText(HERO_SCRIPT,language,value);
    const own=adminData.settingsTranslations[language]=adminData.settingsTranslations[language]||{};
    if(value&&value!==SITE_CONTENT_TRANSLATIONS.settings[language]?.[setting]) own[setting]=value; else delete own[setting];
  });
  renderTexts();
}

/* --- Лого, снимки и видео --- */
function renderImageSlots(){
  const isVideo=source=>/\.(mp4|webm)$|^data:video/i.test(source);
  document.getElementById("imageSlots").innerHTML=IMAGE_SLOTS.map(group=>`<h3>${group.group}</h3><div class="image-slots">${group.items.map(slot=>{
    const own=adminData.images?.[slot.id];
    const source=own||slot.original;
    return `<div class="image-slot">
      <div class="image-slot-view ${slot.dark?"dark":""} ${slot.kind==="logo"?"logo":""}">${isVideo(source)
        ?`<video src="${escapeHtml(source)}#t=1" muted playsinline preload="metadata"></video>`
        :`<img src="${escapeHtml(source)}" alt="" loading="lazy">`}</div>
      <strong>${slot.name}</strong>
      <div class="image-slot-actions">
        <label class="btn btn-outline">Смени<input type="file" data-slot="${slot.id}" accept="${slot.kind==="video"?"video/mp4,video/webm,image/*":"image/*"}"></label>
        ${own?`<button class="btn btn-outline" type="button" data-slot-reset="${slot.id}">Върни старото</button>`:""}
      </div>
    </div>`;
  }).join("")}</div>`).join("");
}
function startImagesPanel(){
  const box=document.getElementById("imageSlots");
  const slots=IMAGE_SLOTS.flatMap(group=>group.items);
  box.addEventListener("change",async event=>{
    const input=event.target.closest("[data-slot]");
    const file=input?.files?.[0];
    if(!file) return;
    const slot=slots.find(item=>item.id===input.dataset.slot);
    let value="";
    try{
      if(file.type.startsWith("video/")) value=slot.kind==="video"?await readFile(input):"";
      else if(slot.kind==="logo") value=await readLogo(file);
      else if(slot.kind==="share") value=await readShareImage(file);
      else value=await shrinkImage(file);
    }catch(error){
      showToast("Този файл не може да се отвори. Използвайте JPG, PNG или SVG.");
    }
    input.value="";
    if(!value) return;
    adminData.images={...(adminData.images||{}),[slot.id]:value};
    saveAdmin("Файлът е сменен в черновата.");
    renderImageSlots();
  });
  box.addEventListener("click",event=>{
    const id=event.target.closest("[data-slot-reset]")?.dataset.slotReset;
    if(!id) return;
    delete adminData.images[id];
    saveAdmin("Върнат е първоначалният файл.");
    renderImageSlots();
  });
  renderImageSlots();
}

/* --- Проекти: снимки, резултати, видеа и екип --- */
let projectPhotos=[];
function renderProjectPhotos(){
  document.getElementById("projectPhotos").innerHTML=projectPhotos.map((source,index)=>`
    <figure>
      <img src="${escapeHtml(source)}" alt="Снимка ${index+1}">
      <figcaption>
        ${index?`<button type="button" data-photo-first="${index}">Направи първа</button>`:"<span>Първа снимка</span>"}
        <button type="button" data-photo-remove="${index}">Премахни</button>
      </figcaption>
    </figure>`).join("");
}
function youtubeId(url){
  return String(url).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/)?.[1]||"";
}
function parseProjectLinks(text,current,image){
  return lines(text).map(line=>{
    const cut=line.lastIndexOf("|");
    const url=line.slice(cut+1).trim();
    const title=cut<0?"":line.slice(0,cut).trim();
    if(!isRealLink(url)) return null;
    const known=current.find(item=>(item.url||"")===url);
    if(known) return {...known,title:title||known.title};
    const videoId=youtubeId(url);
    if(videoId) return {type:"youtube",title:title||"Видео представяне",videoId,embedUrl:`https://www.youtube.com/embed/${videoId}`,poster:image,url};
    if(/heyzine\.com\//i.test(url)) return {type:"flipbook",title:title||"Електронна книга",url};
    return {type:"external",title:title||"Отворете ресурса",url};
  }).filter(Boolean);
}
function parseProjectTeam(text,current){
  return lines(text).map(line=>{
    const [role="",name="",place=""]=line.split("|").map(part=>part.trim());
    const profile=current.find(person=>person.name===name)?.profile;
    return {role,name:name||role,place,...(profile?{profile}:{})};
  });
}
function projectExtras(f,current,image){
  return {
    highlights:lines(f.get("highlights")),
    resources:parseProjectLinks(f.get("projectLinks"),current?.resources||[],image),
    team:parseProjectTeam(f.get("projectTeam"),current?.team||[]),
    gallery:[...projectPhotos]
  };
}

/* Допълва формите с полетата, които не са обикновен текст. Извиква се при „Редактирай“ и при изчистване. */
function fillFormExtras(collection,item){
  if(collection==="projects"){
    const form=document.getElementById("projectForm");
    setFormValue(form,"highlights",(item?.highlights||[]).join("\n"));
    setFormValue(form,"projectLinks",(item?.resources||[]).map(entry=>`${entry.title||""} | ${entry.url||""}`).join("\n"));
    setFormValue(form,"projectTeam",(item?.team||[]).map(person=>[person.role,person.name,person.place].filter(Boolean).join(" | ")).join("\n"));
    projectPhotos=[...(item?.gallery||[])];
    renderProjectPhotos();
  }
  if(collection==="resources"){
    const chosen=item?(item.audiences||RESOURCE_AUDIENCE_BY_ID[item.id]||["teachers"]):["teachers"];
    document.querySelectorAll('#resourceForm [name="audiences"]').forEach(box=>{ box.checked=chosen.includes(box.value); });
    document.querySelectorAll('#resourceForm [name="grades"]').forEach(box=>{ box.checked=(item?.grades||[]).includes(box.value); });
    setFormValue(document.getElementById("resourceForm"),"downloadLink",item?.secondaryLink||item?.downloadLink||"");
    setFormValue(document.getElementById("resourceForm"),"downloadLabel",item?.secondaryLabel||item?.downloadLabel||"");
  }
  if(collection==="news"){
    const chosen=item?.projectSlugs||[];
    document.getElementById("newsProjects").innerHTML=(adminData.projects||[]).filter(project=>project.slug).map(project=>`
      <label class="admin-checkbox"><input type="checkbox" name="projectSlugs" value="${escapeHtml(project.slug)}" ${chosen.includes(project.slug)?"checked":""}><span>${escapeHtml(project.title)}</span></label>`).join("");
  }
  if(collection==="announcements"){
    document.querySelector('#announcementForm [name="visible"]').checked=item?Boolean(item.visible):true;
  }
}

function startSitePanels(){
  fillSettingsExtras();
  startTextsPanel();
  startImagesPanel();
  ["projects","resources","news","announcements"].forEach(collection=>fillFormExtras(collection,null));
  document.getElementById("projectPhotoFiles").addEventListener("change",async event=>{
    const input=event.target, submit=document.getElementById("projectSubmit");
    submit.disabled=true;
    projectPhotos.push(...await readImages(input));
    input.value="";
    submit.disabled=false;
    renderProjectPhotos();
  });
  document.getElementById("projectPhotos").addEventListener("click",event=>{
    const first=event.target.closest("[data-photo-first]"), remove=event.target.closest("[data-photo-remove]");
    if(first) projectPhotos.unshift(...projectPhotos.splice(Number(first.dataset.photoFirst),1));
    if(remove) projectPhotos.splice(Number(remove.dataset.photoRemove),1);
    if(first||remove) renderProjectPhotos();
  });
}
