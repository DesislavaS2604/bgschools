let adminData;
let draftOverflow=false;

function uid(prefix){
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
}
function slugify(value){
  return String(value||"")
    .toLowerCase()
    .trim()
    .replace(/[„“"'’]/g,"")
    .replace(/[^a-z0-9а-я]+/gi,"-")
    .replace(/^-+|-+$/g,"");
}
function saveAdmin(message="Промените са запазени като чернова."){
  try{
    saveData(adminData);
  }catch(error){
    draftOverflow=true;
    showToast(session
      ?"Файловете са твърде големи за чернова. Натиснете „Публикувай“, преди да затворите страницата."
      :"Файловете са твърде големи за пробния режим. Добавете ги след вход с ключ.");
    refreshPublishBar();
    renderAdminLists();
    return;
  }
  draftOverflow=false;
  refreshPublishBar();
  showToast(message);
  renderAdminLists();
}
function fileToDataUrl(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error);
    reader.readAsDataURL(file);
  });
}
/* Снимките се намаляват до 1600 px, за да се отваря сайтът бързо на телефон. */
async function drawImage(file,{max=1600,type}={}){
  const bitmap=await createImageBitmap(file);
  const scale=Math.min(1,max/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement("canvas");
  canvas.width=Math.round(bitmap.width*scale);
  canvas.height=Math.round(bitmap.height*scale);
  const context=canvas.getContext("2d");
  context.drawImage(bitmap,0,0,canvas.width,canvas.height);
  if(type) return canvas.toDataURL(type);
  // Изрязаните снимки с прозрачен фон остават прозрачни.
  if(file.type!=="image/jpeg"){
    const pixels=context.getImageData(0,0,canvas.width,canvas.height).data;
    for(let index=3;index<pixels.length;index+=4) if(pixels[index]<250) return canvas.toDataURL("image/webp",.86);
  }
  return canvas.toDataURL("image/jpeg",.84);
}
async function shrinkImage(file){
  if(["image/svg+xml","image/gif"].includes(file.type)) return fileToDataUrl(file);
  try{
    return await drawImage(file);
  }catch(error){
    showToast("Тази снимка не може да се отвори. Използвайте JPG или PNG.");
    return "";
  }
}
function readImage(input){
  const file=input?.files?.[0];
  return file?shrinkImage(file):Promise.resolve("");
}
async function readImages(input){
  return (await Promise.all([...(input?.files||[])].map(shrinkImage))).filter(Boolean);
}
function setFormValue(form,name,value){
  const field=form?.elements?.namedItem(name);
  if(field) field.value=value??"";
}
function openAdminPanel(panelId){
  document.querySelectorAll(".admin-menu button").forEach(button=>{
    button.classList.toggle("active",button.dataset.panel===panelId);
  });
  document.querySelectorAll(".admin-panel").forEach(panel=>{
    panel.classList.toggle("active",panel.id===panelId);
  });
}
function resetEditableForm(config){
  const form=document.getElementById(config.formId);
  if(!form) return;
  form.reset();
  setFormValue(form,config.idField,"");
  fillFormExtras(Object.keys(EDIT_CONFIGS).find(key=>EDIT_CONFIGS[key]===config),null);
  const title=document.getElementById(config.titleId);
  const submit=document.getElementById(config.submitId);
  const cancel=document.getElementById(config.cancelId);
  if(title) title.textContent=config.addTitle;
  if(submit) submit.textContent=config.addButton;
  cancel?.classList.add("hidden");

  if(config.defaults){
    Object.entries(config.defaults).forEach(([name,value])=>setFormValue(form,name,value));
  }
  if(config.formId==="galleryForm"){
    eventPhotos=[];
    renderEventPhotos();
  }
  if(config.formId==="newsForm"){
    const checkbox=form.elements.namedItem("keepExistingGallery");
    if(checkbox) checkbox.checked=true;
    setFormValue(form,"galleryUrls","");
  }
}
function beginEditableForm(config,item){
  openAdminPanel(config.panelId);
  const form=document.getElementById(config.formId);
  if(!form) return;
  form.reset();
  setFormValue(form,config.idField,item.id);
  config.fields.forEach(name=>setFormValue(form,name,item[name]));
  fillFormExtras(Object.keys(EDIT_CONFIGS).find(key=>EDIT_CONFIGS[key]===config),item);

  const title=document.getElementById(config.titleId);
  const submit=document.getElementById(config.submitId);
  const cancel=document.getElementById(config.cancelId);
  if(title) title.textContent=config.editTitle;
  if(submit) submit.textContent="Запази промените";
  cancel?.classList.remove("hidden");
  form.scrollIntoView({behavior:"smooth",block:"start"});
}
function resetGoalForm(){
  const form=document.getElementById("goalForm");
  form?.reset();
  setFormValue(form,"goalId","");
  setFormValue(form,"icon","target");
  document.getElementById("goalSubmit").textContent="Добави цел";
  document.getElementById("goalCancel").classList.add("hidden");
}
function resetTeamForm(){
  const form=document.getElementById("teamForm");
  form?.reset();
  setFormValue(form,"teamId","");
  document.getElementById("teamSubmit").textContent="Добави член";
  document.getElementById("teamCancel").classList.add("hidden");
}

const EDIT_CONFIGS={
  announcements:{
    panelId:"panel-slider",
    formId:"announcementForm",
    idField:"announcementId",
    titleId:"announcementFormTitle",
    submitId:"announcementSubmit",
    cancelId:"announcementCancel",
    addTitle:"Добавяне на слайд",
    addButton:"Добави слайд",
    editTitle:"Редактиране на слайд",
    fields:["title","badge","image","link","cta"],
    defaults:{badge:"Новост"}
  },
  news:{
    panelId:"panel-news",
    formId:"newsForm",
    idField:"newsId",
    titleId:"newsFormTitle",
    submitId:"newsSubmit",
    cancelId:"newsCancel",
    addTitle:"Добавяне на новина",
    addButton:"Добави новина",
    editTitle:"Редактиране на новина",
    fields:["title","summary","fullContent","date","category","image"],
    defaults:{category:"Новини"}
  },
  resources:{
    panelId:"panel-resources",
    formId:"resourceForm",
    idField:"resourceId",
    titleId:"resourceFormTitle",
    submitId:"resourceSubmit",
    cancelId:"resourceCancel",
    addTitle:"Добавяне на ресурс",
    addButton:"Добави ресурс",
    editTitle:"Редактиране на ресурс",
    fields:["title","description","category","type","link","downloadLink","viewLabel","downloadLabel","image"]
  },
  projects:{
    panelId:"panel-projects",
    formId:"projectForm",
    idField:"projectId",
    titleId:"projectFormTitle",
    submitId:"projectSubmit",
    cancelId:"projectCancel",
    addTitle:"Добавяне на реализиран проект",
    addButton:"Добави проект",
    editTitle:"Редактиране на проект",
    fields:["title","slug","year","period","order","experienceType","country","subtitle","summary","fullDescription","image","link"]
  },
  partners:{
    panelId:"panel-partners",
    formId:"partnerForm",
    idField:"partnerId",
    titleId:"partnerFormTitle",
    submitId:"partnerSubmit",
    cancelId:"partnerCancel",
    addTitle:"Добавяне на партньор",
    addButton:"Добави партньор",
    editTitle:"Редактиране на партньор",
    fields:["name","city","country","website","description"]
  },
  products:{
    panelId:"panel-products",
    formId:"productForm",
    idField:"productId",
    titleId:"productFormTitle",
    submitId:"productSubmit",
    cancelId:"productCancel",
    addTitle:"Добавяне на продукт",
    addButton:"Добави продукт",
    editTitle:"Редактиране на продукт",
    fields:["title","subtitle","authors","description","status","price","buyLink"],
    defaults:{status:"soon"}
  },
  galleryEvents:{
    panelId:"panel-gallery",
    formId:"galleryForm",
    idField:"eventId",
    titleId:"galleryFormTitle",
    submitId:"gallerySubmit",
    cancelId:"galleryCancel",
    addTitle:"Добавяне на събитие",
    addButton:"Добави събитие",
    editTitle:"Редактиране на събитие",
    fields:["title","text"]
  },
  parentsOpinions:{
    panelId:"panel-parents",
    formId:"parentOpinionAdminForm",
    idField:"opinionId",
    titleId:"parentOpinionFormTitle",
    submitId:"parentOpinionSubmit",
    cancelId:"parentOpinionCancel",
    addTitle:"Добавяне на родителско мнение",
    addButton:"Добави мнение",
    editTitle:"Редактиране на родителско мнение",
    fields:["name","role","location","text"],
    defaults:{role:"Родител"}
  }
};

/* Снимките на събитието, което се редактира в момента. Първата е корица. */
let eventPhotos=[];
function renderEventPhotos(){
  document.getElementById("galleryPhotos").innerHTML=eventPhotos.map((source,index)=>`
    <figure>
      <img src="${escapeHtml(source)}" alt="Снимка ${index+1}">
      <figcaption>
        ${index?`<button type="button" data-photo-first="${index}">Направи първа</button>`:"<span>Първа снимка</span>"}
        <button type="button" data-photo-remove="${index}">Премахни</button>
      </figcaption>
    </figure>`).join("");
}

/* Извиква се от admin-publish.js след успешен вход. */
function startAdmin(data){
  adminData=data;

  document.querySelectorAll(".admin-menu button").forEach(btn=>btn.addEventListener("click",()=>{
    openAdminPanel(btn.dataset.panel);
  }));

  const settings=adminData.settings;
  Object.keys(settings).forEach(key=>{
    const el=document.querySelector(`#settingsForm [name="${key}"]`);
    if(el) el.value=settings[key];
  });

  document.getElementById("settingsForm").addEventListener("submit",e=>{
    e.preventDefault();
    const form=new FormData(e.target);
    saveSettingsExtras(e.target);
    Object.keys(adminData.settings).forEach(key=>{
      adminData.settings[key]=form.get(key)??adminData.settings[key];
    });
    saveAdmin("Основните настройки са обновени.");
  });

  document.getElementById("announcementForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const id=String(f.get("announcementId")||"");
    const current=id?adminData.announcements.find(item=>item.id===id):null;
    const uploaded=await readImage(document.getElementById("announcementImageFile"));
    const item={
      id:id||uid("a"),
      title:f.get("title"),
      text:current?.text||"",
      badge:f.get("badge")||"Новост",
      link:f.get("link")||"",
      cta:f.get("cta")||"",
      visible:f.get("visible")==="on",
      image:uploaded||f.get("image")||current?.image||""
    };
    if(id){
      const index=adminData.announcements.findIndex(entry=>entry.id===id);
      if(index!==-1) adminData.announcements[index]=item;
    }else adminData.announcements.unshift(item);
    resetEditableForm(EDIT_CONFIGS.announcements);
    saveAdmin(id?"Слайдът е обновен.":"Слайдът е добавен.");
  });

  document.getElementById("newsForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const id=String(f.get("newsId")||"");
    const current=id?adminData.news.find(item=>item.id===id):null;
    const uploaded=await readImage(document.getElementById("newsImageFile"));
    const uploadedGallery=await readImages(document.getElementById("newsGalleryFiles"));
    const galleryUrls=String(f.get("galleryUrls")||"")
      .split(/\n/)
      .map(item=>item.trim())
      .filter(Boolean);
    const keepExisting=f.get("keepExistingGallery")==="on";
    const existingGallery=keepExisting&&Array.isArray(current?.gallery)?current.gallery:[];
    const gallery=[...new Set([...existingGallery,...galleryUrls,...uploadedGallery])];

    const item={
      ...(current||{}),
      id:id||uid("n"),
      title:f.get("title"),
      summary:f.get("summary"),
      fullContent:f.get("fullContent")||f.get("summary"),
      date:f.get("date"),
      category:f.get("category")||"Новини",
      image:uploaded||f.get("image")||current?.image||"",
      gallery,
      projectSlugs:f.getAll("projectSlugs"),
      createdAt:current?current.createdAt:new Date().toISOString()
    };
    if(id){
      const index=adminData.news.findIndex(entry=>entry.id===id);
      if(index!==-1) adminData.news[index]=item;
    }else adminData.news.unshift(item);
    resetEditableForm(EDIT_CONFIGS.news);
    saveAdmin(id?"Новината е обновена.":"Новината е добавена.");
  });

  document.getElementById("resourceForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const id=String(f.get("resourceId")||"");
    const current=id?adminData.resources.find(entry=>entry.id===id):null;
    const file=await readFile(document.getElementById("resourceFile"));
    const downloadFile=await readFile(document.getElementById("resourceDownloadFile"));
    const uploaded=await readImage(document.getElementById("resourceImageFile"));
    const link=file||f.get("link")||"#";
    const audiences=f.getAll("audiences");
    const {secondaryLink,secondaryLabel,...kept}=current||{};
    const item={
      ...kept,
      id:id||uid("r"),
      title:f.get("title"),
      description:f.get("description"),
      category:f.get("category"),
      type:f.get("type"),
      link,
      ownFile:Boolean(current?.ownFile||(current&&link!==(current.link||"#"))),
      audiences,
      grades:f.getAll("grades"),
      downloadLink:downloadFile||f.get("downloadLink")||"",
      viewLabel:f.get("viewLabel")||"",
      downloadLabel:f.get("downloadLabel")||"",
      image:uploaded||f.get("image")||""
    };
    if(id){
      const index=adminData.resources.findIndex(entry=>entry.id===id);
      if(index!==-1) adminData.resources[index]=item;
    }else adminData.resources.unshift(item);
    resetEditableForm(EDIT_CONFIGS.resources);
    saveAdmin(id?"Ресурсът е обновен.":"Ресурсът е добавен.");
  });

  document.getElementById("projectForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const id=String(f.get("projectId")||"");
    const current=id?adminData.projects.find(item=>item.id===id):null;
    const uploaded=await readImage(document.getElementById("projectImageFile"));
    const requestedOrder=Number(f.get("order"));
    let resolvedOrder=requestedOrder||current?.order||1;

    if(!id&&!requestedOrder){
      adminData.projects=adminData.projects.map(project=>({
        ...project,
        order:(Number(project.order)||adminData.projects.length)+1
      }));
      resolvedOrder=1;
    }

    const item={
      ...(current||{}),
      id:id||uid("p"),
      title:f.get("title"),
      slug:f.get("slug")||current?.slug||slugify(f.get("title")),
      year:f.get("year")||f.get("period")||"",
      period:f.get("period")||f.get("year")||"",
      order:resolvedOrder,
      createdAt:current?current.createdAt:new Date().toISOString(),
      experienceType:f.get("experienceType")==="shared"?"shared":"ours",
      country:f.get("country"),
      subtitle:f.get("subtitle")||"",
      summary:f.get("summary"),
      fullDescription:f.get("fullDescription")||f.get("summary"),
      image:uploaded||f.get("image")||current?.image||"",
      link:f.get("link")||current?.link||"#",
      ...projectExtras(f,current,uploaded||f.get("image")||current?.image||"")
    };
    item.resources=item.resources.map(resource=>{
        if(resource.type!=="youtube") return resource;
        const shouldFollowMainImage=!resource.poster||resource.poster===current?.image;
        return shouldFollowMainImage?{...resource,poster:uploaded||f.get("image")||current?.image||""}:resource;
      });
    if(id){
      const index=adminData.projects.findIndex(entry=>entry.id===id);
      if(index!==-1) adminData.projects[index]=item;
    }else adminData.projects.unshift(item);
    resetEditableForm(EDIT_CONFIGS.projects);
    saveAdmin(id?"Проектът е обновен.":"Проектът е добавен.");
  });

  document.getElementById("partnerForm").addEventListener("submit",e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const id=String(f.get("partnerId")||"");
    const item={
      ...(adminData.partners.find(entry=>entry.id===id)||{}),
      id:id||uid("s"),
      name:f.get("name"),
      city:f.get("city"),
      country:f.get("country"),
      website:f.get("website")||"#",
      description:f.get("description")
    };
    if(id){
      const index=adminData.partners.findIndex(entry=>entry.id===id);
      if(index!==-1) adminData.partners[index]=item;
    }else adminData.partners.unshift(item);
    resetEditableForm(EDIT_CONFIGS.partners);
    saveAdmin(id?"Партньорът е обновен.":"Партньорът е добавен.");
  });

  document.getElementById("productForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    if(f.get("status")==="sale"&&!isRealLink(f.get("buyLink"))) return showToast("За продажба е нужен адрес за покупка.");
    const id=String(f.get("productId")||"");
    const current=adminData.products.find(entry=>entry.id===id);
    const uploaded=await readImage(document.getElementById("productImageFile"));
    const item={
      ...(current||{}),
      id:id||uid("product-"),
      title:f.get("title"),
      subtitle:f.get("subtitle"),
      authors:String(f.get("authors")||"").trim(),
      description:String(f.get("description")||"").replace(/\r\n/g,"\n").trim(),
      status:f.get("status"),
      price:f.get("price"),
      buyLink:f.get("buyLink"),
      image:uploaded||current?.image||""
    };
    if(current) adminData.products[adminData.products.indexOf(current)]=item;
    else adminData.products.push(item);
    resetEditableForm(EDIT_CONFIGS.products);
    saveAdmin(current?"Продуктът е обновен.":"Продуктът е добавен.");
  });

  document.getElementById("galleryFiles").addEventListener("change",async e=>{
    const input=e.target;
    const submit=document.getElementById("gallerySubmit");
    submit.disabled=true;
    eventPhotos.push(...await readImages(input));
    input.value="";
    submit.disabled=false;
    renderEventPhotos();
  });
  document.getElementById("galleryPhotos").addEventListener("click",e=>{
    const first=e.target.closest("[data-photo-first]");
    const remove=e.target.closest("[data-photo-remove]");
    if(first) eventPhotos.unshift(...eventPhotos.splice(Number(first.dataset.photoFirst),1));
    if(remove) eventPhotos.splice(Number(remove.dataset.photoRemove),1);
    if(first||remove) renderEventPhotos();
  });
  document.getElementById("galleryForm").addEventListener("submit",e=>{
    e.preventDefault();
    if(!eventPhotos.length) return showToast("Добавете поне една снимка.");
    const f=new FormData(e.target);
    const id=String(f.get("eventId")||"");
    const current=adminData.galleryEvents.find(entry=>entry.id===id);
    const item={id:id||uid("g"),title:f.get("title"),text:f.get("text"),images:[...eventPhotos]};
    if(current) adminData.galleryEvents[adminData.galleryEvents.indexOf(current)]=item;
    else adminData.galleryEvents.unshift(item);
    resetEditableForm(EDIT_CONFIGS.galleryEvents);
    saveAdmin(current?"Събитието е обновено.":"Събитието е добавено.");
  });

  document.getElementById("parentOpinionAdminForm").addEventListener("submit",e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const id=String(f.get("opinionId")||"");
    const current=id?(adminData.parentsOpinions||[]).find(item=>item.id===id):null;
    const item={
      id:id||uid("po"),
      name:f.get("name"),
      role:f.get("role")||"Родител",
      location:f.get("location")||"",
      text:f.get("text"),
      createdAt:current?current.createdAt:new Date().toISOString()
    };
    if(!Array.isArray(adminData.parentsOpinions)) adminData.parentsOpinions=[];
    if(id){
      const index=adminData.parentsOpinions.findIndex(entry=>entry.id===id);
      if(index!==-1) adminData.parentsOpinions[index]=item;
    }else adminData.parentsOpinions.unshift(item);
    resetEditableForm(EDIT_CONFIGS.parentsOpinions);
    saveAdmin(id?"Мнението е обновено.":"Мнението е добавено.");
  });

  document.getElementById("goalForm").addEventListener("submit",e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const id=String(f.get("goalId")||"");
    const goal={
      id:id||uid("g"),
      icon:f.get("icon")||"target",
      title:f.get("title"),
      text:f.get("text"),
      subgoals:String(f.get("subgoals")||"")
        .split(/\n/)
        .map(item=>item.trim())
        .filter(Boolean)
    };
    if(id){
      const index=adminData.aboutGoals.findIndex(item=>item.id===id);
      if(index!==-1) adminData.aboutGoals[index]=goal;
    }else adminData.aboutGoals.push(goal);
    resetGoalForm();
    saveAdmin(id?"Целта е обновена.":"Целта е добавена.");
  });

  document.getElementById("teamForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const f=new FormData(e.target);
    const id=String(f.get("teamId")||"");
    const current=id?adminData.team.find(item=>item.id===id):null;
    const uploaded=await readImage(document.getElementById("teamImageFile"));
    const member={
      ...(current||{}),
      id:id||uid("t"),
      slug:String(f.get("slug")||"").trim()||slugify(f.get("name")),
      name:f.get("name"),
      role:f.get("role"),
      shortBio:f.get("shortBio"),
      image:uploaded||f.get("image")||current?.image||"",
      biography:f.get("biography")||"Информацията ще бъде допълнена.",
      expertise:f.get("expertise")||"Информацията ще бъде допълнена.",
      experience:f.get("experience")||"Информацията ще бъде допълнена.",
      projects:f.get("projects")||"Информацията ще бъде допълнена.",
      publications:f.get("publications")||"Информацията ще бъде допълнена.",
      publicationItems:String(f.get("publicationItems")||"")
        .split(/\n/)
        .map(item=>item.trim())
        .filter(Boolean),
      email:f.get("email")||""
    };
    if(id){
      const index=adminData.team.findIndex(item=>item.id===id);
      if(index!==-1) adminData.team[index]=member;
    }else adminData.team.push(member);
    resetTeamForm();
    saveAdmin(id?"Профилът е обновен.":"Членът на екипа е добавен.");
  });

  Object.values(EDIT_CONFIGS).forEach(config=>{
    document.getElementById(config.cancelId)?.addEventListener("click",()=>resetEditableForm(config));
  });
  document.getElementById("goalCancel")?.addEventListener("click",resetGoalForm);
  document.getElementById("teamCancel")?.addEventListener("click",resetTeamForm);

  document.addEventListener("click",e=>{
    const upButton=e.target.closest("[data-up]");
    if(upButton){
      const [collection,id]=upButton.dataset.up.split(":");
      const items=adminData[collection], index=items.findIndex(item=>item.id===id);
      if(index>0) items.splice(index-1,0,items.splice(index,1)[0]);
      saveAdmin("Редът е сменен.");
      return;
    }
    const editButton=e.target.closest("[data-edit]");
    if(editButton){
      const collection=editButton.dataset.edit;
      const id=editButton.dataset.id;
      const config=EDIT_CONFIGS[collection];
      const item=(adminData[collection]||[]).find(entry=>entry.id===id);
      if(config&&item){
        beginEditableForm(config,item);
        if(collection==="galleryEvents"){
          eventPhotos=[...(item.images||[])];
          renderEventPhotos();
        }
        if(collection==="news"){
          const form=document.getElementById("newsForm");
          const urlImages=(item.gallery||[]).filter(image=>!String(image).startsWith("data:"));
          setFormValue(form,"galleryUrls",urlImages.join("\n"));
          const checkbox=form.elements.namedItem("keepExistingGallery");
          if(checkbox) checkbox.checked=true;
        }
      }
      return;
    }

    const goalEdit=e.target.closest("[data-edit-goal]");
    if(goalEdit){
      const item=adminData.aboutGoals.find(goal=>goal.id===goalEdit.dataset.editGoal);
      if(!item) return;
      openAdminPanel("panel-about");
      const form=document.getElementById("goalForm");
      ["goalId","icon","title","text"].forEach(name=>{
        const key=name==="goalId"?"id":name;
        setFormValue(form,name,item[key]);
      });
      setFormValue(form,"subgoals",(item.subgoals||[]).join("\n"));
      document.getElementById("goalSubmit").textContent="Запази промените";
      document.getElementById("goalCancel").classList.remove("hidden");
      form.scrollIntoView({behavior:"smooth",block:"center"});
      return;
    }

    const teamEdit=e.target.closest("[data-edit-team]");
    if(teamEdit){
      const item=adminData.team.find(member=>member.id===teamEdit.dataset.editTeam);
      if(!item) return;
      openAdminPanel("panel-about");
      const form=document.getElementById("teamForm");
      setFormValue(form,"teamId",item.id);
      ["slug","name","role","shortBio","image","biography","expertise","experience","projects","publications","email"]
        .forEach(name=>setFormValue(form,name,item[name]));
      setFormValue(form,"publicationItems",Array.isArray(item.publicationItems)?item.publicationItems.join("\n"):"");
      document.getElementById("teamSubmit").textContent="Запази промените";
      document.getElementById("teamCancel").classList.remove("hidden");
      form.scrollIntoView({behavior:"smooth",block:"start"});
      return;
    }

    const deleteBtn=e.target.closest("[data-delete]");
    if(deleteBtn){
      const [collection,id]=deleteBtn.dataset.delete.split(":");
      if(!Array.isArray(adminData[collection])) return;
      if(!confirm("Да бъде ли изтрит този запис?")) return;
      adminData[collection]=adminData[collection].filter(item=>item.id!==id);
      saveAdmin("Записът е изтрит.");
    }
  });

  startSitePanels();
  renderAdminLists();
}

