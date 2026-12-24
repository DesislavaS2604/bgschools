function profileParagraphs(value){
  const paragraphs=String(value||"Информацията ще бъде допълнена.")
    .split(/\n\s*\n/)
    .map(item=>item.trim())
    .filter(Boolean);

  return paragraphs.length
    ? paragraphs.map(item=>`<p>${escapeHtml(item).replace(/\n/g,"<br>")}</p>`).join("")
    : "<p>Информацията ще бъде допълнена.</p>";
}

function profileList(value){
  const items=String(value||"Информацията ще бъде допълнена.")
    .split(/\n|;/)
    .map(x=>x.trim())
    .filter(Boolean);
  return `<ul class="profile-list">${items.map(item=>`<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function publicationItems(member){
  if(Array.isArray(member.publicationItems)){
    return member.publicationItems
      .map(item=>String(item||"").trim())
      .filter(Boolean);
  }

  return String(member.publicationItems||"")
    .split(/\n/)
    .map(item=>item.trim())
    .filter(Boolean);
}

function publicationLinkHtml(value){
  const escaped=escapeHtml(value);
  return escaped.replace(/https?:\/\/[^\s]+/g,match=>{
    const clean=match.replace(/[),.;]+$/g,"");
    const suffix=match.slice(clean.length);
    return `<a href="${clean}" target="_blank" rel="noopener">${clean}</a>${suffix}`;
  });
}

function groupedPublications(items){
  const groups=new Map();

  items.forEach(item=>{
    const match=item.match(/^(\d{4})\|([\s\S]+)$/);
    const year=match?match[1]:"Други";
    const citation=(match?match[2]:item).trim();
    if(!groups.has(year)) groups.set(year,[]);
    groups.get(year).push(citation);
  });

  return [...groups.entries()].map(([year,citations])=>`
    <section class="publication-year-group">
      <div class="publication-year-heading">
        <h3>${escapeHtml(year)}</h3>
        <span>${citations.length} ${citations.length===1?"публикация":"публикации"}</span>
      </div>
      <ol class="publications-list">
        ${citations.map(item=>`<li>${publicationLinkHtml(item)}</li>`).join("")}
      </ol>
    </section>`).join("");
}

function initPublicationsModal(member){
  const modal=document.getElementById("publicationsModal");
  const openButton=document.getElementById("openPublicationsButton");
  const closeButton=document.getElementById("closePublicationsModal");
  const title=document.getElementById("publicationsModalTitle");
  const content=document.getElementById("publicationsModalContent");
  if(!modal||!openButton||!closeButton||!title||!content) return;

  closeButton.innerHTML=iconSvg("close","control-icon");

  const items=publicationItems(member);
  title.textContent=`Списък на публикациите – ${member.name}`;
  content.innerHTML=items.length
    ? groupedPublications(items)
    : `<div class="publications-empty">
        <span class="card-icon">${iconSvg("book")}</span>
        <h3>Списъкът с публикации предстои да бъде добавен</h3>
        <p>Пълната библиографска справка ще бъде публикувана тук.</p>
      </div>`;

  let previousFocus=null;

  function openModal(){
    previousFocus=document.activeElement;
    modal.hidden=false;
    modal.setAttribute("aria-hidden","false");
    document.body.classList.add("profile-modal-open");
    requestAnimationFrame(()=>modal.classList.add("open"));
    closeButton.focus();
  }

  function closeModal(){
    modal.classList.remove("open");
    document.body.classList.remove("profile-modal-open");
    setTimeout(()=>{
      modal.hidden=true;
      modal.setAttribute("aria-hidden","true");
      previousFocus?.focus?.();
    },180);
  }

  openButton.addEventListener("click",openModal);
  closeButton.addEventListener("click",closeModal);
  modal.addEventListener("click",event=>{
    if(event.target===modal) closeModal();
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&!modal.hidden) closeModal();
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  const data=getData();
  const slug=new URLSearchParams(location.search).get("member");
  const member=(data.team||[]).find(item=>item.slug===slug);
  const page=document.getElementById("profilePage");
  const returnUrl="about.html#team";

  if(!member){
    setPageMeta({title:"Профилът не е намерен",missing:true});
    page.innerHTML=`<section class="section"><div class="container"><div class="card empty-state">
      <h1>Профилът не е намерен</h1>
      <p>Избраният член на екипа не съществува или е премахнат.</p>
      <a class="btn btn-primary" href="${escapeHtml(returnUrl)}">Обратно към екипа</a>
    </div></div></section>`;
    return;
  }

  setPageMeta({title:`${member.name} | Портфолио`,description:member.shortBio,image:member.image,param:"member",value:member.slug});
  page.innerHTML=`
    <section class="profile-hero">
      <div class="container">
        <a class="profile-back" href="${escapeHtml(returnUrl)}">← Обратно към екипа</a>
        <div class="profile-hero-grid">
          <div class="profile-image-card">
            <img src="${escapeHtml(member.image)}" alt="${escapeHtml(member.name)}">
          </div>
          <div class="profile-intro">
            <span class="eyebrow">Професионално портфолио</span>
            <h1>${escapeHtml(member.name)}</h1>
            <p class="profile-role">${escapeHtml(member.role).replace(/\n/g,"<br>")}</p>
            <p>${escapeHtml(member.shortBio)}</p>
            ${member.email?`<a class="btn btn-primary" href="mailto:${escapeHtml(member.email)}">Контакт</a>`:""}
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container profile-content-grid">
        <article class="card profile-section profile-section-wide">
          <span class="kicker">Представяне</span>
          <h2>Биография</h2>
          <div class="profile-copy">${profileParagraphs(member.biography)}</div>
        </article>
        <article class="card profile-section">
          <span class="kicker">Компетентности</span>
          <h2>Области на експертиза</h2>
          ${profileList(member.expertise)}
        </article>
        <article class="card profile-section">
          <span class="kicker">Професионален път</span>
          <h2>Опит</h2>
          <div class="profile-copy">${profileParagraphs(member.experience)}</div>
        </article>
        <article class="card profile-section">
          <span class="kicker">Практика</span>
          <h2>Проекти</h2>
          <div class="profile-copy">${profileParagraphs(member.projects)}</div>
        </article>
        <article class="card profile-section profile-publications-section">
          <span class="kicker">Научна дейност</span>
          <h2>Публикации</h2>
          <div class="profile-copy">${profileParagraphs(member.publications)}</div>
          <button class="btn btn-primary publications-button" type="button" id="openPublicationsButton">
            Списък на публикациите
          </button>
        </article>
      </div>
    </section>`;

  initPublicationsModal(member);
  hydrateIcons(document);
});
