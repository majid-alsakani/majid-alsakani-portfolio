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
 const label=t('مساعد ماجد','Majid’s assistant')
 dialog.innerHTML='<div class="vChatHead"><img alt="" width="37" src="'+root+'assets/portfolio/majid.svg"><strong>'+label+'</strong><button class="vReset" type="button">'+t('بدء من جديد','Start over')+'</button><button class="vDismiss" aria-label="'+t('إغلاق','Close')+'">×</button></div><div class="vLog" role="log" aria-live="polite" aria-relevant="additions" tabindex="0"></div><div class="vChips"></div><form><input dir="auto" maxlength="240" required autocomplete="off"><button>'+t('إرسال','Send')+'</button></form><small>'+t('إجابات من ملف الأعمال · تبقى المحادثة في هذه الصفحة فقط','Based on the portfolio · Chat stays on this page')+'</small>'
 document.body.append(dialog)
 const box=dialog.querySelector('input'), log=dialog.querySelector('.vLog'), chips=dialog.querySelector('.vChips')
 box.placeholder=t('اكتب سؤالك عن ماجد…','Ask about Majid…')
 box.setAttribute('aria-label',box.placeholder)
 const {norm,train}=window.MajidQA
 let model,current
 const index=stories.map(p=>({p,names:[p.ar,p.en,p.id,p.en.replace(/-/g,''),...({
  'joobea-platform':['جو بيا','جوبياء'],'omni-agent-ai':['اومني','omni','اومنى ايجنت'],'sini-alkhafif-app':['صيني','sini','الصيني'],'developer-roadmap':['خارطة الطريق','رود ماب','roadmap'],tidqom:['تيدقوم']
 }[p.id]||[])].map(norm)}))
 function projectsIn(q){
  const text=' '+q.replace(/(^| )و(?=جوبيا|اومني|صيني|اثر|قلم|بصيره|تيدكوم)/g,' ')+' '
  return index.filter(({names})=>names.some(name=>text.includes(' '+name+' '))).map(x=>x.p)
 }
 function suggest(labels){
  chips.replaceChildren()
  for(const s of labels){
   const btn=make('button','',s)
   btn.onclick=()=>answer(s)
   chips.append(btn)
  }
 }
 const menuLabels=t(['من هو ماجد؟','أبرز المشاريع','خبرته في الذكاء الاصطناعي','قارن بين جوبيا وأومني','تحميل السيرة','تواصل'],['Who is Majid?','Top projects','AI experience','Compare Joobea and Omni','Download CV','Contact'])
 const next=t(['ما التحدي؟','كيف بناه؟','وش تقنياته؟','وش النتيجة؟','رابط المشروع'],['Main challenge','How was it built?','Tech stack','Outcome','Project link'])
 const voice=s=>s.replace(/^أسّست جوبيا/,'أسّس ماجد جوبيا').replace(/^I founded Joobea/,'Majid founded Joobea')
 const go=p=>link(p[lang]+' ↗',root+p.path)
 function reset(){
  log.replaceChildren();box.value=''
  current=stories.find(p=>path.includes('/'+p.id+'/')||path.endsWith('/'+p.id+'.html'))
  const welcome=make('div','vWelcome')
  welcome.append(make('strong','',t('أهلًا، وش تحب تعرف؟','What would you like to know?')),
   make('p','',current?t('اسألني عن مشروع '+current.ar+' أو أي مشروع آخر.','Ask about '+current.en+' or another project.'):t('أقدر أشرح لك مشروعًا، أقارن بين مشروعين أو أدلّك على أعمال ماجد وطرق التواصل معه.','I can explain a project, compare two projects or help you find Majid’s work and contact details.')))
  log.append(welcome);suggest(current?next:menuLabels)
 }
 function answer(question){
  const key=norm(question)
  if(!key){box.value='';return}
  model??=train()
  const q=make('div','vQuery',question);q.dir='auto'
  const result=make('div','vResponse')
  if(one('.vWelcome'))one('.vWelcome').remove()
  log.append(q,result)
  const say=(s,...links)=>{
   result.append(make('p','',s))
   if(links.length){const row=make('div','vSources');row.append(...links);result.append(row)}
  }
  const reach=()=>link(t('صفحة التواصل','Contact page'),local+'contact.html')
  const allWork=()=>link(t('كل المشاريع','All projects'),local+'?view=all#works')
  const list=projectsIn(key),prediction=model.predict(key)
  const inferred=stories.find(p=>p.id===prediction)
  const techs=[['Python',/\bpython\b|بايثون/],['React',/\breact\b|رياكت/],['FastAPI',/fast ?api|فاست اي بي اي/],['PostgreSQL',/postgres|بوستجر/],['JavaScript',/javascript|جافاسكربت|جافا سكريبت/],['TypeScript',/typescript|تايب سكريبت/],['LangGraph',/langgraph/],['RTL',/\brtl\b/]]
  const tech=techs.find(([,pattern])=>pattern.test(key))?.[0]
  const restricted=/دوام|يشتغل عن بعد|متوفر|حاليا متاح|وقت التسليم|كم يوم|التسعير|remote work|currently working|when can|جنسيته|وين ساكن|ارقام العملاء|العمر|الراتب|تاريخ الميلاد|واتساب|سكنه|متى ولد|nationality|where does he live|age of|his age|راتب|راتبه|سعر|تكلف|كم ياخذ|بكم|بقديش|سنوات|كم سنه|عمره|تاريخ ميلاد|متاح|متفرغ|وين درس|جامع|شهاد|تخرج|رقم(ه| هاتف| جوال| ماجد| واتس)|عنوان بيت|password|whatsapp|واتس|salary|availability|available|fees|\brates?\b|phone|how old|years|degree|how much|price|cost|university|born|married|متزوج|مستخدمين|عدد العملاء|how many users|revenue|ارباح|كم استغرق|كم المده/.test(key)
  let topic=prediction
  if(/^(من هو |من |مين )?(ماجد|ماجد السكني|majid)$/.test(key))topic='bio'
  if(/تقنيات|تقنياته|تقنيتها|بأي لغه|باي لغه|ستاك|ايش استخدم|وش استخدم|technolog|tech stack|built with|frameworks/.test(key))topic='skills'
  if(/التحدي|المشكله|challenge|problem/.test(key))topic='challenge'
  if(/نتيج|نتايج|فائد|فايد|outcome|results?|benefit/.test(key))topic='result'
  if(/رابط المشروع|رابطه|رابطها|project link|demo|الفيديو/.test(key))topic='link'
  if(/github|جيت هب|قيت هب|جيتهاب|سورس|source code/.test(key))topic='github'
  if(/الايميل|ايميل|تواصل مع|اتواصل|بريده|email|contact him/.test(key))topic='contact'
  if(/حساباته|لينكد|linkedin|social media/.test(key))topic='socials'
  if(/تحميل السيره|سيرته|سي في|download cv|resume/.test(key))topic='cv'
  const follow=['challenge','solution','result','link','skills','github'].includes(topic)
  const p=list[0]||inferred||(!tech&&follow&&!/ماجد|majid|مهاراته|his skills/.test(key)?current:null)
  let suggestions=menuLabels
  if(restricted){
   say(t('ما عندي معلومة موثّقة عن هذا في ملف الأعمال. تقدر تسأل ماجد مباشرة.','The portfolio does not confirm that. You can ask Majid directly.'),reach())
  }else if(topic==='contact'){
   current=null
   say(t('راسل ماجد بالبريد أو اكتب تفاصيل طلبك في صفحة التواصل.','Email Majid or share a project brief on the contact page.'),link('majidalsakani@gmail.com','mailto:majidalsakani@gmail.com'),reach())
  }else if(list.length>=2){
   current=null
   for(const x of list.slice(0,2))say(x[lang]+' — '+voice(x.story[1])+' · '+x.tech,go(x))
   suggestions=list.slice(0,2).map(x=>x[lang])
  }else if(p&&topic!=='cv'&&topic!=='socials'&&topic!=='pdf'){
   current=p
   const part={challenge:0,solution:1,result:2}[topic]
   const summary=voice(p.story[part??1])
   const text=tech&&!p.tech.includes(tech)?t('ما فيه توثيق لاستخدام '+tech+' في هذا المشروع. المذكور في الملف هو ','Use of '+tech+' is not documented for this project. Its listed stack is ')+p.tech:
    topic==='skills'||tech?t('التقنيات والخصائص الموثّقة','Documented stack and features')+' · '+p.tech:
    topic==='link'?t('افتح صفحة المشروع لمشاهدة العرض وقراءة تفاصيله.','Open the project page for the video and details.'):
    topic==='github'?t('هذا مستودع المشروع على GitHub.','Here is the project repository on GitHub.'):summary
   say(p[lang]+' — '+text,go(p),link('GitHub ↗','https://github.com/majid-alsakani/'+p.id))
   suggestions=next.filter(x=>norm(x)!==key)
  }else if(tech){
   current=null
   const matches=stories.filter(x=>x.tech.includes(tech))
   say(t('مشاريع يظهر فيها استخدام ','Projects featuring ')+tech,matches.length?go(matches[0]):allWork(),...matches.slice(1).map(go))
  }else{
   current=null
   switch(topic){
    case 'hello':say(t('حيّاك! اختر سؤالًا أو اكتب اسم مشروع مثل جوبيا.','Welcome! Pick a question or type a project name such as Joobea.'));break
    case 'bio':say(t('ماجد السكني مهندس منتجات وبرمجيات من اليمن. يبني خدمات بايثون وأدوات للمطوّرين ومنصات تعليمية. من أعماله جوبيا وصيني عالخفيف.','Majid Al-Sakani is a product and software engineer based in Yemen. He builds Python services, developer tools and learning platforms, including Sini Al-Khafif.'),link(t('الملف المهني','Profile'),local+'career/'),go(stories[0]),go(stories[2]));break
    case 'skills':say(t('يستخدم ماجد Python وFastAPI في خدمات الويب، وReact للواجهات وPostgreSQL للبيانات في جوبيا. ويستخدم LangGraph في نموذج أومني.','Majid uses Python and FastAPI for web services, React and PostgreSQL in Joobea, and LangGraph in the Omni-Agent prototype.'),link(t('خريطة المهارات','Skills map'),local+'#tech'),go(stories[0]),go(stories[1]));break
    case 'work':say(t('يعرض الملف 16 مشروعًا. منها جوبيا للتوظيف، وأومني لتحليل المبيعات، وصيني عالخفيف لتعلّم الصينية.','The portfolio includes 16 projects. Start with Joobea for job seekers, Omni-Agent for sales analysis or Sini for Chinese lessons.'),allWork(),...stories.slice(0,3).map(go));suggestions=stories.slice(0,4).map(x=>x[lang]);break
    case 'ai':say(t('في جوبيا يراجع الباحث سيرته ويقارن مهاراته بالوظائف. وفي أومني يتعاون وكلاء لتحليل المبيعات ويُراجع المستخدم التوصيات قبل اتخاذ القرار.','Joobea supports CV review and job matching. Omni-Agent is a sales analysis prototype where a person reviews recommendations from specialized agents.'),go(stories[0]),go(stories[1]),go(stories[13]));suggestions=[stories[0][lang],stories[1][lang],t('قارن بين جوبيا وأومني','Compare Joobea and Omni')];break
    case 'socials':say(t('هذه حسابات ماجد المنشورة في موقعه.','These profiles are linked on Majid’s website.'),link('LinkedIn','https://www.linkedin.com/in/majid-alsakani'),link('X','https://x.com/majidalsakani'),link('GitHub','https://github.com/majid-alsakani'));break
    case 'github':say(t('تصفّح مستودعات ماجد أو اكتب اسم المشروع للحصول على مصدره.','Browse Majid’s repositories or name a project for its source.'),link('GitHub','https://github.com/majid-alsakani'),link(t('المصدر المفتوح','Open source'),local+'open-source.html'));break
    case 'cv':case 'pdf':{
     const cv=topic==='cv'
     const file=l=>root+'assets/portfolio/Majid-'+(cv?'CV-'+l:l==='ar'?'Al-Sakani':'EN')+'.pdf'
     say(cv?t('السيرة المختصرة في صفحة واحدة.','The one-page résumé.'):t('ملف الأعمال بصيغة PDF.','The portfolio in PDF format.'),link('العربية ↓',file('ar')),link('English ↓',file('en')));break
    }
    case 'learning':say(t('صيني عالخفيف لتعلّم الصينية، وأثر لمتابعة الحفظ، وخارطة المطوّر لتعلّم البرمجة.','Sini supports Chinese learning, Athar tracks recitation progress, and Developer Roadmap guides programming practice.'),go(stories[2]),go(stories[3]),go(stories[4]));suggestions=stories.slice(2,5).map(x=>x[lang]);break
    case 'writing':say(t('يكتب ماجد عن تحليل البيانات وهندسة البرمجيات ومنتجات الذكاء الاصطناعي.','Majid writes about data analysis, software architecture and AI products.'),link(t('المقالات','Articles'),local+'blog.html'),link(t('متوسط الطلب','Order value'),local+'articles/average-order-value.html'));break
    case 'tools':say(t('جرّب منسّق JSON أو أداة تنظيف النصوص العربية في المتصفح.','Try the JSON formatter or Arabic text cleaner in your browser.'),link(t('الأدوات','Tools'),local+'tools/'));break
    case 'services':say(t('تشمل أعمال ماجد بناء منصات الويب، وربط واجهات البرمجة وأتمتة تحليل البيانات. ناقش معه نطاق مشروعك.','His work covers web platforms, API integration and data analysis automation. Contact him to discuss scope.'),allWork(),reach());break
    case 'result':case 'challenge':case 'solution':case 'link':say(t('أي مشروع تقصد؟ اكتب اسمه أو اختر من الأمثلة.','Which project do you mean? Type its name or pick one.'));suggestions=stories.slice(0,4).map(x=>x[lang]);break
    default:say(t('ما لقيت إجابة موثّقة. جرّب اسم مشروع أو تقنية، أو اسأل ماجد مباشرة.','I couldn’t verify that. Try a project name or a technology, or ask Majid directly.'),reach())
   }
  }
  suggest(suggestions)
  box.value=''
  while(log.children.length>40){log.firstElementChild.remove();log.firstElementChild.remove()}
  log.scrollTop=q.offsetTop-log.offsetTop
 }
 dialog.querySelector('form').onsubmit=e=>{e.preventDefault();answer(box.value)}
 dialog.querySelector('.vDismiss').onclick=()=>dialog.close()
 dialog.querySelector('.vReset').onclick=()=>{reset();box.focus()}
 ask.onclick=()=>{dialog.showModal();if(innerWidth>700)box.focus();else dialog.querySelector('.vDismiss').focus()}
 reset()
 if(lost)one('[data-vask]').onclick=ask.onclick
 if(lost)one('#vLost code').textContent=path
 if(location.hash==='#ask')ask.onclick()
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
