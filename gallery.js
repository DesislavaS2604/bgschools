document.addEventListener("DOMContentLoaded",()=>{
  const events=(getData().galleryEvents||[]).filter(item=>item.images?.length);
  const grid=document.getElementById("galleryGrid");
  const lightbox=document.getElementById("siteLightbox");
  const image=document.getElementById("siteLightboxImage");
  const caption=document.getElementById("siteLightboxCaption");
  const counter=document.getElementById("siteLightboxCounter");
  const thumbs=document.getElementById("siteLightboxThumbs");
  const previousButton=document.getElementById("siteLightboxPrev");
  const nextButton=document.getElementById("siteLightboxNext");
  const closeButton=document.getElementById("siteLightboxClose");
  let images=[];
  let index=0;
  let opener=null;

  grid.innerHTML=events.length?events.map((item,position)=>`
    <button class="gallery-item" type="button" data-event="${position}">
      <span class="gallery-photo">
        ${item.images.slice(1,3).map(source=>`<img class="gallery-under" src="${escapeHtml(source)}" alt="" loading="lazy">`).join("")}
        <img class="gallery-top" src="${escapeHtml(item.images[0])}" alt="" loading="lazy">
        ${item.images.length>1?`<em>${item.images.length} снимки</em>`:""}
      </span>
      <strong>${escapeHtml(item.title)}</strong>
      <small>${escapeHtml(item.text||"")}</small>
    </button>`).join(""):`<div class="card empty-state">Очаквайте скоро!</div>`;

  previousButton.innerHTML=iconSvg("arrowLeft","control-icon");
  nextButton.innerHTML=iconSvg("arrowRight","control-icon");

  function show(next){
    index=(next+images.length)%images.length;
    image.src=images[index];
    counter.textContent=images.length>1?`${index+1} / ${images.length}`:"";
    [...thumbs.children].forEach((thumb,position)=>{
      thumb.classList.toggle("active",position===index);
      if(position===index) thumb.scrollIntoView({block:"nearest",inline:"center"});
    });
    if(images.length>1) new Image().src=images[(index+1)%images.length];
  }
  function open(event,button){
    opener=button;
    images=event.images;
    const title=button.querySelector("strong").textContent;
    caption.textContent=title;
    image.alt=title;
    const several=images.length>1;
    previousButton.hidden=nextButton.hidden=thumbs.hidden=!several;
    thumbs.innerHTML=several?images.map((source,position)=>`<button type="button" data-thumb="${position}" aria-label="Изображение ${position+1}"><img src="${escapeHtml(source)}" alt=""></button>`).join(""):"";
    lightbox.hidden=false;
    show(0);
    document.body.classList.add("lightbox-open");
    requestAnimationFrame(()=>lightbox.classList.add("open"));
    closeButton.focus();
  }
  function close(){
    lightbox.classList.remove("open");
    document.body.classList.remove("lightbox-open");
    window.setTimeout(()=>{lightbox.hidden=true;},220);
    opener?.focus();
  }

  grid.addEventListener("click",event=>{
    const button=event.target.closest("[data-event]");
    if(button) open(events[Number(button.dataset.event)],button);
  });
  thumbs.addEventListener("click",event=>{
    const button=event.target.closest("[data-thumb]");
    if(button) show(Number(button.dataset.thumb));
  });
  closeButton.addEventListener("click",close);
  previousButton.addEventListener("click",()=>show(index-1));
  nextButton.addEventListener("click",()=>show(index+1));
  image.addEventListener("click",()=>show(index+1));
  lightbox.addEventListener("click",event=>{if(event.target===lightbox) close();});
  document.addEventListener("keydown",event=>{
    if(lightbox.hidden) return;
    if(event.key==="Escape") close();
    if(event.key==="ArrowLeft") show(index-1);
    if(event.key==="ArrowRight") show(index+1);
  });
  let touchX=null;
  lightbox.addEventListener("touchstart",event=>{touchX=event.touches.length===1?event.touches[0].clientX:null;},{passive:true});
  lightbox.addEventListener("touchend",event=>{
    if(touchX===null||images.length<2||event.target.closest("#siteLightboxThumbs")) return;
    const distance=event.changedTouches[0].clientX-touchX;
    if(Math.abs(distance)>45) show(index+(distance<0?1:-1));
  });
});
