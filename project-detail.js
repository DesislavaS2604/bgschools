function renderProjectHeroVisual(project){
  if(project.image){
    const imageClass=project.visual==="digital-bag"?"project-detail-logo-image":"";
    return `<img class="${imageClass}" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}">`;
  }
  return `<div class="project-detail-placeholder">
    <span>${iconSvg("backpack")}</span>
    <strong>Дигитална раница</strong>
    <small>Моята България</small>
  </div>`;
}

function renderResource(resource,index){
  if(resource.type==="youtube"){
    const videoId=String(resource.videoId||"").trim();
    const title=resource.title||"Видео представяне";
    const poster=resource.poster||"";
    const embedUrl=(resource.embedUrl||`https://www.youtube.com/embed/${encodeURIComponent(videoId)}`).replace("//www.youtube.com/","//www.youtube-nocookie.com/");
    return `<section class="project-resource-panel ${index===0?"active":""}" data-resource-panel="${index}">
      <div class="project-resource-heading">
        <span class="kicker">Видео ресурс</span>
        <h2>${escapeHtml(title)}</h2>
      </div>
      <div class="project-video-frame" data-video-frame>
        <button
          class="project-video-poster"
          type="button"
          data-video-src="${escapeHtml(embedUrl)}"
          data-video-title="${escapeHtml(title)}"
          aria-label="Пусни видеото: ${escapeHtml(title)}">
          ${poster?`<img src="${escapeHtml(poster)}" alt="${escapeHtml(title)}">`:""}
          <span class="project-video-shade" aria-hidden="true"></span>
          <span class="project-video-play" aria-hidden="true">▶</span>
          <span class="project-video-caption">Пусни видеото</span>
        </button>
      </div>
      <p class="embed-note">Видеото се зарежда от YouTube едва когато го пуснете. Тогава YouTube може да използва бисквитки.</p>
      <a class="btn btn-outline project-external-button" href="${escapeHtml(resource.url||"#")}" target="_blank" rel="noopener">Отвори видеото в YouTube ↗</a>
    </section>`;
  }

  if(resource.type==="flipbook"){
    return `<section class="project-resource-panel ${index===0?"active":""}" data-resource-panel="${index}">
      <div class="project-resource-heading">
        <span class="kicker">Интерактивна електронна книга</span>
        <h2>${escapeHtml(resource.title||"Електронна книга")}</h2>
      </div>
      <div class="project-flipbook-frame">
        <button class="flipbook-open" type="button" data-flipbook-src="${escapeHtml(resource.url||"")}" data-flipbook-title="${escapeHtml(resource.title||"Електронна книга")}">
          ${iconSvg("book","flipbook-icon")}
          <strong>${escapeHtml(resource.title||"Електронна книга")}</strong>
          <span class="btn btn-primary">Разгледай книгата тук</span>
        </button>
      </div>
      <p class="embed-note">Книгата се зарежда от Heyzine едва когато я отворите. Тогава Heyzine може да използва бисквитки.</p>
      <a class="btn btn-outline project-external-button" href="${escapeHtml(resource.url||"#")}" target="_blank" rel="noopener">Отвори книгата в нов прозорец ↗</a>
    </section>`;
  }

  if(resource.type==="external"){
    return `<section class="project-resource-panel ${index===0?"active":""}" data-resource-panel="${index}">
      <div class="project-external-resource">
        <div class="project-external-icon">${iconSvg("globe")}</div>
        <div>
          <span class="kicker">Външен ресурс</span>
          <h2>${escapeHtml(resource.title||"Отворете ресурса")}</h2>
          <p>Ресурсът се отваря в нов прозорец, за да можете да продължите да разглеждате сайта.</p>
          <a class="btn btn-primary" href="${escapeHtml(resource.url||"#")}" target="_blank" rel="noopener">Посетете платформата ↗</a>
        </div>
      </div>
    </section>`;
  }

  return "";
}

