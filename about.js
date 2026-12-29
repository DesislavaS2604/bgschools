function formatTeamRole(value){
  return escapeHtml(value||"").replace(/\n/g,"<br>");
}

function renderGoalSubgoals(goal){
  const items=Array.isArray(goal.subgoals)?goal.subgoals:[];
  if(!items.length) return "";
  return `
    <div class="goal-details" aria-hidden="true">
      <div class="goal-details-inner">
        <ul class="goal-subgoals">
          ${items.map((item,index)=>`
            <li>
              <span class="goal-subgoal-arrow" aria-hidden="true">
                <span>${String(index+1).padStart(2,"0")}</span>
              </span>
              <span>${escapeHtml(item)}</span>
            </li>`).join("")}
        </ul>
      </div>
    </div>`;
}

document.addEventListener("DOMContentLoaded",()=>{
  /* Табелка към продуктите: заглавията и корицата идват от панела. */
  const offer=document.getElementById("aboutOffer");
  const products=(getData().products||[]).filter(item=>!item.offerItems);
  if(offer&&products.length){
    const cover=products.find(item=>item.image)?.image;
    const onSale=products.some(item=>item.status==="sale"&&isRealLink(item.buyLink));
    offer.innerHTML=`${BELL_SVG}
      ${cover?`<img src="${escapeHtml(cover)}" alt="">`:""}
      <small>${onSale?"Поръчайте сега":products.some(item=>item.status==="preorder")?"Предварителна заявка":"Очаквайте скоро"}</small>
      <strong>Нашите издания</strong>
      ${products.slice(0,3).map(item=>`<span>${escapeHtml(item.title)}</span>`).join("")}
      <b>Виж продуктите</b>`;
    offer.hidden=false;
  }

  const data=getData();

  const goalsGrid=document.getElementById("goalsGrid");
  goalsGrid.innerHTML=(data.aboutGoals||[]).map((goal,index)=>`
    <article class="goal-card ${index===0?"open":""}">
      <button
        class="goal-toggle"
        type="button"
        aria-expanded="${index===0?"true":"false"}">
        <span class="goal-number">${String(index+1).padStart(2,"0")}</span>
        <span class="goal-toggle-main">
          <span class="card-icon">${iconSvg(goal.icon||"target")}</span>
          <span class="goal-copy">
            <strong>${escapeHtml(goal.title)}</strong>
            <span>${escapeHtml(goal.text)}</span>
          </span>
        </span>
        <span class="goal-toggle-arrow" aria-hidden="true"></span>
      </button>
      ${renderGoalSubgoals(goal)}
    </article>`).join("");

  const goalCards=[...goalsGrid.querySelectorAll(".goal-card")];

  function setGoalState(card,open){
    const button=card.querySelector(".goal-toggle");
    const details=card.querySelector(".goal-details");
    if(!button||!details) return;
    card.classList.toggle("open",open);
    button.setAttribute("aria-expanded",String(open));
    details.setAttribute("aria-hidden",String(!open));
    details.style.maxHeight=open?`${details.scrollHeight}px`:"0px";
  }

  goalCards.forEach((card,index)=>{
    setGoalState(card,index===0);
    card.querySelector(".goal-toggle")?.addEventListener("click",()=>{
      const willOpen=!card.classList.contains("open");
      goalCards.forEach(other=>setGoalState(other,false));
      if(willOpen) setGoalState(card,true);
    });
  });

  window.addEventListener("resize",()=>{
    goalCards.filter(card=>card.classList.contains("open")).forEach(card=>{
      const details=card.querySelector(".goal-details");
      if(details) details.style.maxHeight=`${details.scrollHeight}px`;
    });
  });

  const teamGrid=document.getElementById("teamGrid");
  teamGrid.innerHTML=(data.team||[]).map(member=>`
    <a class="team-card" href="${escapeHtml(buildDetailUrl("team-profile.html","member",member.slug,"team"))}" aria-label="Портфолио на ${escapeHtml(member.name)}">
      <div class="team-photo-wrap">
        <img class="team-photo" src="${escapeHtml(member.image)}" alt="${escapeHtml(member.name)}">
        <span class="team-photo-curve" aria-hidden="true"></span>
      </div>
      <div class="team-card-body">
        <h3>${escapeHtml(member.name)}</h3>
        <p class="team-role">${formatTeamRole(member.role)}</p>
        <p>${escapeHtml(member.shortBio)}</p>
        <span class="team-profile-link">Отвори портфолиото <span>→</span></span>
      </div>
    </a>`).join("");

  const tabs=[...document.querySelectorAll("[data-about-tab]")];
  const panels=[...document.querySelectorAll("[data-about-panel]")];

  function activateTab(tabName,focus=false){
    tabs.forEach(tab=>{
      const active=tab.dataset.aboutTab===tabName;
      tab.classList.toggle("active",active);
      tab.setAttribute("aria-selected",String(active));
      if(active&&focus) tab.focus();
    });
    panels.forEach(panel=>{
      const active=panel.dataset.aboutPanel===tabName;
      panel.classList.toggle("active",active);
      panel.hidden=!active;
    });

    const currentFile=location.pathname.split("/").pop()||"about.html";
    history.replaceState(null,"",`${currentFile}#${tabName}`);

    if(tabName==="goals"){
      requestAnimationFrame(()=>{
        goalCards.filter(card=>card.classList.contains("open")).forEach(card=>{
          const details=card.querySelector(".goal-details");
          if(details) details.style.maxHeight=`${details.scrollHeight}px`;
        });
      });
    }
  }

  tabs.forEach((tab,index)=>{
    tab.addEventListener("click",()=>activateTab(tab.dataset.aboutTab));
    tab.addEventListener("keydown",event=>{
      if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
      event.preventDefault();
      let next=index;
      if(event.key==="ArrowLeft") next=(index-1+tabs.length)%tabs.length;
      if(event.key==="ArrowRight") next=(index+1)%tabs.length;
      if(event.key==="Home") next=0;
      if(event.key==="End") next=tabs.length-1;
      activateTab(tabs[next].dataset.aboutTab,true);
    });
  });

  const requested=location.hash.replace("#","");
  activateTab(["goals","team"].includes(requested)?requested:"goals");
  hydrateIcons(document);
});
