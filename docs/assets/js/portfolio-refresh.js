/* Browser-local search and explicitly started decorative media. No input is transmitted. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports){module.exports=api;return}api.init(root.document,root)})(typeof globalThis==="object"?globalThis:this,function(){
"use strict";
function normalize(s){return String(s??"").normalize("NFKD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").toLowerCase().trim()}
function matches(record,query,category){const words=normalize(query).split(/\s+/).filter(Boolean);return (!category||record.category===category)&&words.every(w=>normalize(record.text).includes(w))}
function init(doc,win){
 const ar=doc.documentElement.lang==="ar",filter=doc.querySelector("[data-project-filter]"),cards=[...doc.querySelectorAll(".projects-archive-card[data-category]")];
 if(filter&&cards.length){const search=filter.querySelector("[data-search]"),category=filter.querySelector("[data-category-select]"),clear=filter.querySelector("[data-clear]"),count=filter.querySelector("[data-count]"),empty=doc.querySelector("[data-no-results]");
 const entries=cards.map(card=>({card,category:card.dataset.category,text:card.textContent+" "+(card.dataset.alias||"")}));
 function update(){let n=0;for(const item of entries){const visible=matches(item,search.value,category.value);item.card.hidden=!visible;if(visible)n++}count.textContent=ar?("عرض "+n+" من "+cards.length+" مشروعًا"):(n+" of "+cards.length+" projects");empty.hidden=n!==0}
 search.addEventListener("input",update);category.addEventListener("change",update);clear.addEventListener("click",()=>{search.value="";category.value="";update();search.focus()});filter.hidden=false;update()}
 const video=doc.querySelector("video[data-reel-source]"),button=doc.querySelector("[data-reel-control]");
 if(video&&button){let requested=false;const label=()=>{button.textContent=requested?(ar?"إيقاف العرض":"Pause reel"):(ar?"تشغيل العرض":"Play reel");button.setAttribute("aria-pressed",String(requested));if(requested)video.dataset.playing="";else delete video.dataset.playing};
 function stop(){requested=false;video.pause();label()}
 button.hidden=false;button.addEventListener("click",async()=>{if(requested){stop();return}requested=true;label();try{if(!video.getAttribute("src"))video.src=video.dataset.reelSource;await video.play();if(!requested)video.pause()}catch(_){stop()}});
 doc.addEventListener("visibilitychange",()=>{if(doc.hidden)stop()});const motion=win.matchMedia("(prefers-reduced-motion: reduce)");motion.addEventListener?.("change",e=>{if(e.matches)stop()});video.addEventListener("error",stop);label()}
 const nav=doc.querySelector(".cine-nav"),menu=doc.querySelector(".cine-menu");if(nav&&menu){nav.id=nav.id||"main-navigation";menu.setAttribute("aria-controls",nav.id);doc.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("is-open")){nav.classList.remove("is-open");menu.setAttribute("aria-expanded","false");menu.textContent="☰";menu.focus()}})}
}
return {normalize,matches,init};
});