'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),root=document.documentElement
const catalog=[
  {
    "id": "joobea-platform",
    "ar": "جوبيا",
    "en": "Joobea",
    "tech": "Python · FastAPI · React · PostgreSQL",
    "stars": 6,
    "created": "2026-06-08"
  },
  {
    "id": "omni-agent-ai",
    "ar": "أومني إيجنت",
    "en": "Omni-Agent AI",
    "tech": "Python · FastAPI · LangGraph · CSV",
    "stars": 6,
    "created": "2026-04-14"
  },
  {
    "id": "sini-alkhafif-app",
    "ar": "صيني عالخفيف",
    "en": "Sini Al-Khafif",
    "tech": "HSK 1–9 · RTL",
    "stars": 6,
    "created": "2026-06-08"
  },
  {
    "id": "athar-quran-platform",
    "ar": "أثر",
    "en": "Athar",
    "tech": "TypeScript · RTL",
    "stars": 3,
    "created": "2026-08-19"
  },
  {
    "id": "developer-roadmap",
    "ar": "خارطة طريق المطوّر",
    "en": "Developer Roadmap",
    "tech": "JavaScript · i18n",
    "stars": 7,
    "created": "2026-08-01"
  },
  {
    "id": "tidqom",
    "ar": "تيدكوم",
    "en": "Tidqom",
    "tech": "AI · SEO · i18n",
    "stars": 3,
    "created": "2026-08-07"
  },
  {
    "id": "qalam-arabic-interface-qa",
    "ar": "قلم",
    "en": "Qalam",
    "tech": "HTML · RTL",
    "stars": 4,
    "created": "2026-08-25"
  },
  {
    "id": "mizan-data-contract-lab",
    "ar": "ميزان البيانات",
    "en": "Mizan Data Lab",
    "tech": "HTML · Web",
    "stars": 2,
    "created": "2026-08-25"
  },
  {
    "id": "basira-accessibility-radar",
    "ar": "بصيرة",
    "en": "Basira",
    "tech": "HTML · RTL",
    "stars": 3,
    "created": "2026-08-25"
  },
  {
    "id": "signalroom",
    "ar": "غرفة الإشارات",
    "en": "SignalRoom",
    "tech": "JavaScript · Web",
    "stars": 3,
    "created": "2026-08-25"
  },
  {
    "id": "wasl-offline-knowledge-kit",
    "ar": "وصل",
    "en": "Wasl",
    "tech": "HTML · Web",
    "stars": 3,
    "created": "2026-08-25"
  },
  {
    "id": "codeproof-ai-review",
    "ar": "مراجعة الكود",
    "en": "CodeProof",
    "tech": "HTML · Web",
    "stars": 2,
    "created": "2026-08-25"
  },
  {
    "id": "contractpilot-api-guardian",
    "ar": "توافق الواجهات البرمجية",
    "en": "ContractPilot",
    "tech": "HTML · Web",
    "stars": 3,
    "created": "2026-08-25"
  },
  {
    "id": "tracebench-agent-evaluation-lab",
    "ar": "تقييم الوكلاء",
    "en": "TraceBench",
    "tech": "HTML · Web",
    "stars": 3,
    "created": "2026-08-25"
  },
  {
    "id": "envdoctor-configuration-contract",
    "ar": "فاحص الإعدادات",
    "en": "EnvDoctor",
    "tech": "HTML · Web",
    "stars": 3,
    "created": "2026-08-25"
  },
  {
    "id": "lockwatch-supply-chain-desk",
    "ar": "مراجعة الحزم",
    "en": "LockWatch",
    "tech": "HTML · Web",
    "stars": 3,
    "created": "2026-08-25"
  }
]
const modal=$('#modal'),content=$('#content')
const strings=all('[data-en]').map(el=>[el,el.textContent])
const media=matchMedia('(prefers-reduced-motion: reduce)')
let english=false,paused=media.matches||root.classList.contains("vLite"),filter='all',expanded=new URLSearchParams(location.search).get('view')==='all',timer,slideFrame,opened=-1
const t=(ar,en)=>english?en:ar
const icon=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>'
const url=p=>'/majid-alsakani-portfolio/assets/portfolio/'+p
const photo=n=>url('photos/'+n+'.webp')
const desc=p=>p[english?5:4]
const nameOf=p=>p[english?3:2]
const shots=p=>p[8].split(' ')
function flash(msg){$('.notice').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('.notice').textContent='',2700)}
function menu(on){
 $('nav').classList.toggle('open',on);$('.menu').setAttribute('aria-expanded',on)
 $('.menu use').setAttribute('href',on?'#x':'#menu')
}
$('.menu').classList.add('cine-menu')
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('.menu').focus()}
 if(modal.open&&opened>=0&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeShot((e.key==='ArrowLeft'?1:-1)*(english?-1:1))}
})
async function copyText(str,msg){
 try{await navigator.clipboard.writeText(str);flash(msg)}
 catch{window.prompt(t('انسخ النص','Copy this text'),str)}
}
$('.copy').onclick=()=>copyText($('.mail a').textContent,t('تم نسخ البريد','Email copied'))
$('.share').onclick=async()=>{
 const link=location.protocol==='file:'?'https://majid-alsakani.github.io/majid-alsakani-portfolio/':location.origin+location.pathname
 if(navigator.share){try{await navigator.share({url:link,title:document.title});return}catch(err){if(err.name==='AbortError')return}}
 copyText(link,t('تم نسخ الرابط','Link copied'))
}
function displayGrid(){
 const q=$('#findwork').value.trim().toLowerCase()
 const rows=projects.filter((p,i)=>(filter==='all'||p[1]===filter)&&[...p.slice(0,8),catalog[i].tech].join(' ').toLowerCase().includes(q))
 $('#matches').textContent=rows.length?t('النتائج ','Results ')+rows.length:t('لا نتائج','No results')
 const limit=(q||expanded||filter!=='all')?rows.length:4
 $('#grid').innerHTML=rows.slice(0,limit).map(p=>{
 const i=projects.indexOf(p)
 return '<button class="tile" data-project="'+i+'"><span class="cover '+(p[10]?'mock':'fit')+'" style="--glow:'+(p[10]||'#103459')+';--deep:'+(p[11]||'#09213d')+'"><img loading="'+(i<3?'eager':'lazy')+'" alt="" src="'+photo(shots(p)[0])+'"></span><h3>'+nameOf(p)+'</h3><p>'+desc(p)+'</p></button>'
 }).join('')
 $('.more').hidden=!!q||filter!=='all'||rows.length<=4
 $('.more').textContent=expanded?t('عرض أقل','Show less'):t('عرض كل المشاريع','See all projects')
 window.fx?.grid();all('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.filter===filter))
}
all('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;expanded=false;displayGrid()})
$('#findwork').oninput=()=>{expanded=false;displayGrid()}
$('.more').onclick=()=>{
 expanded=!expanded;displayGrid()
 if(!expanded)$('#works').scrollIntoView()
 else all('.tile')[4].focus({preventScroll:true})
}
$('#grid').onclick=e=>{const b=e.target.closest('.tile');if(b)showProject(+b.dataset.project)}
$('#grid').addEventListener('pointermove',e=>{
 if(paused||e.pointerType!=='mouse')return
 const el=e.target.closest('.cover')
 if(!el)return
 const r=el.getBoundingClientRect()
 el.style.transform='perspective(840px) rotateX('+((.5-(e.clientY-r.top)/r.height)*11)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*13)+'deg)'
})
$('#grid').addEventListener('pointerout',e=>{const el=e.target.closest('.cover');if(el&&!el.contains(e.relatedTarget))el.style.transform=''})
let shotIndex=0
function changeShot(delta){
 const p=projects[opened],set=shots(p)
 shotIndex=(shotIndex+delta+set.length)%set.length
 $('.shot img').src=photo(set[shotIndex])
 $('.shot img').alt=nameOf(p)+' · '+(shotIndex+1)
 all('.thumbs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===shotIndex))
 if(!paused)$('.shot img').animate?.([{opacity:.45,scale:'.98'},{opacity:1,scale:'1'}],{duration:350})
}
function openModal(title){
 $('#title').textContent=title;modal.classList.remove('zoom')
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('.close').focus({preventScroll:true})
}
function showProject(i){
 modal.classList.remove('cinema','frozen');window.fx?.clearDemo()
 cancelAnimationFrame(slideFrame);opened=i;shotIndex=0
 const p=projects[i],set=shots(p)
 const type={apps:t('منصّات','Platforms'),data:t('الذكاء والبيانات','AI & data'),tools:t('أدوات المطوّرين','Developer tools')}[p[1]]
 const btn=i===1?t('جرّب المثال','Try example'):t('زيارة المشروع','Visit project')
 content.innerHTML='<div class="detail"><div class="info"><h3>'+type+'</h3><p>'+p[english?7:6]+'</p><div class="actions">'+(p[9]?'<a class="btn primary" target="_blank" rel="noopener noreferrer" href="'+(english&&i===1?p[9].replace("/ar/","/"):p[9])+'">'+btn+'</a>':'')+'<a class="btn outline" href="'+git+p[0]+'" target="_blank" rel="noopener noreferrer">GitHub</a></div></div><div><button class="shot" aria-label="'+t('تكبير أو تصغير الصورة','Zoom image in or out')+'"><img alt=""></button><div class="thumbs">'+(set.length===1?'':set.map((s,k)=>'<button aria-label="'+t('صورة ','Image ')+(k+1)+'"><img alt="" src="'+photo(s)+'"></button>').join(''))+'</div></div></div>'
 $('.shot').onclick=()=>{modal.classList.toggle('zoom');modal.scrollTop=0}
 all('.thumbs button').forEach((el,k)=>el.onclick=()=>changeShot(k-shotIndex))
 changeShot(0);openModal(nameOf(p));window.fx?.project(i)
 const link=document.createElement('a')
 link.className='record-link';link.href='/majid-alsakani-portfolio/'+(english?'':'ar/')+'portfolio/'+p[0]+'/'
 link.textContent=t('التحدي والحل والنتيجة','Challenge, solution and outcome')+' ↗'
 $('.info').append(link);window.projectFilm?.(i)
 if(!paused) $('.detail').animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],{duration:360})
}
function stopModal(){modal.classList.remove('cinema','frozen');window.fx?.clearDemo();cancelAnimationFrame(slideFrame);opened=-1;modal.classList.remove('zoom');content.replaceChildren()}
$('.close').onclick=()=>modal.close();modal.onclose=stopModal
modal.addEventListener('cancel',e=>{if(modal.classList.contains('zoom')){e.preventDefault();modal.classList.remove('zoom')}})
modal.onclick=e=>{if(e.target===modal)modal.close()}
let touchX
content.addEventListener('touchstart',e=>{touchX=e.touches.length===1?e.touches[0].clientX:null},{passive:true})
content.addEventListener('touchend',e=>{if(opened<0||touchX==null)return;const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>65)changeShot(Math.sign(dx)*(english?-1:1))},{passive:true})
function playReel(){
 modal.classList.add("cinema")
 opened=-1
 const reel=projects.slice(0,6)
 let k=0,elapsed=0,last=performance.now(),playing=!paused,zoom
 content.innerHTML='<div class="reel"></div><div class="reelTabs">'+reel.map(p=>'<button aria-label="'+nameOf(p)+'"><i></i></button>').join('')+'</div><div class="controls"><button class="toggle btn outline"></button><button class="open btn primary">'+t('تفاصيل المشروع','View project')+'</button></div>'
 const bars=all('.reelTabs i')
 function sync(){
  const toggleText=playing?t('إيقاف مؤقت','Pause'):t('تشغيل','Play')
  if($('.toggle').textContent!==toggleText)$('.toggle').textContent=toggleText
  bars.forEach((el,i)=>el.style.transform='scaleX('+(i===k?elapsed/4300:i<k?1:0)+')')
 }
 function show(i){
  k=i;elapsed=0;const p=reel[i],view=$('.reel')
  view.style.setProperty('--glow',p[10]||'#175280');view.style.setProperty('--deep',p[11]||'#091b37')
  view.innerHTML='<div class="desc"><h3>'+nameOf(p)+'</h3><p>'+desc(p)+'</p></div><img src="'+photo(shots(p)[0])+'" alt="">'
  window.fx?.scene(i)
  if(!paused){
   const poses=[['0 15%','0 -3%'],['-8% 0','3% 0'],['6% 2%','-1% 0'],['0 -10%','0 1%'],['-4% 6%','2% -1%'],['7% -3%','0 0']][i]
   zoom=$('.reel img').animate?.([{scale:'.9',opacity:.25,translate:poses[0]},{scale:'.98',opacity:1,offset:.14,translate:'0 0'},{scale:'1.08',opacity:1,translate:poses[1]}],{duration:4300,fill:'both'})
   if(!playing)zoom?.pause()
   $('.reel .desc').animate?.([{translate:'0 25px',opacity:0},{translate:'0 0',opacity:1}],{duration:620})
  }
  sync()
 }
 function tick(now){
  if(!modal.open||opened>=0)return
  if(playing){
   elapsed+=Math.min(100,now-last)
   if(elapsed>=4300){
    if(k===reel.length-1){playing=false;elapsed=4300;modal.classList.add("frozen")}
    else show(k+1)
   }
   sync()
  }
  last=now;slideFrame=requestAnimationFrame(tick)
 }
 $('.toggle').onclick=()=>{playing=!playing;modal.classList.toggle('frozen',!playing);if(playing&&elapsed>=4300)show(0);if(playing)zoom?.play();else zoom?.pause();sync()}
 $('.open').onclick=()=>showProject(k)
 all('.reelTabs button').forEach((b,i)=>b.onclick=()=>show(i))
 modal.classList.toggle("frozen",!playing);show(0);openModal(t('جولة في المشاريع','Project reel'));slideFrame=requestAnimationFrame(tick)
}
$('.showreel').onclick=playReel
// One GPU context is shared between the hero and the interactive studio.
const stage=$('.stage'),art=$('#art'),backup=$('#backup'),lab=$('#labCanvas'),dust=$('#dust')
const palette=[[.08,.96,.88],[.44,.34,1],[1,.35,.09],[.25,.66,1],[.91,.17,.51]]
const hues=[0,85,205,30,155]
const labCtx=lab.getContext('2d'),sky=dust.getContext('2d')
let draw=null,heroVisible=true,labVisible=false,raf=0,lastTime=0,scrollPart=0,dirty=true,live=false
let hero,studio,labOverride=false
function state(form){return{form,pitch:0,yaw:0,x:0,y:0,time:0,speed:1,light:0,finish:0,drag:false}}
hero=state(0);studio=state(1)
const fallback=[0,1,2].map(i=>{const im=new Image();im.onload=()=>run(true);return im})
function loadFallback(){fallback.forEach((im,i)=>{if(!im.src)im.src=url('k'+i+'.webp')})}
const particles=Array.from({length:240},()=>[Math.random(),Math.random(),Math.random(),Math.random()])
function backdrop(time){
 if(!sky)return
 const w=dust.width,h=dust.height;sky.clearRect(0,0,w,h)
 sky.save();sky.translate(w*.47,h*.48);sky.rotate(-.32)
 for(let n=0;n<3;n++){
  const rx=w*(.322+n*.068),ry=h*(.216+n*.066)
  sky.beginPath();sky.ellipse(0,0,rx,ry,0,0,Math.PI*2)
  sky.strokeStyle='rgba(88,227,236,'+(.16-n*.04)+')';sky.lineWidth=.92;sky.stroke()
  const a=time*(.19+n*.04)+n*3.8
  const x=Math.cos(a)*rx,y=Math.sin(a)*ry
  sky.shadowColor='#49fff1';sky.shadowBlur=13;sky.fillStyle='#8df3f9'
  sky.beginPath();sky.arc(x,y,2.7,0,Math.PI*2);sky.fill();sky.shadowBlur=0
 }
 sky.restore()
 for(const [x,y,r,u] of particles){
  const dx=(x+Math.sin(u*14+time*.35)*.012)*w,dy=(y+Math.cos(u*21+time*.24)*.025)*h
  sky.fillStyle='rgba(114,238,244,'+((.35+.28*Math.sin(3*u+time))*Math.sin(x*3.14)*Math.sin(y*3.14))+')'
  sky.beginPath();sky.arc(dx,dy,.38+r*r*1.75,0,Math.PI*2);sky.fill()
 }
}
function params(s){
 const a=s.time,move=s===hero?scrollPart:0
 return {burst:s===hero&&!paused?Math.min(.995,Math.max(0,(move-.06)*1.62)):0,finish:s.finish,form:s.form,pitch:.14+s.pitch+.17*Math.sin(a*.55)+move*.65,yaw:-.31+s.yaw+.27*Math.sin(a*.37)+move*1.42,roll:.25+.102*a+move*1.12,phase:.3+a*.72,spread:-.13*move}
}
function render(s,dt){
 s.time+=dt*s.speed
 for(const [key,target] of [['pitch','y'],['yaw','x']])s[key]+=(s[target]-s[key])*(paused||!s.speed?1:1-Math.exp(-dt*13))
 const p=params(s)
 if(draw){draw(p,palette[s.light]);live=true}
 if(s===hero){
  if(!live){backup.style.transform='rotate('+((p.roll-.25+s.yaw)*57.3)+'deg) scaleY('+(1-s.pitch*.09)+')'}
  else backup.hidden=true
  backdrop(s.time)
 }else if(labCtx){
  const w=lab.width,h=lab.height
  labCtx.clearRect(0,0,w,h)
  if(draw)labCtx.drawImage(art,0,0,w,h)
  else if(s.form>=3){renderWire(labCtx,s,w,h)}
  else if(fallback[s.form%3].naturalWidth){
   labCtx.save();labCtx.translate(w/2,h/2);labCtx.rotate(s.yaw+p.roll-.25)
   labCtx.filter='hue-rotate('+hues[s.light]+'deg) '+['','saturate(.6) brightness(.8)','contrast(1.6) brightness(1.2)'][s.finish]
   labCtx.drawImage(fallback[s.form%3],-w*.48,-h*.48,w*.96,h*.96);labCtx.restore()
  }
 }
}
function run(force=false){if(force)dirty=true;if(!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
function frame(stamp){
 raf=0
 if(document.hidden)return
 const dt=Math.min(.08,(stamp-lastTime)/1000)
 if(!dirty&&dt<1/(innerWidth<600?26:34)){run();return}
 lastTime=stamp
 if(labVisible&&(dirty||((!paused||labOverride)&&studio.speed)))render(studio,paused&&!labOverride?0:dt)
 if(heroVisible&&(dirty||!paused))render(hero,paused?0:dt)
 dirty=false
 if((!paused&&heroVisible||labVisible&&studio.speed>0&&(!paused||labOverride))&&!modal.open)run()
}
function fit(){
 const w=Math.max(440,Math.min(innerWidth<600?760:1120,Math.round(Math.max(stage.offsetWidth,lab.offsetWidth)*(devicePixelRatio||1)*1.12)))
 art.width=w;art.height=Math.round(w*11/12);lab.width=w;lab.height=art.height
 dust.width=Math.min(1550,Math.max(620,Math.round(dust.clientWidth*1.42)));dust.height=Math.round(dust.width*dust.clientHeight/Math.max(1,dust.clientWidth))||850
 trackScroll();run(true)
}
function trackScroll(){
 const y=window.scrollY||0,h=innerHeight
 const box=stage.getBoundingClientRect(),r=lab.getBoundingClientRect()
 const old=heroVisible,oldLab=labVisible
 heroVisible=box.bottom>-90&&box.top<h;labVisible=r.bottom>0&&r.top<h
 scrollPart=paused?0:Math.min(1,Math.max(0,y-Math.max(0,y+box.top-h*.55))/Math.max(420,box.height))
 $('.progress').style.transform='scaleX('+Math.min(1,y/Math.max(1,root.scrollHeight-h))+')'
 const links=all('#nav a[href^="#"]').sort((a,b)=>$(a.hash).getBoundingClientRect().top-$(b.hash).getBoundingClientRect().top),cur=links.filter(a=>$(a.hash).getBoundingClientRect().top<=h*.36).pop()||links[0]
 links.forEach(a=>a===cur?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 if(old!==heroVisible||oldLab!==labVisible)run(true)
}
function setMotion(){
 root.classList.toggle('still',paused);window.fx?.refresh()
 const label=paused?t('تشغيل الحركة','Play motion'):t('إيقاف الحركة','Pause motion')
 $('.pause').setAttribute('aria-label',label);$('.pause').title=label
 $('.pause use').setAttribute('href',paused?'#play':'#pause')
 trackScroll();run(true)
}
$('.pause').onclick=()=>{labOverride=false;paused=!paused;setMotion()}
media.addEventListener?.('change',()=>{labOverride=false;paused=media.matches||root.classList.contains("vLite");setMotion()})
function wireSpin(el,s){
 let start=null
 el.addEventListener('pointerdown',e=>{
  if(e.isPrimary===false)return
  start=[e.clientX,e.clientY,s.x,s.y];s.drag=true;el.setPointerCapture?.(e.pointerId)
 })
 el.addEventListener('pointermove',e=>{
  if(start){
   s.x=start[2]+(e.clientX-start[0])*5.4/Math.max(el.clientWidth,240)
   s.y=Math.max(-1.55,Math.min(1.55,start[3]-(e.clientY-start[1])*.009))
   run(true)
  }
 })
 for(const name of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(name,()=>{start=null;s.drag=false})
 el.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault();s.x+=e.key==='ArrowLeft'?-.26:e.key==='ArrowRight'?.26:0
  s.y+=e.key==='ArrowUp'?.22:e.key==='ArrowDown'?-.22:0;run(true)
 }
}
wireSpin(stage,hero);wireSpin(lab,studio)

$('#home').onpointermove=e=>{
 if(paused||hero.drag||e.pointerType!=='mouse')return
 const b=stage.getBoundingClientRect()
 if(Math.abs(hero.x)>.5||Math.abs(hero.y)>.5)return
 hero.x=((e.clientX-b.left)/b.width-.5)*.21
 hero.y=(.5-(e.clientY-b.top)/b.height)*.22;run()
}
function changeShape(s,n){
 s.form=n
 if(s===hero&&!draw)backup.src=fallback[n].src
 if(!paused)(s===hero?stage:lab).animate?.([{scale:'.7',opacity:.3,rotate:'-24deg'},{scale:'1',opacity:1,rotate:'0deg'}],{duration:630,easing:'cubic-bezier(.18,.8,.22,1)'})
 selected();run(true)
}
all('[data-shape]').forEach(b=>b.onclick=()=>changeShape(hero,+b.dataset.shape))
function selected(){
 all('.finishes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===studio.finish))
 all('[data-shape]').forEach((b,i)=>b.setAttribute('aria-pressed',hero.form===i))
 all('.choices button').forEach((b,i)=>b.setAttribute('aria-pressed',studio.form===i))
 all('.colors button').forEach((b,i)=>b.setAttribute('aria-pressed',studio.light===i))
 $('#speed').value=studio.speed;$('#rate').textContent=studio.speed+'×'
}
function controls(){
 const shapes=t(['عقدة','موجة','مدار','زهرة','حلزون'],['Knot','Wave','Orbit','Bloom','Helix'])
 const colors=t(['فيروزي','بنفسجي','برتقالي','أزرق','وردي'],['Teal','Violet','Orange','Blue','Pink'])
 all('[data-shape]').forEach((b,i)=>{b.setAttribute('aria-label',shapes[i]);b.title=shapes[i]})
 $('.choices').innerHTML=shapes.map(n=>'<button>'+n+'</button>').join('')
 $('.colors').innerHTML=palette.map((rgb,i)=>'<button aria-label="'+colors[i]+'" style="--c:rgb('+rgb.map(v=>Math.round(v*255)).join(',')+')"></button>').join('')
 all('.choices button').forEach((b,i)=>b.onclick=()=>changeShape(studio,i))
 all('.colors button').forEach((b,i)=>b.onclick=()=>{studio.light=i;selected();run(true)})
 selected()
}
$('#speed').oninput=e=>{studio.speed=+e.target.value;labOverride=paused&&studio.speed>0;selected();run(true)}
$('.reset').onclick=()=>{labOverride=false;Object.assign(studio,state(1));selected();run(true)}
$('.save').onclick=()=>{
 const c=document.createElement('canvas'),w=c.width=1920,h=c.height=1920,g=c.getContext('2d')
 const bg=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w*.66)
 bg.addColorStop(0,'rgb('+palette[studio.light].map(v=>Math.round(v*48)).join(',')+')');bg.addColorStop(1,'#030710')
 g.fillStyle=bg;g.fillRect(0,0,w,h)
 render(studio,0);g.drawImage(lab,0,80,w,1760)
 const a=document.createElement('a');a.download='Majid-Al-Sakani-'+studio.form+'.png';a.href=c.toDataURL();a.click()
 run(true)
}
function language(en){
 english=en;root.lang=en?'en':'ar';root.dir=en?'ltr':'rtl'
 document.title=t('ماجد السكني | ملف الأعمال','Majid Al-Sakani | Portfolio')
 strings.forEach(([el,ar])=>el.textContent=t(ar,el.dataset.en))
 $('.lang span').textContent=t('EN','عربي')
 for(const [s,ar,eng] of [['.close','إغلاق','Close'],['.menu','القائمة','Menu'],['.copy','نسخ البريد','Copy email'],['.stage','اسحب أو استخدم الأسهم لتدوير المجسّم','Drag or use arrow keys to rotate'],['#labCanvas','تدوير النموذج','Rotate model']])$(s).setAttribute('aria-label',t(ar,eng))
 $('.profile img').alt=t('ماجد السكني','Majid Al-Sakani');$('.career').href=folio+t('ar/','')+'career/'
 menu(false);controls();displayGrid();setMotion();fit();window.fx?.locale()
}
document.querySelector('.lang').addEventListener('click',e=>{
 if(location.hash) e.currentTarget.hash=location.hash
})
window.addEventListener('resize',fit)
window.addEventListener('scroll',trackScroll,{passive:true})
document.addEventListener('visibilitychange',()=>run(true))
modal.addEventListener('close',()=>run(true))
art.addEventListener('webglcontextlost',()=>{draw=null;live=false;loadFallback();backup.src=fallback[hero.form].src;backup.hidden=false;run(true)})
try{if(!root.classList.contains("vLite"))draw=knot(art)}catch{draw=null}
if(!draw)loadFallback()
language(root.lang==='en')
document.fonts?.ready.then(fit)
window.fx=createFX()
