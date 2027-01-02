/* Игри: изборът на игра, азбука с картинки, бесеница и думи от букви. Другите игри са в igri-2.js.
   Думите, подсказките и нивата са в igri-dumi.js.
   Премината игра се съобщава със събитието bsa:igra на document, detail = {igra, id}. */
(function(){
  "use strict";
  const UI={
    bg:{title:"Игри",allGames:"Всички игри",abcSeen:"Разгледани букви",dAzbuka:"Буква, дума и картинка",dBesenica:"Познай думата буква по буква",dDumi:"Свържи буквите в думи",tabAbc:"Азбука",tabHang:"Бесеница",tabWords:"Думи от букви",
      abcLead:"Докосни буква и виж дума с нея.",listen:"Чуй думата",prevL:"Предишна буква",nextL:"Следваща буква",softNote:"С „ь“ не започва нито една дума.",
      theme:"Тема",all:"Всички",animals:"Животни",food:"Храна",bulgaria:"България",feasts:"Празници",school:"Училище",nature:"Природа",history:"История",own:"Моя дума",
      clue:"Подсказка",left:"Оставащи грешки",won:"Позна думата!",lost:"Този път не позна. Думата е:",next:"Нова дума",known:"Познати думи",reveal:"Покажи буква",
      ownTitle:"Измисли дума за приятел",ownText:"Напиши я, без другият да гледа, и му дай да познава.",ownLabel:"Тайна дума",show:"Покажи",hide:"Скрий",start:"Започни",ownErr:"Напиши от 2 до 20 български букви.",ownClue:"Думата я измисли твой приятел.",another:"Друга тайна дума",
      level:"Ниво",of:"от",howto:"Свържи буквите с пръст или ги докосвай една по една.",check:"Провери",clear:"Изчисти",shuffle:"Разбъркай",hint:"Помощ",bonus:"Допълнителни думи",
      found:"Браво!",already:"Тази дума вече е намерена.",isBonus:"Допълнителна дума:",wrong:"Няма такава дума тук. Опитай пак.",done:"Всички думи са намерени!",nextLevel:"Следващо ниво",finish:"Премина всички нива!",levels:"Всички нива",back:"Към играта",board:"Думи за намиране",letters:"Букви",letter:"Буква",keyboard:"Клавиатура",word:"Дума",empty:"празно"},
    en:{title:"Games",allGames:"All games",abcSeen:"Letters seen",dAzbuka:"A letter, a word and a picture",dBesenica:"Guess the word letter by letter",dDumi:"Link the letters into words",tabAbc:"Alphabet",tabHang:"Hangman",tabWords:"Word builder",
      abcLead:"Tap a letter to see a word with it.",listen:"Hear the word",prevL:"Previous letter",nextL:"Next letter",softNote:"No word starts with “ь”.",
      theme:"Topic",all:"All",animals:"Animals",food:"Food",bulgaria:"Bulgaria",feasts:"Holidays",school:"School",nature:"Nature",history:"History",own:"My word",
      clue:"Clue",left:"Mistakes left",won:"You guessed it!",lost:"Not this time. The word is:",next:"New word",known:"Words guessed",reveal:"Show a letter",
      ownTitle:"Pick a word for a friend",ownText:"Type it while they look away, then let them guess.",ownLabel:"Secret word",show:"Show",hide:"Hide",start:"Start",ownErr:"Type 2 to 20 Bulgarian letters.",ownClue:"A friend chose this word.",another:"Another secret word",
      level:"Level",of:"of",howto:"Swipe across the letters or tap them one by one.",check:"Check",clear:"Clear",shuffle:"Shuffle",hint:"Help",bonus:"Extra words",
      found:"Well done!",already:"You already found this word.",isBonus:"Extra word:",wrong:"That word isn’t here. Try again.",done:"You found all the words!",nextLevel:"Next level",finish:"You finished every level!",levels:"All levels",back:"Back to the game",board:"Words to find",letters:"Letters",letter:"Letter",keyboard:"Keyboard",word:"Word",empty:"empty"},
    es:{title:"Juegos",allGames:"Todos los juegos",abcSeen:"Letras vistas",dAzbuka:"Una letra, una palabra y un dibujo",dBesenica:"Adivina la palabra letra a letra",dDumi:"Une las letras y forma palabras",tabAbc:"Alfabeto",tabHang:"Ahorcado",tabWords:"Forma palabras",
      abcLead:"Toca una letra y mira una palabra que la lleva.",listen:"Escuchar la palabra",prevL:"Letra anterior",nextL:"Letra siguiente",softNote:"Ninguna palabra empieza por «ь».",
      theme:"Tema",all:"Todos",animals:"Animales",food:"Comida",bulgaria:"Bulgaria",feasts:"Fiestas",school:"Escuela",nature:"Naturaleza",history:"Historia",own:"Mi palabra",
      clue:"Pista",left:"Errores que quedan",won:"¡Has acertado!",lost:"Esta vez no. La palabra es:",next:"Otra palabra",known:"Palabras acertadas",reveal:"Mostrar una letra",
      ownTitle:"Piensa una palabra para un amigo",ownText:"Escríbela sin que la vea y deja que la adivine.",ownLabel:"Palabra secreta",show:"Mostrar",hide:"Ocultar",start:"Empezar",ownErr:"Escribe entre 2 y 20 letras búlgaras.",ownClue:"Esta palabra la eligió un amigo.",another:"Otra palabra secreta",
      level:"Nivel",of:"de",howto:"Une las letras con el dedo o tócalas una a una.",check:"Comprobar",clear:"Borrar",shuffle:"Mezclar",hint:"Ayuda",bonus:"Palabras extra",
      found:"¡Muy bien!",already:"Ya has encontrado esta palabra.",isBonus:"Palabra extra:",wrong:"Esa palabra no está aquí. Prueba otra vez.",done:"¡Has encontrado todas las palabras!",nextLevel:"Siguiente nivel",finish:"¡Has superado todos los niveles!",levels:"Todos los niveles",back:"Volver al juego",board:"Palabras por encontrar",letters:"Letras",letter:"Letra",keyboard:"Teclado",word:"Palabra",empty:"vacío"},
    it:{title:"Giochi",allGames:"Tutti i giochi",abcSeen:"Lettere viste",dAzbuka:"Una lettera, una parola e un’immagine",dBesenica:"Indovina la parola lettera per lettera",dDumi:"Unisci le lettere e forma parole",tabAbc:"Alfabeto",tabHang:"L’impiccato",tabWords:"Forma le parole",
      abcLead:"Tocca una lettera e guarda una parola che la contiene.",listen:"Ascolta la parola",prevL:"Lettera precedente",nextL:"Lettera successiva",softNote:"Nessuna parola inizia con «ь».",
      theme:"Tema",all:"Tutti",animals:"Animali",food:"Cibo",bulgaria:"Bulgaria",feasts:"Feste",school:"Scuola",nature:"Natura",history:"Storia",own:"La mia parola",
      clue:"Indizio",left:"Errori rimasti",won:"Hai indovinato!",lost:"Questa volta no. La parola è:",next:"Nuova parola",known:"Parole indovinate",reveal:"Mostra una lettera",
      ownTitle:"Pensa una parola per un amico",ownText:"Scrivila senza farla vedere e lascialo indovinare.",ownLabel:"Parola segreta",show:"Mostra",hide:"Nascondi",start:"Inizia",ownErr:"Scrivi da 2 a 20 lettere bulgare.",ownClue:"Questa parola l’ha scelta un amico.",another:"Un’altra parola segreta",
      level:"Livello",of:"di",howto:"Unisci le lettere con il dito o toccale una alla volta.",check:"Controlla",clear:"Cancella",shuffle:"Mescola",hint:"Aiuto",bonus:"Parole extra",
      found:"Bravo!",already:"Hai già trovato questa parola.",isBonus:"Parola extra:",wrong:"Questa parola qui non c’è. Riprova.",done:"Hai trovato tutte le parole!",nextLevel:"Livello successivo",finish:"Hai superato tutti i livelli!",levels:"Tutti i livelli",back:"Torna al gioco",board:"Parole da trovare",letters:"Lettere",letter:"Lettera",keyboard:"Tastiera",word:"Parola",empty:"vuoto"},
    el:{title:"Παιχνίδια",allGames:"Όλα τα παιχνίδια",abcSeen:"Γράμματα που είδες",dAzbuka:"Ένα γράμμα, μια λέξη και μια εικόνα",dBesenica:"Βρες τη λέξη γράμμα γράμμα",dDumi:"Ένωσε τα γράμματα σε λέξεις",tabAbc:"Αλφάβητο",tabHang:"Κρεμάλα",tabWords:"Φτιάξε λέξεις",
      abcLead:"Πάτησε ένα γράμμα και δες μια λέξη που το έχει.",listen:"Άκου τη λέξη",prevL:"Προηγούμενο γράμμα",nextL:"Επόμενο γράμμα",softNote:"Καμία λέξη δεν αρχίζει με «ь».",
      theme:"Θέμα",all:"Όλα",animals:"Ζώα",food:"Φαγητό",bulgaria:"Βουλγαρία",feasts:"Γιορτές",school:"Σχολείο",nature:"Φύση",history:"Ιστορία",own:"Η λέξη μου",
      clue:"Στοιχείο",left:"Λάθη που απομένουν",won:"Τη βρήκες!",lost:"Όχι αυτή τη φορά. Η λέξη είναι:",next:"Νέα λέξη",known:"Λέξεις που βρήκες",reveal:"Δείξε ένα γράμμα",
      ownTitle:"Διάλεξε μια λέξη για έναν φίλο",ownText:"Γράψ’ την χωρίς να βλέπει και άφησέ τον να μαντέψει.",ownLabel:"Μυστική λέξη",show:"Εμφάνιση",hide:"Απόκρυψη",start:"Έναρξη",ownErr:"Γράψε από 2 έως 20 βουλγαρικά γράμματα.",ownClue:"Αυτή τη λέξη τη διάλεξε ένας φίλος.",another:"Άλλη μυστική λέξη",
      level:"Επίπεδο",of:"από",howto:"Ένωσε τα γράμματα με το δάχτυλο ή πάτησέ τα ένα ένα.",check:"Έλεγχος",clear:"Καθαρισμός",shuffle:"Ανακάτεμα",hint:"Βοήθεια",bonus:"Επιπλέον λέξεις",
      found:"Μπράβο!",already:"Αυτή τη λέξη την έχεις ήδη βρει.",isBonus:"Επιπλέον λέξη:",wrong:"Αυτή η λέξη δεν υπάρχει εδώ. Δοκίμασε ξανά.",done:"Βρήκες όλες τις λέξεις!",nextLevel:"Επόμενο επίπεδο",finish:"Ολοκλήρωσες όλα τα επίπεδα!",levels:"Όλα τα επίπεδα",back:"Πίσω στο παιχνίδι",board:"Λέξεις για εύρεση",letters:"Γράμματα",letter:"Γράμμα",keyboard:"Πληκτρολόγιο",word:"Λέξη",empty:"κενό"}
  };
  const language=typeof getLang==="function"&&UI[getLang()]?getLang():"bg";
  const s=key=>UI[language][key]||UI.bg[key]||key;
  const {ABC,THEMES,LEVELS}=window.IGRI;
  const LETTERS=ABC.map(item=>item[0]);
  const BG='lang="bg" translate="no"';
  const $=(selector,root=document)=>root.querySelector(selector);
  const live=$("#igLive");
  const say=text=>{ live.textContent=""; setTimeout(()=>{ live.textContent=text; },30); };

  const KEY="bsa_igri";
  let saved={};
  try{ saved=JSON.parse(localStorage.getItem(KEY)||"{}")||{}; }catch(e){}
  const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(saved)); }catch(e){} };
  const shuffled=list=>{ const a=[...list]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

  /* ---------- Премината игра ---------- */
  function passed(igra,id){ document.dispatchEvent(new CustomEvent("bsa:igra",{detail:{igra,id:String(id)}})); }
  /* При игрите със случайни рундове се броят до 5 успешни рунда от вид. */
  function passedRound(igra,kind){
    const key=`${igra}-${kind}`;
    saved.rounds=saved.rounds&&typeof saved.rounds==="object"?saved.rounds:{};
    saved.rounds[key]=(saved.rounds[key]||0)+1; save();
    if(saved.rounds[key]<=5) passed(igra,`${kind}-${saved.rounds[key]}`);
  }

  /* ---------- Избор на игра ---------- */
  const GAMES=[
    {id:"azbuka",title:"tabAbc",text:"dAzbuka"},
    {id:"besenica",title:"tabHang",text:"dBesenica"},
    {id:"dumi",title:"tabWords",text:"dDumi",open:()=>placeWheel()}
  ];
  const siteName=document.title.split(" | ").slice(1).join(" | ");
  let tab="";
  function openTab(name,focus){
    const game=GAMES.find(item=>item.id===name);
    tab=game?game.id:"";
    GAMES.forEach(item=>{ $(`#${item.id}-panel`).hidden=item!==game; });
    $("#igPicker").hidden=!!game;
    $("#igAll").hidden=!game;
    $("#igTitle").textContent=s(game?game.title:"title");
    document.title=`${s(game?game.title:"title")} | ${siteName}`;
    if(game?.start){ game.start(); game.start=null; }
    game?.open?.();
    if(focus){ $("#igTitle").tabIndex=-1; $("#igTitle").focus({preventScroll:true}); scrollTo(0,0); }
  }
  function start(){
    $("#igAll").textContent=s("allGames");
    $("#igPicker").innerHTML=GAMES.map(game=>`<a href="#${game.id}"><img src="assets/images/resources/igri-${game.id}.jpg" alt="" width="1400" height="788" loading="lazy"><strong>${s(game.title)}</strong><span>${s(game.text)}</span></a>`).join("");
    openTab(location.hash.slice(1));
  }
  history.scrollRestoration="manual";
  window.addEventListener("hashchange",()=>openTab(location.hash.slice(1),true));
  /* Преди общия код на сайта за връзки с #, който превърта към място в страницата. */
  document.addEventListener("click",event=>{
    const link=event.target.closest("#igPicker a,#igAll");
    if(!link||event.ctrlKey||event.metaKey||event.shiftKey) return;
    event.preventDefault(); event.stopPropagation();
    const id=link.getAttribute("href").slice(1);
    history.pushState(null,"",id?`#${id}`:location.pathname);
    openTab(id,true);
  },true);
  window.IGRI_API={UI,GAMES,$,BG,s,language,say,saved,save,shuffled,passedRound,current:()=>tab};
  document.addEventListener("DOMContentLoaded",start);

  /* ---------- Азбука ---------- */
  let abcIndex=0, voice=null;
  saved.abc=Array.isArray(saved.abc)?saved.abc:[];
  $("#azbuka-panel").innerHTML=`
    <div class="ig-abc">
      <div class="ig-card" id="abcCard"></div>
      <div>
        <p class="ig-lead">${s("abcLead")} <span class="ig-seen">${s("abcSeen")}: <b id="abcSeen"></b></span></p>
        <div class="ig-abc-grid" ${BG}>${LETTERS.map((l,i)=>`<button type="button" data-letter="${i}">${l}</button>`).join("")}</div>
      </div>
    </div>`;
  function drawLetter(announce){
    const [letter,word,picture]=ABC[abcIndex];
    const at=word.indexOf(letter.toLowerCase());
    $("#abcCard").innerHTML=`
      <div class="ig-card-letters" ${BG}>${letter}<span>${letter.toLowerCase()}</span></div>
      <div class="ig-card-picture" aria-hidden="true">${picture}</div>
      <div class="ig-card-word" ${BG}>${word.slice(0,at)}<b>${word[at]}</b>${word.slice(at+1)}</div>
      ${letter==="Ь"?`<p class="ig-card-note">${s("softNote")}</p>`:""}
      <div class="ig-card-nav">
        <button type="button" class="ig-round" data-step="-1" aria-label="${s("prevL")}">←</button>
        ${voice?`<button type="button" class="ig-btn ig-btn-light" data-listen>${s("listen")}</button>`:""}
        <button type="button" class="ig-round" data-step="1" aria-label="${s("nextL")}">→</button>
      </div>`;
    document.querySelectorAll(".ig-abc-grid button").forEach((b,i)=>b.setAttribute("aria-pressed",String(i===abcIndex)));
    if(announce){
      say(`${letter}: ${word}`);
      if(!saved.abc.includes(letter)){ saved.abc.push(letter); save(); if(saved.abc.length===ABC.length) passed("azbuka","vsichki"); }
    }
    $("#abcSeen").textContent=`${saved.abc.length}/${ABC.length}`;
    document.querySelectorAll(".ig-abc-grid button").forEach((b,i)=>b.classList.toggle("seen",saved.abc.includes(LETTERS[i])));
  }
  $("#azbuka-panel").addEventListener("click",event=>{
    const letter=event.target.closest("[data-letter]"), step=event.target.closest("[data-step]");
    if(letter){ abcIndex=+letter.dataset.letter; drawLetter(true); }
    if(step){
      const move=step.dataset.step;
      abcIndex=(abcIndex+ +move+ABC.length)%ABC.length;
      drawLetter(true);
      $(`[data-step="${move}"]`).focus({preventScroll:true});
    }
    if(event.target.closest("[data-listen]")&&voice){
      const speech=new SpeechSynthesisUtterance(ABC[abcIndex][1]);
      speech.voice=voice; speech.lang="bg-BG"; speech.rate=.8;
      speechSynthesis.cancel(); speechSynthesis.speak(speech);
    }
  });
  /* Бутонът „Чуй“ се показва само ако устройството има собствен български глас. */
  function findVoice(){
    const found=speechSynthesis.getVoices().find(v=>/^bg/i.test(v.lang)&&v.localService)||null;
    if(found&&!voice){ voice=found; drawLetter(); }
  }
  drawLetter();
  if("speechSynthesis" in window){ findVoice(); speechSynthesis.addEventListener?.("voiceschanged",findVoice); }

  /* ---------- Бесеница ---------- */
  const MAX=8;
  const THEME_IDS=["all",...Object.keys(THEMES),"own"];
  const queues={};
  let hang={theme:THEME_IDS.includes(saved.theme)&&saved.theme!=="own"?saved.theme:"all",word:"",clue:"",used:new Set(),wrong:0,over:""};
  $("#besenica-panel").innerHTML=`
    <div class="ig-chips" role="group" aria-label="${s("theme")}">${THEME_IDS.map(id=>`<button type="button" data-theme="${id}">${s(id)}</button>`).join("")}</div>
    <form class="ig-own" id="hangOwn" hidden autocomplete="off">
      <h2>${s("ownTitle")}</h2><p>${s("ownText")}</p>
      <label for="ownWord">${s("ownLabel")}</label>
      <div class="ig-own-row"><input id="ownWord" class="is-secret" type="text" maxlength="24" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="ownError" ${BG}>
      <button type="button" class="ig-btn ig-btn-light" id="ownShow" aria-pressed="false">${s("show")}</button>
      <button type="submit" class="ig-btn">${s("start")}</button></div>
      <p class="ig-error" id="ownError" role="alert"></p>
    </form>
    <div class="ig-hang" id="hangGame">
      <div class="ig-board">
        <svg viewBox="0 0 240 220" aria-hidden="true">
          <path class="ground" d="M14 208c40-3 160 2 212-1"/>
          <g class="balloon"><path d="M120 43L145 138"/><ellipse cx="120" cy="24" rx="15" ry="18" fill="#ffc83a"/></g>
          <g class="balloon"><path d="M82 53L145 138"/><ellipse cx="82" cy="34" rx="15" ry="18" fill="#ff8d7a"/></g>
          <g class="balloon"><path d="M158 53L145 138"/><ellipse cx="158" cy="34" rx="15" ry="18" fill="#c3e3f4"/></g>
          <g class="balloon"><path d="M48 77L145 138"/><ellipse cx="48" cy="58" rx="15" ry="18" fill="#ffffff"/></g>
          <g class="balloon"><path d="M192 77L145 138"/><ellipse cx="192" cy="58" rx="15" ry="18" fill="#ffc83a"/></g>
          <g class="balloon"><path d="M100 81L145 138"/><ellipse cx="100" cy="62" rx="15" ry="18" fill="#ff8d7a"/></g>
          <g class="balloon"><path d="M140 81L145 138"/><ellipse cx="140" cy="62" rx="15" ry="18" fill="#c3e3f4"/></g>
          <g class="balloon"><path d="M172 113L145 138"/><ellipse cx="172" cy="94" rx="15" ry="18" fill="#ffffff"/></g>
          <path d="M120 171v-24M120 155l25-17M120 155l-19 13M120 171l-12 36M120 171l12 36"/><circle cx="120" cy="131" r="16"/><path d="M114 128v.5M126 128v.5"/>
          <path class="smile" d="M113 136q7 7 14 0"/><path class="calm" d="M115 138h10"/>
        </svg>
        <p class="ig-left"><span>${s("left")}</span> <b id="hangLeft"></b></p>
      </div>
      <div class="ig-play">
        <p class="ig-clue"><b>${s("clue")}</b> <span id="hangClue" ${BG}></span></p>
        <div class="ig-slots" id="hangSlots" role="img" ${BG}></div>
        <div class="ig-result" id="hangResult" hidden><p><strong></strong></p><button type="button" class="ig-btn" id="hangNext"></button></div>
        <div class="ig-keys" id="hangKeys" role="group" aria-label="${s("keyboard")}" ${BG}>${LETTERS.map(l=>`<button type="button" data-key="${l}">${l}</button>`).join("")}</div>
        <div class="ig-foot"><button type="button" class="ig-btn ig-btn-light" id="hangReveal">${s("reveal")} (−1)</button><span>${s("known")}: <b id="hangKnown"></b></span></div>
      </div>
    </div>`;
  function nextWord(theme){
    if(!queues[theme]||!queues[theme].length){
      const list=theme==="all"?Object.values(THEMES).flat():THEMES[theme];
      queues[theme]=shuffled(list);
      if(queues[theme].at(-1).split("|")[0].toUpperCase()===hang.word) queues[theme].reverse();
    }
    return queues[theme].pop().split("|");
  }
  function startHang(word,clue){
    hang={...hang,text:word,word:word.toUpperCase(),clue,used:new Set(),wrong:0,over:""};
    $("#hangGame").hidden=false;
    $("#hangOwn").hidden=true;
    drawHang();
  }
  function setTheme(theme){
    hang.theme=theme;
    if(theme==="own"){
      $("#hangGame").hidden=true; $("#hangOwn").hidden=false;
      $("#ownWord").value=""; $("#ownError").textContent=""; secret(true);
      drawChips(); $("#ownWord").focus();
      return;
    }
    saved.theme=theme; save();
    startHang(...nextWord(theme));
  }
  const drawChips=()=>document.querySelectorAll("[data-theme]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.theme===hang.theme)));
  function drawHang(){
    drawChips();
    $("#hangClue").textContent=hang.clue;
    const longest=Math.max(...hang.word.split(/[ -]/).map(w=>w.length));
    const slots=$("#hangSlots");
    slots.style.setProperty("--n",Math.max(longest,8));
    slots.innerHTML=hang.word.split(" ").map(part=>`<span class="ig-slot-word">${[...part].map(ch=>{
      if(ch==="-") return `<i class="dash">-</i>`;
      const open=hang.used.has(ch);
      return `<i class="${open?"open":hang.over==="lost"?"missed":""}">${open||hang.over?ch:""}</i>`;
    }).join("")}</span>`).join("");
    slots.setAttribute("aria-label",[...hang.word].map(ch=>/[ -]/.test(ch)?ch:hang.used.has(ch)||hang.over?ch:"_").join(" "));
    document.querySelectorAll(".ig-board .balloon").forEach((balloon,i)=>balloon.classList.toggle("gone",i<hang.wrong));
    $(".ig-board").classList.toggle("is-lost",hang.over==="lost");
    $("#hangLeft").textContent=MAX-hang.wrong;
    $("#hangKnown").textContent=saved.known||0;
    document.querySelectorAll("[data-key]").forEach(b=>{
      const used=hang.used.has(b.dataset.key), good=used&&hang.word.includes(b.dataset.key);
      b.className=used?(good?"good":"bad"):"";
      b.setAttribute("aria-disabled",String(used||!!hang.over));
    });
    $("#hangKeys").hidden=!!hang.over;
    $("#hangReveal").hidden=!!hang.over||MAX-hang.wrong<2;
    const result=$("#hangResult");
    result.hidden=!hang.over;
    if(hang.over){
      result.className=`ig-result ${hang.over}`;
      $("strong",result).textContent=hang.over==="won"?s("won"):`${s("lost")} ${hang.text}`;
      $("#hangNext").textContent=hang.theme==="own"?s("another"):s("next");
    }
  }
  const openLetters=()=>[...new Set(hang.word.replace(/[ -]/g,""))].filter(ch=>!hang.used.has(ch));
  function guess(letter,helped){
    if(hang.over||hang.used.has(letter)) return;
    hang.used.add(letter);
    const good=hang.word.includes(letter);
    if(!good||helped) hang.wrong++;
    if(!openLetters().length){ hang.over="won"; saved.known=(saved.known||0)+1; save(); }
    else if(hang.wrong>=MAX) hang.over="lost";
    drawHang();
    if(hang.over){
      say(hang.over==="won"?`${s("won")} ${hang.word}`:`${s("lost")} ${hang.word}`);
      if(hang.over==="won"&&hang.theme!=="own") passed("besenica",hang.text.toLowerCase());
      $("#hangNext").focus({preventScroll:true});
      $("#hangResult").scrollIntoView({block:"nearest"});
    }else say(`${letter}. ${$("#hangSlots").getAttribute("aria-label")}. ${s("left")}: ${MAX-hang.wrong}`);
  }
  function secret(on){
    $("#ownWord").classList.toggle("is-secret",on);
    $("#ownShow").setAttribute("aria-pressed",String(!on));
    $("#ownShow").textContent=on?s("show"):s("hide");
  }
  $("#ownShow").addEventListener("click",()=>secret(!$("#ownWord").classList.contains("is-secret")));
  $("#hangOwn").addEventListener("submit",event=>{
    event.preventDefault();
    const word=$("#ownWord").value.trim().toUpperCase().replace(/\s+/g," ").replace(/Ѝ/g,"И");
    const count=word.replace(/[ -]/g,"").length;
    if(!/^[А-ЪЬЮЯ]+(?:[ -][А-ЪЬЮЯ]+)*$/.test(word)||count<2||count>20){ $("#ownError").textContent=s("ownErr"); $("#ownWord").focus(); return; }
    startHang(word.toLowerCase(),s("ownClue"));
    $("#hangClue").lang=language;
  });
  $("#besenica-panel").addEventListener("click",event=>{
    const theme=event.target.closest("[data-theme]"), key=event.target.closest("[data-key]");
    if(theme){ $("#hangClue").lang="bg"; setTheme(theme.dataset.theme); }
    if(key) guess(key.dataset.key);
  });
  $("#hangNext").addEventListener("click",()=>setTheme(hang.theme));
  $("#hangReveal").addEventListener("click",()=>guess(shuffled(openLetters())[0],true));
  setTheme(hang.theme);

  /* ---------- Думи от букви ---------- */
  const total=LEVELS.length;
  saved.done=Array.isArray(saved.done)?saved.done:[];
  saved.levels=saved.levels&&typeof saved.levels==="object"?saved.levels:{};
  let levelIndex=Math.min(Math.max(0,Number(saved.level)||0),total-1);
  let order=[], picked=[], state=null, tapMode=false, drag=null;
  $("#dumi-panel").innerHTML=`
    <div class="ig-bar"><h2 id="wLevel"></h2><button type="button" class="ig-btn ig-btn-light" id="wLevels" aria-expanded="false">${s("levels")}</button></div>
    <div class="ig-levels" id="wList" hidden></div>
    <div class="ig-words" id="wGame">
      <div class="ig-gridbox"><div class="ig-grid" id="wGrid" role="group" aria-label="${s("board")}" ${BG}></div>
        <p class="ig-bonus"><span>${s("bonus")}: <b id="wBonus"></b></span> <span id="wBonusList" ${BG}></span></p></div>
      <div class="ig-wheelbox">
        <div class="ig-current" id="wCurrent"></div>
        <div class="ig-wheel" id="wWheel" role="group" aria-label="${s("letters")}" ${BG}><svg aria-hidden="true"><polyline/></svg></div>
        <div class="ig-actions" id="wActions">
          <button type="button" class="ig-btn" id="wCheck">${s("check")}</button>
          <button type="button" class="ig-btn ig-btn-light" id="wClear">${s("clear")}</button>
          <button type="button" class="ig-btn ig-btn-light" id="wShuffle">${s("shuffle")}</button>
          <button type="button" class="ig-btn ig-btn-light" id="wHint">${s("hint")}</button>
        </div>
        <div class="ig-result won" id="wDone" hidden><p><strong></strong></p><button type="button" class="ig-btn" id="wNext"></button></div>
      </div>
    </div>`;
  const grid=$("#wGrid"), wheel=$("#wWheel"), line=$("polyline",wheel), current=$("#wCurrent");
  const cellsOf=([word,x,y,down])=>[...word].map((ch,i)=>`${x+(down?0:i)},${y+(down?i:0)}`);
  function persist(){
    saved.level=levelIndex;
    saved.levels[levelIndex]={f:[...state.found],b:[...state.bonus],h:[...state.hints]};
    save();
  }
  function loadLevel(index){
    levelIndex=index;
    const level=LEVELS[index], old=saved.levels[index]||{};
    const words=level.p.map(p=>p[0]);
    const finished=words.every(w=>(old.f||[]).includes(w));
    state={found:new Set(finished?[]:(old.f||[]).filter(w=>words.includes(w))),bonus:new Set(finished?[]:old.b||[]),hints:new Set(finished?[]:old.h||[])};
    order=shuffled([...level.l]);
    if(order.join("")===level.l) order.reverse();
    picked=[]; tapMode=false; drag=null;
    showLevels(false);
    buildWheel(); drawLevel(); message(s("howto"),"soft"); persist();
  }
  function drawLevel(fresh){
    const level=LEVELS[levelIndex], letters={}, open=new Set(state.hints), fill=new Set();
    level.p.forEach(p=>cellsOf(p).forEach((c,i)=>{ letters[c]=p[0][i]; if(state.found.has(p[0])){ open.add(c); fill.add(c); } }));
    const freshCells=new Set(fresh?cellsOf(level.p.find(p=>p[0]===fresh)):[]);
    $("#wLevel").textContent=`${s("level")} ${levelIndex+1} ${s("of")} ${total}`;
    grid.style.setProperty("--w",level.w);
    grid.innerHTML=Object.entries(letters).map(([c,ch])=>{
      const [x,y]=c.split(",");
      return `<span style="grid-area:${+y+1}/${+x+1}" class="${fill.has(c)?"found":open.has(c)?"hinted":""} ${freshCells.has(c)?"fresh":""}">${open.has(c)?ch.toUpperCase():""}</span>`;
    }).join("");
    $("#wBonus").textContent=state.bonus.size;
    $("#wBonusList").textContent=[...state.bonus].join(", ");
    const done=state.found.size===level.p.length;
    wheel.hidden=done; $("#wActions").hidden=done; $("#wDone").hidden=!done; current.hidden=done;
    if(done){
      const last=levelIndex===total-1;
      $("#wDone strong").textContent=last?s("finish"):s("done");
      $("#wNext").textContent=last?s("levels"):s("nextLevel");
    }
  }
  function message(text,kind){ current.className=`ig-current ${kind||""}`; current.removeAttribute("lang"); current.textContent=text; }
  function buildWheel(){
    wheel.querySelectorAll("button").forEach(b=>b.remove());
    order.forEach((ch,i)=>{
      const b=document.createElement("button");
      b.type="button"; b.dataset.i=i; b.textContent=ch.toUpperCase();
      const a=2*Math.PI*i/order.length-Math.PI/2;
      b.style.left=`${50+36*Math.cos(a)}%`; b.style.top=`${50+36*Math.sin(a)}%`;
      wheel.append(b);
    });
    wheel.classList.toggle("many",order.length>7);
    drawPicked();
  }
  function centers(){
    const box=wheel.getBoundingClientRect();
    return order.map((_,i)=>{ const a=2*Math.PI*i/order.length-Math.PI/2; return [box.width*(.5+.36*Math.cos(a)),box.height*(.5+.36*Math.sin(a))]; });
  }
  function placeWheel(){ if(state) drawPicked(); }
  function drawPicked(){
    wheel.querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-pressed",String(picked.includes(i))));
    const c=centers(), points=picked.map(i=>c[i]);
    if(drag&&drag.moved&&drag.at) points.push(drag.at);
    line.setAttribute("points",points.map(p=>p.map(Math.round).join(",")).join(" "));
    if(picked.length){ current.className="ig-current word"; current.lang="bg"; current.textContent=picked.map(i=>order[i]).join("").toUpperCase(); }
  }
  function clearPicked(){ picked=[]; tapMode=false; drawPicked(); }
  function finishLevel(){
    if(state.found.size<LEVELS[levelIndex].p.length) return;
    if(!saved.done.includes(levelIndex)){ saved.done.push(levelIndex); save(); }
    say(s("done"));
    $("#wNext").focus({preventScroll:true});
    passed("dumi",levelIndex+1);
  }
  /* Дума, чиито букви вече са отворени от другите думи или с помощ, се брои за намерена. */
  function closeFilled(){
    const level=LEVELS[levelIndex];
    let again=true;
    while(again){
      again=false;
      const open=new Set(state.hints);
      level.p.forEach(p=>{ if(state.found.has(p[0])) cellsOf(p).forEach(c=>open.add(c)); });
      level.p.forEach(p=>{ if(!state.found.has(p[0])&&cellsOf(p).every(c=>open.has(c))){ state.found.add(p[0]); again=true; } });
    }
  }
  function submit(){
    const word=picked.map(i=>order[i]).join("");
    clearPicked();
    if(word.length<2) return message(s("howto"),"soft");
    const level=LEVELS[levelIndex];
    if(state.found.has(word)||state.bonus.has(word)){ message(s("already"),"soft"); return say(s("already")); }
    if(level.p.some(p=>p[0]===word)){
      state.found.add(word); closeFilled();
      drawLevel(word); message(`${s("found")} ${word}`,"good"); say(`${s("found")} ${word}`);
      persist(); finishLevel();
    }else if(level.b.includes(word)){
      state.bonus.add(word); drawLevel(); persist();
      message(`${s("isBonus")} ${word}`,"good"); say(`${s("isBonus")} ${word}`);
    }else{ message(s("wrong"),"bad"); say(s("wrong")); }
  }
  function hint(){
    const level=LEVELS[levelIndex], open=new Set(state.hints);
    level.p.forEach(p=>{ if(state.found.has(p[0])) cellsOf(p).forEach(c=>open.add(c)); });
    const word=level.p.filter(p=>!state.found.has(p[0])).sort((a,b)=>a[0].length-b[0].length)[0];
    if(!word) return;
    state.hints.add(cellsOf(word).find(c=>!open.has(c)));
    clearPicked(); closeFilled(); drawLevel(); message(s("howto"),"soft"); persist(); finishLevel();
  }
  function tap(i){
    const at=picked.indexOf(i);
    if(at===-1) picked.push(i);
    else picked=at===picked.length-1?picked.slice(0,-1):picked.slice(0,at+1);
    tapMode=picked.length>0;
    drawPicked();
    if(!picked.length) message(s("howto"),"soft");
  }
  const pointIn=event=>{ const box=wheel.getBoundingClientRect(); return [event.clientX-box.left,event.clientY-box.top]; };
  function letterAt(point){
    const radius=wheel.querySelector("button").offsetWidth*.52;
    return centers().findIndex(c=>Math.hypot(c[0]-point[0],c[1]-point[1])<radius);
  }
  wheel.addEventListener("pointerdown",event=>{
    if(event.button||drag) return;
    const i=letterAt(pointIn(event));
    if(i<0) return;
    event.preventDefault();
    drag={id:event.pointerId,first:i,moved:false,at:null};
    wheel.setPointerCapture(event.pointerId);
  });
  wheel.addEventListener("pointermove",event=>{
    if(!drag||event.pointerId!==drag.id) return;
    const point=pointIn(event), i=letterAt(point);
    if(!drag.moved){
      if(i===drag.first) return;
      drag.moved=true; tapMode=false; picked=[drag.first];
    }
    drag.at=point;
    if(i>=0){
      if(!picked.includes(i)) picked.push(i);
      else if(picked.length>1&&i===picked[picked.length-2]) picked.pop();
    }
    drawPicked();
  });
  function endDrag(event,cancelled){
    if(!drag||event.pointerId!==drag.id) return;
    const {moved,first}=drag;
    drag=null;
    if(cancelled){ clearPicked(); message(s("howto"),"soft"); }
    else if(!moved) tap(first);
    else if(picked.length<2){ clearPicked(); message(s("howto"),"soft"); }
    else submit();
  }
  wheel.addEventListener("pointerup",event=>endDrag(event,false));
  wheel.addEventListener("pointercancel",event=>endDrag(event,true));
  /* Натискане с Enter или интервал върху буква (без мишка и пръст). */
  wheel.addEventListener("click",event=>{ const b=event.target.closest("button"); if(b&&event.detail===0) tap(+b.dataset.i); });
  $("#wCheck").addEventListener("click",submit);
  $("#wClear").addEventListener("click",()=>{ clearPicked(); message(s("howto"),"soft"); });
  $("#wShuffle").addEventListener("click",()=>{ clearPicked(); order=shuffled(order); buildWheel(); message(s("howto"),"soft"); });
  $("#wHint").addEventListener("click",hint);
  $("#wNext").addEventListener("click",()=>{ if(levelIndex===total-1) showLevels(true); else loadLevel(levelIndex+1); });
  function showLevels(on){
    $("#wList").hidden=!on; $("#wGame").hidden=on;
    $("#wLevels").setAttribute("aria-expanded",String(on));
    $("#wLevels").textContent=on?s("back"):s("levels");
    if(on) $("#wList").innerHTML=LEVELS.map((_,i)=>`<button type="button" data-level="${i}" class="${saved.done.includes(i)?"done":""}" ${i===levelIndex?'aria-current="true"':""} aria-label="${s("level")} ${i+1}${saved.done.includes(i)?" ✓":""}">${i+1}</button>`).join("");
    else if(state) drawPicked();
  }
  $("#wLevels").addEventListener("click",()=>showLevels($("#wList").hidden));
  $("#wList").addEventListener("click",event=>{ const b=event.target.closest("[data-level]"); if(b) loadLevel(+b.dataset.level); });
  loadLevel(levelIndex);
  window.addEventListener("resize",placeWheel);

  /* ---------- Истинска клавиатура ---------- */
  document.addEventListener("keydown",event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||/^(?:INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName||"")) return;
    const letter=event.key.length===1?event.key.toUpperCase():"";
    if(tab==="besenica"&&LETTERS.includes(letter)&&!$("#hangGame").hidden){ event.preventDefault(); guess(letter); }
    if(tab==="azbuka"&&LETTERS.includes(letter)){ abcIndex=LETTERS.indexOf(letter); drawLetter(true); }
    if(tab==="dumi"&&!$("#wGame").hidden&&!wheel.hidden){
      if(LETTERS.includes(letter)){
        const i=order.findIndex((ch,n)=>ch.toUpperCase()===letter&&!picked.includes(n));
        if(i>=0){ picked.push(i); tapMode=true; drawPicked(); }
      }else if(event.key==="Backspace"&&picked.length){ event.preventDefault(); tap(picked[picked.length-1]); }
      else if(event.key==="Escape"&&picked.length) clearPicked();
      else if(event.key==="Enter"&&picked.length&&!event.target.closest("button,a")) submit();
    }
  });

})();
