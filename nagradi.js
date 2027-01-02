/* Нива и стикери награди.
   Игрите съобщават успех така: document.dispatchEvent(new CustomEvent("bsa:igra",{detail:{igra:"besenica",id:"котка"}})).
   Една и съща игра+id и един и същ ресурс се броят по веднъж. Всичко се пази само в този браузър (bsa_nagradi). */
(function(){
  "use strict";
  /* Нивата: колко общо игри и ресурси трябват, надпис, файл. Тук се сменят праговете. */
  const NIVA=[
    [3,"Браво!","01-bravo"],
    [7,"Аз уча български","02-az-ucha-balgarski"],
    [12,"Приятел на буквите","03-priyatel-na-bukvite"],
    [20,"Чета на български","04-cheta-na-balgarski"],
    [30,"Ловец на думи","05-lovets-na-dumi"],
    [42,"Обичам българския език","06-obicham-balgarskiya-ezik"],
    [56,"Зная и мога","07-znaya-i-moga"],
    [72,"Майстор на думите","08-maystor-na-dumite"],
    [90,"Пазител на буквите","09-pazitel-na-bukvite"],
    [110,"Шампион по български","10-shampion-po-balgarski"]
  ];
  const UI={
    bg:{title:"Моите стикери",lead:"Играй и изтегляй ресурси. На всяко ново ниво получаваш стикер.",level:"Ниво",of:"от",start:"Още нямаш ниво",next:n=>n===1?"Още 1 игра или ресурс до следващия стикер":`Още ${n} игри или ресурса до следващия стикер`,all:"Събра всички стикери!",games:"Преминати игри",res:"Изтеглени ресурси",
      fresh:"Ново ниво!",download:"Изтегли",send:"Изпрати",mail:"Изпрати по имейл",close:"Затвори",play:"Към игрите",toRes:"Към ресурсите",locked:"Заключен стикер",
      local:"Стикерите се пазят само в този браузър, на това устройство.",sendNote:"Стикерът се изпраща от твоята поща или приложение. Помоли възрастен да ти помогне.",reset:"Започни отначало",sure:"Всички стикери ще се изтрият от това устройство.",yes:"Изтрий",no:"Откажи",subject:"Моят стикер",body:"Получих този стикер за български език:"},
    en:{title:"My stickers",lead:"Play games and download resources. Every new level gives you a sticker.",level:"Level",of:"of",start:"No level yet",next:n=>n===1?"1 more game or resource to the next sticker":`${n} more games or resources to the next sticker`,all:"You collected every sticker!",games:"Games passed",res:"Resources downloaded",
      fresh:"New level!",download:"Download",send:"Send",mail:"Send by email",close:"Close",play:"To the games",toRes:"To the resources",locked:"Locked sticker",
      local:"Your stickers are kept only in this browser, on this device.",sendNote:"The sticker is sent from your own mail or app. Ask an adult to help you.",reset:"Start over",sure:"All stickers will be deleted from this device.",yes:"Delete",no:"Cancel",subject:"My sticker",body:"I got this sticker for learning Bulgarian:"},
    es:{title:"Mis pegatinas",lead:"Juega y descarga recursos. Con cada nivel nuevo recibes una pegatina.",level:"Nivel",of:"de",start:"Aún no tienes nivel",next:n=>n===1?"Falta 1 juego o recurso para la próxima pegatina":`Faltan ${n} juegos o recursos para la próxima pegatina`,all:"¡Has reunido todas las pegatinas!",games:"Juegos superados",res:"Recursos descargados",
      fresh:"¡Nuevo nivel!",download:"Descargar",send:"Enviar",mail:"Enviar por correo",close:"Cerrar",play:"A los juegos",toRes:"A los recursos",locked:"Pegatina bloqueada",
      local:"Las pegatinas se guardan solo en este navegador, en este dispositivo.",sendNote:"La pegatina se envía desde tu propio correo o aplicación. Pide ayuda a un adulto.",reset:"Empezar de nuevo",sure:"Se borrarán todas las pegatinas de este dispositivo.",yes:"Borrar",no:"Cancelar",subject:"Mi pegatina",body:"He recibido esta pegatina por aprender búlgaro:"},
    it:{title:"I miei adesivi",lead:"Gioca e scarica le risorse. A ogni nuovo livello ricevi un adesivo.",level:"Livello",of:"di",start:"Non hai ancora un livello",next:n=>n===1?"Ancora 1 gioco o risorsa per il prossimo adesivo":`Ancora ${n} giochi o risorse per il prossimo adesivo`,all:"Hai raccolto tutti gli adesivi!",games:"Giochi superati",res:"Risorse scaricate",
      fresh:"Nuovo livello!",download:"Scarica",send:"Invia",mail:"Invia per e-mail",close:"Chiudi",play:"Ai giochi",toRes:"Alle risorse",locked:"Adesivo bloccato",
      local:"Gli adesivi sono salvati solo in questo browser, su questo dispositivo.",sendNote:"L’adesivo parte dalla tua posta o app. Chiedi aiuto a un adulto.",reset:"Ricomincia",sure:"Tutti gli adesivi saranno cancellati da questo dispositivo.",yes:"Cancella",no:"Annulla",subject:"Il mio adesivo",body:"Ho ricevuto questo adesivo per il bulgaro:"},
    el:{title:"Τα αυτοκόλλητά μου",lead:"Παίξε και κατέβασε υλικό. Σε κάθε νέο επίπεδο παίρνεις ένα αυτοκόλλητο.",level:"Επίπεδο",of:"από",start:"Δεν έχεις ακόμη επίπεδο",next:n=>n===1?"Ακόμη 1 παιχνίδι ή υλικό για το επόμενο αυτοκόλλητο":`Ακόμη ${n} παιχνίδια ή υλικά για το επόμενο αυτοκόλλητο`,all:"Μάζεψες όλα τα αυτοκόλλητα!",games:"Παιχνίδια που πέρασες",res:"Υλικά που κατέβασες",
      fresh:"Νέο επίπεδο!",download:"Λήψη",send:"Αποστολή",mail:"Αποστολή με email",close:"Κλείσιμο",play:"Στα παιχνίδια",toRes:"Στο υλικό",locked:"Κλειδωμένο αυτοκόλλητο",
      local:"Τα αυτοκόλλητα μένουν μόνο σε αυτό το πρόγραμμα περιήγησης, σε αυτή τη συσκευή.",sendNote:"Το αυτοκόλλητο στέλνεται από το δικό σου email ή εφαρμογή. Ζήτησε βοήθεια από έναν μεγάλο.",reset:"Από την αρχή",sure:"Όλα τα αυτοκόλλητα θα διαγραφούν από αυτή τη συσκευή.",yes:"Διαγραφή",no:"Άκυρο",subject:"Το αυτοκόλλητό μου",body:"Πήρα αυτό το αυτοκόλλητο για τα βουλγαρικά:"}
  };
  const lang=typeof getLang==="function"&&UI[getLang()]?getLang():"bg";
  const s=UI[lang];
  const KEY="bsa_nagradi";
  const file=i=>`assets/images/stikeri/${NIVA[i][2]}.png`;
  const ime=i=>`<span lang="bg" translate="no">„${NIVA[i][1]}“</span>`;

  /* ---------- Данни ---------- */
  function read(){
    let d=null;
    try{ d=JSON.parse(localStorage.getItem(KEY)||"null"); }catch(e){}
    if(!d||typeof d!=="object") d={};
    return {igri:Array.isArray(d.igri)?d.igri:[],resursi:Array.isArray(d.resursi)?d.resursi:[],predi:Number(d.predi)||0,vidyano:Number(d.vidyano)||0,start:Boolean(d.start)};
  }
  const write=d=>{ try{ localStorage.setItem(KEY,JSON.stringify(d)); }catch(e){} };
  const igriBroi=d=>d.igri.length+d.predi;
  const obshto=d=>igriBroi(d)+d.resursi.length;
  const nivo=d=>NIVA.filter(n=>obshto(d)>=n[0]).length;
  /* Който е играл, преди да има нива, не губи напредъка си. */
  function parvi_put(){
    const d=read();
    if(d.start) return;
    try{
      const old=JSON.parse(localStorage.getItem("bsa_igri")||"null")||{};
      (Array.isArray(old.done)?old.done:[]).forEach(i=>{ const id=`dumi:${Number(i)+1}`; if(!d.igri.includes(id)) d.igri.push(id); });
      d.predi=Math.min(Number(old.known)||0,20);
    }catch(e){}
    d.start=true; write(d);
  }
  function add(list,id){
    const d=read();
    if(d[list].includes(id)) return;
    d[list].push(id); write(d); refresh();
  }
  document.addEventListener("bsa:igra",event=>{
    const {igra,id}=event.detail||{};
    if(igra&&id!==undefined&&id!==null&&id!=="") add("igri",`${igra}:${id}`);
  });
  document.addEventListener("click",event=>{
    const link=event.target.closest?.("a[href]");
    if(!link||link.closest("[data-nagradi]")) return;
    const match=link.pathname.match(/assets\/(?:resources|uploads)\/([^/]+)\.(?:pdf|pptx?|docx?|xlsx?|zip)$/i);
    if(match&&link.hasAttribute("download")) add("resursi",match[1]);
  });
  window.addEventListener("storage",event=>{ if(event.key===KEY) draw(); });

  /* ---------- Изтегляне и изпращане ---------- */
  const blobs={};
  const canShare=(()=>{ try{ return Boolean(navigator.canShare&&navigator.canShare({files:[new File([""],"s.png",{type:"image/png"})]})); }catch(e){ return false; } })();
  const getBlob=i=>blobs[i]||(blobs[i]=fetch(file(i)).then(r=>{ if(!r.ok) throw 0; return r.blob(); }).catch(()=>{ delete blobs[i]; return null; }));
  const mailto=i=>`mailto:?subject=${encodeURIComponent(`${s.subject}: ${NIVA[i][1]}`)}&body=${encodeURIComponent(`${s.body}\n${new URL(file(i),document.baseURI).href}`)}`;
  async function send(i){
    const blob=await getBlob(i);
    if(!blob){ location.href=mailto(i); return; }
    try{ await navigator.share({files:[new File([blob],`${NIVA[i][2].slice(3)}.png`,{type:"image/png"})],title:`${s.subject}: ${NIVA[i][1]}`}); }
    catch(e){ if(e.name!=="AbortError") location.href=mailto(i); }
  }
  const actions=i=>`<a class="ng-btn" href="${file(i)}" download="${NIVA[i][2].slice(3)}.png">${s.download}</a>${canShare
    ?`<button type="button" class="ng-btn ng-light" data-send="${i}">${s.send}</button>`
    :`<a class="ng-btn ng-light" href="${mailto(i)}">${s.mail}</a>`}`;
  document.addEventListener("click",event=>{
    const button=event.target.closest?.("[data-send]");
    if(button) send(+button.dataset.send);
  });

  /* ---------- Лента в „Игри“ и „Ресурси“ ---------- */
  const page=document.getElementById("nagradi");
  let strip=null;
  const before=page?null:document.getElementById("resourceGrid");
  const after=page?null:document.querySelector(".ig-top");
  if(before||after){
    strip=document.createElement("a");
    strip.className="ng-strip"; strip.href="nagradi.html"; strip.dataset.nagradi="";
    if(before) before.before(strip); else after.after(strip);
  }
  function bar(d){
    const n=nivo(d), from=n?NIVA[n-1][0]:0, to=n<NIVA.length?NIVA[n][0]:from;
    const share=to>from?Math.round((obshto(d)-from)/(to-from)*100):100;
    return `<span class="ng-bar" aria-hidden="true"><i style="width:${share}%"></i></span>`;
  }
  const ostava=d=>{ const n=nivo(d); return n<NIVA.length?s.next(NIVA[n][0]-obshto(d)):s.all; };
  const medal=(n,cls)=>n?`<img class="${cls}" src="${file(n-1)}" alt="" width="1200" height="1200">`:`<span class="${cls} ng-empty" aria-hidden="true">1</span>`;
  function draw(){
    const d=read(), n=nivo(d);
    if(strip) strip.innerHTML=`${medal(n,"ng-mini")}<span class="ng-strip-text"><b>${n?`${s.level} ${n} ${s.of} ${NIVA.length}`:s.start}</b><span>${ostava(d)}</span>${bar(d)}</span><span class="ng-strip-more">${s.title} →</span>`;
    if(page) drawPage(d,n);
  }

  /* ---------- Страница „Моите стикери“ ---------- */
  function drawPage(d,n){
    page.innerHTML=`
      <h1>${s.title}</h1><p class="ng-lead">${s.lead}</p>
      <section class="ng-now">${medal(n,"ng-big")}
        <div><h2>${n?`${s.level} ${n} ${s.of} ${NIVA.length}`:s.start}</h2>
          <p class="ng-next">${ostava(d)}</p>${bar(d)}
          <dl><div><dt>${s.games}</dt><dd>${igriBroi(d)}</dd></div><div><dt>${s.res}</dt><dd>${d.resursi.length}</dd></div></dl>
          <div class="ng-actions"><a class="ng-btn" href="igri.html">${s.play}</a><a class="ng-btn ng-light" href="resources.html">${s.toRes}</a></div>
        </div></section>
      <ol class="ng-grid">${NIVA.map((x,i)=>i<n
        ?`<li><img src="${file(i)}" alt="" width="1200" height="1200"><h3><small>${s.level} ${i+1}</small>${ime(i)}</h3><div class="ng-actions">${actions(i)}</div></li>`
        :`<li class="is-locked"><span class="ng-empty" role="img" aria-label="${s.locked}">${i+1}</span><h3><small>${s.level} ${i+1}</small>${obshto(d)} ${s.of} ${x[0]}</h3></li>`).join("")}</ol>
      <div class="ng-foot">${n?`<p>${s.sendNote}</p>`:""}<p>${s.local}</p>
        ${obshto(d)?`<button type="button" class="ng-link" id="ngReset">${s.reset}</button>
        <div id="ngSure" hidden><p>${s.sure}</p><div class="ng-actions"><button type="button" class="ng-btn" id="ngYes">${s.yes}</button><button type="button" class="ng-btn ng-light" id="ngNo">${s.no}</button></div></div>`:""}</div>`;
    if(canShare) for(let i=0;i<n;i++) getBlob(i);
  }
  page?.addEventListener("click",event=>{
    const id=event.target.id;
    if(id==="ngReset"||id==="ngNo"){
      const open=id==="ngReset";
      document.getElementById("ngSure").hidden=!open;
      document.getElementById("ngReset").hidden=open;
      document.getElementById(open?"ngNo":"ngReset").focus();
    }
    if(id==="ngYes"){ write({igri:[],resursi:[],predi:0,vidyano:0,start:true}); draw(); window.scrollTo(0,0); }
  });

  /* ---------- Съобщение за ново ниво. Не взима фокуса и не закрива играта. ---------- */
  const live=document.createElement("div");
  live.className="ng-live"; live.setAttribute("role","status"); live.dataset.nagradi="";
  document.body.append(live);
  function toast(n){
    const header=document.querySelector("#site-header .site-header")||document.getElementById("site-header");
    live.style.setProperty("--ng-top",`${Math.max(0,header?header.getBoundingClientRect().bottom:0)+12}px`);
    live.innerHTML=`<div class="ng-toast"><img src="${file(n-1)}" alt="" width="1200" height="1200"><div><strong>${s.fresh} ${s.level} ${n}</strong><p>${ime(n-1)}</p>
      <div class="ng-actions"><a class="ng-btn" href="${file(n-1)}" download="${NIVA[n-1][2].slice(3)}.png">${s.download}</a><a class="ng-btn ng-light" href="nagradi.html">${s.title}</a></div></div>
      <button type="button" class="ng-close" aria-label="${s.close}">×</button></div>`;
  }
  live.addEventListener("click",event=>{ if(event.target.closest(".ng-close")) live.innerHTML=""; });
  function refresh(){
    draw();
    const d=read(), n=nivo(d);
    if(n<=d.vidyano) return;
    d.vidyano=n; write(d);
    if(!page) setTimeout(()=>toast(n),700);
  }
  parvi_put();
  refresh();
})();
