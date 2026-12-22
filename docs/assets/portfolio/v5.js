// The browser without WebGL uses the same parametric centre lines.
function renderWire(ctx,s,w,h){
 const dots=[],n=s.form===3?6:3,k=s.form===3?1:4
 for(let i=0;i<=620;i++){
  const a=i*Math.PI/310,r=2.1+.91*Math.cos(n*a),x=r*Math.cos(k*a+s.time*.25+s.yaw),y=r*Math.sin(k*a+s.time*.25+s.yaw),z=1.2*Math.sin(n*a),c=Math.cos(s.pitch+.58),b=Math.sin(s.pitch+.58)
  dots.push([w/2+x*w*.127,h/2+(y*c-z*b)*w*.127,y*b+z*c])
 }
 ctx.save()
 for(const [x,y,z] of dots.sort((a,b)=>a[2]-b[2])){
  const r=w*(k===1?.055:.042)*(1+z*.06)
  const g=ctx.createRadialGradient(x-r*.23,y-r*.24,0,x,y,r)
  g.addColorStop(0,['white','#698a9a','#092032'][s.finish])
  g.addColorStop(.66,'rgb('+palette[s.light].map(v=>Math.round(v*(160+z*24))).join(',')+')')
  g.addColorStop(1,s.finish===2?'white':'#06101b')
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }
 ctx.restore()
}
;(()=>{
 const base='/majid-alsakani-portfolio/'+(english?'':'ar/')
 const record=i=>base+'portfolio/'+projects[i][0]+'/'
 const finder=$('#finder'),query=$('#finder input'),results=$('#finder section')
 function search(){
  const words=query.value.trim().toLowerCase().split(/\s+/)
  const choices=[...all('#nav a,.pathways a').map(a=>[a.textContent,a.getAttribute('href'),'']),...projects.map((p,i)=>[nameOf(p),record(i),p.slice(2,6).join(' ')+' '+catalog[i].tech]),...all('.cine-article a,.tools-shortcut-grid a').map(a=>[a.textContent.trim(),a.href,''])]
  results.replaceChildren()
  const seen=new Set()
  for(const [label,href,extra] of choices){
   if(seen.has(href)||!words.every(w=>(label+' '+extra).toLowerCase().includes(w)))continue
   seen.add(href)
   const a=document.createElement('a');a.href=href;a.textContent=label;a.onclick=()=>finder.close();results.append(a)
  }
  if(!seen.size)results.textContent=t('لا توجد نتائج','No results')
 }
 $('.cmd').onclick=()=>{query.value='';search();finder.showModal();query.focus()}
 $('#finder button').onclick=()=>finder.close()
 query.oninput=search
 finder.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();finder.close();return}
  if(e.key==='Enter'&&e.target===query){e.preventDefault();results.firstElementChild?.click()}
  if(e.key.startsWith('Arrow')){
   const next=e.key==='ArrowDown'?e.target===query?results.firstElementChild:e.target.nextElementSibling:e.target.previousElementSibling
   if(next?.tagName==='A'){e.preventDefault();next.focus()}
   else if(e.key==='ArrowUp')query.focus()
  }
 })
 document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!modal.open)finder.open?finder.close():$('.cmd').click()}})
 $('#brief').onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(e.target)
  location.href='mailto:majidalsakani@gmail.com?subject='+encodeURIComponent(t('تواصل عبر الموقع','Portfolio enquiry'))+'&body='+encodeURIComponent([data.get('person'),data.get('reply'),data.get('note')].join('\n'))
 }
 all('.finishes button').forEach((b,i)=>b.onclick=()=>{studio.finish=i;selected();run(true)})
 const watch=new IntersectionObserver(records=>records.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return
  watch.unobserve(target)
  if(paused)return
  if(target.dataset.countup){
   const begin=performance.now(),end=+target.dataset.countup
   function frame(now){const f=paused?1:Math.min(1,(now-begin)/850);target.textContent=Math.round(+target.dataset.countup*(1-(1-f)**3));if(f<1)requestAnimationFrame(frame)}
   requestAnimationFrame(frame)
  }else target.animate([{opacity:.2,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:430,easing:'ease-out'})
 }),{threshold:.08})
 all('[data-countup],.history a,.cine-article').forEach(n=>watch.observe(n))
 let cycle
 function clearCover(){
  clearInterval(cycle)
  const img=$('#grid .previewing')
  if(img){img.src=img.dataset.first;img.classList.remove('previewing')}
 }
 $('#grid').addEventListener('pointerover',e=>{
  const card=e.target.closest('.tile')
  if(!card||paused||e.pointerType!=='mouse'||card.contains(e.relatedTarget))return
  clearCover()
  const img=card.querySelector('img'),list=shots(projects[+card.dataset.project])
  if(list.length<2)return
  img.dataset.first=img.src;img.classList.add('previewing')
  let i=0;cycle=setInterval(()=>{if(paused||!img.isConnected||modal.open||document.hidden)return clearCover();img.src=photo(list[++i%list.length]);img.animate([{opacity:.45},{opacity:1}],{duration:330})},1400)
 })
 $('#grid').addEventListener('pointerout',e=>{const c=e.target.closest('.tile');if(c&&!c.contains(e.relatedTarget))clearCover()})
 const links=[[0,1],[0],[],[0],[3],[0,1,5,11,13],[1,0]]
 function relate(i){
  const group=document.createElement('div');group.className='relate'
  for(const j of links[i]){
   const a=document.createElement('a');a.href=record(j);a.textContent=nameOf(projects[j])+' ↗';group.append(a)
  }
  if(i===2){
   const a=document.createElement('a');a.href='/majid-alsakani-portfolio/articles/fastapi-django-react-production-stack.html';a.textContent=t('دراسة Django وFastAPI · EN','Django and FastAPI article')+' ↗';group.append(a)
  }
  $('#techDetail').append(group)
  const el=all('.orbits button')[i]
  $('.galaxy').style.setProperty('--active',el.style.getPropertyValue('--tone'))
 }
 document.addEventListener('stackchange',e=>relate(e.detail));relate(0)
 const line=document.createElement('div');line.className='ray';$('.galaxy').prepend(line)
 function ray(){
  const el=$('.orbits [aria-pressed=true]')
  if(!el)return
  const m=new DOMMatrixReadOnly(getComputedStyle(el).transform)
  const x=m.m41+el.offsetWidth/2,y=m.m42+el.offsetHeight/2
  line.style.width=Math.hypot(x,y)+'px';line.style.transform='rotate('+Math.atan2(y,x)+'rad)'
 }
 let queued=false
 new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;ray()})}}).observe($('.orbits'),{subtree:true,attributes:true,attributeFilter:['style','aria-pressed']})
 ray()
 const diagram=document.createElement('div');diagram.className='diagram'
 const nodes=[
  ['UI','API','CSV','LangGraph',t('المراجعة','Review')],
  ['UI','FastAPI','PostgreSQL',t('المطابقة','Matching'),t('النتيجة','Result')]]
 const explain=[
  t(['يختار المحلل ملف مبيعات.','يتحقق الخادم من شكل الطلب.','تُقرأ الصفوف وتُراجع الأعمدة.','تنسّق الوكلاء تحليل الأرقام.','يراجع المستخدم التوصية ومصدر الأرقام.'],['An analyst selects sales data.','The server validates the request.','Rows and column names are checked.','Agents coordinate the analysis.','A human checks the recommendation against the figures.']),
  t(['يختار الباحث مهاراته.','تستقبل الخدمة طلب البحث.','تُسترجع الوظائف المتاحة.','تقارَن المهارات بالمتطلبات.','تظهر الفرص للمراجعة.'],['Job seekers select skills.','The search endpoint receives the query.','Open roles are retrieved.','Skills are compared with requirements.','Candidates review the matches.'])]
 diagram.innerHTML='<h3>'+t('كيف تنتقل البيانات؟','How data moves')+'</h3><small>'+t('مخطط مبسّط، اختر مرحلة لاستكشافها','Conceptual diagram · select a step')+'</small><div class="models"><button>Omni Agent</button><button>Joobea</button></div><div class="nodes"></div><p aria-live="polite"></p>'
 $('#evidence').after(diagram)
 function build(i){
  all('.models button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  $('.nodes').replaceChildren(...nodes[i].map((label,j)=>{
   const el=document.createElement('button');el.textContent=label;el.onclick=()=>{
    all('.nodes button').forEach((b,k)=>b.setAttribute('aria-pressed',k===j))
    $('.diagram p').textContent=explain[i][j]
   };return el
  }))
  $('.nodes button').click()
 }
 all('.models button').forEach((b,i)=>b.onclick=()=>build(i));build(0)
 const output=$('#response')
 let job
 $('#apiRun').onclick=()=>{
  clearInterval(job)
  const raw=$('#values').value.replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).split(/[,،]/).map(x=>x.trim())
  if(raw.length>8||raw.some(x=>!/^\d{1,3}$/.test(x))){output.textContent=t('أدخل من ١ إلى ٨ أعداد صحيحة بين ٠ و٩٩٩','Use 1–8 integers from 0 to 999');return}
  const values=raw.map(Number),start=performance.now(),average=Number((values.reduce((a,b)=>a+b,0)/values.length).toFixed(2))
  const elapsed=performance.now()-start,ms=elapsed<.01?'<0.01':elapsed.toFixed(2)
  output.textContent='POST /sales/average  '+JSON.stringify({values})+'\n200 OK  '+JSON.stringify({average,count:values.length})+' · '+ms+' ms '+t('حساب محلي','local computation')
  const steps=all('.trace button');let k=0
  function next(){steps[k++].click();if(k===steps.length)clearInterval(job)}
  if(paused)steps.at(-1).click()
  else {next();job=setInterval(()=>{if(paused)clearInterval(job);else next()},610)}
 }
 $('.tracePlay').addEventListener('click',()=>clearInterval(job))
 $('.trace').addEventListener('pointerdown',()=>clearInterval(job))
 const tools=$('#tools')
 $('#tools-slot').append(tools)
 const quick=document.createElement('div');quick.className='quick'
 quick.innerHTML='<div class="models"><button>JSON</button><button>Unix time</button><button>Slug</button></div><textarea dir="auto" maxlength="8000" aria-label="'+t('المدخلات','Input')+'"></textarea><button class="btn outline">'+t('تحويل محلي','Convert locally')+'</button><pre aria-live="polite"></pre>'
 $('.tools-shortcut-grid').before(quick)
 let mode=0
 const input=$('.quick textarea')
 $('.quick>.btn').onclick=()=>{
  try{
   const x=input.value.trim()
   if(!x)throw Error()
   const value=mode===0?JSON.stringify(JSON.parse(x),null,2):mode===1?new Date(Number(x)*1000).toISOString():x.toLowerCase().replace(/[\u064b-\u065f]/g,'').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')
   $('.quick pre').textContent=value
  }catch{$('.quick pre').textContent=t('راجع صيغة البيانات','Check your input format')}
 }
 all('.quick .models button').forEach((b,i)=>b.onclick=()=>{
  mode=i;all('.quick .models button').forEach((a,j)=>a.setAttribute('aria-pressed',j===i))
  input.value=['{"project":"Omni","status":"ready"}','1767225600',t('تجربة برمجية عربية','Building a product')][i];$('.quick>.btn').click()
 })
 $('.quick .models button').click()
 const more=document.createElement('details');more.className='fold';more.innerHTML='<summary>'+t('جميع الأدوات وروابطها','All tools and links')+'</summary>'
 $('.tools-shortcut-grid').before(more);more.append($('.tools-shortcut-grid'))
 const beam=$('#beam')
 document.addEventListener('pointerover',e=>{
  const card=e.target.closest('.tile');beam.style.background=card?'radial-gradient(closest-side,'+card.style.getPropertyValue('--tone')+'26,transparent)':''
 })
})()
