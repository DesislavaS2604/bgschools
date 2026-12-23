document.addEventListener("DOMContentLoaded",()=>{
  const grid=document.getElementById("parentsOpinionsGrid");
  const form=document.getElementById("parentsOpinionForm");
  const status=document.getElementById("parentsFormStatus");

  function initials(name){
    return String(name||"Р").split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join("").toUpperCase();
  }

  function render(){
    const data=getData();
    const opinions=Array.isArray(data.parentsOpinions)?data.parentsOpinions:[];
    grid.innerHTML=opinions.length?opinions.map(item=>`
      <article class="card parent-opinion-card">
        <div class="parent-opinion-header">
          <span class="parent-avatar" aria-hidden="true">${escapeHtml(initials(item.name))}</span>
          <div><h3>${escapeHtml(item.name||"Родител")}</h3><p>${escapeHtml(item.location||item.role||"Българска общност")}</p></div>
        </div>
        <blockquote>„${escapeHtml(item.text||"")}“</blockquote>
      </article>`).join(""):`<div class="card empty-state">Все още няма публикувани мнения.</div>`;
  }

  connectEmailForm(form,{
    subject:"Ново мнение от родител",
    onSent(){
      status.textContent="Благодарим! Мнението е изпратено и ще бъде публикувано след преглед.";
      status.scrollIntoView({block:"center"});
    }
  });

  render();
});
