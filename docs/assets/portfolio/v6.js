(() => {
 const one=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
 const html=document.documentElement, ar=html.lang==='ar', lang=ar?'ar':'en', t=(a,e)=>ar?a:e
 const root='/majid-alsakani-portfolio/', local=root+(ar?'ar/':''), stories=window.portfolioStories
 const home=!!one('.vAudience'), path=location.pathname, lost=one('#vLost')
 const stored=k=>{try{return localStorage.getItem('majid-'+k)}catch{}}
 const save=(k,v)=>{try{localStorage.setItem('majid-'+k,v)}catch{}}
 const lite=stored('lite')==='on'||(!stored('lite')&&(navigator.connection?.saveData||navigator.deviceMemory<=2))
 html.classList.toggle('vLite',!!lite)
 const motion=()=>!lite&&!html.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 function make(tag,cls,text){
  const n=document.createElement(tag);n.className=cls
  if(text)n.textContent=text
  return n
 }
 function link(label,url){
  const a=make('a','',label);a.href=url;return a
 }
 const low=one('.vLow')
 low.hidden=false
 low.textContent=t('الوضع الخفيف','Lite mode')+' · '+(lite?t('مفعّل','On'):t('متوقف','Off'))
 low.setAttribute('aria-pressed',String(!!lite))
 low.onclick=()=>{save('lite',lite?'off':'on');location.reload()}
 const read=make('div','vRead');read.setAttribute('aria-hidden','true')
 if(!home){
  document.body.append(read)
  function progress(){read.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,html.scrollHeight-innerHeight)))+')'}
  addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress()
 }
 const askLabel=t('اسأل عن ماجد','Ask about Majid')
 const dock=make('div','vDock')
 dock.setAttribute('role','navigation');dock.setAttribute('aria-label',t('وصول سريع','Quick links'))
 const ask=make('button','vAsk',askLabel)
 const paths=['M3 11 12 3l9 8v10h-6v-7H9v7H3Z','M3 5h18v14H3ZM8 5v14M8 11h13','M4 4h16v13H9l-5 4ZM8 9h8M8 12h5','M3 5h18v14H3ZM3 6l9 7 9-7']
 const buttons=[link(t('الرئيسية','Home'),home?'#home':local),link(t('الأعمال','Work'),local+'?view=all#works'),ask,link(t('تواصل','Contact'),home?'#contact':local+'contact.html')]
 buttons.forEach((el,i)=>{
  el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>')
  dock.append(el)
 })
 if(!lost)document.body.append(dock)
 if(!home&&one('.route-back')){
  const demoPath=one('.route-back a:last-child')
  if(demoPath)demoPath.setAttribute('aria-label','View case study')
 }
 const dialog=make('dialog','vChat')
 dialog.setAttribute('aria-label',askLabel)
 dialog.innerHTML='<div class="vChatHead"><strong>'+askLabel+'</strong><button aria-label="'+t('إغلاق','Close')+'">×</button></div><p>'+t('بحث محلي في المشاريع والمهارات. أسئلتك تبقى على جهازك.','Search projects and skills locally. Your questions stay on this device.')+'</p><div class="vChips"></div><div class="vLog" role="log" aria-live="polite"></div><form><input maxlength="180" required autocomplete="off"><button>'+t('اسأل','Ask')+'</button></form>'
 document.body.append(dialog)
 const box=dialog.querySelector('input'), log=dialog.querySelector('.vLog')
 box.placeholder=t('مثلاً، كيف بنى جوبيا؟','How was Joobea built?')
 box.setAttribute('aria-label',box.placeholder)
 const norm=s=>s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[ىئ]/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 function answer(q){
  const key=norm(q), words=key.split(' ').filter(w=>w.length>2&&!['ماجد','majid','how','what','the','and','his','كيف','مشاريع','مشاريعه','شرح','عنها','project','projects','does','with','built','التي'].includes(w))
  const result=make('div','vResponse')
  log.append(make('p','vQuery',q),result)
  const say=(s,...links)=>result.append(make('p','',s),...links)
  const go=p=>link(p[lang]+' ↗',root+p.path)
  const ai=/ذكاء|الذكاء|اصطناعي|\bai\b|artificial intelligence/.test(key)
  const ranked=stories.map((p,i)=>{
   const labels=[p.ar,p.en,p.id].map(norm)
   const name=labels.some(v=>key.includes(v))
   const fields=norm(p.tech+' '+labels.join(' '))
   const extra=norm(p.story.join(' '))
   return {p,score:(name?60:0)+words.reduce((n,w)=>n+(fields.includes(w)?7:extra.includes(w)?1:0),0),i}
  }).sort((a,b)=>b.score-a.score)
  const {p,score}=ranked[0]
  if(/تواصل|بريد|ايميل|راسل|contact|email|hire|reach/.test(key))
   say(t('تقدر تراسله مباشرة أو تكتب تفاصيل مشروعك في صفحة التواصل.','Email Majid directly or describe the project on the contact page.'),link('majidalsakani@gmail.com','mailto:majidalsakani@gmail.com'),link(t('تواصل','Contact'),local+'contact.html'))
  else if(/سيره|سيرته|resume|\bcv\b/.test(key)&&score<60)say(t('السيرة المختصرة تشمل المهارات وأربعة مشاريع.','The résumé covers technical skills and four projects.'),link(t('تحميل السيرة','Download résumé'),root+'assets/portfolio/Majid-CV-'+lang+'.pdf'))
  else if(/راتب|تكلف|سعر|سنوات|salary|price|years|cost/.test(key))say(t('ما فيه بيانات موثّقة عن هذا في الملف. تواصل مع ماجد للتفاصيل.','This information is not documented here. Ask Majid directly.'),link(t('تواصل','Contact'),local+'contact.html'))
  else if(score>=60||/جوبيا|اومني|صيني/.test(key)){
   const item=/جوبيا/.test(key)?stories[0]:/اومني/.test(key)?stories[1]:/صيني/.test(key)?stories[2]:p
   say(item.story[1]+' '+item.story[2]+' · '+item.tech,go(item))
  }else if(ai)say(t('جوبيا تجمع فرص العمل وتحليل السيرة. أومني نموذج أولي ينسّق وكلاء لتحليل المبيعات مع مراجعة بشرية للنتائج.','Joobea combines job listings with CV analysis. Omni-Agent is a prototype for agent-assisted sales analysis with human review.'),go(stories[0]),go(stories[1]),go(stories[13]))
  else if(score>=7||score>=2&&words.length>1)say(p.story[1]+' · '+p.tech,...ranked.filter(x=>x.score>=Math.min(score,7)).slice(0,3).map(x=>go(x.p)))
  else if(/مهارات|خبر|ماجد|skills|who|experience|stack/.test(key))say(t('ماجد السكني مهندس منتجات وبرمجيات من اليمن، يطوّر خدمات بايثون ومنصات تعليمية وأدوات للمطورين.','Majid is a product and software engineer based in Yemen building Python services, learning platforms and developer tools.'),link(t('الملف المهني','Profile'),local+'career/'),link(t('المهارات','Skills'),local+'#tech'))
  else if(/مشروع|مشاريع|work|project|best|افضل/.test(key))say(t('ابدأ بجوبيا للتوظيف، أو أومني لتحليل المبيعات، أو صيني عالخفيف للتعلّم.','Start with Joobea for employment, Omni-Agent for sales analysis or Sini for learning.'),...stories.slice(0,3).map(go))
  else say(t('ما لقيت جوابًا موثّقًا. جرّب اسم مشروع أو تقنية، أو اسأل ماجد مباشرة.','I couldn’t verify that. Try a project or technology name, or contact Majid.'),link(t('تواصل','Contact'),local+'contact.html'))
  box.value='';log.scrollTop=log.scrollHeight
 }
 for(const example of t(['خبرته في الذكاء الاصطناعي','أبرز المشاريع','كيف بنى جوبيا؟','التواصل'],['AI experience','Top projects','How was Joobea built?','Contact'])){
  const b=make('button','',example);b.onclick=()=>answer(example);dialog.querySelector('.vChips').append(b)
 }
 dialog.querySelector('form').onsubmit=e=>{e.preventDefault();if(box.value.trim())answer(box.value.trim())}
 dialog.querySelector('button').onclick=()=>dialog.close()
 ask.onclick=()=>{dialog.showModal();box.focus()}
 if(lost){one('#vLost code').textContent=path;one('[data-vask]').onclick=ask.onclick}
 function cinema(p){
  const area=make('section','vFilm')
  const watch=make('button','vPlay','▷  '+t('شاهد العرض','Play preview'))
  const clip=make('video','vMovie');clip.controls=true;clip.playsInline=true;clip.preload='none';clip.hidden=true;clip.poster=p.photo
  watch.onclick=()=>{
   if(!clip.src)clip.src=root+p.clip
   clip.hidden=false;watch.hidden=true;clip.play().catch(()=>{watch.hidden=false});clip.focus()
  }
  const label=make('small','',p.clip.includes('films/')?t('عرض متحرك من صور المشروع','Animated project screenshots'):t('عرض توضيحي للمشروع','Project demonstration'))
  const compare=make('details','vCompare')
  compare.append(make('summary','',t('قبل الحل وبعده','Before and after')))
  const pair=make('div','vPair')
  for(const [title,body] of [[t('قبل · التحدي','Before · challenge'),p.story[0]],[t('بعد · النتيجة','After · outcome'),p.story[2]]]){
   const block=make('div','');block.append(make('strong','',title),make('p','',body));pair.append(block)
  }
  compare.append(pair,make('small','',p.tech))
  area.append(watch,label,clip,compare)
  return area
 }
 if(home){
  window.projectFilm=i=>one('#content .detail').after(cinema(stories[i]))
  const grid=one('#grid')
  let preview,delay
  function clearPreview(){clearTimeout(delay);if(preview){preview.pause();preview.removeAttribute('src');preview.load();preview.remove();preview=null}}
  function decorate(){
   clearPreview()
   for(const tile of grid.querySelectorAll('.tile')){
    const cover=tile.querySelector('.cover'), image=cover.querySelector('img'), frame=make('span','vDevice')
    const p=stories[+tile.dataset.project]
    image.before(frame);frame.append(image)
    const phone=make('span','vPhone'),screen=make('img','')
    screen.src=p.photo;screen.alt='';screen.loading='lazy';phone.append(screen);cover.append(phone)
    const play=make('span','vPreview','▷ '+t('عرض','Preview'));cover.append(play)
    tile.onpointerenter=e=>{
     if(e.pointerType!=='mouse'||!motion())return
     clearPreview()
     delay=setTimeout(()=>{
      if(!tile.matches(':hover')||one('dialog[open]')||!motion())return
      const video=make('video','vTrailer');video.muted=true;video.playsInline=true;video.loop=true
      preview=video;video.src=root+p.clip
      video.onplaying=()=>video.classList.add('vPlaying')
      frame.append(video);video.play().catch(()=>video.remove())
     },420)
    }
    tile.onpointerleave=clearPreview
   }
  }
  grid.addEventListener('click',clearPreview)
  document.addEventListener('visibilitychange',clearPreview)
  new MutationObserver(decorate).observe(grid,{childList:true});decorate()
  const audience=one('.vAudience'),main=one('#main-content')
  const items=Array.from(main.children).slice(Array.from(main.children).indexOf(one('#about')),-1)
  const guide=make('section','vGuide wrap');guide.hidden=true
  const options=[
   [t('الكل','All'),[],[],[]],
   [t('صاحب شركة','Business'),['#works','#evidence','#contact'],[t('منصات توظيف وتعليم وتحليل بيانات','Hiring, learning and data products'),t('راجع طريقة عمل المنتجات ثم ناقش احتياج شركتك.','Explore product workflows and discuss your business needs.')],['case-studies/',t('دراسات الحالة','Case studies')]],
   [t('توظيف','Hiring'),['#about','#tech','.history','#works'],[t('ملف ماجد المهني','Engineering profile'),t('المهارات والأعمال المختارة والسيرة في مكان واحد.','Review the stack, selected work and résumé.')],['career/',t('الملف المهني','Hiring profile')]],
   [t('مبرمج','Developer'),['#codeLab','#evidence','#tech','#studio'],[t('جرّب الكود وتتبّع البيانات','Run code and follow the data'),t('ابدأ بالمختبر، ثم راجع المعمارية والمستودعات.','Start with the lab, then explore architecture and repositories.')],['open-source.html','GitHub · '+t('المصدر المفتوح','Open source')]],
   [t('عميل','Client'),['#contact','#works','#about'],[t('خدمات تطوير المنتجات','Product development services'),t('تطوير منصات الويب، وربط واجهات البرمجة، وأتمتة تحليل البيانات.','Web platforms, API integration and data analysis automation.')],['contact.html',t('ناقش مشروعك','Discuss a project')]]
  ]
  audience.hidden=false;audience.append(make('strong','',t('رتّب الصفحة حسب اهتمامك','Personalize this page')))
  const choices=make('div','');audience.append(choices)
  main.insertBefore(guide,items[0])
  const tail=main.lastElementChild
  function select(i){
   const [,ids,copy,cta]=options[i]
   choices.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   guide.hidden=!i;guide.replaceChildren()
   if(i){
    const text=make('div','');text.append(make('h2','',copy[0]),make('p','',copy[1]))
    guide.append(text,link(cta[1]+' ↗',local+cta[0]))
    if(i===2)guide.append(link(t('السيرة ↓','Résumé ↓'),root+'assets/portfolio/Majid-CV-'+lang+'.pdf'))
   }
   const top=ids.map(id=>items.find(node=>node.matches(id)||node.querySelector(id))).filter(Boolean)
   for(const n of new Set([...top,...items]))main.insertBefore(n,tail)
   window.dispatchEvent(new Event('resize'))
  }
  options.forEach(([label],i)=>{
   const btn=make('button','',label)
   btn.onclick=()=>{save('focus',String(i));select(i);if(motion()&&i)guide.animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:330})}
   choices.append(btn)
  })
  select(options[stored('focus')]?Number(stored('focus')):0)
  const area=one('.artZone'),net=make('div','vMesh');net.setAttribute('aria-hidden','true');area.prepend(net)
  area.addEventListener('pointermove',e=>{
   if(!motion())return
   const r=area.getBoundingClientRect();net.style.setProperty('--vx',e.clientX-r.left+'px');net.style.setProperty('--vy',e.clientY-r.top+'px')
  })
  const skill=make('div','vSkill')
  for(const [name,idx] of [['Python',[0,1]],['React',[0]],['FastAPI',[0,1]],['PostgreSQL',[0]],['AI',[0,1,5,11,13]],['TypeScript',[3]],['JavaScript',[4,9]],['RTL',[2,3,6,8]]]){
   const b=make('button','',name)
   b.onclick=()=>{
    skill.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
    const planet=one('.orbits button[aria-label="'+name+'"]')
    if(planet)planet.click()
    else {
     all('.orbits button').forEach(x=>x.setAttribute('aria-pressed','false'))
     const links=make('div','relate');idx.forEach(i=>links.append(link(stories[i][lang]+' ↗',root+stories[i].path)))
     one('#techDetail').replaceChildren(make('h3','',name),links)
    }
   };skill.append(b)
  }
  one('#techDetail').before(skill)
  document.addEventListener('stackchange',e=>skill.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===all('.orbits button')[e.detail].title))))
  async function stats(){
   let snapshot
   try{snapshot=JSON.parse(stored('github6')||'null')}catch{}
   function display({count,stars,stamp}){
    all('.nums b[data-countup]').slice(0,2).forEach((n,i)=>{n.dataset.countup=n.textContent=String(i?stars:count)})
    one('.asof').textContent='GitHub · '+new Date(stamp).toISOString().slice(0,10)
   }
   if(snapshot?.stamp&&Number.isInteger(snapshot.stars)){display(snapshot);if(Date.now()-snapshot.stamp<21600000)return}
   try{
    let count=0,stars=0
    for(let p=1;p<=10;p++){
     const res=await fetch('https://api.github.com/users/majid-alsakani/repos?type=owner&per_page=100&page='+p,{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)})
     if(!res.ok)return
     const repos=await res.json();count+=repos.length;stars+=repos.reduce((s,x)=>s+x.stargazers_count,0)
     if(repos.length<100){const data={count,stars,stamp:Date.now()};display(data);save('github6',JSON.stringify(data));return}
    }
   }catch{}
  }
  stats()
 }else{
  const i=stories.findIndex(p=>path.endsWith('/'+p.path)||path.endsWith('/'+p.path+'index.html')||path.endsWith('/'+p.id+'.html')||path.endsWith('/'+p.id+'/'))
  if(i>=0&&one('.casefacts'))one('.casefacts').after(cinema(stories[i]))
  if(!lost){
   const related=make('div','vRelated')
   related.append(make('strong','',t('استكشف أيضًا','Explore next')))
   const topic=path.includes('joobea')?0:path.includes('sini')?2:/order-value|omni|json|agent|mizan/.test(path)?1:/roadmap|uses/.test(path)?4:/arabic|rtl|slug/.test(path)?6:i>=0?i:0
   const match=stories[topic]
   const next=stories.filter(x=>x!==match).sort((a,b)=>similarity(b)-similarity(a))[0]
   function similarity(x){return x.tech.split(' · ').filter(v=>match.tech.includes(v)).length}
   for(const item of [i===topic&&one('.casefacts')?stories[(topic+2)%16]:match,next]){
    if(!related.querySelector('a[href="'+root+item.path+'"]'))related.append(link(item[lang]+' ↗',root+item.path))
   }
   const article=topic===1?'articles/average-order-value.html':'blog.html#'+(topic===0?'product':topic===6?'constraints':[5,11,13].includes(topic)?'ai-systems':'production')
   related.append(link(t('مقالات مرتبطة','Related writing')+' ↗',local+(path.endsWith(article)?'blog.html#ai-systems':article)))
   one('.vFoot').before(related)
  }
 }
})()