/* Новините и проектите се подреждат по дата и поредност, затова там няма бутон „Нагоре“. */
function upButton(collection,id,index){
  return index&&!["news","projects"].includes(collection)?`<button class="btn btn-outline" type="button" data-up="${collection}:${id}">Нагоре</button>`:"";
}

function renderAdminLists(){
  const configs=[
    ["announcementList","announcements",item=>`${item.title} · ${item.visible?"на началната страница":"скрит"}`],
    ["newsList","news",item=>`${item.title} · ${item.date}`],
    ["resourceList","resources",item=>`${item.title} · ${item.category}`],
    ["projectList","projects",item=>`${item.title} · ${item.experienceType==="shared"?"Вашият споделен опит":"Нашият опит"} · ${item.country}`],
    ["partnerList","partners",item=>`${item.name} · ${item.city}, ${item.country}`],
    ["productList","products",item=>`${item.title} · ${item.status==="sale"?"В продажба":item.status==="preorder"?"Pre-order":"Очаквайте"}`],
    ["galleryList","galleryEvents",item=>`${item.title} · ${item.images.length} ${item.images.length===1?"снимка":"снимки"}`],
    ["parentOpinionList","parentsOpinions",item=>`${item.name} · ${item.role||"Родител"}`]
  ];

  configs.forEach(([elementId,collection,label])=>{
    const el=document.getElementById(elementId);
    if(!el) return;
    const items=adminData[collection]||[];
    el.innerHTML=items.length?items.map((item,index)=>`
      <div class="admin-item">
        <div>
          <h4>${escapeHtml(label(item))}</h4>
          <p>${escapeHtml(item.summary||item.text||item.description||item.subtitle||"")}</p>
          ${collection==="news"?`<p class="admin-subtle">${(item.gallery||[]).length} допълнителни снимки</p>`:""}
        </div>
        <div class="admin-actions">
          ${collection==="news"?`<a class="btn btn-outline" href="news-detail.html?news=${encodeURIComponent(item.id)}">Преглед</a>`:""}
          ${collection==="projects"&&item.slug?`<a class="btn btn-outline" href="project-detail.html?project=${encodeURIComponent(item.slug)}">Преглед</a>`:""}
          ${collection==="partners"&&item.website&&item.website!=="#"?`<a class="btn btn-outline" href="${escapeHtml(item.website)}" target="_blank" rel="noopener">Линк</a>`:""}
          ${upButton(collection,item.id,index)}
          <button class="btn btn-edit" data-edit="${collection}" data-id="${item.id}">Редактирай</button>
          <button class="btn btn-danger" data-delete="${collection}:${item.id}">Изтрий</button>
        </div>
      </div>`).join(""):`<div class="empty-state">Няма записи.</div>`;
  });

  const goalList=document.getElementById("goalList");
  if(goalList){
    const items=adminData.aboutGoals||[];
    goalList.innerHTML=items.length?items.map((item,index)=>`
      <div class="admin-item">
        <div>
          <h4>${iconSvg(item.icon||"target","admin-list-icon")} ${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.text)}</p>
          <p class="admin-subtle">${(item.subgoals||[]).length} подцели</p>
        </div>
        <div class="admin-actions">
          ${upButton("aboutGoals",item.id,index)}
          <button class="btn btn-edit" data-edit-goal="${item.id}">Редактирай</button>
          <button class="btn btn-danger" data-delete="aboutGoals:${item.id}">Изтрий</button>
        </div>
      </div>`).join(""):`<div class="empty-state">Няма добавени цели.</div>`;
  }

  const teamList=document.getElementById("teamList");
  if(teamList){
    const items=adminData.team||[];
    teamList.innerHTML=items.length?items.map((item,index)=>`
      <div class="admin-item">
        <div>
          <h4>${escapeHtml(item.name)}</h4>
          <p>${escapeHtml(item.role)}</p>
        </div>
        <div class="admin-actions">
          <a class="btn btn-outline" href="team-profile.html?member=${encodeURIComponent(item.slug)}">Портфолио</a>
          ${upButton("team",item.id,index)}
          <button class="btn btn-edit" data-edit-team="${item.id}">Редактирай</button>
          <button class="btn btn-danger" data-delete="team:${item.id}">Изтрий</button>
        </div>
      </div>`).join(""):`<div class="empty-state">Няма добавени членове на екипа.</div>`;
  }
}
