function majidDemos(play){
 let pending=[],mode='py',route=0,running=false,epoch=0,reactRoot=null,version=0
 const listen=(el,fn)=>el.addEventListener('click',fn)
 const libs={}
 function library(id){
  if(!libs[id])libs[id]=new Promise((resolve,reject)=>{
   const el=document.createElement('script')
   el.src=url('vendor/'+id+'.js')
   el.onload=resolve
   el.onerror=()=>{delete libs[id];reject(Error(id))}
   document.head.append(el)
  })
  return libs[id]
 }
 function parseInput(){
  const raw=$('#values').value.replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/،/g,',')
  const pieces=raw.split(',').map(s=>s.trim())
  if(pieces.length>8||pieces.some(s=>!/^\d{1,3}$/.test(s)))return null
  return pieces.map(Number)
 }
 function dataChange(){
  const v=parseInput()
  $('#values').setAttribute('aria-invalid',String(!v))
  $('.runtime').textContent=v?t('جاهز للتشغيل','Ready to run'):t('أدخل من ١ إلى ٨ أعداد بين ٠ و٩٩٩','Enter 1–8 integers from 0 to 999')
 }
 const snippets={
  py:'total = sum(sales)\navg = total / len(sales)\nprint(round(avg, 2))',
  react:'const bars = sales.map((n, i) =>\n  React.createElement("meter", {\n    key: i, value: n, max: Math.max(1, ...sales)\n  })\n)\nroot.render(bars)'
 }
 function edit(){
  all('[data-code]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.code===mode))
  $('#filename').textContent=mode==='py'?'sales.py':'chart.js'
  $('#assign').textContent=mode==='py'?'sales =':'const sales ='
  $('#snippet').textContent=snippets[mode]
  $('#values').setAttribute('aria-label',t('قيم المبيعات مفصولة بفواصل','Comma-separated sales values'))
  $('#values').size=Math.min(38,Math.max(14,$('#values').value.length+1))
  dataChange()
 }
 function clearAnswer(){
  if(reactRoot){reactRoot.unmount();reactRoot=null}
  $('#answer').replaceChildren()
 }
 function initial(){
  clearAnswer()
  const v=parseInput()
  if(!v){$('#answer').textContent=t('راجع الأرقام ثم أعد المحاولة.','Check the values and try again.');return}
  $('#answer').innerHTML='<span>'+t('قيم المبيعات','Sales values')+'</span><div class="columns" dir="ltr">'+v.map(n=>'<span><b>'+n+'</b><i style="height:'+Math.max(2,Math.round(n/Math.max(...v,1)*76))+'%"></i></span>').join('')+'</div>'
 }
 async function execute(){
  const sales=parseInput(),id=++epoch,lang=mode
  if(!sales){dataChange();$('#values').focus();return}
  $('.runtime').textContent=t('جارٍ التشغيل…','Running…')
  const area=$('#answer')
  try{
   if(lang==='py'){
    await library('skulpt')
    if(id!==epoch)return
    let log=''
    Sk.configure({output:s=>{log+=s},__future__:Sk.python3,execLimit:2000})
    // The only user-editable tokens are validated, bounded integer literals.
    const source='sales = ['+sales.join(', ')+']\n'+snippets.py
    await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,source,true))
    if(id!==epoch)return
    if(!log.trim()||!Number.isFinite(Number(log)))throw Error('output')
    clearAnswer()
    area.innerHTML='<span>'+t('متوسط المبيعات','Average sales')+'</span><strong dir="ltr">'+Number(log)+'</strong><small dir="ltr">'+sales.reduce((a,b)=>a+b,0)+' ÷ '+sales.length+'</small>'
   }else{
    await library('React');await library('ReactDOM')
    if(id!==epoch)return
    clearAnswer()
    area.innerHTML='<span>'+t('مقارنة المبيعات','Sales comparison')+'</span><div class="meters" dir="ltr"></div>'
    reactRoot=ReactDOM.createRoot($('.meters'))
    const bars=sales.map((n,i)=>React.createElement('meter',{key:i,value:n,max:Math.max(1,...sales),title:String(n),'aria-label':String(n)}))
    ReactDOM.flushSync(()=>reactRoot.render(bars))
    const labels=document.createElement('small');labels.dir='ltr';labels.textContent=sales.join('   ·   ');area.append(labels)
   }
   if(!paused)area.animate?.([{opacity:.1,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:470})
   play(720);$('.runtime').textContent=t('تم التشغيل محليًا','Ran locally')
  }catch(err){console.warn("Example execution failed",err)
   if(id===epoch)$('.runtime').textContent=t('تعذر التشغيل في هذا المتصفح. جرّب مجددًا.','Runtime unavailable. Try again.')
  }
 }
 $('#values').oninput=()=>{epoch++;edit();initial()}
 $('#values').onkeydown=e=>{if(e.key==='Enter')execute()}
 $('.execute').onclick=execute
 $('.restore').onclick=()=>{epoch++;$('#values').value='50, 85, 40, 70';edit();initial()}
 all('[data-code]').forEach(b=>b.onclick=()=>{epoch++;mode=b.dataset.code;edit();initial();if(parseInput())execute()})
 function traceInfo(){return [
  [t('المستخدم','User'),t('يطلب المستخدم معرفة متوسط المبيعات من لوحة التحكّم.','A user asks the dashboard for average sales.')],
  [t('الخادم','Server'),t('تتحقق الواجهة البرمجية من صلاحية الطلب والفترة الزمنية.','The API checks the request and its date range.')],
  [t('قاعدة البيانات','Database'),t('يسترجع الخادم قيم المبيعات ويحسب المتوسط.','The server retrieves sales values and computes their mean.')],
  [t('الذكاء الاصطناعي','AI'),t('يصوغ المساعد ملخصًا، وتبقى الأرقام الأصلية متاحة للمراجعة.','An assistant drafts a summary with the source numbers available for review.')],
  [t('التقرير','Report'),t('تُعرض النتيجة للمستخدم. هذا مسار توضيحي يعمل محليًا.','The user sees the result. This is a local walkthrough.')]
 ]}
 function step(n){
  route=n
  all('.trace button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===n);b.classList.toggle('done',i<n)})
  $('#traceNote').textContent=traceInfo()[n][1]
 }
 function stopPath(){
  running=false;clearTimeout(pending[0])
  $('.tracePlay').textContent=paused?t('الخطوة التالية','Next step'):t('تتبّع الطلب','Trace request')
 }
 function tour(){
  if(paused){step((route+1)%5);return}
  if(running){stopPath();return}
  running=true;$('.tracePlay').textContent=t('إيقاف','Stop')
  function cycle(i){
   step(i);play(284+60*i)
   if(i===4){stopPath();return}
   pending[0]=setTimeout(()=>cycle(i+1),1800)
  }
  cycle(0)
 }
 $('.tracePlay').onclick=tour
 function locale(){
  epoch++;edit();initial();stopPath()
  $('.trace').innerHTML=traceInfo().map(([label],k)=>'<button>'+icon(['hand','code','cube','gallery','globe'][k])+'<span>'+label+'</span></button>').join('')
  all('.trace button').forEach((b,i)=>b.onclick=()=>{stopPath();step(i)})
  step(route)
 }
 function clearDemo(){version++;clearTimeout(pending[1])}
 function scene(i){
  const d=$('.reel');if(!d)return
  d.dataset.scene=i
  if(!paused)d.animate?.([{opacity:.5,filter:'brightness(1.45)'},{opacity:1,filter:'brightness(1)'}],{duration:430})
  d.insertAdjacentHTML('beforeend','<div class="filmLight"></div>')
  play(300+i*50)
 }
 function project(i){
  if(i>4)return
  const id=++version
  const names=t(['مطابقة المهارات','تتبّع تحليل المبيعات','كتابة الرموز','متابعة الحفظ','مسار تطوير الويب'],['Skill matching','Sales analysis','Writing practice','Memorization tracker','Web development path'])
  content.insertAdjacentHTML('beforeend','<section class="demo" data-kind="'+i+'"><div class="demoHead"><h3>'+names[i]+'</h3><small>'+t('محاكاة محلية','Local simulation')+'</small></div><div id="playground"></div></section>')
  const jump=document.createElement('button')
  jump.className='btn jump';jump.textContent=t('جرّب الآن','Try demo')
  $('.info .actions').prepend(jump)
  jump.onclick=()=>{
   const demo=$('.demo')
   demo.setAttribute('tabindex','-1')
   demo.focus({preventScroll:true})
   demo.scrollIntoView({behavior:paused?'instant':'smooth',block:'start'})
  }
  const pad=$('#playground')
  if(i===0){
   const names=['Python','React','SQL','Figma','FastAPI']
   pad.innerHTML='<p>'+t('اختر مهارات السيرة الذاتية لمقارنتها بمتطلبات ثلاث وظائف تجريبية.','Pick CV skills to compare against three sample jobs.')+'</p><div class="skillPick">'+names.map((n,k)=>'<button aria-pressed="'+(k===0||k===2)+'">'+n+'</button>').join('')+'</div><div id="matches"></div>'
   function match(){
    const selected=all('.skillPick button').map(b=>b.getAttribute('aria-pressed')==='true')
    const jobs=[[t('مطوّر خلفي','Backend'),[0,2,4]],[t('مطوّر واجهات','Frontend'),[1,3]],[t('مطوّر متكامل','Full stack'),[0,1,2]]]
    $('#matches').innerHTML=jobs.map(([job,skills])=>{
     const score=Math.round(100*skills.filter(k=>selected[k]).length/skills.length)
     return '<div class="fitJob"><b>'+job+'</b><small dir="ltr">'+skills.map(k=>names[k]).join(' · ')+'</small><span>'+score+'%</span><div><i style="width:'+score+'%"></i></div></div>'
    }).join('')
   }
   all('.skillPick button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');match()});match()
  }else if(i===1){
   pad.innerHTML='<p>'+t('ثلاثة بنود بقيم ١٢٠ و٨٠ و١٠٠. غيّر رقم الفاتورة الأخيرة، ثم شغّل التحليل لمعرفة أثره على متوسط الطلب.','Three line items cost 120, 80 and 100. Change the last invoice ID and run the analysis to see its effect on the average order.')+'</p><div class="inv"><code>A · B · </code><button class="token outline">B</button><button class="analyze btn primary">'+t('شغّل التحليل','Run analysis')+'</button></div><div class="agents"></div>'
   const token=$('.token')
   token.setAttribute('aria-label',t('تغيير رقم الفاتورة الأخيرة','Change last invoice ID'))
   function analyze(auto){
    clearTimeout(pending[1])
    const n=token.textContent==='B'?2:3
    const data=[[t('المخطط','Planner'),t('٣ بنود','3 items')],[t('المحلّل','Analyst'),t('عدد الفواتير','Invoices')+' · '+n],[t('المراجع','Reviewer'),'300 ÷ '+n+' = '+(300/n)]]
    $('.agents').innerHTML=data.map(([a,b])=>'<div><b>'+a+'</b><span>'+b+'</span></div>').join('')
    const list=all('.agents div')
    function reveal(k){if(version!==id)return;list[k].classList.add('on');if(k<2)pending[1]=setTimeout(()=>reveal(k+1),660);else play(630)}
    if(auto&&!paused)reveal(0);else list.forEach(b=>b.classList.add('on'))
   }
   token.onclick=()=>{token.textContent=token.textContent==='B'?'C':'B';analyze(true)}
   $('.analyze').onclick=()=>analyze(true);analyze(false)
  }else if(i===2){
   const words=[['rén',t('إنسان','Person'),['M52 15 Q51 64 12 86','M49 43 Q66 76 90 85']],['shān',t('جبل','Mountain'),['M50 14 L50 77','M17 36 L17 80 L83 77','M83 36 L83 85']],['dà',t('كبير','Big'),['M14 42 L85 37','M53 13 Q51 74 12 88','M51 43 Q68 76 89 85']]]
   pad.innerHTML='<div class="writing"><div class="sheet"><svg viewBox="0 0 100 100"></svg><canvas width="420" height="420"></canvas></div><div><div class="skillPick">'+words.map(row=>'<button>'+row[0]+'</button>').join('')+'</div><p class="meaning"></p><p>'+t('تتبّع الخطوط بإصبعك أو بالفأرة.','Trace the strokes with a finger or mouse.')+'</p><button class="wipe outline">'+t('مسح وإعادة الرسم','Clear and replay')+'</button></div></div>'
   const c=$('.sheet canvas'),g=c.getContext('2d');let idx=0,drawing=false
   function show(k){
    idx=k;g.clearRect(0,0,420,420)
    $('.sheet svg').innerHTML=words[k][2].map((d,j)=>'<path d="'+d+'" pathLength="1" style="animation-delay:'+j*.66+'s"/>').join('')
    $('.meaning').textContent=words[k][1]
    all('.skillPick button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
   }
   all('.skillPick button').forEach((b,k)=>b.onclick=()=>show(k))
   $('.wipe').onclick=()=>show(idx)
   function xy(e){const b=c.getBoundingClientRect();return [(e.clientX-b.left)*420/b.width,(e.clientY-b.top)*420/b.height]}
   c.onpointerdown=e=>{drawing=true;c.setPointerCapture?.(e.pointerId);g.beginPath();g.moveTo(...xy(e));g.strokeStyle='#8e1a22';g.lineWidth=19;g.lineCap='round';g.lineJoin='round'}
   c.onpointermove=e=>{if(drawing){g.lineTo(...xy(e));g.stroke()}}
   c.onpointerup=c.onpointercancel=c.onlostpointercapture=()=>drawing=false;show(0)
  }else if(i===3){
   pad.innerHTML='<p>'+t('حدّد أيام الحفظ التي أنجزتها هذا الأسبوع.','Select the days you completed this week.')+'</p><div class="days">'+t(['سبت','أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة'],['Sat','Sun','Mon','Tue','Wed','Thu','Fri']).map((day,k)=>'<button aria-pressed="'+(k<3)+'"><i></i>'+day+'</button>').join('')+'</div><b id="week"></b>'
   function week(){const n=all('.days [aria-pressed=true]').length;$('#week').textContent=t('الإنجاز الأسبوعي','Weekly progress')+' · '+n+' / 7 · '+Math.round(n/7*100)+'%'}
   all('.days button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');week()});week()
  }else{
   const units=['HTML','CSS','JavaScript','React'],prompts=t(['أيّ لغة تبني هيكل الصفحة؟','بأيّ لغة تضبط الألوان والمسافات؟','أيّ لغة تتعامل مع ضغطات المستخدم في المتصفح؟','أيّ مكتبة تبني الواجهة من مكوّنات؟'],['Which language defines page structure?','What controls color and spacing?','Which language handles browser events?','Which library builds a UI from components?'])
   let at=0
   function next(){
    pad.innerHTML='<div class="pathSteps">'+units.map((u,j)=>'<b class="'+(j<at?'done':'')+'">'+(j<at?u:'◇')+'</b>').join('')+'</div><p role="status">'+(prompts[at]||t('أكملت المسار المصغّر.','Mini path complete.'))+'</p><div class="skillPick">'+(at===4?[t('ابدأ مجددًا','Restart')]:[units[(at+2)%4],units[0],units[3],units[1],units[2]].filter((v,k,a)=>a.indexOf(v)===k)).map(u=>'<button>'+u+'</button>').join('')+'</div>'
    all('.skillPick button').forEach(b=>b.onclick=()=>{
     if(at<4&&b.textContent!==units[at]){b.classList.add('wrong');b.disabled=true;$('.demo p').textContent=t('جرّب مرة ثانية. ','Try again. ')+prompts[at];return}
     at=(at+1)%5;play(430+at*65);next();$('.skillPick button').focus({preventScroll:true})
    })
   }
   next()
  }
 }
 return {locale,project,clearDemo,scene,motion:stopPath}
}
