/* Оцвети знамето и Пътешествие из България. Зарежда се след igri-2.js. */
(function(){
  "use strict";
  const {UI,GAMES,$,BG,s,language,say,shuffled,passedRound}=window.IGRI_API;
  const T={
    bg:{tZnamena:"Оцвети знамето",dZnamena:"Избери боя и оцвети знамето на държавата",tPat:"Пътешествие из България",dPat:"Отговаряй вярно и пътувай от град на град",
      zHow:"Избери боя и докосни част от знамето.",zCheck:"Провери",zPart:"Част",zEmpty:"без цвят",zRetry:"Някой цвят не е на мястото си. Поправи го и провери пак.",zWrong:"Ето вярното знаме:",zCapital:"Столица:",zNext:"Следващо знаме",zFlag:"Знаме",zScore:"Верни знамена:",zTry:"За да преминеш, ти трябват поне 4. Опитай пак!",zDone:"Чудесно!",zSize:"Трудност",zEasy:"Лесно",zHard:"Трудно",zPaints:"Бои",
      pCount:"Брой въпроси",pQuestions:"въпроса",pNext:"Следваща спирка:",pHere:"Пристигна:",pGo:"Продължи",pDone:"Пътешествието завърши!",pMap:"Маршрут по картата на България",pStops:"Спирки:",pType:"Напиши отговор",pSend:"Отговори",pHint:"Има много верни отговори. По-редките носят повече звезди. Можеш да пишеш и с латински букви.",pHelp:"Помощ",pSkip:"Пропусни",pUnknown:"Не намирам този отговор. Провери го или опитай с друг.",pHelpHint:"Избери верния отговор за една звезда.",pOne:"познат отговор",pTwo:"хубаво попадение",pThree:"рядка находка",pNone:"Този път без спирка.",pOther:"Други верни отговори:",pEnd:"Виж края",pStars:"Звезди:",pQuestion:"Въпрос:",pShort:"Пътуването спря по-рано.",pTry:"За да преминеш, стигни поне до 80% от спирките. Опитай пак!",zAgain:"Играй пак"},
    en:{tZnamena:"Paint the flag",dZnamena:"Pick a paint and colour in the country’s flag",tPat:"Journey around Bulgaria",dPat:"Answer correctly and travel from town to town",
      zHow:"Pick a paint, then tap a part of the flag.",zCheck:"Check",zPart:"Part",zEmpty:"not painted",zRetry:"One of the colours is in the wrong place. Fix it and check again.",zWrong:"Here is the correct flag:",zCapital:"Capital:",zNext:"Next flag",zFlag:"Flag",zScore:"Correct flags:",zTry:"You need at least 4 to pass. Try again!",zDone:"Excellent!",zSize:"Difficulty",zEasy:"Easy",zHard:"Hard",zPaints:"Paints",
      pCount:"Number of questions",pQuestions:"questions",pNext:"Next stop:",pHere:"You have arrived:",pGo:"Continue",pDone:"You finished the journey!",pMap:"Route on the map of Bulgaria",pStops:"Stops:",pType:"Type an answer",pSend:"Answer",pHint:"There are many right answers. The rarer ones earn more stars. You can also type in Latin letters.",pHelp:"Help",pSkip:"Skip",pUnknown:"I can’t find that answer. Check it or try another one.",pHelpHint:"Pick the right answer for one star.",pOne:"a well-known answer",pTwo:"a good find",pThree:"a rare find",pNone:"No new stop this time.",pOther:"Other right answers:",pEnd:"See the result",pStars:"Stars:",pQuestion:"Question:",pShort:"The journey ended early.",pTry:"Reach at least 80% of the stops to pass. Try again!",zAgain:"Play again"},
    es:{tZnamena:"Pinta la bandera",dZnamena:"Elige una pintura y colorea la bandera del país",tPat:"Viaje por Bulgaria",dPat:"Responde bien y viaja de ciudad en ciudad",
      zHow:"Elige una pintura y toca una parte de la bandera.",zCheck:"Comprobar",zPart:"Parte",zEmpty:"sin pintar",zRetry:"Hay algún color fuera de su sitio. Corrígelo y vuelve a comprobar.",zWrong:"Esta es la bandera correcta:",zCapital:"Capital:",zNext:"Siguiente bandera",zFlag:"Bandera",zScore:"Banderas correctas:",zTry:"Necesitas al menos 4 para superarlo. ¡Prueba otra vez!",zDone:"¡Excelente!",zSize:"Dificultad",zEasy:"Fácil",zHard:"Difícil",zPaints:"Pinturas",
      pCount:"Número de preguntas",pQuestions:"preguntas",pNext:"Próxima parada:",pHere:"Has llegado:",pGo:"Continuar",pDone:"¡Has terminado el viaje!",pMap:"Ruta en el mapa de Bulgaria",pStops:"Paradas:",pType:"Escribe una respuesta",pSend:"Responder",pHint:"Hay muchas respuestas correctas. Las menos comunes dan más estrellas. También puedes escribir con letras latinas.",pHelp:"Ayuda",pSkip:"Saltar",pUnknown:"No encuentro esa respuesta. Revísala o prueba con otra.",pHelpHint:"Elige la respuesta correcta y gana una estrella.",pOne:"respuesta conocida",pTwo:"buen hallazgo",pThree:"hallazgo raro",pNone:"Esta vez no hay parada nueva.",pOther:"Otras respuestas correctas:",pEnd:"Ver el resultado",pStars:"Estrellas:",pQuestion:"Pregunta:",pShort:"El viaje terminó antes.",pTry:"Llega al menos al 80% de las paradas para superarlo. ¡Prueba otra vez!",zAgain:"Jugar otra vez"},
    it:{tZnamena:"Dipingi la bandiera",dZnamena:"Scegli una vernice e colora la bandiera del paese",tPat:"Viaggio in Bulgaria",dPat:"Rispondi bene e viaggia di città in città",
      zHow:"Scegli una vernice e tocca una parte della bandiera.",zCheck:"Controlla",zPart:"Parte",zEmpty:"senza colore",zRetry:"Un colore non è al posto giusto. Correggilo e controlla di nuovo.",zWrong:"Ecco la bandiera giusta:",zCapital:"Capitale:",zNext:"Prossima bandiera",zFlag:"Bandiera",zScore:"Bandiere giuste:",zTry:"Ne servono almeno 4 per superare il gioco. Riprova!",zDone:"Ottimo!",zSize:"Difficoltà",zEasy:"Facile",zHard:"Difficile",zPaints:"Vernici",
      pCount:"Numero di domande",pQuestions:"domande",pNext:"Prossima tappa:",pHere:"Nuova tappa:",pGo:"Continua",pDone:"Il viaggio è finito!",pMap:"Percorso sulla mappa della Bulgaria",pStops:"Tappe:",pType:"Scrivi una risposta",pSend:"Rispondi",pHint:"Ci sono molte risposte giuste. Quelle più rare valgono più stelle. Puoi scrivere anche in lettere latine.",pHelp:"Aiuto",pSkip:"Salta",pUnknown:"Non trovo questa risposta. Controllala o provane un’altra.",pHelpHint:"Scegli la risposta giusta per una stella.",pOne:"risposta nota",pTwo:"bella scoperta",pThree:"scoperta rara",pNone:"Questa volta nessuna nuova tappa.",pOther:"Altre risposte giuste:",pEnd:"Vedi il risultato",pStars:"Stelle:",pQuestion:"Domanda:",pShort:"Il viaggio è finito prima.",pTry:"Raggiungi almeno l’80% delle tappe per superare il gioco. Riprova!",zAgain:"Gioca ancora"},
    el:{tZnamena:"Βάψε τη σημαία",dZnamena:"Διάλεξε μπογιά και χρωμάτισε τη σημαία της χώρας",tPat:"Ταξίδι στη Βουλγαρία",dPat:"Απάντησε σωστά και ταξίδεψε από πόλη σε πόλη",
      zHow:"Διάλεξε μπογιά και πάτησε ένα μέρος της σημαίας.",zCheck:"Έλεγχος",zPart:"Μέρος",zEmpty:"χωρίς χρώμα",zRetry:"Κάποιο χρώμα δεν είναι στη θέση του. Διόρθωσέ το και έλεγξε ξανά.",zWrong:"Αυτή είναι η σωστή σημαία:",zCapital:"Πρωτεύουσα:",zNext:"Επόμενη σημαία",zFlag:"Σημαία",zScore:"Σωστές σημαίες:",zTry:"Χρειάζεσαι τουλάχιστον 4 για να περάσεις. Δοκίμασε ξανά!",zDone:"Υπέροχα!",zSize:"Δυσκολία",zEasy:"Εύκολο",zHard:"Δύσκολο",zPaints:"Μπογιές",
      pCount:"Αριθμός ερωτήσεων",pQuestions:"ερωτήσεις",pNext:"Επόμενη στάση:",pHere:"Έφτασες:",pGo:"Συνέχεια",pDone:"Το ταξίδι τελείωσε!",pMap:"Διαδρομή στον χάρτη της Βουλγαρίας",pStops:"Στάσεις:",pType:"Γράψε μια απάντηση",pSend:"Απάντησε",pHint:"Υπάρχουν πολλές σωστές απαντήσεις. Οι πιο σπάνιες δίνουν περισσότερα αστέρια. Μπορείς να γράψεις και με λατινικά γράμματα.",pHelp:"Βοήθεια",pSkip:"Παράλειψη",pUnknown:"Δεν βρίσκω αυτή την απάντηση. Έλεγξέ την ή δοκίμασε άλλη.",pHelpHint:"Διάλεξε τη σωστή απάντηση για ένα αστέρι.",pOne:"γνωστή απάντηση",pTwo:"ωραίο εύρημα",pThree:"σπάνιο εύρημα",pNone:"Αυτή τη φορά δεν υπάρχει νέα στάση.",pOther:"Άλλες σωστές απαντήσεις:",pEnd:"Δες το αποτέλεσμα",pStars:"Αστέρια:",pQuestion:"Ερώτηση:",pShort:"Το ταξίδι τελείωσε νωρίτερα.",pTry:"Φτάσε τουλάχιστον στο 80% των στάσεων για να περάσεις. Δοκίμασε ξανά!",zAgain:"Παίξε ξανά"}
  };
  Object.keys(T).forEach(l=>Object.assign(UI[l],T[l]));

  const chips=(label,list,name)=>`<div class="ig-chips" role="group" aria-label="${label}">${list.map(([id,text])=>`<button type="button" data-${name}="${id}">${text}</button>`).join("")}</div>`;
  const mark=(panel,name,value)=>panel.querySelectorAll(`.ig-chips [data-${name}]`).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset[name]===String(value))));
  const pips=(results,n,label)=>`<div class="ig-pips" role="img" aria-label="${label} ${Math.min(results.length+1,n)}/${n}">${Array.from({length:n},(_,i)=>`<i class="${results[i]===undefined?"":results[i]?"good":"bad"}"></i>`).join("")}</div>`;
  /* На телефон играта застава под менюто, за да се виждат и картината, и отговорът. */
  const show=element=>{ const top=innerWidth<=860&&element.closest("[data-game]")?.querySelector(".ig-paint,.ig-trip"); (top||element).scrollIntoView({block:top?"start":"nearest"}); };

  /* ---------- Оцвети знамето ---------- */
  const FLAGS=window.IGRI_ZNAMENA;
  const PAINT={w:["бяло","#ffffff"],r:["червено","#d3202f"],g:["зелено","#12894f"],b:["синьо","#1f4fa3"],y:["жълто","#ffcf1f"],k:["черно","#1d1a1f"],o:["оранжево","#f0862a"],l:["светлосиньо","#35ade0"]};
  const LAND={BG:["България","София"],IT:["Италия","Рим"],FR:["Франция","Париж"],DE:["Германия","Берлин"],AT:["Австрия","Виена"],NL:["Нидерландия","Амстердам"],BE:["Белгия","Брюксел"],RO:["Румъния","Букурещ"],IE:["Ирландия","Дъблин"],HU:["Унгария","Будапеща"],UA:["Украйна","Киев"],PL:["Полша","Варшава"],LT:["Литва","Вилнюс"],EE:["Естония","Талин"],LU:["Люксембург","Люксембург"],ES:["Испания","Мадрид"],
    CZ:["Чехия","Прага"],SE:["Швеция","Стокхолм"],DK:["Дания","Копенхаген"],FI:["Финландия","Хелзинки"],NO:["Норвегия","Осло"],IS:["Исландия","Рейкявик"],CH:["Швейцария","Берн"],JP:["Япония","Токио"],TR:["Турция","Анкара"],CA:["Канада","Отава"],GB:["Обединено кралство","Лондон"],GR:["Гърция","Атина"],US:["САЩ","Вашингтон"],CY:["Кипър","Никозия"]};
  /* При лесните знамена всяка ивица е отделна част, при трудните еднаквият цвят се боядисва наведнъж. */
  const partOf=(size,parts,i)=>size==="easy"?i:parts.findIndex(p=>p[0]===parts[i][0]);
  const drawFlag=(code,size,fill,attrs)=>{
    const parts=FLAGS[size][code];
    return `<svg class="ig-flag" viewBox="${code==="CH"?"80 0 480 480":"0 0 640 480"}" ${attrs}><defs>${["#e6dfea","#cfc4d6","#b6a8bf"].map((c,i)=>`<pattern id="ig-e${i}" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="${c}"/><circle cx="12" cy="12" r="3.4" fill="#fff"/></pattern>`).join("")}</defs>${parts.map((p,i)=>fill(partOf(size,parts,i),p,i)).join("")}</svg>`;
  };
  const can=color=>`<svg viewBox="0 0 64 70" aria-hidden="true"><path d="M10 26C10 2 54 2 54 26" fill="none" stroke="#211a26" stroke-width="3"/><path d="M8 24h48l-5 41a4 4 0 0 1-4 3H17a4 4 0 0 1-4-3z" fill="#f4f0f6" stroke="#211a26" stroke-width="3" stroke-linejoin="round"/><path d="M8 24h48l-1.500 12c-3 0-3 9-7 9s-3-6-7-6-3 15-8 15-4-13-8-13-4 6-8 6-4-10-7-10z" fill="${color}" stroke="#211a26" stroke-width="2"/><ellipse cx="32" cy="24" rx="24" ry="7" fill="${color}" stroke="#211a26" stroke-width="3"/></svg>`;
  function startFlags(){
    const panel=$("#znamena-panel");
    let size="easy", list=[], results=[], painted={}, brush="", tries=0, locked=false;
    panel.innerHTML=`${chips(s("zSize"),[["easy",s("zEasy")],["hard",s("zHard")]],"size")}<div data-game></div>`;
    const game=$("[data-game]",panel);
    let names=null; try{ if(language!=="bg") names=new Intl.DisplayNames([language],{type:"region"}); }catch{}
    const parts=()=>FLAGS[size][list[results.length]], groups=()=>[...new Set(parts().map((_,i)=>partOf(size,parts(),i)))];
    function deal(){ list=shuffled(Object.keys(FLAGS[size])).slice(0,5); results=[]; draw(); }
    function draw(){
      if(results.length===5) return finish();
      const code=list[results.length], right=[...new Set(parts().map(p=>p[0]))];
      const near={b:"l",l:"b",o:"ry",r:"o",y:"o"}, ban=right.map(c=>near[c]||"").join("");
      const other=shuffled(Object.keys(PAINT).filter(c=>!right.includes(c)&&!ban.includes(c))).slice(0,2);
      painted={}; tries=0; locked=false; brush="";
      game.innerHTML=`<div class="ig-status"><h2 class="ig-ask"><span ${BG}>${LAND[code][0]}</span>${names?` <small translate="no">${names.of(code)}</small>`:""}</h2>${pips(results,5,s("zFlag"))}</div>
        <div class="ig-paint"><div class="ig-canvas">${drawFlag(code,size,(part,p,i)=>{
          const first=partOf(size,parts(),i)===i;
          return `<path data-part="${part}" d="${p[1]}" ${p[2]?`transform="${p[2]}"`:""} fill="url(#ig-e${groups().indexOf(part)%3})" ${first?`tabindex="0" role="button"`:""}/>`;
        },`role="group" aria-label="${s("zFlag")}"`)}</div>
        <div class="ig-side"><div class="ig-cans" role="group" aria-label="${s("zPaints")}" ${BG}>${shuffled([...right,...other]).map(c=>`<button type="button" data-paint="${c}" aria-pressed="false">${can(PAINT[c][1])}<span>${PAINT[c][0].replace("светлосиньо","светло&shy;синьо")}</span></button>`).join("")}</div>
        <p class="ig-say" data-say>${s("zHow")}</p><div data-next><button type="button" class="ig-btn" data-check disabled>${s("zCheck")}</button></div></div></div>`;
      names_(); if(results.length) $("[data-paint]",game).focus({preventScroll:true});
    }
    function names_(){ groups().forEach((g,i)=>$(`[data-part="${g}"][role]`,game).setAttribute("aria-label",`${s("zPart")} ${i+1}: ${painted[g]?PAINT[painted[g]][0]:s("zEmpty")}`)); }
    /* Съседни части с еднакъв цвят получават пунктир, за да личи къде да се докосне. */
    function seams(){
      groups().forEach(g=>{
        const same=groups().some(x=>x!==g&&painted[x]&&painted[x]===painted[g]&&(size==="hard"||Math.abs(x-g)===1));
        game.querySelectorAll(`[data-part="${g}"]`).forEach(p=>p.classList.toggle("seam",same));
      });
    }
    function line(text,kind){ const p=$("[data-say]",game); p.className=`ig-say ${kind||""}`; p.textContent=text; say(text); }
    function paint(part){
      if(locked) return;
      if(!brush){ line(s("zHow"),"bad"); return; }
      painted[part]=brush;
      game.querySelectorAll(`[data-part="${part}"]`).forEach(p=>p.setAttribute("fill",PAINT[brush][1]));
      seams(); names_(); $("[data-check]",game).disabled=groups().some(g=>!painted[g]);
    }
    function check(){
      if(locked) return;
      const code=list[results.length], good=groups().every(g=>painted[g]===parts()[g][0]);
      if(!good&&!tries){ tries=1; line(s("zRetry"),"bad"); return; }
      locked=true;
      const fact=`${s("zCapital")} <b ${BG}>${LAND[code][1]}</b>`;
      if(good) line(s("right"),"good");
      else{
        line(s("zWrong"),"bad");
        $(".ig-canvas",game).innerHTML=drawFlag(code,size,(part,p)=>`<path d="${p[1]}" ${p[2]?`transform="${p[2]}"`:""} fill="${PAINT[p[0]][1]}"/>`,`role="img" aria-label="${LAND[code][0]}"`);
      }
      const done=[...results,good];
      $(".ig-pips",game).outerHTML=pips(done,5,s("zFlag"));
      $("[data-next]",game).innerHTML=`<p class="ig-fact">${fact}</p><button type="button" class="ig-btn">${s("zNext")}</button>`;
      const b=$("[data-next] button",game); b.addEventListener("click",()=>{ results=done; draw(); show(game); }); b.focus({preventScroll:true}); show(b);
    }
    function finish(){
      const n=results.filter(Boolean).length, pass=n>=4, text=`${pass?s("zDone"):""} ${s("zScore")} ${n}/5. ${pass?"":s("zTry")}`.trim();
      game.innerHTML=`<div class="ig-status">${pips(results,5,s("zFlag"))}</div><div class="ig-gallery" ${BG}>${list.map(code=>`<figure>${drawFlag(code,size,(part,p)=>`<path d="${p[1]}" ${p[2]?`transform="${p[2]}"`:""} fill="${PAINT[p[0]][1]}"/>`,`aria-hidden="true"`)}<figcaption>${LAND[code][0]}</figcaption></figure>`).join("")}</div>
        <div class="ig-result ig-end ${pass?"won":""}"><p><strong>${text}</strong></p><button type="button" class="ig-btn">${s("zAgain")}</button></div>`;
      $(".ig-end button",game).addEventListener("click",deal); $(".ig-end button",game).focus({preventScroll:true}); show($(".ig-end",game)); say(text);
      if(pass) passedRound("znamena",size==="easy"?"lesno":"trudno");
    }
    panel.addEventListener("click",event=>{
      const t=event.target, z=t.closest(".ig-chips [data-size]"), c=t.closest("[data-paint]"), p=t.closest("[data-part]");
      if(z){ size=z.dataset.size; mark(panel,"size",size); deal(); }
      else if(c){ brush=c.dataset.paint; game.querySelectorAll("[data-paint]").forEach(b=>b.setAttribute("aria-pressed",String(b===c))); }
      else if(p) paint(+p.dataset.part);
      else if(t.closest("[data-check]")) check();
    });
    panel.addEventListener("keydown",event=>{ const p=event.target.closest("[data-part]"); if(p&&(event.key==="Enter"||event.key===" ")){ event.preventDefault(); paint(+p.dataset.part); } });
    mark(panel,"size",size); deal();
  }

  /* ---------- Пътешествие из България ---------- */
  /* Въпросите са отворени и имат много верни отговори. Всеки верен отговор води до следващата спирка,
     а по-редкият носи повече звезди. */
  const START=["София",170,339], AT={"Перник":[126,359],"Рилски манастир":[173,457],"Банско":[195,519],"Смолян":[381,573],"Пловдив":[389,454],"Казанлък":[488,356],"Сливен":[630,343],"Бургас":[805,380],"Несебър":[847,348],"Варна":[874,232],"Мадара":[752,219],"Русе":[574,99],"Велико Търново":[524,259],"Габрово":[476,303],"Белоградчик":[72,146]};
  const FACT={"Перник": "Тук се провежда „Сурва“, фестивал с кукери и маски.", "Рилски манастир": "Основан е от свети Иван Рилски през X век.", "Банско": "Градът е в подножието на Пирин и връх Вихрен.", "Смолян": "Тук, в Родопите, свирят на каба гайда.", "Пловдив": "Известен е като града на седемте тепета.", "Казанлък": "Около града растат розите за розовото масло.", "Сливен": "Наричат го града на стоте войводи.", "Бургас": "Край езерата му спират пеликани.", "Несебър": "Старият град е на полуостров и се е казвал Месембрия.", "Варна": "Край града е открито най-старото обработено злато.", "Мадара": "Високо в скалата е изсечен Мадарският конник.", "Русе": "Мостът над Дунав води оттук до Румъния.", "Велико Търново": "На Царевец са живели българските царе.", "Габрово": "Столица на хумора и град на първото светско училище.", "Белоградчик": "Червените му скали имат имена, например Мечката."};
  const ROUTE={5:["Рилски манастир","Пловдив","Бургас","Варна","Велико Търново"],10:["Перник","Рилски манастир","Банско","Пловдив","Казанлък","Бургас","Варна","Мадара","Русе","Велико Търново"],15:Object.keys(FACT)};
  const QUESTIONS=window.IGRI_OTGOVORI;
  /* Кирилица и латиница се свеждат до един запис, за да може да се пише и без българска клавиатура. */
  const ABC={а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ж:"zh",з:"z",и:"i",й:"i",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"ts",ч:"ch",ш:"sh",щ:"sht",ъ:"a",ь:"i",ю:"iu",я:"ia"};
  const COMMON=/(^|\s)(град|река|връх|планина|планината|манастир|манастирът|крепост|крепостта|пещера|пещерата|язовир|езеро|хан|кан|княз|цар|хоро|свети|света|grad|reka|vrah|planina|manastir|krepost|peshtera|yazovir|ezero|han|khan|knyaz|tsar|horo|sveti|sveta)(?=\s|$)/g;
  const latin=text=>[...text].map(c=>ABC[c]??c).join("").replace(/tz/g,"ts").replace(/kh/g,"h").replace(/w/g,"v").replace(/y|j/g,"i").replace(/[^a-z0-9]/g,"").replace(/ii/g,"i");
  const key=text=>{ const t=text.toLowerCase().replace(/[-–„“"'’.,!?]/g," ").replace(/\s+/g," ").trim().split(" ").map(w=>({i:"1",ii:"2",iii:"3"}[w]||w.replace(/(..и)ят$/,"$1").replace(/(..[ая])та$/,"$1"))).join(" "), short=t.replace(COMMON," ").trim(); return latin(short||t); };
  function distance(a,b){
    let row=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){ const next=[i]; for(let j=1;j<=b.length;j++) next[j]=Math.min(row[j]+1,next[j-1]+1,row[j-1]+(a[i-1]===b[j-1]?0:1)); row=next; }
    return row[b.length];
  }
  function find(question,text){
    const typed=key(text);
    if(!typed) return null;
    const keys=question.answers.flatMap(answer=>answer.names.map(name=>({answer,k:key(name),name})));
    const exact=keys.find(x=>x.k===typed)||(question.people&&keys.find(x=>key(x.name.split(" ").pop())===typed));
    if(exact) return exact.answer;
    const all=question.people?keys.concat(keys.map(x=>({answer:x.answer,k:key(x.name.split(" ").pop())}))):keys;
    let best=null, least=9;
    all.forEach(x=>{ const allowed=x.k.length>=9?2:x.k.length>=5?1:0, d=allowed&&Math.abs(x.k.length-typed.length)<=allowed?distance(x.k,typed):9; if(d<=allowed&&d<least){ least=d; best=x.answer; } });
    return best;
  }
  window.IGRI_API.find=find;
  const starRow=n=>`<span class="ig-stars" role="img" aria-label="${s("pStars")} ${n}/3">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?"on":""}" aria-hidden="true"><path d="m12 2 3 6.700 7.300.8-5.400 4.900 1.500 7.200L12 18l-6.400 3.600 1.500-7.200L1.700 9.500 9 8.700z"/></svg>`).join("")}</span>`;
  function startJourney(){
    const panel=$("#pateshestvie-panel"), M=window.IGRI_KARTA;
    let count="5", route=[], list=[], log=[], at=0, stars=0, locked=false, helped=false;
    panel.innerHTML=`${chips(s("pCount"),["5","10","15"].map(n=>[n,`${n} ${s("pQuestions")}`]),"count")}<div data-game></div>`;
    const game=$("[data-game]",panel), land=M.oblasti.map(o=>`<path d="${o[3]}"/>`).join("");
    const road=points=>points.map((p,i)=>`${i?"L":"M"}${p[1]} ${p[2]}`).join("");
    function deal(){
      route=[START,...ROUTE[count].map(name=>[name,...AT[name]])]; at=0; stars=0; log=[]; list=shuffled(QUESTIONS).slice(0,+count);
      game.innerHTML=`<div class="ig-trip"><div><div class="ig-mapbox"><svg class="ig-map ig-route" viewBox="0 0 ${M.w} ${M.h}" role="img" aria-label="${s("pMap")}"><g class="land">${land}</g><path class="plan" d="${road(route)}"/><path class="done" d=""/>
        ${route.map(p=>`<circle class="stop" cx="${p[1]}" cy="${p[2]}" r="13"/>`).join("")}<g data-label ${BG}></g>
        <g class="bus"><path d="M-34-46h58q10 0 12 10l4 17v15h-74z" fill="#c4142f" stroke="#fff" stroke-width="4"/><path d="M-27-39h13v13h-13zM-9-39h13v13H-9zM9-39h13l5 13H9z" fill="#fff"/><circle cx="-18" cy="-4" r="8" fill="#211a26" stroke="#fff" stroke-width="3"/><circle cx="24" cy="-4" r="8" fill="#211a26" stroke="#fff" stroke-width="3"/></g></svg></div></div>
        <div data-card></div></div>`;
      place(); ask();
    }
    function place(){
      const p=route[at], half=p[0].length*(innerWidth<=860?14:10)+10;
      $(".bus",game).style.transform=`translate(${p[1]}px,${p[2]-10}px)`;
      $(".done",game).setAttribute("d",road(route.slice(0,at+1)));
      game.querySelectorAll(".stop").forEach((c,i)=>c.setAttribute("class",`stop ${i<=at?"been":i===at+1?"next":""}`));
      $("[data-label]",game).innerHTML=`<text x="${Math.min(M.w-half,Math.max(half,p[1]))}" y="${p[2]+(innerWidth<=860?62:50)}">${p[0]}</text>`;
    }
    const status=()=>`<div class="ig-status"><p>${s("pQuestion")} <b>${Math.min(log.length+(locked?0:1),+count)}/${count}</b></p><p>${s("pStars")} <b>${stars}</b></p></div>`;
    function ask(){
      locked=false; helped=false;
      const q=list[log.length], card=$("[data-card]",game);
      card.innerHTML=`${status()}<p class="ig-stopname">${s("pNext")} <b ${BG}>${route[at+1][0]}</b></p><h2 class="ig-ask" ${BG}>${q.ask}</h2>
        <form class="ig-type"><input type="text" lang="bg" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="40" aria-label="${s("pType")}" placeholder="${s("pType")}"><button type="submit" class="ig-btn">${s("pSend")}</button></form>
        <p class="ig-say" data-say></p><div data-next><p class="ig-hint">${s("pHint")}</p><div class="ig-more"><button type="button" class="ig-btn ig-btn-light" data-help>${s("pHelp")}</button><button type="button" class="ig-btn ig-btn-light" data-skip>${s("pSkip")}</button></div></div>`;
      $("form",card).addEventListener("submit",event=>{ event.preventDefault(); send($("input",card).value); });
      if(log.length) $("input",card).focus({preventScroll:true});
    }
    function line(text,kind){ const p=$("[data-card] [data-say]",game); p.className=`ig-say ${kind}`; p.innerHTML=text; say(p.textContent); }
    function send(text){
      if(locked||!text.trim()) return;
      const answer=find(list[log.length],text);
      if(!answer){ line(s("pUnknown"),"bad"); $("[data-card] input",game)?.select(); return; }
      settle(answer,answer.stars);
    }
    function help(){
      helped=true;
      const q=list[log.length], known=q.answers.filter(a=>a.stars===1), right=shuffled(known)[0];
      const wrong=shuffled(QUESTIONS.filter(x=>x.group!==q.group)).slice(0,8).map(x=>shuffled(x.answers.filter(a=>a.stars===1))[0].names[0]).filter((w,i,a)=>a.indexOf(w)===i&&!find(q,w)).slice(0,2);
      $("[data-card] form",game).outerHTML=`<div class="ig-answers" ${BG}>${shuffled([right.names[0],...wrong]).map(a=>`<button type="button" data-answer="${a}">${a}</button>`).join("")}</div>`;
      $("[data-card] [data-help]",game).remove(); $("[data-card] .ig-hint",game).textContent=s("pHelpHint");
      $("[data-card] [data-answer]",game).focus({preventScroll:true});
    }
    function pick(b){
      if(locked) return;
      const answer=find(list[log.length],b.dataset.answer);
      if(answer) settle(answer,1); else{ b.classList.add("bad"); settle(null,0); }
    }
    function settle(answer,n){
      const q=list[log.length], card=$("[data-card]",game);
      locked=true; log.push({ask:q.ask,name:answer?answer.names[0]:"",stars:n}); stars+=n;
      if(answer){ at++; place(); }
      $(".ig-status",card).outerHTML=status();
      $("form",card)?.remove(); $(".ig-answers",card)?.remove(); $(".ig-stopname",card).remove();
      const more=shuffled(q.answers.filter(a=>a!==answer)).slice(0,8).sort((a,b)=>a.stars-b.stars).map(a=>a.names[0]).join(", ");
      line(answer?`<span ${BG}>${answer.names[0]}</span>: ${s(["","pOne","pTwo","pThree"][n])} ${starRow(n)}`:s("pNone"),answer?"good":"bad");
      const last=log.length===+count;
      $("[data-next]",card).innerHTML=`${answer?`<p class="ig-fact">${s("pHere")} <b ${BG}>${route[at][0]}</b>. <span ${BG}>${FACT[route[at][0]]}</span></p>`:""}<p class="ig-fact">${s("pOther")} <span ${BG}>${more}</span></p><button type="button" class="ig-btn">${s(last?"pEnd":"pGo")}</button>`;
      const go=$("[data-next] button",card); go.addEventListener("click",()=>{ last?finish():ask(); show(game); }); go.focus({preventScroll:true}); show(go);
    }
    function finish(){
      const card=$("[data-card]",game), pass=at>=Math.ceil(count*.8);
      card.innerHTML=`<div class="ig-result ig-end ${pass?"won":""}"><p><strong>${s(at===+count?"pDone":"pShort")}</strong> ${s("pStops")} ${at}/${count}. ${s("pStars")} ${stars}/${list.reduce((sum,q)=>sum+Math.max(...q.answers.map(a=>a.stars)),0)}.${pass?"":` ${s("pTry")}`}</p><button type="button" class="ig-btn">${s("zAgain")}</button></div>
        <ul class="ig-log" ${BG}>${log.map(x=>`<li><span>${x.ask}</span><b>${x.name||"–"}</b>${starRow(x.stars)}</li>`).join("")}</ul>`;
      const b=$("button",card); b.addEventListener("click",deal); b.focus({preventScroll:true}); say($(".ig-end p",card).textContent);
      if(pass) passedRound("pateshestvie",count);
    }
    panel.addEventListener("click",event=>{
      const t=event.target, c=t.closest(".ig-chips [data-count]"), b=t.closest("[data-answer]");
      if(c){ count=c.dataset.count; mark(panel,"count",count); deal(); }
      else if(b) pick(b);
      else if(t.closest("[data-help]")&&!helped&&!locked) help();
      else if(t.closest("[data-skip]")&&!locked) settle(null,0);
    });
    mark(panel,"count",count); deal();
  }

  GAMES.push({id:"znamena",title:"tZnamena",text:"dZnamena",start:startFlags},{id:"pateshestvie",title:"tPat",text:"dPat",start:startJourney});
})();
