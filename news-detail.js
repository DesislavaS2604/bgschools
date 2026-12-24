function newsParagraphs(value){
  const paragraphs=String(value||"")
    .split(/\n\s*\n/)
    .map(item=>item.trim())
    .filter(Boolean);

  if(!paragraphs.length) return "<p>Информацията ще бъде допълнена.</p>";

  return paragraphs.map(paragraph=>
    `<p>${escapeHtml(paragraph).replace(/\n/g,"<br>")}</p>`
  ).join("");
}

function renderNewsGallery(news){
  const images=(Array.isArray(news.gallery)?news.gallery:[])
    .map(item=>String(item||"").trim())
    .filter(Boolean);

  if(!images.length) return "";

  return `<section class="section news-detail-gallery-section">
    <div class="container">
      <div class="section-head section-head-centered">
        <div>
          <span class="kicker">Снимки към новината</span>
          <h2>Галерия</h2>
          <p>Използвайте стрелките за разглеждане. Натиснете върху снимката, за да я увеличите в прозорец върху страницата.</p>
        </div>
      </div>

      <div class="news-detail-gallery" data-news-gallery>
        <div class="news-detail-gallery-stage">
          ${images.map((image,index)=>`
            <button
              class="news-detail-gallery-slide ${index===0?"active":""}"
              type="button"
              data-news-slide="${index}"
              aria-label="Увеличи изображение ${index+1}">
              <img src="${escapeHtml(image)}" alt="${escapeHtml(news.title)} – изображение ${index+1}">
            </button>`).join("")}

          <button class="news-gallery-arrow news-gallery-prev" type="button" aria-label="Предишна снимка">${iconSvg("arrowLeft","control-icon")}</button>
          <button class="news-gallery-arrow news-gallery-next" type="button" aria-label="Следваща снимка">${iconSvg("arrowRight","control-icon")}</button>
          <div class="news-gallery-counter"><span data-news-gallery-current>1</span> / ${images.length}</div>
        </div>

        <div class="news-gallery-thumbnails">
          ${images.map((image,index)=>`
            <button
              class="${index===0?"active":""}"
              type="button"
              data-news-thumb="${index}"
              aria-label="Покажи изображение ${index+1}">
              <img src="${escapeHtml(image)}" alt="">
            </button>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function initNewsGallery(news){
  const gallery=document.querySelector("[data-news-gallery]");
  if(!gallery) return;

  const images=(Array.isArray(news.gallery)?news.gallery:[])
    .map(item=>String(item||"").trim())
    .filter(Boolean);
  const slides=[...gallery.querySelectorAll("[data-news-slide]")];
  const thumbs=[...gallery.querySelectorAll("[data-news-thumb]")];
  const counter=gallery.querySelector("[data-news-gallery-current]");
  let current=0;
  let savedScrollY=0;
  let lastFocusedElement=null;

  const lightbox=document.getElementById("newsLightbox");
  const lightboxImage=document.getElementById("newsLightboxImage");
  const lightboxCaption=document.getElementById("newsLightboxCaption");
  const closeButton=document.getElementById("newsLightboxClose");
  const prevButton=document.getElementById("newsLightboxPrev");
  const nextButton=document.getElementById("newsLightboxNext");

  closeButton.innerHTML=iconSvg("close","control-icon");
  prevButton.innerHTML=iconSvg("arrowLeft","control-icon");
  nextButton.innerHTML=iconSvg("arrowRight","control-icon");

  function show(index){
    current=(index+slides.length)%slides.length;
    slides.forEach((slide,slideIndex)=>slide.classList.toggle("active",slideIndex===current));
    thumbs.forEach((thumb,thumbIndex)=>thumb.classList.toggle("active",thumbIndex===current));
    if(counter) counter.textContent=String(current+1);
  }

  function updateLightbox(index=current){
    current=(index+images.length)%images.length;
    lightboxImage.src=images[current];
    lightboxImage.alt=`${news.title} – изображение ${current+1}`;
    lightboxCaption.textContent=`${current+1} от ${images.length}`;
    show(current);
  }

  function openLightbox(index){
    savedScrollY=window.scrollY;
    lastFocusedElement=document.activeElement;
    updateLightbox(index);
    lightbox.hidden=false;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden","false");
    document.body.classList.add("lightbox-open");
    requestAnimationFrame(()=>closeButton.focus({preventScroll:true}));
  }

  function closeLightbox(){
    lightbox.classList.remove("is-open");
    lightbox.hidden=true;
    lightbox.setAttribute("aria-hidden","true");
    document.body.classList.remove("lightbox-open");
    window.scrollTo({top:savedScrollY,left:0,behavior:"instant"});
    lastFocusedElement?.focus?.({preventScroll:true});
  }

  gallery.querySelector(".news-gallery-prev")?.addEventListener("click",()=>show(current-1));
  gallery.querySelector(".news-gallery-next")?.addEventListener("click",()=>show(current+1));
  thumbs.forEach(thumb=>thumb.addEventListener("click",()=>show(Number(thumb.dataset.newsThumb))));
  slides.forEach(slide=>slide.addEventListener("click",event=>{
    event.preventDefault();
    event.stopPropagation();
    openLightbox(Number(slide.dataset.newsSlide));
  }));

  closeButton.addEventListener("click",closeLightbox);
  prevButton.addEventListener("click",()=>updateLightbox(current-1));
  nextButton.addEventListener("click",()=>updateLightbox(current+1));
  lightbox.addEventListener("click",event=>{
    if(event.target===lightbox) closeLightbox();
  });

  document.addEventListener("keydown",event=>{
    if(lightbox.hidden) return;
    if(event.key==="Escape") closeLightbox();
    if(event.key==="ArrowLeft") updateLightbox(current-1);
    if(event.key==="ArrowRight") updateLightbox(current+1);
  });
}


function relatedProjectUrl(project){
  return buildDetailUrl(
    "project-detail.html",
    "project",
    project.slug,
    `news-${new URLSearchParams(location.search).get("news")||""}`
  );
}

function renderNewsProjectAside(news,data){
  const requestedSlugs=Array.isArray(news.projectSlugs)
    ? news.projectSlugs.map(value=>String(value||"").trim()).filter(Boolean)
    : [];
  const projects=Array.isArray(data.projects)?data.projects:[];
  const relatedProjects=requestedSlugs
    .map(slug=>projects.find(project=>project.slug===slug))
    .filter(Boolean);

  if(relatedProjects.length){
    const project=relatedProjects[0];
    return `<aside class="card news-detail-aside news-project-aside">
      <span class="kicker">Свързан проект</span>
      <h2>Виж проекта</h2>
      <a class="news-featured-project" href="${escapeHtml(relatedProjectUrl(project))}">
        ${project.image?`<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}">`:""}
        <span class="news-featured-project-content">
          <span class="news-project-meta">${escapeHtml(project.year||project.period||"")} · ${escapeHtml(project.country||"Проект")}</span>
          <strong>${escapeHtml(project.title)}</strong>
          <span class="news-project-open">Отвори проекта <span aria-hidden="true">→</span></span>
        </span>
      </a>
    </aside>`;
  }

  const latestProjects=sortProjectsNewest(projects)
    .filter(project=>project.experienceType!=="shared")
    .slice(0,4);

  return `<aside class="card news-detail-aside news-project-aside">
    <span class="kicker">Още от платформата</span>
    <h2>Виж нашите проекти</h2>
    <div class="news-project-links">
      ${latestProjects.map(project=>`
        <a href="${escapeHtml(relatedProjectUrl(project))}">
          <span class="news-project-link-year">${escapeHtml(project.year||project.period||"")}</span>
          <span class="news-project-link-title">${escapeHtml(project.title)}</span>
          <span class="news-project-link-arrow" aria-hidden="true">→</span>
        </a>`).join("")}
    </div>
  </aside>`;
}

document.addEventListener("DOMContentLoaded",()=>{
  const data=getData();
  const newsId=new URLSearchParams(location.search).get("news");
  const news=(data.news||[]).find(item=>String(item.id)===String(newsId));
  const page=document.getElementById("newsDetailPage");
  const returnUrl=getReturnUrl("news.html");

  if(!news){
    setPageMeta({title:"Новината не е намерена",missing:true});
    page.innerHTML=`<section class="section"><div class="container"><div class="card empty-state">
      <h1>Новината не е намерена</h1>
      <p>Избраната публикация не съществува или е премахната.</p>
      <a class="btn btn-primary" href="${escapeHtml(returnUrl)}">Към новините</a>
    </div></div></section>`;
    return;
  }

  setPageMeta({title:`${news.title} | Новини`,description:news.summary,image:news.image,param:"news",value:news.id});
  page.innerHTML=`
    <article>
      <header class="news-detail-hero">
        <div class="news-detail-hero-image">
          <img src="${escapeHtml(news.image||"")}" alt="${escapeHtml(news.title)}">
          <span class="news-detail-hero-shade" aria-hidden="true"></span>
        </div>
        <div class="container news-detail-hero-content">
          <a class="profile-back" href="${escapeHtml(returnUrl)}">← Обратно към новините</a>
          <div class="meta">
            <span class="tag">${escapeHtml(news.category||"Новини")}</span>
            <span>${escapeHtml(news.date||"")}</span>
          </div>
          <h1>${escapeHtml(news.title)}</h1>
          <p>${escapeHtml(news.summary||"")}</p>
        </div>
      </header>

      <section class="section">
        <div class="container news-detail-layout">
          <div class="news-detail-article">
            <span class="kicker">Подробности</span>
            <div class="news-detail-copy">
              ${newsParagraphs(news.fullContent||news.summary)}
            </div>
          </div>
          ${renderNewsProjectAside(news,data)}
        </div>
      </section>

      ${renderNewsGallery(news)}
    </article>`;

  initNewsGallery(news);
});
