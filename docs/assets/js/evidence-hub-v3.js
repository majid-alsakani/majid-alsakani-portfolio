/* Evidence filtering is local and progressively enhanced; records are present in HTML. */
(function(){
"use strict";
const root=document.documentElement,form=document.querySelector("[data-evidence-filter]");
if(!form)return;
const cards=Array.from(document.querySelectorAll(".evidence-record[data-category][data-kind]")),q=form.querySelector("[data-query]"),cat=form.querySelector("[data-category-select]"),kind=form.querySelector("[data-kind-select]"),clear=form.querySelector("[data-reset]"),count=document.querySelector("[data-evidence-count]"),empty=document.querySelector("[data-evidence-empty]"),ar=root.lang==="ar";
const normalize=s=>String(s??"").normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").toLowerCase().trim();
const rows=cards.map(card=>({card,search:normalize(card.textContent+" "+card.dataset.alias),category:card.dataset.category,kind:card.dataset.kind}));
function apply(){const words=normalize(q.value).split(/\s+/).filter(Boolean);let n=0;for(const r of rows){const visible=(!cat.value||r.category===cat.value)&&(!kind.value||r.kind===kind.value)&&words.every(w=>r.search.includes(w));r.card.hidden=!visible;if(visible)n++}count.textContent=ar?("عرض "+n+" من "+cards.length+" سجلًا"):(n+" of "+cards.length+" evidence records");empty.hidden=n!==0}
form.hidden=false;q.addEventListener("input",apply);cat.addEventListener("change",apply);kind.addEventListener("change",apply);clear.addEventListener("click",()=>{q.value="";cat.value="";kind.value="";apply();q.focus()});apply();
})();