function renderResourceArea(resources){
  if(!resources?.length) return "";
  const tabs=resources.length>1?`<div class="project-resource-tabs" role="tablist">
    ${resources.map((resource,index)=>`<button class="${index===0?"active":""}" data-resource-tab="${index}" role="tab">${escapeHtml(resource.title||`Ресурс ${index+1}`)}</button>`).join("")}
  </div>`:"";

  return `<section class="section project-resources-section">
    <div class="container">
      <div class="section-head section-head-centered">
        <div>
          <span class="kicker">Дигитално съдържание</span>
          <h2>Ресурси към проекта</h2>
          <p>Материалите могат да бъдат разглеждани директно в страницата или отворени в нов прозорец.</p>
        </div>
      </div>
      ${tabs}
      <div class="project-resource-panels">
        ${resources.map(renderResource).join("")}
      </div>
    </div>
  </section>`;
}

function renderTeam(project){
  const team=project.team||[];
  if(!team.length) return "";
  return `<section class="section">
    <div class="container">
      <h2 class="project-team-title">Екип на проекта</h2>
      <div class="project-team">
        ${team.map(person=>`<article>
          <span>${escapeHtml(person.role)}</span>
          <h3>${person.profile?`<a href="team-profile.html?member=${encodeURIComponent(person.profile)}">${escapeHtml(person.name)}</a>`:escapeHtml(person.name)}</h3>
          <p>${escapeHtml(person.place||"")}</p>
        </article>`).join("")}
      </div>
    </div>
  </section>`;
}

