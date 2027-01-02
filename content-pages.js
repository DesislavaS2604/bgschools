function revealHashTarget(){
  const hash=decodeURIComponent(location.hash.replace(/^#/,""));
  if(!hash) return;
  requestAnimationFrame(()=>{
    const target=document.getElementById(hash);
    if(!target) return;
    target.classList.add("highlight-target");
    target.scrollIntoView({behavior:"smooth",block:"center"});
    setTimeout(()=>target.classList.remove("highlight-target"),2600);
  });
}

function compactPageNumbers(current,total){
  if(total<=7) return Array.from({length:total},(_,index)=>index+1);
  const pages=new Set([1,total,current-2,current-1,current,current+1,current+2]);
  const sorted=[...pages].filter(page=>page>=1&&page<=total).sort((a,b)=>a-b);
  const result=[];
  sorted.forEach((page,index)=>{
    if(index&&page-sorted[index-1]>1) result.push("ellipsis");
    result.push(page);
  });
  return result;
}


const RESOURCE_PREVIEWS={
  "uch-edno":{
    mode:"slides",
    slides:Array.from({length:16},(_,index)=>`assets/previews/resources/uch-edno/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Edin_edna_edno.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-balgarche":{
    mode:"slides",
    slides:Array.from({length:14},(_,index)=>`assets/previews/resources/uch-balgarche/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Az_sam_balgarche.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-praznici":{
    mode:"slides",
    slides:Array.from({length:15},(_,index)=>`assets/previews/resources/uch-praznici/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Balgarski_praznici.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-shevica":{
    mode:"slides",
    slides:Array.from({length:13},(_,index)=>`assets/previews/resources/uch-shevica/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Taynite_na_shevicata.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-gatanki":{
    mode:"slides",
    slides:Array.from({length:15},(_,index)=>`assets/previews/resources/uch-gatanki/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Gatanki.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-banica":{
    mode:"slides",
    slides:Array.from({length:15},(_,index)=>`assets/previews/resources/uch-banica/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Banicata.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-petar":{
    mode:"slides",
    slides:Array.from({length:13},(_,index)=>`assets/previews/resources/uch-petar/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Hitar_Petar.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-planini":{
    mode:"slides",
    slides:Array.from({length:16},(_,index)=>`assets/previews/resources/uch-planini/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Planinite.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-reki":{
    mode:"slides",
    slides:Array.from({length:16},(_,index)=>`assets/previews/resources/uch-reki/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Rekite.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-gradove":{
    mode:"slides",
    slides:Array.from({length:15},(_,index)=>`assets/previews/resources/uch-gradove/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Gradovete.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-zhivotni":{
    mode:"slides",
    slides:Array.from({length:14},(_,index)=>`assets/previews/resources/uch-zhivotni/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Divata_Balgaria.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-traki":{
    mode:"slides",
    slides:Array.from({length:15},(_,index)=>`assets/previews/resources/uch-traki/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Trakite.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-kukeri":{
    mode:"slides",
    slides:Array.from({length:13},(_,index)=>`assets/previews/resources/uch-kukeri/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Kukerite.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-horo":{
    mode:"slides",
    slides:Array.from({length:13},(_,index)=>`assets/previews/resources/uch-horo/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Ritamat_na_horoto.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-vremena":{
    mode:"slides",
    slides:Array.from({length:16},(_,index)=>`assets/previews/resources/uch-vremena/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Vchera_dnes_utre.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-unesco":{
    mode:"slides",
    slides:Array.from({length:15},(_,index)=>`assets/previews/resources/uch-unesco/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_UNESCO.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-bashtina":{
    mode:"slides",
    slides:Array.from({length:15},(_,index)=>`assets/previews/resources/uch-bashtina/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Bashtinata_kashta.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-levski":{
    mode:"slides",
    slides:Array.from({length:14},(_,index)=>`assets/previews/resources/uch-levski/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Levski.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-stolici":{
    mode:"slides",
    slides:Array.from({length:13},(_,index)=>`assets/previews/resources/uch-stolici/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Stolicite.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-sledi":{
    mode:"slides",
    slides:Array.from({length:14},(_,index)=>`assets/previews/resources/uch-sledi/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_Balgarski_sledi.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "uch-mai24":{
    mode:"slides",
    slides:Array.from({length:15},(_,index)=>`assets/previews/resources/uch-mai24/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Uchenici_24_mai.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "res-balgarche":{
    mode:"document",
    pages:4,
    source:"assets/resources/Az_sam_balgarche.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Az_sam_balgarche.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-petar":{
    mode:"document",
    pages:4,
    source:"assets/resources/Hitar_Petar_teatar.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Hitar_Petar_teatar.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-bashtina":{
    mode:"document",
    pages:4,
    source:"assets/resources/Da_se_zavarnesh.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Da_se_zavarnesh.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-vremena":{
    mode:"document",
    pages:4,
    source:"assets/resources/Vchera_dnes_utre.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Vchera_dnes_utre.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-razgovor":{
    mode:"document",
    pages:5,
    source:"assets/resources/Da_pogovorim_karti.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Da_pogovorim_karti.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-levski":{
    mode:"document",
    pages:4,
    source:"assets/resources/Po_stapkite_na_Levski.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Po_stapkite_na_Levski.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-traki":{
    mode:"document",
    pages:4,
    source:"assets/resources/Trakite.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Trakite.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-gradove":{
    mode:"document",
    pages:4,
    source:"assets/resources/Gradovete_na_Balgaria.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Gradovete_na_Balgaria.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-zhivotni":{
    mode:"document",
    pages:4,
    source:"assets/resources/Divata_Balgaria.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Divata_Balgaria.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-shevici":{
    mode:"document",
    pages:4,
    source:"assets/resources/Taynite_na_shevicata.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Taynite_na_shevicata.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-horo":{
    mode:"document",
    pages:4,
    source:"assets/resources/Ritamat_na_horoto.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Ritamat_na_horoto.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-gatanki":{
    mode:"document",
    pages:4,
    source:"assets/resources/Gatanki_i_skoropogovorki.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Gatanki_i_skoropogovorki.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-bingo":{
    mode:"document",
    pages:9,
    source:"assets/resources/Balgarsko_bingo.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Balgarsko_bingo.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-kukeri":{
    mode:"document",
    pages:5,
    source:"assets/resources/Kukerite_idvat.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Kukerite_idvat.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-unesco":{
    mode:"document",
    pages:5,
    source:"assets/resources/Sakrovishtata_na_Balgaria_v_UNESCO.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Sakrovishtata_na_Balgaria_v_UNESCO.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-kolelo":{
    mode:"document",
    pages:5,
    source:"assets/resources/Kolelo_na_praznicite.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Kolelo_na_praznicite.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "r4":{
    mode:"document",
    pages:5,
    source:"assets/resources/Lyubopitno_za_24_mai.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Lyubopitno_za_24_mai.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-sledi":{
    mode:"document",
    pages:5,
    source:"assets/resources/Balgarski_sledi_po_sveta.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Balgarski_sledi_po_sveta.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-viktorina":{
    mode:"slides",
    slides:Array.from({length:28},(_,index)=>`assets/previews/resources/res-viktorina/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Vyarno_li_e_viktorina.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "res-planini":{
    mode:"document",
    pages:5,
    source:"assets/resources/Planinite_na_Balgaria.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Planinite_na_Balgaria.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-reki":{
    mode:"document",
    pages:5,
    source:"assets/resources/Rekite_na_Balgaria.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Rekite_na_Balgaria.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-igra":{
    mode:"document",
    pages:5,
    source:"assets/resources/Golyamoto_pateshestvie_nastolna_igra.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Golyamoto_pateshestvie_nastolna_igra.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-kosmos":{
    mode:"slides",
    slides:Array.from({length:22},(_,index)=>`assets/previews/resources/res-kosmos/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Balgaria_ot_kosmosa.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  "res-stolici":{
    mode:"document",
    pages:5,
    source:"assets/resources/Stolicite_na_Balgaria.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Stolicite_na_Balgaria.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-vreme":{
    mode:"document",
    pages:9,
    source:"assets/resources/Podredi_vremeto_karti.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Podredi_vremeto_karti.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-rod":{
    mode:"document",
    pages:5,
    source:"assets/resources/Edin_edna_edno.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Edin_edna_edno.pdf",
    downloadLabel:"Изтегли PDF"
  },
  "res-chetene":{
    mode:"document",
    pages:7,
    source:"assets/resources/Cheta_i_razbiram.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Cheta_i_razbiram.pdf",
    downloadLabel:"Изтегли PDF"
  },
  /* r3 се отваря в igri.html */
  r1:{
    mode:"document",
    pages:8,
    source:"assets/resources/Raboten_list_Bulgaria_na_kartata_na_Evropa.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"assets/resources/Raboten_list_Bulgaria_na_kartata_na_Evropa.docx",
    downloadLabel:"Изтегли DOCX"
  },
  r2:{
    mode:"slides",
    slides:Array.from({length:21},(_,index)=>`assets/previews/resources/r2/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Balgarski_tradicii_i_praznici_interaktivna_prezentacia.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  r5:{
    mode:"slides",
    slides:Array.from({length:18},(_,index)=>`assets/previews/resources/r5/slide-${String(index+1).padStart(2,"0")}.jpg`),
    download:"assets/resources/Interaktiven_urok_Balgarski_vazrozhdentsi.pptx",
    downloadLabel:"Изтегли PPTX"
  },
  r6:{
    mode:"document",
    pages:21,
    source:"assets/resources/I_Learn_Bulgarian_Book_2_preview_first20.pdf#toolbar=0&navpanes=0&scrollbar=1",
    download:"https://www.amazon.com/dp/B0HNTNFVZF",
    downloadLabel:"Купи от Amazon",
    downloadMode:"external"
  }
};

document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  const page=document.body.dataset.page;
  const data=getData();

  if(page==="news"){
    const PAGE_SIZE=6;
    const featured=document.getElementById("newsFeatured");
    const recentSection=document.getElementById("newsRecentSection");
    const recentGrid=document.getElementById("newsRecentGrid");
    const allSection=document.getElementById("allNewsSection");
    const allGrid=document.getElementById("newsAllGrid");
    const search=document.getElementById("newsSearch");
    const count=document.getElementById("newsCount");
    const pagination=document.getElementById("newsPagination");
    const params=new URLSearchParams(location.search);
    const showAll=params.get("view")==="all";
    let currentPage=Math.max(1,Number(params.get("page"))||1);

    const sortedNews=sortNewsNewest(data.news||[]);
    const latest=sortedNews[0]||null;

    function newsCard(item){
      return `
        <a class="card news-card news-card-link anchor-card" id="news-${escapeHtml(item.id)}" href="${escapeHtml(buildDetailUrl("news-detail.html","news",item.id,`news-${item.id}`))}">
          <img src="${escapeHtml(item.image||"")}" alt="${escapeHtml(item.title)}">
          <div class="news-body">
            <div class="meta">
              <span class="tag">${escapeHtml(item.category||"Новини")}</span>
              <span>${escapeHtml(item.date||"")}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.summary||"")}</p>
            <span class="card-link">Прочети новината →</span>
          </div>
        </a>`;
    }

    function setNewsPageInAddress(pageNumber){
      const currentFile=location.pathname.split("/").pop()||"news.html";
      const url=new URL(location.href);
      url.searchParams.set("view","all");
      if(pageNumber<=1) url.searchParams.delete("page");
      else url.searchParams.set("page",String(pageNumber));
      history.replaceState(null,"",`${currentFile}${url.search}${url.hash}`);
    }

    function renderNewsPagination(totalPages){
      if(totalPages<=1){
        pagination.innerHTML="";
        return;
      }

      const pageItems=compactPageNumbers(currentPage,totalPages);
      pagination.innerHTML=`
        <button class="pagination-button pagination-direction" data-news-page="${currentPage-1}" ${currentPage===1?"disabled":""}>← Назад</button>
        <div class="pagination-pages">
          ${pageItems.map(item=>item==="ellipsis"
            ? `<span class="pagination-ellipsis" aria-hidden="true">…</span>`
            : `<button class="pagination-button ${item===currentPage?"active":""}" data-news-page="${item}" ${item===currentPage?'aria-current="page"':""}>${item}</button>`
          ).join("")}
        </div>
        <button class="pagination-button pagination-direction" data-news-page="${currentPage+1}" ${currentPage===totalPages?"disabled":""}>Напред →</button>`;
    }

    if(latest){
      featured.id=`news-${latest.id}`;
      featured.classList.add("anchor-card");
      featured.innerHTML=`
        <a class="news-lead" href="${escapeHtml(buildDetailUrl("news-detail.html","news",latest.id,`news-${latest.id}`))}">
          <img src="${escapeHtml(latest.image||"")}" alt="">
          <div>
            <div class="meta"><span class="tag">Най-нова новина</span><span>${escapeHtml(latest.date||"")}</span></div>
            <h2>${escapeHtml(latest.title)}</h2>
            <p>${escapeHtml(latest.summary||"")}</p>
            <span class="card-link">Прочети новината →</span>
          </div>
        </a>`;
    }else{
      featured.hidden=true;
    }

    recentGrid.innerHTML=sortedNews.slice(1,4).length
      ? sortedNews.slice(1,4).map(newsCard).join("")
      : `<div class="card empty-state">Очаквайте още новини.</div>`;

    function renderAllNews({scrollToTop=false}={}){
      const query=(search.value||"").toLowerCase().trim();
      const filtered=sortedNews.filter(item=>
        [item.title,item.summary,item.category,item.date].join(" ").toLowerCase().includes(query)
      );

      const totalPages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));
      currentPage=Math.min(Math.max(1,currentPage),totalPages);
      const startIndex=(currentPage-1)*PAGE_SIZE;
      const pageItems=filtered.slice(startIndex,startIndex+PAGE_SIZE);

      count.textContent=filtered.length
        ? `${filtered.length} ${filtered.length===1?"новина":"новини"} · Страница ${currentPage} от ${totalPages}`
        : "0 новини";

      setNewsPageInAddress(currentPage);

      allGrid.innerHTML=pageItems.length
        ? pageItems.map(newsCard).join("")
        : `<div class="card empty-state">Няма намерени новини.</div>`;

      renderNewsPagination(filtered.length?totalPages:0);

      if(scrollToTop){
        document.querySelector(".news-filter-bar")?.scrollIntoView({behavior:"smooth",block:"start"});
      }
    }

    if(showAll){
      recentSection.classList.add("hidden");
      allSection.classList.remove("hidden");
      renderAllNews();

      search.addEventListener("input",()=>{
        currentPage=1;
        renderAllNews();
      });

      pagination.addEventListener("click",event=>{
        const button=event.target.closest("[data-news-page]");
        if(!button||button.disabled) return;
        currentPage=Number(button.dataset.newsPage)||1;
        renderAllNews({scrollToTop:true});
      });
    }else{
      recentSection.classList.remove("hidden");
      allSection.classList.add("hidden");
    }

    revealHashTarget();
  }

  if(page==="resources"){
    const grid=document.getElementById("resourceGrid");
    const bar=document.getElementById("resourceFilters");
    const audienceTabs=document.getElementById("resourceAudienceTabs");
    const subjectLabel=document.getElementById("resourceSubjectLabel");
    const subjectPanel=document.getElementById("resourceSubjectPanel");
    const resourceParams=new URLSearchParams(location.search);
    const requestedCategory=resourceParams.get("category")||"Всички";
    const requestedAudience=resourceParams.get("audience")||"teachers";
    let activeCategory=requestedCategory==="Събития"?"Любопитно":requestedCategory;
    let activeAudience=RESOURCE_AUDIENCES.some(item=>item.id===requestedAudience)?requestedAudience:"teachers";
    const requestedGrade=resourceParams.get("grade");
    let activeGrade=RESOURCE_GRADES.some(item=>item.id===requestedGrade)?requestedGrade:"";
    const preferredCategories=[...RESOURCE_SUBJECTS];
    const extraCategories=[...new Set((data.resources||[])
      .map(item=>item.category)
      .filter(category=>category&&category!=="Събития"&&!preferredCategories.includes(category)))];
    const categories=[...preferredCategories,...extraCategories];

    if(!categories.includes(activeCategory)) activeCategory="Всички";

    function renderAudienceTabs(){
      audienceTabs.innerHTML=RESOURCE_AUDIENCES.map(item=>`
        <button class="resource-audience-tab ${item.id===activeAudience?"active":""}" type="button" data-audience="${escapeHtml(item.id)}">
          <span class="resource-audience-icon">${iconSvg(item.icon)}</span>
          <span><strong>${escapeHtml(resourceAudienceLabel(item.id))}</strong><small>${item.id==="teachers"?"Методически и готови материали":item.id==="students"?"Презентации по класове":item.id==="games"?"Играй онлайн или отпечатай":"Игрово и визуално учене"}</small></span>
        </button>`).join("");
    }

    function syncSubjectPanel(){
      if(subjectPanel) subjectPanel.hidden=activeAudience!=="teachers"&&activeAudience!=="students";
      if(activeAudience!=="teachers") activeCategory="Всички";
      if(activeAudience!=="students") activeGrade="";
    }

    function renderCategories(){
      const showSubjects=activeAudience==="teachers";
      if(activeAudience==="students"){
        bar.innerHTML=["",...RESOURCE_GRADES.map(item=>item.id)].map(grade=>`
        <button class="filter-btn ${grade===activeGrade?"active":""}" aria-pressed="${grade===activeGrade}" data-grade="${grade}">${escapeHtml(grade?resourceGradeLabel(grade):resourceCategoryLabel("Всички"))}</button>
      `).join("");
        if(subjectLabel) subjectLabel.textContent=`${resourceAudienceLabel("students")} · ${activeGrade?resourceGradeLabel(activeGrade):resourceCategoryLabel("Всички")}`;
        return;
      }
      bar.innerHTML=showSubjects?categories.map(category=>`
        <button class="filter-btn ${category===activeCategory?"active":""}" data-cat="${escapeHtml(category)}">${escapeHtml(resourceCategoryLabel(category))}</button>
      `).join(""):"";
      if(subjectLabel) subjectLabel.textContent=showSubjects
        ? `${resourceAudienceLabel(activeAudience)} · ${resourceCategoryLabel(activeCategory)}`
        : `${resourceAudienceLabel(activeAudience)} · ${activeAudience==="games"?"Всички игри":"Всички материали"}`;
    }

    function updateUrl(){
      const currentFile=location.pathname.split("/").pop()||"resources.html";
      const params=new URLSearchParams();
      params.set("audience",activeAudience);
      if(activeCategory!=="Всички") params.set("category",activeCategory);
      if(activeGrade) params.set("grade",activeGrade);
      history.replaceState(null,"",`${currentFile}?${params.toString()}`);
    }

    function render(){
      syncSubjectPanel();
      if(activeAudience==="students"&&!(data.resources||[]).some(item=>resourceMatchesAudience(item,"students")&&(!activeGrade||(item.grades||[]).includes(activeGrade)))){
        grid.innerHTML=`<div class="resource-coming-soon card"><span class="resource-coming-icon">${iconSvg("lightbulb")}</span><h3>Очаквайте скоро!</h3><p>Подготвяме презентации за тези класове.</p></div>`;
        hydrateIcons(document);
        return;
      }
      const audienceItems=(data.resources||[]).filter(item=>resourceMatchesAudience(item,activeAudience));
      /* В „Игри“ първо са игрите, които се играят направо в браузъра. */
      if(activeAudience==="games") audienceItems.sort((a,b)=>/\.html/.test(b.link||"")-/\.html/.test(a.link||""));
      /* „За ученици“ е подредено по класове, от най-малките към най-големите. */
      const gradeOrder=item=>{ const at=RESOURCE_GRADES.findIndex(grade=>(item.grades||[]).includes(grade.id)); return at<0?RESOURCE_GRADES.length:at; };
      if(activeAudience==="students") audienceItems.sort((a,b)=>gradeOrder(a)-gradeOrder(b));
      const items=activeGrade
        ? audienceItems.filter(item=>(item.grades||[]).includes(activeGrade))
        : activeCategory==="Всички"
        ? audienceItems
        : audienceItems.filter(item=>item.category===activeCategory);

      grid.innerHTML=items.length?items.map(item=>{
        const preview=item.ownFile?null:RESOURCE_PREVIEWS[item.id]||null;
        const direct=String(item.link||"").trim();
        const link=direct&&direct!=="#"?direct:`#resource-${encodeURIComponent(item.id)}`;
        const downloadLink=String(item.downloadLink||"").trim();
        const secondaryLink=String(item.secondaryLink||downloadLink||preview?.download||"").trim();
        const external=/^https?:\/\//i.test(link);
        const image=String(item.image||"").trim();
        const linkLower=String(link).toLowerCase();
        const downloadablePrimary=/\.(?:pptx|docx|zip)(?:$|[?#])/i.test(linkLower);
        const hasPreview=Boolean(preview);
        const viewLabel=String(item.viewLabel||"").trim()||(hasPreview?"Преглед":downloadablePrimary?"Изтегли файл":"Преглед");
        const secondaryLower=secondaryLink.toLowerCase();
        const downloadLabel=String(item.secondaryLabel||item.downloadLabel||preview?.downloadLabel||"").trim()||
          (/\.pptx(?:$|[?#])/i.test(secondaryLower)?"Изтегли PPTX":
            /\.pdf(?:$|[?#])/i.test(secondaryLower)?"Изтегли PDF":"Изтегли DOCX");
        const primaryAttributes=external
          ? 'target="_blank" rel="noopener"'
          : linkLower.endsWith('.pdf')
            ? 'target="_blank" rel="noopener"'
            : downloadablePrimary
              ? 'download'
              : '';
        const primaryAction=hasPreview
          ? `<button class="btn btn-primary resource-action" type="button" data-resource-preview="${escapeHtml(item.id)}">${escapeHtml(viewLabel)}</button>`
          : `<a class="btn btn-primary resource-action" href="${escapeHtml(link)}" ${primaryAttributes}>${escapeHtml(viewLabel)}</a>`;
        const secondaryExternal=/^https?:\/\//i.test(secondaryLink);
        const secondaryAction=secondaryLink
          ? `<a class="btn btn-outline resource-action" href="${escapeHtml(secondaryLink)}" ${secondaryExternal?'target="_blank" rel="noopener"':'download'}>${escapeHtml(downloadLabel)}</a>`
          : '';
        return `
          <article class="card resource-card anchor-card ${image?"has-image":""}" id="resource-${escapeHtml(item.id)}">
            ${image?`<div class="resource-card-media"><img src="${escapeHtml(image)}" alt="Преглед на ${escapeHtml(item.title)}" loading="lazy"></div>`:""}
            <div class="resource-card-body">
              <div class="resource-tags"><span class="tag">${escapeHtml(resourceCategoryLabel(item.category))}</span>${activeAudience==="students"?(item.grades||[]).map(grade=>`<span class="tag resource-grade">${escapeHtml(resourceGradeLabel(grade))}</span>`).join(""):""}</div>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.description)}</p>
              <div class="meta resource-format"><span>Формат: ${escapeHtml(item.type)}</span></div>
              <div class="resource-actions">
                ${primaryAction}
                ${secondaryAction}
              </div>
            </div>
          </article>`;
      }).join(""):`<div class="card empty-state">Няма ресурси в тази категория.</div>`;
      hydrateIcons(document);
    }

    audienceTabs?.addEventListener("click",event=>{
      const button=event.target.closest("[data-audience]");
      if(!button) return;
      activeAudience=button.dataset.audience;
      activeCategory="Всички";
      activeGrade="";
      renderAudienceTabs();
      renderCategories();
      updateUrl();
      render();
    });

    bar.addEventListener("click",event=>{
      const button=event.target.closest(".filter-btn");
      if(!button) return;
      if(button.dataset.grade!==undefined){
        activeGrade=button.dataset.grade;
        renderCategories();
        bar.querySelector(".filter-btn.active")?.focus({preventScroll:true});
        updateUrl();
        render();
        return;
      }
      activeCategory=button.dataset.cat;
      bar.querySelectorAll(".filter-btn").forEach(item=>item.classList.toggle("active",item===button));
      if(subjectLabel) subjectLabel.textContent=`${resourceAudienceLabel(activeAudience)} · ${resourceCategoryLabel(activeCategory)}`;
      updateUrl();
      render();
    });


    const previewModal=document.getElementById("resourcePreviewModal");
    const previewTitle=document.getElementById("resourcePreviewTitle");
    const previewDownload=document.getElementById("resourcePreviewDownload");
    const frameWrap=document.getElementById("resourcePreviewFrameWrap");
    const previewFrame=document.getElementById("resourcePreviewFrame");
    const slider=document.getElementById("resourcePreviewSlider");
    const previewImage=document.getElementById("resourcePreviewImage");
    const previewCaption=document.getElementById("resourcePreviewCaption");
    const previewHtml=document.getElementById("resourcePreviewHtml");
    const previewPrev=document.getElementById("resourcePreviewPrev");
    const previewNext=document.getElementById("resourcePreviewNext");
    const previewClose=document.getElementById("resourcePreviewClose");
    let previewSlides=[];
    let previewIndex=0;

    function closePreview(){
      if(!previewModal||previewModal.hidden) return;
      previewModal.classList.remove("is-open");
      document.body.classList.remove("resource-preview-open");
      window.setTimeout(()=>{
        previewModal.hidden=true;
        previewFrame.src="about:blank";
        if(previewHtml){ previewHtml.hidden=true; previewHtml.innerHTML=""; }
        previewSlides=[];
        previewIndex=0;
      },180);
    }

    let previewUnit="Слайд";
    function updateSlidePreview(){
      if(!previewSlides.length) return;
      previewImage.src=previewSlides[previewIndex];
      previewCaption.textContent=`${previewUnit} ${previewIndex+1} от ${previewSlides.length}`;
      previewPrev.disabled=previewIndex===0;
      previewNext.disabled=previewIndex===previewSlides.length-1;
    }

    function openPreview(resourceId){
      const resource=(data.resources||[]).find(item=>item.id===resourceId);
      const preview=RESOURCE_PREVIEWS[resourceId];
      if(!resource||!preview||!previewModal) return;
      previewTitle.textContent=resource.title;
      const previewAction=preview.download||resource.secondaryLink||resource.downloadLink||resource.link||"#";
      const previewActionExternal=preview.downloadMode==="external"||/^https?:\/\//i.test(previewAction);
      previewDownload.href=previewAction||"#";
      previewDownload.textContent=preview.downloadLabel||"Изтегли файла";
      previewDownload.hidden=!preview.download&&!resource.secondaryLink&&!resource.downloadLink;
      if(previewActionExternal){
        previewDownload.removeAttribute("download");
        previewDownload.setAttribute("target","_blank");
        previewDownload.setAttribute("rel","noopener");
      }else{
        previewDownload.setAttribute("download","");
        previewDownload.removeAttribute("target");
        previewDownload.removeAttribute("rel");
      }
      frameWrap.hidden=true;
      slider.hidden=true;
      if(previewHtml) previewHtml.hidden=true;
      /* Телефоните не показват PDF в прозорец, затова там страниците са картинки. */
      const asPages=preview.mode==="document"&&preview.pages&&!navigator.pdfViewerEnabled;
      previewUnit=preview.mode==="document"?"Страница":"Слайд";
      if(asPages){
        slider.hidden=false;
        previewSlides=Array.from({length:preview.pages},(_,index)=>`assets/previews/resources/${resourceId}/slide-${String(index+1).padStart(2,"0")}.jpg`);
        previewIndex=0;
        updateSlidePreview();
      }else if(preview.mode==="document"){
        frameWrap.hidden=false;
        previewFrame.src=preview.source;
      }else if(preview.mode==="slides"){
        slider.hidden=false;
        previewSlides=[...(preview.slides||[])];
        previewIndex=0;
        updateSlidePreview();
      }else if(preview.mode==="alphabet"&&previewHtml){
        previewHtml.hidden=false;
        const letters="А Б В Г Д Е Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ь Ю Я".split(" ");
        previewHtml.innerHTML=`
          <div class="alphabet-preview">
            <div class="alphabet-preview-intro">
              <span class="tag">За най-малките</span>
              <h3>Българската азбука</h3>
              <p>Докосни буквите, произнеси ги на глас и открий любимите си.</p>
            </div>
            <div class="alphabet-grid">${letters.map(letter=>`<button type="button" class="alphabet-letter" aria-label="Буква ${letter}">${letter}</button>`).join("")}</div>
            <div class="alphabet-activities">
              <div><strong>1. Кажи</strong><span>Избери буква и я произнеси.</span></div>
              <div><strong>2. Намери</strong><span>Назови дума, която започва с нея.</span></div>
              <div><strong>3. Напиши</strong><span>Опитай да я изпишеш на лист.</span></div>
            </div>
          </div>`;
        previewHtml.querySelectorAll(".alphabet-letter").forEach(button=>button.addEventListener("click",()=>{
          previewHtml.querySelectorAll(".alphabet-letter").forEach(item=>item.classList.remove("active"));
          button.classList.add("active");
        }));
      }
      previewModal.hidden=false;
      document.body.classList.add("resource-preview-open");
      requestAnimationFrame(()=>previewModal.classList.add("is-open"));
    }

    grid.addEventListener("click",event=>{
      const trigger=event.target.closest("[data-resource-preview]");
      if(!trigger) return;
      openPreview(trigger.dataset.resourcePreview);
    });

    previewPrev?.addEventListener("click",()=>{
      if(previewIndex>0){
        previewIndex-=1;
        updateSlidePreview();
      }
    });
    previewNext?.addEventListener("click",()=>{
      if(previewIndex<previewSlides.length-1){
        previewIndex+=1;
        updateSlidePreview();
      }
    });
    previewClose?.addEventListener("click",closePreview);
    previewModal?.addEventListener("click",event=>{
      if(event.target===previewModal) closePreview();
    });
    document.addEventListener("keydown",event=>{
      if(previewModal?.hidden) return;
      if(event.key==="Escape") closePreview();
      if(event.key==="ArrowLeft"&&previewSlides.length&&previewIndex>0){
        previewIndex-=1;
        updateSlidePreview();
      }
      if(event.key==="ArrowRight"&&previewSlides.length&&previewIndex<previewSlides.length-1){
        previewIndex+=1;
        updateSlidePreview();
      }
    });

    renderAudienceTabs();
    renderCategories();
    render();
    revealHashTarget();
  }

  if(page==="projects"){
    const PAGE_SIZE=5;
    const grid=document.getElementById("projectGrid");
    const search=document.getElementById("projectSearch");
    const count=document.getElementById("projectCount");
    const pagination=document.getElementById("projectPagination");
    const scopeTabs=document.getElementById("projectScopeTabs");
    const scopeKicker=document.getElementById("projectScopeKicker");
    const scopeTitle=document.getElementById("projectScopeTitle");
    const scopeText=document.getElementById("projectScopeText");
    const queryParameters=new URLSearchParams(location.search);
    const allowedScopes=["ours","shared","all"];
    let activeScope=allowedScopes.includes(queryParameters.get("scope"))
      ? queryParameters.get("scope")
      : "ours";
    let currentPage=Math.max(1,Number(queryParameters.get("page"))||1);

    const scopeContent={
      ours:{
        kicker:"Нашият опит",
        title:"Нашите реализирани проекти",
        text:"Проекти, разработени и реализирани от екипа на платформата заедно с партньорски български училища и организации."
      },
      shared:{
        kicker:"Вашият споделен опит",
        title:"Проекти на българските училища в чужбина",
        text:"Тук представяме проекти, дейности и добри практики, споделени от учители, училища и български общности по света."
      },
      all:{
        kicker:"Общ образователен опит",
        title:"Всички реализирани проекти",
        text:"Обединена хронология на проектите на екипа и споделените инициативи на българските училища в чужбина."
      }
    };

    function projectUrl(item){
      if(item.slug) return buildDetailUrl("project-detail.html","project",item.slug,`project-${item.slug}`);
      return item.link||"#";
    }

    function projectVisual(item){
      if(item.image){
        const logoClass=item.visual==="digital-bag"?" project-logo-image":"";
        return `<img class="${logoClass.trim()}" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}">`;
      }
      return `<div class="project-card-placeholder">
        <span class="project-placeholder-icon">${iconSvg("backpack")}</span>
        <strong>Дигитална раница</strong>
        <small>Моята България</small>
      </div>`;
    }

    function projectType(item){
      return item.experienceType==="shared"?"shared":"ours";
    }

    function typeLabel(item){
      return projectType(item)==="shared"?"Вашият споделен опит":"Нашият опит";
    }

    function syncScopeView(){
      const content=scopeContent[activeScope];
      scopeKicker.textContent=content.kicker;
      scopeTitle.textContent=content.title;
      scopeText.textContent=content.text;
      scopeTabs.querySelectorAll("[data-scope]").forEach(link=>{
        const active=link.dataset.scope===activeScope;
        link.classList.toggle("active",active);
        if(active) link.setAttribute("aria-current","page");
        else link.removeAttribute("aria-current");
      });
    }

    function setAddress(pageNumber){
      const currentFile=location.pathname.split("/").pop()||"projects.html";
      const url=new URL(location.href);
      url.searchParams.set("scope",activeScope);
      if(pageNumber<=1) url.searchParams.delete("page");
      else url.searchParams.set("page",String(pageNumber));
      history.replaceState(null,"",`${currentFile}${url.search}${url.hash}`);
    }

    function renderPagination(totalPages){
      if(totalPages<=1){
        pagination.innerHTML="";
        return;
      }

      const pageItems=compactPageNumbers(currentPage,totalPages);
      pagination.innerHTML=`
        <button class="pagination-button pagination-direction" data-page="${currentPage-1}" ${currentPage===1?"disabled":""} aria-label="Предишна страница">← Назад</button>
        <div class="pagination-pages">
          ${pageItems.map(item=>item==="ellipsis"
            ? `<span class="pagination-ellipsis" aria-hidden="true">…</span>`
            : `<button class="pagination-button ${item===currentPage?"active":""}" data-page="${item}" ${item===currentPage?'aria-current="page"':""}>${item}</button>`
          ).join("")}
        </div>
        <button class="pagination-button pagination-direction" data-page="${currentPage+1}" ${currentPage===totalPages?"disabled":""} aria-label="Следваща страница">Напред →</button>`;
    }

    function emptyState(){
      if(activeScope==="shared"){
        return `<div class="card project-shared-empty">
          <div class="project-shared-empty-icon">${iconSvg("handshake")}</div>
          <div>
            <span class="kicker">Вашият споделен опит</span>
            <h3>Споделете проект на Вашето училище</h3>
            <p>Когато бъдат добавени проекти на български училища и общности, те ще се появят тук с описание, снимки и ресурси.</p>
            <a class="btn btn-primary" href="contacts.html#contact-form">Свържете се с нас</a>
          </div>
        </div>`;
      }
      return `<div class="card empty-state">Няма намерени проекти.</div>`;
    }

    function render({scrollToTop=false}={}){
      syncScopeView();
      const query=(search.value||"").toLowerCase().trim();
      const filtered=sortProjectsNewest(data.projects||[])
        .filter(item=>activeScope==="all"||projectType(item)===activeScope)
        .filter(item=>[
          item.title,item.subtitle,item.summary,item.country,item.period,item.year
        ].join(" ").toLowerCase().includes(query));

      const totalPages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));
      currentPage=Math.min(Math.max(1,currentPage),totalPages);
      const startIndex=(currentPage-1)*PAGE_SIZE;
      const pageItems=filtered.slice(startIndex,startIndex+PAGE_SIZE);

      count.textContent=filtered.length
        ? `${filtered.length} ${filtered.length===1?"проект":"проекта"} · Страница ${currentPage} от ${totalPages}`
        : "0 проекта";

      setAddress(currentPage);

      grid.innerHTML=pageItems.length?pageItems.map((item,index)=>`
        <article class="project-timeline-item ${index%2?"project-timeline-item-reverse":""}" id="project-${escapeHtml(item.slug||item.id)}">
          <div class="project-year-column">
            <span class="project-year">${escapeHtml(item.year||item.period||"")}</span>
            <span class="project-timeline-dot" aria-hidden="true"></span>
          </div>
          <a class="project-timeline-card" href="${escapeHtml(projectUrl(item))}">
            <div class="project-timeline-image">${projectVisual(item)}</div>
            <div class="project-timeline-body">
              <div class="meta">
                <span class="tag">${escapeHtml(item.country||"Проект")}</span>
                <span class="tag project-type-tag ${projectType(item)}">${escapeHtml(typeLabel(item))}</span>
                <span>${escapeHtml(item.period||"")}</span>
              </div>
              <h2>${escapeHtml(item.title)}</h2>
              ${item.subtitle?`<p class="project-subtitle">${escapeHtml(item.subtitle)}</p>`:""}
              <p>${escapeHtml(item.summary||"")}</p>
              <span class="project-open-link">Разгледай проекта <span>→</span></span>
            </div>
          </a>
        </article>`).join(""):emptyState();

      renderPagination(filtered.length?totalPages:0);

      if(scrollToTop){
        document.querySelector(".project-scope-tabs")?.scrollIntoView({behavior:"smooth",block:"start"});
      }
    }

    scopeTabs.addEventListener("click",event=>{
      const link=event.target.closest("[data-scope]");
      if(!link) return;
      event.preventDefault();
      activeScope=link.dataset.scope;
      currentPage=1;
      search.value="";
      render({scrollToTop:true});
    });

    search.addEventListener("input",()=>{
      currentPage=1;
      render();
    });

    pagination.addEventListener("click",event=>{
      const button=event.target.closest("[data-page]");
      if(!button||button.disabled) return;
      currentPage=Number(button.dataset.page)||1;
      render({scrollToTop:true});
    });

    render();
    revealHashTarget();
  }

  if(page==="partners"){
    const grid=document.getElementById("partnerGrid");
    const search=document.getElementById("partnerSearch");
    const partnerParams=new URLSearchParams(location.search);
    const requestedCountry=partnerParams.get("country")||"";
    if(requestedCountry) search.value=requestedCountry;

    function render(){
      const query=(search.value||"").toLowerCase().trim();
      const items=(data.partners||[]).filter(item=>
        [item.name,item.city,item.country,item.description].join(" ").toLowerCase().includes(query)
      );

      grid.innerHTML=items.length?items.map(item=>`
        <article class="card school-card">
          <div class="school-logo">${iconSvg("school")}</div>
          <div>
            <span class="tag">${escapeHtml(item.country)}</span>
            <h3>${escapeHtml(item.name)}</h3>
            <div class="meta"><span class="meta-with-icon">${iconSvg("location","meta-icon")} ${escapeHtml(item.city)}</span></div>
            <p>${escapeHtml(item.description)}</p>
            ${isRealLink(item.website)?`<a class="card-link" href="${escapeHtml(item.website)}" target="_blank" rel="noopener">Уебсайт / Facebook →</a>`:""}
          </div>
        </article>`).join(""):`<div class="card empty-state">Няма намерени партньори.</div>`;
    }

    search.addEventListener("input",render);
    render();
  }

  if(page==="products"){
    document.getElementById("productGrid").innerHTML=(data.products||[]).map(item=>{
      if(item.offerItems) return productOffer(item,data.products);
      const onSale=item.status==="sale"&&isRealLink(item.buyLink);
      const [lead,...more]=String(item.description||"").split(/\s*\n\s*/).filter(Boolean).map(text=>`<p>${escapeHtml(text)}</p>`);
      return `
      <article class="product" id="${escapeHtml(item.id)}">
        <div class="product-visual">${item.image
          ?`<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}">`
          :productCover(item)}</div>
        <div class="product-copy">
          <span class="product-status">${onSale?"В продажба":item.status==="preorder"?"Pre-order":"Очаквайте"}</span>
          <h2>${escapeHtml(item.title)}</h2>
          <p class="product-subtitle">${escapeHtml(item.subtitle||"")}</p>
          ${item.authors?`<p class="product-authors"><span>Автори:</span> <b>${escapeHtml(item.authors)}</b></p>`:""}
          ${lead||""}
          ${more.length?`<details class="product-more"><summary>Още за книгата</summary>${more.join("")}</details>`:""}
          ${onSale?`<div class="product-buy">${item.price?`<strong>${escapeHtml(item.price)}</strong>`:""}<a class="btn btn-primary" href="${escapeHtml(item.buyLink)}" target="_blank" rel="noopener">Купи</a></div>`:""}
          ${item.status==="preorder"?`<div class="product-buy"><strong>${escapeHtml(item.price||"")}</strong>${orderButton(item.id)}</div>`:""}
        </div>
      </article>`;
    }).join("")||`<div class="card empty-state">Очаквайте скоро!</div>`;
    setupPreorder(data.products||[]);
  }

  if(page==="contacts"){
    const settings=data.settings||{};
    const email=document.getElementById("contactInfoEmail");
    const phone=document.getElementById("contactInfoPhone");
    const facebook=document.getElementById("contactInfoFacebook");
    const instagram=document.getElementById("contactInfoInstagram");
    if(email){email.textContent=settings.email||"";email.href=`mailto:${settings.email||""}`;}
    const phoneRow=document.getElementById("contactPhoneRow");
    if(phoneRow) phoneRow.hidden=!settings.phone;
    if(phone&&settings.phone){phone.textContent=settings.phone;phone.href=phoneHref(settings.phone);}
    [facebook,instagram].forEach((link,index)=>{
      const url=index?settings.instagram:settings.facebook;
      if(!link) return;
      link.hidden=!isRealLink(url);
      if(isRealLink(url)){link.href=url;link.target="_blank";link.rel="noopener";}
    });
    const socialRow=document.getElementById("contactSocialRow");
    if(socialRow) socialRow.hidden=!isRealLink(settings.facebook)&&!isRealLink(settings.instagram);
    const formEmail=document.getElementById("contactFormEmail");
    if(formEmail){formEmail.textContent=settings.email;formEmail.href=`mailto:${settings.email}`;}
    /* Бутоните за сътрудничество попълват темата и отвеждат до формата. */
    document.querySelectorAll("#partnership [data-subject]").forEach(button=>button.addEventListener("click",()=>{
      document.getElementById("contactSubject").value=window.siteTranslateText?.(button.dataset.subject)||button.dataset.subject;
      document.getElementById("contact-form").scrollIntoView({behavior:"smooth",block:"center"});
      document.getElementById("contactName").focus({preventScroll:true});
    }));
    const contactStatus=document.getElementById("contactFormStatus");
    connectEmailForm(document.getElementById("contactForm"),{
      subject:"Ново съобщение от сайта",
      onSent(){
        contactStatus.textContent="Благодарим! Съобщението е изпратено.";
        contactStatus.scrollIntoView({block:"center"});
      }
    });
  }

  hydrateIcons(document);
});

/* Временна рисувана корица, докато в панела се качи истинската. */
const priceNumber=value=>Number(String(value||"").replace(",",".").replace(/[^\d.]/g,""))||0;
const euro=value=>`${Number.isInteger(value)?value:value.toFixed(2).replace(".",",")} €`;

/* Оферта: няколко книги заедно на обща цена. */
function productOffer(offer,products){
  const items=products.filter(item=>offer.offerItems.includes(item.id));
  const full=items.reduce((sum,item)=>sum+priceNumber(item.price),0);
  if(items.length!==offer.offerItems.length||items.some(item=>item.status!=="preorder")||offer.status!=="preorder") return "";
  return `
  <article class="product-offer" id="${escapeHtml(offer.id)}">
    <div class="offer-covers">${items.map(item=>item.image?`<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}">`:productCover(item)).join('<b aria-hidden="true">+</b>')}</div>
    <div class="offer-copy">
      <span class="product-status">Оферта</span>
      <h2>${escapeHtml(offer.title)}</h2>
      <p class="product-subtitle">${escapeHtml(offer.subtitle||"")}</p>
      <div class="product-buy"><strong>${escapeHtml(offer.price)}</strong>${full>priceNumber(offer.price)?`<span class="offer-old"><span>вместо</span> <s>${euro(full)}</s></span>`:""}${orderButton(offer.id)}</div>
    </div>
  </article>`;
}

/* Докато в настройките няма линк към Google форма, „Заяви“ отваря само преглед: полетата са заключени и нищо не се изпраща. */
function orderButton(id){
  const link=getData().settings.orderForm;
  return isRealLink(link)
    ?`<a class="btn btn-primary" href="${escapeHtml(link)}" target="_blank" rel="noopener">Заяви</a>`
    :`<button class="btn btn-primary" type="button" data-order="${escapeHtml(id)}">Заяви</button>`;
}

function setupPreorder(products){
  const books=products.filter(item=>item.status==="preorder"&&!item.offerItems);
  if(!books.length||isRealLink(getData().settings.orderForm)) return;
  const offers=products.filter(item=>item.status==="preorder"&&item.offerItems&&item.offerItems.every(id=>books.some(book=>book.id===id)));
  const dialog=document.createElement("dialog");
  dialog.className="order-dialog";
  dialog.setAttribute("aria-labelledby","orderTitle");
  dialog.innerHTML=`
    <form id="orderForm" method="dialog">
      <button class="order-close" type="submit" aria-label="Затвори">×</button>
      <h2 id="orderTitle">Предварителна заявка</h2>
      <p class="order-soon">Заявките още не са отворени. Очаквайте скоро!</p>
      <fieldset class="order-books"><legend>Брой книги</legend>
        ${books.map(book=>`<label><span>${escapeHtml(book.title)}</span><em>${escapeHtml(book.price)}</em><input class="form-control" type="number" inputmode="numeric" min="0" max="99" step="1" value="0" data-book="${escapeHtml(book.id)}"></label>`).join("")}
        <p class="order-discount" hidden><span>Оферта за двете помагала:</span> <b></b></p>
        <p class="order-total"><span>Общо:</span> <b></b> <small>без доставката</small></p>
      </fieldset>
      <fieldset class="order-person" disabled>
        <div class="form-group"><label for="orderName">Имена</label><input class="form-control" id="orderName"></div>
        <div class="form-group"><label for="orderAddress">Адрес за доставка</label><textarea class="form-control" id="orderAddress" rows="3" placeholder="Държава, град, пощенски код, улица и номер"></textarea></div>
        <div class="form-group"><label for="orderPhone">Телефон с код на държавата</label><input class="form-control" id="orderPhone" type="tel"></div>
        <button class="btn btn-primary" type="button">Изпрати заявката</button>
      </fieldset>
    </form>`;
  document.body.appendChild(dialog);
  const inputs=[...dialog.querySelectorAll("[data-book]")];
  const count=id=>Math.max(0,Math.floor(Number(inputs.find(input=>input.dataset.book===id)?.value)||0));
  const update=()=>{
    const full=books.reduce((sum,book)=>sum+count(book.id)*priceNumber(book.price),0);
    const discount=offers.reduce((sum,offer)=>{
      const sets=Math.min(...offer.offerItems.map(count));
      const single=offer.offerItems.reduce((total,id)=>total+priceNumber(books.find(book=>book.id===id).price),0);
      return sum+sets*Math.max(0,single-priceNumber(offer.price));
    },0);
    dialog.querySelector(".order-discount").hidden=!discount;
    dialog.querySelector(".order-discount b").textContent=`−${euro(discount)}`;
    dialog.querySelector(".order-total b").textContent=euro(full-discount);
  };
  dialog.addEventListener("input",update);
  dialog.addEventListener("click",event=>{ if(event.target===dialog) dialog.close(); });
  document.getElementById("productGrid").addEventListener("click",event=>{
    const id=event.target.closest("[data-order]")?.dataset.order;
    if(!id) return;
    const wanted=offers.find(offer=>offer.id===id)?.offerItems||[id];
    inputs.forEach(input=>{ input.value=wanted.includes(input.dataset.book)?1:0; });
    update();
    dialog.showModal();
    dialog.scrollTop=0;
  });
}

function productCover(item){
  const regions=item.cover==="regions";
  const cells=[2,3,3,1,1,4,2,2,3,3,1,4,4,2,5,5,3,1,4,6,5,5,6,1,4,6,6,5];
  return `<div class="book ${regions?"book-regions":"book-workbook"}" aria-hidden="true">
    ${regions?`<div class="book-cells">${cells.map(value=>`<i class="c${value}"></i>`).join("")}</div>`:`<div class="book-letters"><b>А</b><b>Б</b><b>В</b></div>`}
    <strong>${escapeHtml(item.title)}</strong>
  </div>`;
}
