function newestResourceLink(resource){
  if(!resource) return "resources.html";
  const direct=String(resource.link||"").trim();
  if(direct&&direct!=="#") return direct;
  return `resources.html#resource-${encodeURIComponent(resource.id)}`;
}

function newestNewsLink(news){
  if(!news) return "news.html";
  return buildDetailUrl("news-detail.html","news",news.id);
}

function newestProjectLink(project){
  if(!project) return "projects.html";
  if(project.slug) return buildDetailUrl("project-detail.html","project",project.slug);
  const direct=String(project.link||"").trim();
  return direct&&direct!=="#"?direct:"projects.html";
}

document.addEventListener("DOMContentLoaded",()=>{
  const data=getData();
  const settings=data.settings;
  document.getElementById("heroTitle").textContent=settings.heroTitle;
  document.getElementById("heroText").textContent=settings.heroText;
  document.getElementById("heroButton").textContent=settings.heroButton;
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-placeholder-i18n]").forEach(el=>el.placeholder=t(el.dataset.placeholderI18n));


  const latestResource=(data.resources||[])[0]||null;
  const sortedNews=sortNewsNewest(data.news||[]);
  const latestNews=sortedNews[0]||null;
  const latestProject=sortProjectsNewest(data.projects||[])[0]||null;

  /* Собствените слайдове от панела се показват първи, ако са отбелязани. */
  const ownSlides=(data.announcements||[]).filter(item=>item.visible).map(item=>({
    badge:item.badge,
    title:item.title,
    image:item.image||"assets/images/projects/pomagalo-main.jpg",
    href:item.link||"news.html",
    cta:item.cta||"Прочети повече"
  }));

  const slides=[
    ...ownSlides,
    {
      badge:"Най-новото от ресурси",
      title:latestResource?.title||"Нови безплатни учебни ресурси",
      text:latestResource?.description||"Разгледайте най-новия материал в библиотеката.",
      image:latestResource?.image||"assets/images/projects/pomagalo-main.jpg",
      href:newestResourceLink(latestResource),
      cta:"Отвори ресурса"
    },
    {
      badge:"Последна новина",
      title:latestNews?.title||"Актуално от платформата",
      text:latestNews?.summary||"Прочетете последните новини и инициативи.",
      image:latestNews?.image||"assets/images/projects/bulgarian-cypriot-diplomacy.jpg",
      href:newestNewsLink(latestNews),
      cta:"Прочети новината"
    },
    {
      badge:"Най-новото в проекти",
      title:latestProject?.title||"Реализирани проекти",
      text:latestProject?.summary||"Представяме най-новия реализиран образователен проект.",
      image:latestProject?.image||"assets/images/projects/teofan-raynov-main.jpg",
      href:newestProjectLink(latestProject),
      cta:"Разгледай проекта"
    },
    {
      badge:"Нашите събития",
      title:"Събития, инициативи и училищен живот",
      text:"Разгледайте снимки и видео от дейностите на българските училища и партньорските организации.",
      image:siteImage("slide-events","assets/images/projects/bulgarian-cypriot-diplomacy.jpg"),
      href:"gallery.html",
      cta:"Към галерията"
    }
  ];

  const slider=document.getElementById("newsSlider");
  slider.innerHTML=`<div class="st-slides">${slides.map((item,index)=>`
    <a class="st-slide ${index===0?"active":""}" href="${escapeHtml(item.href)}" ${index?'tabindex="-1" aria-hidden="true"':""}>
      <img src="${escapeHtml(item.image)}" alt="">
      <div>
        <span class="tag">${escapeHtml(item.badge)}</span>
        <h2>${escapeHtml(item.title)}</h2>
        <span class="card-link">${escapeHtml(item.cta)} →</span>
      </div>
    </a>`).join("")}</div>
    <div class="st-slider-nav">
      <div>${slides.map((_,index)=>`<button class="st-dot ${index===0?"active":""}" type="button" data-index="${index}" aria-label="Слайд ${index+1}"></button>`).join("")}</div>
      <button class="st-arrow" id="prevSlide" type="button" aria-label="Предишен слайд">${iconSvg("arrowLeft","control-icon")}</button>
      <button class="st-arrow" id="nextSlide" type="button" aria-label="Следващ слайд">${iconSvg("arrowRight","control-icon")}</button>
    </div>`;

  let currentSlide=0;
  const slideElements=[...slider.querySelectorAll(".st-slide")];
  const dots=[...slider.querySelectorAll(".st-dot")];
  function showSlide(next){
    currentSlide=(next+slideElements.length)%slideElements.length;
    slideElements.forEach((slide,index)=>{
      const active=index===currentSlide;
      slide.classList.toggle("active",active);
      slide.setAttribute("aria-hidden",String(!active));
      slide.tabIndex=active?0:-1;
    });
    dots.forEach((dot,index)=>dot.classList.toggle("active",index===currentSlide));
  }

  let autoplay=null;
  function restartAutoplay(){
    clearInterval(autoplay);
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    autoplay=setInterval(()=>showSlide(currentSlide+1),6000);
  }
  slider.addEventListener("pointerenter",()=>clearInterval(autoplay));
  slider.addEventListener("pointerleave",restartAutoplay);
  slider.querySelector("#prevSlide").addEventListener("click",()=>{showSlide(currentSlide-1);restartAutoplay();});
  slider.querySelector("#nextSlide").addEventListener("click",()=>{showSlide(currentSlide+1);restartAutoplay();});
  dots.forEach(dot=>dot.addEventListener("click",()=>{showSlide(Number(dot.dataset.index));restartAutoplay();}));
  restartAutoplay();

  const partners=data.partners||[];
  const facts=[
    [(data.projects||[]).length,"реализирани проекта"],
    [partners.length,"училища партньори"],
    [new Set(partners.map(item=>item.country)).size,"държави"],
    [LANGUAGES.length,"езика"]
  ];
  document.getElementById("homeFacts").innerHTML=facts.map(([value,label])=>`<p><strong>${value}</strong> <span>${label}</span></p>`).join("");

  const newsGrid=document.getElementById("latestNews");
  newsGrid.innerHTML=sortedNews.slice(0,3).map(item=>`
    <a class="st-story" href="${escapeHtml(newestNewsLink(item))}">
      <img src="${escapeHtml(item.image)}" alt="" loading="lazy">
      <div>
        <div class="meta"><span class="tag">${escapeHtml(item.category)}</span><span>${escapeHtml(item.date)}</span></div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.summary)}</p>
      </div>
    </a>`).join("");

  hydrateIcons(document);

  /* Начало: надписът се изписва на ръка, после текстът, бутоните и новините се появяват плавно един след друг. */
  const hero=document.getElementById("homeHero");
  const typing=document.getElementById("heroScriptTyping");
  const scriptText=(window.siteTranslateText||String)(t("freeSchools"));
  document.getElementById("heroScriptStatic").textContent=scriptText;
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    hero.classList.add("is-writing");
    let length=0;
    const typeNext=()=>{
      length+=1;
      typing.textContent=scriptText.slice(0,length);
      if(length<scriptText.length){
        window.setTimeout(typeNext,scriptText[length-1]===" "?38:54);
        return;
      }
      window.setTimeout(()=>{
        hero.classList.add("is-written");
        window.setTimeout(()=>hero.classList.remove("is-writing","is-written"),450);
      },640);
    };
    window.setTimeout(typeNext,520);
  }

  const newsletterStatus=document.getElementById("newsletterStatus");
  connectEmailForm(document.getElementById("newsletterForm"),{
    subject:"Нов абонат за новости",
    onSent(){
      newsletterStatus.textContent="Благодарим! Записахме имейла ви.";
      newsletterStatus.scrollIntoView({block:"center"});
    }
  });
});
