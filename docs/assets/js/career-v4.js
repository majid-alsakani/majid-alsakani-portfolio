/* Role-oriented review, not an assessment or automated employment match. */
(function(){
"use strict";
const controls=document.querySelector("[data-focus-controls]"),cards=[...document.querySelectorAll(".career-project[data-focus]")],count=document.querySelector("[data-focus-count]"),print=document.querySelector("[data-print]"),ar=document.documentElement.lang==="ar";
if(!controls||!count||!cards.length)return;
const buttons=[...controls.querySelectorAll("button[data-role]")],allowed=new Set(buttons.map(b=>b.dataset.role));
function apply(role){if(!allowed.has(role))role="all";let n=0;for(const card of cards){const visible=role==="all"||card.dataset.focus.split(" ").includes(role);card.hidden=!visible;if(visible)n++}for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.role===role));count.textContent=ar?"عرض "+n+" من "+cards.length+" مشاريع مختارة":n+" of "+cards.length+" selected projects";}
for(const b of buttons)b.addEventListener("click",()=>apply(b.dataset.role));controls.hidden=false;apply(new URLSearchParams(location.search).get("focus")||"all");
if(print){print.hidden=false;print.addEventListener("click",()=>window.print())}
})();