function renderGallery(project){
  const images=project.gallery||[];
  if(!images.length) return "";
  return `<section class="section project-gallery-section">
    <div class="container">
      <div class="section-head section-head-centered">
        <div>
          <span class="kicker">Визуално представяне</span>
          <h2>${project.id==="proj-pomagalo"?"Галерия на помагалото":"Снимки от проекта"}</h2>
          ${project.id==="proj-pomagalo"?"<p>Използвайте стрелките, за да разгледате корицата, вътрешните страници и различните визуализации.</p>":""}
        </div>
      </div>
      <div class="project-gallery" data-project-gallery>
        <div class="project-gallery-stage">
          ${images.map((image,index)=>`<figure class="project-gallery-slide ${index===0?"active":""}" data-gallery-slide="${index}">
            <img src="${escapeHtml(image)}" alt="${escapeHtml(project.title)} – изображение ${index+1}">
          </figure>`).join("")}
          <button class="project-gallery-arrow project-gallery-prev" type="button" aria-label="Предишно изображение">${iconSvg("arrowLeft","control-icon")}</button>
          <button class="project-gallery-arrow project-gallery-next" type="button" aria-label="Следващо изображение">${iconSvg("arrowRight","control-icon")}</button>
          <div class="project-gallery-counter"><span data-gallery-current>1</span> / ${images.length}</div>
        </div>
        <div class="project-gallery-thumbs">
          ${images.map((image,index)=>`<button class="${index===0?"active":""}" type="button" data-gallery-thumb="${index}" aria-label="Изображение ${index+1}">
            <img src="${escapeHtml(image)}" alt="">
          </button>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function initVideoPosters(){
  document.querySelectorAll(".project-video-poster").forEach(button=>{
    button.addEventListener("click",()=>{
      const frame=button.closest("[data-video-frame]");
      if(!frame) return;

      const rawSource=button.dataset.videoSrc||"";
      const title=button.dataset.videoTitle||"Видео представяне";
      if(!rawSource) return;

      const separator=rawSource.includes("?")?"&":"?";
      const source=`${rawSource}${separator}autoplay=1&rel=0`;

      frame.innerHTML=`<iframe
        src="${escapeHtml(source)}"
        title="${escapeHtml(title)}"
        frameborder="0"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen></iframe>`;
    },{once:true});
  });
}

function initFlipbooks(){
  document.querySelectorAll(".flipbook-open").forEach(button=>{
    button.addEventListener("click",()=>{
      const source=button.dataset.flipbookSrc;
      if(!/^https:\/\//.test(source)) return;
      button.parentElement.innerHTML=`<iframe
        src="${escapeHtml(source)}"
        title="${escapeHtml(button.dataset.flipbookTitle)}"
        allow="autoplay; fullscreen; clipboard-write"
        scrolling="no"
        allowfullscreen></iframe>`;
    });
  });
}

function initResourceTabs(){
  document.querySelectorAll("[data-resource-tab]").forEach(button=>{
    button.addEventListener("click",()=>{
      const index=button.dataset.resourceTab;
      document.querySelectorAll("[data-resource-tab]").forEach(tab=>tab.classList.toggle("active",tab===button));
      document.querySelectorAll("[data-resource-panel]").forEach(panel=>panel.classList.toggle("active",panel.dataset.resourcePanel===index));
    });
  });
}

function initProjectGallery(){
  const gallery=document.querySelector("[data-project-gallery]");
  if(!gallery) return;

  const slides=[...gallery.querySelectorAll("[data-gallery-slide]")];
  const thumbs=[...gallery.querySelectorAll("[data-gallery-thumb]")];
  const current=gallery.querySelector("[data-gallery-current]");
  let index=0;

  function show(nextIndex){
    index=(nextIndex+slides.length)%slides.length;
    slides.forEach((slide,i)=>slide.classList.toggle("active",i===index));
    thumbs.forEach((thumb,i)=>thumb.classList.toggle("active",i===index));
    current.textContent=String(index+1);
  }

  gallery.querySelector(".project-gallery-prev")?.addEventListener("click",()=>show(index-1));
  gallery.querySelector(".project-gallery-next")?.addEventListener("click",()=>show(index+1));
  thumbs.forEach(thumb=>thumb.addEventListener("click",()=>show(Number(thumb.dataset.galleryThumb))));

  gallery.addEventListener("keydown",event=>{
    if(event.key==="ArrowLeft") show(index-1);
    if(event.key==="ArrowRight") show(index+1);
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  const data=getData();
  const slug=new URLSearchParams(location.search).get("project");
  const project=(data.projects||[]).find(item=>item.slug===slug);
  const page=document.getElementById("projectDetailPage");
  const returnUrl=getReturnUrl("projects.html");

  if(!project){
    setPageMeta({title:"Проектът не е намерен",missing:true});
    page.innerHTML=`<section class="section"><div class="container"><div class="card empty-state">
      <h1>Проектът не е намерен</h1>
      <p>Избраният проект не съществува или е премахнат.</p>
      <a class="btn btn-primary" href="${escapeHtml(returnUrl)}">Към реализираните проекти</a>
    </div></div></section>`;
    return;
  }

  setPageMeta({title:`${project.title} | Реализирани проекти`,description:project.summary,image:project.image,param:"project",value:project.slug});
  page.innerHTML=`
    <section class="project-detail-hero">
      <div class="container">
        <a class="profile-back" href="${escapeHtml(returnUrl)}">← Обратно към проектите</a>
        <div class="project-detail-hero-grid">
          <div class="project-detail-visual">${renderProjectHeroVisual(project)}</div>
          <div class="project-detail-intro">
            <div class="meta">
              <span class="tag">${escapeHtml(project.country||"Проект")}</span>
              <span class="tag project-type-tag ${project.experienceType==="shared"?"shared":"ours"}">${project.experienceType==="shared"?"Вашият споделен опит":"Нашият опит"}</span>
              <span>${escapeHtml(project.period||"")}</span>
            </div>
            <h1>${escapeHtml(project.title)}</h1>
            ${project.subtitle?`<p class="project-detail-subtitle">${escapeHtml(project.subtitle)}</p>`:""}
            <p>${escapeHtml(project.summary||"")}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container project-overview-grid">
        <article class="card project-overview-main">
          <span class="kicker">За проекта</span>
          <h2>Представяне</h2>
          <p>${escapeHtml(project.fullDescription||project.summary||"")}</p>
        </article>
        <aside class="card project-highlights">
          <span class="kicker">Основни резултати</span>
          <h2>Проектът включва</h2>
          <ul>
            ${(project.highlights||[]).map(item=>`<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </aside>
      </div>
    </section>

    ${renderTeam(project)}
    ${renderGallery(project)}
    ${renderResourceArea(project.resources||[])}
  `;

  initResourceTabs();
  initVideoPosters();
  initFlipbooks();
  initProjectGallery();
});
