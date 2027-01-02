/* Намери двойките, Търси думата, Един-една-едно, Карта на България, Подреди времето.
   Зарежда се след igri.js и ползва неговите помощни функции. */
(function(){
  "use strict";
  const {UI,GAMES,$,BG,s,say,shuffled,passedRound}=window.IGRI_API;
  const T={
    bg:{tDvoiki:"Намери двойките",dDvoiki:"Запомни къде са картинката и думата",tTarsene:"Търси думата",dTarsene:"Открий скритите думи сред буквите",tRod:"Един, една, едно",dRod:"Избери вярната дума пред картинката",tKarta:"Карта на България",dKarta:"Намери градовете, областите и реките",tVreme:"Подреди времето",dVreme:"Кое събитие е станало по-рано?",
      kind:"Вид",size:"Трудност",pictures:"Картинка и дума",cases:"Голяма и малка буква",pairs:"двойки",moves:"Ходове",card:"Карта",closed:"затворена",pairsDone:"Всички двойки са намерени!",again:"Играй пак",
      easy:"Лесно",hard:"Трудно",searchHow:"Плъзни пръст по думата или докосни първата и последната ѝ буква.",searchDone:"Всички думи са намерени!",wordsLeft:"Думи за търсене",
      right:"Вярно!",notRight:"Правилно е:",following:"Следващ въпрос",score:"Верни отговори:",passedQ:"Чудесно!",tryQ:"За да преминеш, ти трябват поне 7 верни. Опитай пак!",question:"Въпрос",
      gradove:"Градове",oblasti:"Области",reki:"Реки",askPlace:"Къде е {x}?",askOblast:"Къде е област {x}?",thisIs:"Това е",place:"Място",
      askFirst:"Кое е станало най-рано?",later:"Има по-ранно събитие. Опитай пак.",timeDone:"Всички са подредени!",timeMany:"Готово, но с повече от 2 грешки. Опитай пак с нови събития!",mistakes:"Грешки"},
    en:{tDvoiki:"Find the pairs",dDvoiki:"Remember where the picture and the word are",tTarsene:"Word search",dTarsene:"Spot the words hidden among the letters",tRod:"Един, една, едно",dRod:"Pick the right “one” for each picture",tKarta:"Map of Bulgaria",dKarta:"Find the cities, provinces and rivers",tVreme:"Put time in order",dVreme:"Which event came first?",
      kind:"Type",size:"Difficulty",pictures:"Picture and word",cases:"Capital and small letter",pairs:"pairs",moves:"Moves",card:"Card",closed:"face down",pairsDone:"You found all the pairs!",again:"Play again",
      easy:"Easy",hard:"Hard",searchHow:"Swipe along the word, or tap its first and last letter.",searchDone:"You found all the words!",wordsLeft:"Words to find",
      right:"Correct!",notRight:"The right answer is:",following:"Next question",score:"Correct answers:",passedQ:"Excellent!",tryQ:"You need at least 7 correct answers to pass. Try again!",question:"Question",
      gradove:"Cities",oblasti:"Provinces",reki:"Rivers",askPlace:"Where is {x}?",askOblast:"Where is the province of {x}?",thisIs:"This is",place:"Place",
      askFirst:"Which came first?",later:"Something happened earlier. Try again.",timeDone:"You put them in order!",timeMany:"Done, but with more than 2 mistakes. Try again with new events!",mistakes:"Mistakes"},
    es:{tDvoiki:"Encuentra las parejas",dDvoiki:"Recuerda dónde están el dibujo y la palabra",tTarsene:"Sopa de letras",dTarsene:"Descubre las palabras escondidas",tRod:"Един, една, едно",dRod:"Elige el «un / una» correcto para cada dibujo",tKarta:"Mapa de Bulgaria",dKarta:"Encuentra ciudades, provincias y ríos",tVreme:"Ordena el tiempo",dVreme:"¿Qué ocurrió antes?",
      kind:"Tipo",size:"Dificultad",pictures:"Dibujo y palabra",cases:"Mayúscula y minúscula",pairs:"parejas",moves:"Jugadas",card:"Carta",closed:"boca abajo",pairsDone:"¡Has encontrado todas las parejas!",again:"Jugar otra vez",
      easy:"Fácil",hard:"Difícil",searchHow:"Desliza el dedo por la palabra o toca su primera y su última letra.",searchDone:"¡Has encontrado todas las palabras!",wordsLeft:"Palabras por encontrar",
      right:"¡Correcto!",notRight:"Lo correcto es:",following:"Siguiente pregunta",score:"Respuestas correctas:",passedQ:"¡Excelente!",tryQ:"Necesitas al menos 7 respuestas correctas para superarlo. ¡Prueba otra vez!",question:"Pregunta",
      gradove:"Ciudades",oblasti:"Provincias",reki:"Ríos",askPlace:"¿Dónde está {x}?",askOblast:"¿Dónde está la provincia de {x}?",thisIs:"Esto es",place:"Lugar",
      askFirst:"¿Qué ocurrió primero?",later:"Hay algo anterior. Prueba otra vez.",timeDone:"¡Los has ordenado!",timeMany:"Terminado, pero con más de 2 errores. ¡Prueba con otros acontecimientos!",mistakes:"Errores"},
    it:{tDvoiki:"Trova le coppie",dDvoiki:"Ricorda dove sono l’immagine e la parola",tTarsene:"Cerca la parola",dTarsene:"Scopri le parole nascoste tra le lettere",tRod:"Един, една, едно",dRod:"Scegli «un / una» giusto per ogni immagine",tKarta:"Mappa della Bulgaria",dKarta:"Trova città, province e fiumi",tVreme:"Metti in ordine il tempo",dVreme:"Che cosa è successo prima?",
      kind:"Tipo",size:"Difficoltà",pictures:"Immagine e parola",cases:"Maiuscola e minuscola",pairs:"coppie",moves:"Mosse",card:"Carta",closed:"coperta",pairsDone:"Hai trovato tutte le coppie!",again:"Gioca ancora",
      easy:"Facile",hard:"Difficile",searchHow:"Scorri il dito sulla parola o tocca la prima e l’ultima lettera.",searchDone:"Hai trovato tutte le parole!",wordsLeft:"Parole da trovare",
      right:"Giusto!",notRight:"La risposta giusta è:",following:"Prossima domanda",score:"Risposte giuste:",passedQ:"Ottimo!",tryQ:"Servono almeno 7 risposte giuste per superare il gioco. Riprova!",question:"Domanda",
      gradove:"Città",oblasti:"Province",reki:"Fiumi",askPlace:"Dov’è {x}?",askOblast:"Dov’è la provincia di {x}?",thisIs:"Questo è",place:"Luogo",
      askFirst:"Che cosa è successo per primo?",later:"C’è qualcosa di precedente. Riprova.",timeDone:"Li hai messi in ordine!",timeMany:"Finito, ma con più di 2 errori. Riprova con altri eventi!",mistakes:"Errori"},
    el:{tDvoiki:"Βρες τα ζευγάρια",dDvoiki:"Θυμήσου πού είναι η εικόνα και η λέξη",tTarsene:"Κρυπτόλεξο",dTarsene:"Βρες τις λέξεις που κρύβονται στα γράμματα",tRod:"Един, една, едно",dRod:"Διάλεξε το σωστό «ένας, μία, ένα»",tKarta:"Χάρτης της Βουλγαρίας",dKarta:"Βρες πόλεις, περιφέρειες και ποτάμια",tVreme:"Βάλε τον χρόνο σε σειρά",dVreme:"Ποιο γεγονός έγινε πρώτα;",
      kind:"Είδος",size:"Δυσκολία",pictures:"Εικόνα και λέξη",cases:"Κεφαλαίο και μικρό γράμμα",pairs:"ζευγάρια",moves:"Κινήσεις",card:"Κάρτα",closed:"κλειστή",pairsDone:"Βρήκες όλα τα ζευγάρια!",again:"Παίξε ξανά",
      easy:"Εύκολο",hard:"Δύσκολο",searchHow:"Σύρε το δάχτυλο πάνω στη λέξη ή πάτησε το πρώτο και το τελευταίο γράμμα της.",searchDone:"Βρήκες όλες τις λέξεις!",wordsLeft:"Λέξεις για αναζήτηση",
      right:"Σωστά!",notRight:"Το σωστό είναι:",following:"Επόμενη ερώτηση",score:"Σωστές απαντήσεις:",passedQ:"Υπέροχα!",tryQ:"Χρειάζεσαι τουλάχιστον 7 σωστές απαντήσεις για να περάσεις. Δοκίμασε ξανά!",question:"Ερώτηση",
      gradove:"Πόλεις",oblasti:"Περιφέρειες",reki:"Ποτάμια",askPlace:"Πού είναι: {x};",askOblast:"Πού είναι η περιφέρεια {x};",thisIs:"Αυτό είναι:",place:"Τοποθεσία",
      askFirst:"Τι έγινε πρώτα;",later:"Υπάρχει κάτι πιο παλιό. Δοκίμασε ξανά.",timeDone:"Τα έβαλες στη σειρά!",timeMany:"Τέλος, αλλά με περισσότερα από 2 λάθη. Δοκίμασε με άλλα γεγονότα!",mistakes:"Λάθη"}
  };
  Object.keys(T).forEach(l=>Object.assign(UI[l],T[l]));

  /* Картинка, дума, род: m = един, f = една, n = едно. */
  const WORDS=`🍌банан m|🚂влак m|🦌елен m|🐰заек m|🦁лъв m|🐘слон m|🐯тигър m|🍞хляб m|🚌автобус m|🐴кон m|🍅домат m|🍋лимон m|🔑ключ m|✈️самолет m|🚢кораб m|✏️молив m|🐺вълк m|🐌охлюв m|🐬делфин m|🎈балон m|🎁подарък m|🥁барабан m|🐧пингвин m|📱телефон m
🍄гъба f|🐸жаба f|🐱котка f|🐻мечка f|🦋пеперуда f|🐟риба f|🧢шапка f|🍎ябълка f|🏠къща f|📖книга f|⭐звезда f|🌙луна f|⚽топка f|🐮крава f|🦊лисица f|🐝пчела f|🚗кола f|🍉диня f|🍓ягода f|🍒череша f|🍐круша f|🎂торта f|🐍змия f|🌹роза f|🐵маймуна f|🐢костенурка f|🌃нощ f
🌳дърво n|🌸цвете n|👁️око n|👂ухо n|☀️слънце n|🐶куче n|🥚яйце n|🐥пиле n|🚲колело n|❤️сърце n|🐷прасе n|🌊море n|✉️писмо n|👶бебе n|🚩знаме n|🛏️легло n|☕кафе n`
    .split(/[|\n]/).map(item=>{ const m=item.match(/^([^а-я]+)([а-я]+) ([mfn])$/); return {pic:m[1],word:m[2],gender:m[3]}; });
  const ONE={m:"един",f:"една",n:"едно"};

  /* Години по gov.bg, БТА и ЕЦБ. */
  const EVENTS=[[681,"Хан Аспарух основава българската държава"],[864,"Княз Борис покръства българите"],[893,"Симеон става владетел на България"],[1018,"България пада под византийска власт"],[1185,"Братята Асен и Петър вдигат въстание"],[1205,"Цар Калоян побеждава кръстоносците при Одрин"],[1393,"Османците превземат Търново"],[1762,"Паисий завършва „История славянобългарска“"],[1835,"Отваря врати първото светско училище в Габрово"],[1870,"Създадена е Българската екзархия"],[1876,"Избухва Априлското въстание"],[1878,"Освобождението на България"],[1885,"Съединението на България"],[1908,"Обявена е Независимостта на България"],[1979,"Първият български космонавт лети в Космоса"],[2007,"България влиза в Европейския съюз"],[2026,"България въвежда еврото"]];

  const esc=text=>text.replace(/"/g,"&quot;");
  const chips=(label,list,name)=>`<div class="ig-chips" role="group" aria-label="${label}" data-group="${name}">${list.map(([id,text])=>`<button type="button" data-value="${id}">${text}</button>`).join("")}</div>`;
  function wireChips(panel,state,restart){
    const mark=()=>panel.querySelectorAll("[data-group]").forEach(group=>group.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===String(state[group.dataset.group])))));
    panel.addEventListener("click",event=>{
      const b=event.target.closest("[data-group] button");
      if(!b) return;
      state[b.parentElement.dataset.group]=b.dataset.value; mark(); restart();
    });
    mark();
  }
  function endBox(box,good,text,again){
    box.innerHTML=`<div class="ig-result ig-end ${good?"won":""}"><p><strong>${text}</strong></p><button type="button" class="ig-btn">${s("again")}</button></div>`;
    $("button",box).addEventListener("click",again);
    $("button",box).focus({preventScroll:true});
    box.firstElementChild.scrollIntoView({block:"nearest"});
    say(text);
  }

  /* ---------- Намери двойките ---------- */
  function startPairs(){
    const panel=$("#dvoiki-panel"), state={kind:"pictures",size:"6"};
    let open=[], moves=0, left=0, timer=0;
    panel.innerHTML=`<div class="ig-options">${chips(s("kind"),[["pictures",s("pictures")],["cases",s("cases")]],"kind")}${chips(s("size"),["6","8","10"].map(n=>[n,`${n} ${s("pairs")}`]),"size")}</div>
      <div class="ig-status"><p>${s("moves")}: <b data-moves></b></p></div><div data-board></div><div data-end></div>`;
    const board=$("[data-board]",panel), end=$("[data-end]",panel);
    function deal(){
      clearTimeout(timer);
      const size=+state.size;
      open=[]; moves=0; left=size; end.innerHTML="";
      const sets=state.kind==="pictures"
        ? shuffled(WORDS.filter(w=>w.word.length<=7)).slice(0,size).map(w=>[["pic",w.pic,w.word],["word",w.word,w.word]])
        : shuffled(window.IGRI.ABC.map(a=>a[0])).slice(0,size).map(l=>[["letter",l,l],["letter",l.toLowerCase(),l.toLowerCase()]]);
      const cards=shuffled(sets.flatMap((pair,i)=>pair.map(c=>[...c,i])));
      board.innerHTML=`<div class="ig-memory" style="--cols:${size===10&&innerWidth>860?5:4}" ${BG}>${cards.map((c,i)=>`<button type="button" data-pair="${c[3]}" data-type="${c[0]}" data-face="${c[1]}" data-name="${c[2]}" data-i="${i+1}"></button>`).join("")}</div>`;
      board.querySelectorAll("button").forEach(b=>turn(b,false));
      $("[data-moves]",panel).textContent=0;
    }
    function turn(b,up){
      b.classList.toggle("open",up);
      b.innerHTML=up?`<span class="${b.dataset.type}">${b.dataset.face}</span>`:`<span class="back" aria-hidden="true">?</span>`;
      b.setAttribute("aria-label",`${s("card")} ${b.dataset.i}: ${up?b.dataset.name:s("closed")}`);
    }
    function closeOpen(){ clearTimeout(timer); open.forEach(b=>turn(b,false)); open=[]; }
    board.addEventListener("click",event=>{
      const b=event.target.closest("button");
      if(!b||b.classList.contains("match")) return;
      if(open.length===2) closeOpen();
      if(open.includes(b)) return;
      turn(b,true); open.push(b); say(b.dataset.name);
      if(open.length<2) return;
      $("[data-moves]",panel).textContent=++moves;
      if(open[0].dataset.pair===open[1].dataset.pair){
        open.forEach(x=>x.classList.add("match")); open=[]; left--;
        say(`${s("found")} ${b.dataset.name}`);
        if(!left){ endBox(end,true,`${s("pairsDone")} ${s("moves")}: ${moves}.`,deal); passedRound("dvoiki",state.kind==="pictures"?"kartinki":"bukvi"); }
      }else timer=setTimeout(closeOpen,1400);
    });
    wireChips(panel,state,deal); deal();
  }

  /* ---------- Търси думата ---------- */
  function startSearch(){
    const panel=$("#tarsene-panel"), state={theme:"animals",size:"easy"};
    const themes=["animals","food","feasts","school","nature"];
    let n=8, cells=[], words=[], found=new Set(), from=-1, drag=null, cursor=0;
    panel.innerHTML=`<div class="ig-options">${chips(s("theme"),themes.map(id=>[id,s(id)]),"theme")}${chips(s("size"),[["easy",s("easy")],["hard",s("hard")]],"size")}</div>
      <div class="ig-search"><div class="ig-letters" role="group" aria-label="${s("letters")}" ${BG}></div><div><p class="ig-lead">${s("searchHow")}</p><ul class="ig-list" aria-label="${s("wordsLeft")}" ${BG}></ul><div data-end></div></div></div>`;
    const box=$(".ig-letters",panel), end=$("[data-end]",panel);
    const BAD=/ХУЙ|ПУТК|КУР|ГЪЗ|ЕБА|ЕБИ|ЛАЙН|ПЕДАЛ|ПИКА|СЕКС|КУЧКА/;
    function build(){
      const hard=state.size==="hard", dirs=hard?[[1,0],[0,1],[1,1]]:[[1,0],[0,1]];
      n=hard?10:8;
      const pool=window.IGRI.THEMES[state.theme].map(x=>x.split("|")[0].toUpperCase()).filter(w=>/^[А-Я]+$/.test(w)&&w.length>=4&&w.length<=n);
      const filler="ААААЕЕЕИИИОООТТННРРССВЛЛКДПМЗБГУЧШЖХЦЪЯФ";
      for(let attempt=0;attempt<400;attempt++){
        const grid=Array(n*n).fill(""), list=shuffled(pool).slice(0,hard?8:6);
        const fits=list.sort((a,b)=>b.length-a.length).every((word,index)=>{
          for(let t=0;t<120;t++){
            const [dx,dy]=dirs[(index+t)%dirs.length];
            const x=Math.floor(Math.random()*(dx?n-word.length+1:n)), y=Math.floor(Math.random()*(dy?n-word.length+1:n));
            const at=[...word].map((_,i)=>(y+dy*i)*n+x+dx*i);
            if(at.every((c,i)=>!grid[c]||grid[c]===word[i])){ at.forEach((c,i)=>{ grid[c]=word[i]; }); return true; }
          }
          return false;
        });
        if(!fits) continue;
        const full=grid.map(ch=>ch||filler[Math.floor(Math.random()*filler.length)]);
        const lines=[];
        for(let i=0;i<n;i++){ lines.push(full.slice(i*n,i*n+n).join("")); lines.push(full.filter((_,c)=>c%n===i).join("")); }
        if(lines.some(l=>BAD.test(l)||BAD.test([...l].reverse().join("")))) continue;
        cells=full; words=list; return;
      }
    }
    function deal(){
      build(); found=new Set(); from=-1; drag=null; cursor=0; end.innerHTML="";
      box.style.setProperty("--n",n);
      box.innerHTML=cells.map((ch,i)=>`<button type="button" data-c="${i}" tabindex="${i?-1:0}">${ch}</button>`).join("");
      list();
    }
    const list=()=>{ $(".ig-list",panel).innerHTML=words.map(w=>`<li class="${found.has(w)?"found":""}">${w.toLowerCase()}</li>`).join(""); };
    function line(a,b){
      const ax=a%n, ay=Math.floor(a/n), dx=b%n-ax, dy=Math.floor(b/n)-ay, len=Math.max(Math.abs(dx),Math.abs(dy));
      if(!len) return [a];
      const sx=Math.abs(dx)*2>=len?Math.sign(dx):0, sy=Math.abs(dy)*2>=len?Math.sign(dy):0, out=[];
      for(let i=0;i<=len;i++){ const x=ax+sx*i, y=ay+sy*i; if(x<0||y<0||x>=n||y>=n) break; out.push(y*n+x); }
      return out;
    }
    const paint=at=>box.querySelectorAll("button").forEach((b,i)=>b.classList.toggle("pick",at.includes(i)));
    function pick(at){
      const text=at.map(i=>cells[i]).join(""), back=[...text].reverse().join("");
      const word=words.find(w=>!found.has(w)&&(w===text||w===back));
      paint([]); from=-1;
      if(!word) return;
      found.add(word); at.forEach(i=>box.children[i].classList.add("found")); list();
      say(`${s("found")} ${word.toLowerCase()}`);
      if(found.size===words.length){ endBox(end,true,s("searchDone"),deal); passedRound("tarsene",state.size==="easy"?"lesno":"trudno"); }
    }
    function tap(i){
      if(from<0){ from=i; paint([i]); }
      else if(from===i){ from=-1; paint([]); }
      else pick(line(from,i));
    }
    const cellAt=event=>{ const r=box.children[0].getBoundingClientRect(), r2=box.children[1].getBoundingClientRect(), step=r2.left-r.left; const x=Math.floor((event.clientX-r.left+1)/step), y=Math.floor((event.clientY-r.top+1)/step); return x<0||y<0||x>=n||y>=n?-1:y*n+x; };
    box.addEventListener("pointerdown",event=>{
      const i=cellAt(event);
      if(i<0||event.button||drag) return;
      event.preventDefault(); drag={id:event.pointerId,start:i,at:[i],moved:false}; box.setPointerCapture(event.pointerId);
    });
    box.addEventListener("pointermove",event=>{
      if(!drag||event.pointerId!==drag.id) return;
      const i=cellAt(event);
      if(i<0||(!drag.moved&&i===drag.start)) return;
      drag.moved=true; from=-1; drag.at=line(drag.start,i); paint(drag.at);
    });
    const up=(event,cancel)=>{
      if(!drag||event.pointerId!==drag.id) return;
      const d=drag; drag=null;
      if(cancel){ paint([]); return; }
      if(d.moved) pick(d.at); else tap(d.start);
    };
    box.addEventListener("pointerup",event=>up(event,false));
    box.addEventListener("pointercancel",event=>up(event,true));
    box.addEventListener("click",event=>{ const b=event.target.closest("button"); if(b&&event.detail===0) tap(+b.dataset.c); });
    box.addEventListener("keydown",event=>{
      const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:n,ArrowUp:-n}[event.key];
      if(!step) return;
      event.preventDefault();
      const next=cursor+step;
      if(next<0||next>=n*n||(Math.abs(step)===1&&Math.floor(next/n)!==Math.floor(cursor/n))) return;
      box.children[cursor].tabIndex=-1; cursor=next; box.children[cursor].tabIndex=0; box.children[cursor].focus();
    });
    wireChips(panel,state,deal); deal();
  }

  /* ---------- Общ ход на игрите с 10 въпроса ---------- */
  function quiz(panel,igra){
    const q={index:0,good:0,locked:false,results:[],timer:0};
    q.pips=()=>`<div class="ig-pips" role="img" aria-label="${s("question")} ${Math.min(q.index+1,10)}/10">${Array.from({length:10},(_,i)=>`<i class="${q.results[i]===undefined?"":q.results[i]?"good":"bad"}"></i>`).join("")}</div>`;
    q.reset=()=>{ clearTimeout(q.timer); Object.assign(q,{index:0,good:0,locked:false,results:[]}); };
    /* Верният отговор продължава сам, след грешка детето натиска бутона. */
    q.answer=(good,slot,next)=>{
      q.locked=true; q.results.push(good); if(good) q.good++;
      const go=()=>{ q.index++; q.locked=false; next(); };
      if(good) q.timer=setTimeout(go,1100);
      else{ slot.innerHTML=`<button type="button" class="ig-btn">${s("following")}</button>`; $("button",slot).addEventListener("click",go); $("button",slot).focus({preventScroll:true}); }
    };
    q.finish=(box,kind,again)=>{
      const pass=q.good>=7;
      endBox(box,pass,`${pass?s("passedQ"):""} ${s("score")} ${q.good}/10. ${pass?"":s("tryQ")}`.trim(),again);
      if(pass) passedRound(igra,kind);
    };
    return q;
  }

  /* ---------- Един, една, едно ---------- */
  function startGender(){
    const panel=$("#rod-panel"), q=quiz(panel,"rod");
    let items=[];
    function deal(){
      q.reset();
      const by=g=>shuffled(WORDS.filter(w=>w.gender===g));
      items=shuffled([...by("m").slice(0,3),...by("f").slice(0,3),...by("n").slice(0,3),shuffled(WORDS)[0]].filter((w,i,a)=>a.indexOf(w)===i));
      while(items.length<10){ const extra=shuffled(WORDS).find(w=>!items.includes(w)); items.push(extra); }
      draw();
    }
    function draw(){
      if(q.index>=10){ panel.innerHTML=`<div class="ig-status">${q.pips()}</div><div data-end></div>`; return q.finish($("[data-end]",panel),"rund",deal); }
      const item=items[q.index];
      panel.innerHTML=`<div class="ig-status">${q.pips()}<p class="ig-say" data-say></p></div>
        <div class="ig-gender"><div class="pic" aria-hidden="true">${item.pic}</div><div class="phrase" ${BG}><b>&nbsp;</b> ${item.word}</div>
        <div class="ig-three" ${BG}>${Object.entries(ONE).map(([g,w])=>`<button type="button" data-g="${g}">${w}</button>`).join("")}</div><div data-next></div></div>`;
      if(q.index) $(".ig-three button",panel).focus({preventScroll:true});
    }
    panel.addEventListener("click",event=>{
      const b=event.target.closest("[data-g]");
      if(!b||q.locked) return;
      const item=items[q.index], good=b.dataset.g===item.gender, phrase=`${ONE[item.gender]} ${item.word}`;
      b.classList.add(good?"good":"bad");
      panel.querySelector(`[data-g="${item.gender}"]`).classList.add("good");
      panel.querySelectorAll("[data-g]").forEach(x=>x.setAttribute("aria-disabled","true"));
      const gap=$(".phrase b",panel); gap.textContent=ONE[item.gender]; gap.className=good?"good":"bad";
      const line=$("[data-say]",panel); line.className=`ig-say ${good?"good":"bad"}`; line.textContent=good?s("right"):`${s("notRight")} ${phrase}`;
      say(`${good?s("right"):s("notRight")} ${phrase}`);
      q.answer(good,$("[data-next]",panel),draw);
    });
    deal();
  }

  /* ---------- Карта на България ---------- */
  function startMap(){
    const panel=$("#karta-panel"), M=window.IGRI_KARTA, q=quiz(panel,"karta"), state={kind:"gradove"};
    let asks=[];
    panel.innerHTML=`${chips(s("kind"),["gradove","oblasti","reki"].map(k=>[k,s(k)]),"kind")}<div data-game></div><div data-end></div>`;
    const game=$("[data-game]",panel), end=$("[data-end]",panel);
    function deal(){
      q.reset(); end.innerHTML=""; game.hidden=false;
      const names=M[state.kind].map(item=>item[0]).filter(name=>name!=="Софийска");
      asks=shuffled(names).slice(0,10);
      const land=M.oblasti.map(o=>`<path d="${o[3]}"/>`).join("");
      const hits=M[state.kind].map((item,i)=>{
        const [name,x,y,d]=item;
        const shape=state.kind==="gradove"?`<circle class="zone" cx="${x}" cy="${y}" r="38"/><circle class="mark" cx="${x}" cy="${y}" r="15"/>`
          :state.kind==="reki"?`<path class="zone" d="${d}"/><path class="mark" d="${d}"/>`:`<path class="mark" d="${d}"/>`;
        return `<g class="hit ${{gradove:"grad",oblasti:"oblast",reki:"reka"}[state.kind]}" data-name="${esc(name)}" role="button" tabindex="0" aria-label="${s("place")} ${i+1}">${shape}</g>`;
      }).join("");
      game.innerHTML=`<div class="ig-status"><h2 class="ig-ask"></h2><div data-pips></div></div>
        <div class="ig-mapbox"><svg class="ig-map" viewBox="0 0 ${M.w} ${M.h}" role="group" aria-label="${s("tKarta")}" ${BG}>${state.kind==="oblasti"?"":`<g class="land">${land}</g>`}${hits}<g data-labels></g></svg></div>
        <div class="ig-mapfoot"><p class="ig-say" data-say></p><div data-next></div></div>`;
      draw();
    }
    function draw(){
      if(q.index>=10){ game.hidden=true; return q.finish(end,state.kind,deal); }
      $(".ig-ask",game).textContent=s(state.kind==="oblasti"?"askOblast":"askPlace").replace("{x}",asks[q.index]);
      $("[data-pips]",game).innerHTML=q.pips();
      $("[data-labels]",game).innerHTML=""; $("[data-say]",game).textContent=""; $("[data-next]",game).innerHTML="";
      game.querySelectorAll(".hit").forEach(h=>h.classList.remove("good","bad"));
      say($(".ig-ask",game).textContent);
    }
    const label=name=>{
      const [,x,y]=M[state.kind].find(item=>item[0]===name), half=name.length*(innerWidth<=860?14:10)+8;
      const up=state.kind==="gradove"?(y<70?62:-28):12;
      return `<text x="${Math.min(M.w-half,Math.max(half,x))}" y="${y+up}">${name}</text>`;
    };
    function choose(hit){
      if(q.locked||q.index>=10) return;
      const name=hit.dataset.name, want=asks[q.index], good=name===want;
      const target=[...game.querySelectorAll(".hit")].find(h=>h.dataset.name===want);
      target.classList.add("good"); if(!good) hit.classList.add("bad");
      $("[data-labels]",game).innerHTML=label(want)+(good?"":label(name));
      const line=$("[data-say]",game); line.className=`ig-say ${good?"good":"bad"}`;
      line.textContent=good?s("right"):`${s("thisIs")} ${name}.`;
      say(line.textContent);
      q.answer(good,$("[data-next]",game),draw);
    }
    game.addEventListener("click",event=>{ const hit=event.target.closest(".hit"); if(hit) choose(hit); });
    game.addEventListener("keydown",event=>{ const hit=event.target.closest(".hit"); if(hit&&(event.key==="Enter"||event.key===" ")){ event.preventDefault(); choose(hit); } });
    wireChips(panel,state,deal); deal();
  }

  /* ---------- Подреди времето ---------- */
  function startTime(){
    const panel=$("#vreme-panel"), state={size:"easy"};
    let rest=[], line=[], wrong=0;
    panel.innerHTML=`${chips(s("size"),[["easy",s("easy")],["hard",s("hard")]],"size")}<div data-game></div><div data-end></div>`;
    const game=$("[data-game]",panel), end=$("[data-end]",panel);
    function deal(){
      const gap=state.size==="easy"?90:0, count=state.size==="easy"?4:6;
      do{ rest=shuffled(EVENTS).slice(0,count); const years=rest.map(e=>e[0]).sort((a,b)=>a-b); if(years.every((y,i)=>!i||y-years[i-1]>gap)) break; }while(true);
      line=[]; wrong=0; end.innerHTML=""; game.count=count; draw();
    }
    function draw(text,bad){
      game.innerHTML=`<div class="ig-status"><h2 class="ig-ask">${rest.length?s("askFirst"):""}</h2><p>${s("mistakes")}: <b>${wrong}</b></p></div>
        <div class="ig-time"><div><div class="ig-events" ${BG}>${rest.map(e=>`<button type="button" data-year="${e[0]}" class="${bad===e[0]?"bad":""}">${e[1]}</button>`).join("")}</div><p class="ig-say bad">${text||""}</p></div>
        <ol class="ig-line" ${BG}>${Array.from({length:game.count},(_,i)=>line[i]?`<li><b>${line[i][0]}</b><span>${line[i][1]}</span></li>`:`<li class="empty"></li>`).join("")}</ol></div>`;
      if(!rest.length){ game.querySelector(".ig-time").firstElementChild.append(end); }
    }
    game.addEventListener("click",event=>{
      const b=event.target.closest("[data-year]");
      if(!b) return;
      const year=+b.dataset.year, at=rest.findIndex(e=>e[0]===year);
      if(rest.some(e=>e[0]<year)){ wrong++; draw(s("later"),year); say(s("later")); game.querySelector(`[data-year="${year}"]`).focus({preventScroll:true}); return; }
      line.push(rest.splice(at,1)[0]);
      if(rest.length===1) line.push(rest.pop());
      say(`${year}: ${line.find(e=>e[0]===year)[1]}`);
      draw();
      if(rest.length) return $("[data-year]",game).focus({preventScroll:true});
      const pass=wrong<=2;
      endBox(end,pass,s(pass?"timeDone":"timeMany"),()=>{ panel.append(end); deal(); });
      if(pass) passedRound("vreme",state.size==="easy"?"lesno":"trudno");
    });
    wireChips(panel,state,()=>{ panel.append(end); deal(); }); deal();
  }

  GAMES.push(
    {id:"dvoiki",title:"tDvoiki",text:"dDvoiki",start:startPairs},
    {id:"tarsene",title:"tTarsene",text:"dTarsene",start:startSearch},
    {id:"rod",title:"tRod",text:"dRod",start:startGender},
    {id:"karta",title:"tKarta",text:"dKarta",start:startMap},
    {id:"vreme",title:"tVreme",text:"dVreme",start:startTime}
  );
})();
