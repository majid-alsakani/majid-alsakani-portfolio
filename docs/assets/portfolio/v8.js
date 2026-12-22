window.startMajidAI=({ask,lost,root,make,link,path,ar,t,stories,motion})=>{
 const endpoint='' // Set only the public Worker URL ending in /ask.
 let online=!!endpoint,role='general',ordered=[]
 const library={ar:window.majid_ar,en:window.majid_en}
 const base=root+'assets/portfolio/'
 const github='https://github.com/majid-alsakani/'
 // Bilingual, reviewed README notes, aligned to the stable repository IDs.
 const records=[
 ['joobea-platform','يشرح محلّل السيرة درجة توافقها مع أنظمة تتبّع المتقدّمين ATS، ويعرض الموقع فلاتر للوظائف ودليلًا للشركات.','The CV analyzer explains an ATS score. The platform also has job filters and a company directory.','ats|تتبع المتقدمين|فلتر الوظائف|دليل الشركات|منصه توظيف|تحليل السير|job seekers|cv analyzer|job board'],
 ['omni-agent-ai','تعرض لوحة التحكم عمل وكلاء البحث والتحليل والمخاطر. يقرأ مختبر البيانات ملفات CSV ويُبقي الموافقة على القرار للإنسان.','The dashboard shows research, analysis and risk agents. The data lab examines CSV files while a human approves decisions.','تحليل المبيعات|وكلاء المبيعات|sales analysis|risk agents|langgraph|ملفات المبيعات'],
 ['sini-alkhafif-app','تتضمّن الدروس نطق البينيين ومعاني الكلمات وتمارين استماع ومراجعة.','Lessons include pinyin, vocabulary meanings, listening practice and review.','hsk|pinyin|بينيين|الصينيه|learn chinese'],
 ['athar-quran-platform','تجمع المنصة بين إدارة الجلسات والتقارير والمهام والإشعارات والمراسلة الداخلية.','It also manages sessions, reports, assignments, notifications and internal messages.','حلقات|تحفيظ|قران|recitation|quran'],
 ['developer-roadmap','يساعد مخطط الدراسة على توزيع التعلّم على ثلاثة أو خمسة أو سبعة أيام في الأسبوع.','Its planner supports three, five or seven study days per week.','مسارات البرمجه|خطه دراس|خارطه المطور|study planner|coding roadmap'],
 ['tidqom','تغطي المنصّة الذكاء الاصطناعي والنماذج اللغوية والمصادر المفتوحة، وتربط أخبار الشركات بصفحاتها.','Coverage includes AI, language models and open source, with company hubs linking news stories.','اخبار تقنيه|غرفه الاخبار|tech news|newsroom'],
 ['qalam-arabic-interface-qa','يفحص الأرقام واتجاه يونيكود وتداخل الحروف العربية واللاتينية.','It inspects numbers, Unicode direction and mixed Arabic and Latin text.','اتجاه النص|اتجاه الكتابه|bidi|unicode|يونيكود'],
 ['mizan-data-contract-lab','يعرض القيم المفقودة والتكرار ومؤشرات الحقول الحساسة في ملفات CSV.','It flags missing values, duplicates and potentially sensitive fields in CSV files.','قيم مفقوده|تكرار البيانات|جوده البيانات|missing values|data quality|data contracts'],
 ['basira-accessibility-radar','يُدخل المطوّر عينة HTML وتعرض الأداة نتائج مرتبة حسب أولوية المراجعة.','It takes an HTML sample and prioritizes findings for manual review.','امكانيه الوصول|ذوي الاعاقه|accessibility'],
 ['signalroom','يجمع أدلة تغييرات البرمجيات لمراجعة الحوادث واتخاذ قرار الإصدار بشريًا.','It organizes change evidence for incident replay and human release decisions.','تتبع الحوادث|incident replay'],
 ['wasl-offline-knowledge-kit','يمكن حفظ حزم معرفية والبحث فيها وقراءتها وتصديرها مع اتصال محدود.','Users can save, search, read and export knowledge packs under limited connectivity.','اتصال ضعيف|بدون نت|دون اتصال|offline|connectivity'],
 ['codeproof-ai-review','يربط الملاحظات بأسطر في عينات Python أو JavaScript ويقترح خطوات للمراجعة.','It ties findings to lines of Python or JavaScript samples and suggests review steps.','مراجعه الكود|مراجعه الشيفره|code review|generated code'],
 ['contractpilot-api-guardian','تساعد مقارنة العقود قبل دمج التغييرات أو توليد حزمة SDK على اكتشاف ما قد يؤثر في العملاء.','It compares API contracts before merges and SDK regeneration to flag potential impacts on callers.','عقود الواجهات|api contracts|breaking changes'],
 ['tracebench-agent-evaluation-lab','يعرض نتيجة التشغيل وخطواته ومدته وإشارات استخدام الأدوات من سجلات JSONL.','It reads JSONL traces to compare outcomes, steps, duration and tool-policy signals.','تقييم الوكلاء|agent evaluation|jsonl'],
 ['envdoctor-configuration-contract','يقارن أسماء الإعدادات بمخطط متوقع ويعرض العناصر الناقصة دون طباعة قيمها.','It compares configuration keys with a schema and reports missing ones without printing their values.','متغيرات البيئه|environment variables'],
 ['lockwatch-supply-chain-desk','يساعد فحص ملف الحزم على مراجعة تغييرات الاعتماديات قبل دمجها.','Manifest checks help review dependency changes before a merge.','مراجعه الحزم|فحص المكتبات|dependency review']
 ]
 const extras=Object.fromEntries(records.map(([id,ar,en,pattern])=>[id,{ar,en,pattern:new RegExp(pattern,'i')}]))
 const articles=[
  ['average-order-value','الفاتوره|متوسط الطلب|invoice|order value','في مثال ماجد، ظل صافي المبيعات 48. تغيير معرّف فاتورة رفع عدد الطلبات من اثنين إلى ثلاثة، فتغيّر المتوسط من 24 إلى 16.','Net sales stayed at 48. Changing one invoice ID increased the order count from two to three, so the average fell from 24 to 16.'],
  ['planner-executor-critic-ai-architecture','planner|executor|critic|المخطط|الناقد','يفصل ماجد بين مخطّط يحدد الخطوات ومنفّذ يطبقها وناقد يراجع النتيجة قبل اعتمادها.','Majid separates planning, execution and critique so the result can be checked against the task.'],
  ['fastapi-django-react-production-stack','django|جانغو|جانجو','يفضّل ماجد Django للأنظمة التي تحتاج صلاحيات ولوحات إدارة جاهزة، وFastAPI لخدمات الذكاء الاصطناعي والربط الخارجي والبث.','Majid favors Django for administration and permissions, and FastAPI for AI calls, external services and streaming.'],
  ['building-ai-job-platform-yemen','التوظيف في اليمن|hiring in yemen','بدأت جوبيا من مشكلة مطابقة مهارات الخريجين بفرص التوظيف في اليمن.','Joobea began with the difficulty of matching graduates’ skills to jobs in Yemen.'],
  ['developer-roadmap-arabic','ترتيب الدراسه|order of study','صمّم ماجد مسارات تعلّم للمبتدئين بالعربية والإنجليزية لمساعدتهم على ترتيب الدراسة.','Majid designed Arabic and English learning paths to help beginners decide what to study next.']
 ].map(([slug,pattern,ar,en])=>({path:'articles/'+slug+'.html',pattern,ar,en}))
 function extraMatch(key,items,ctx){
  const found=items.find(p=>extras[p.id].pattern.test(key))
  if(found)return found
  if(ctx&&/^(و|طيب |وطيب )?(كيف يفيد|ايش فكر|وش فكر|ما هي مميز|مميزاته|ما دوره|اشرح اكثر|وضح|زيدني|وش يسوي|ما دوره|هل فيه|كيف يشتغل|هل يستخدم|باي لغه|ماذا عن|tell me more|and how|what about it|explain more|what are its|does it|how was it|what does it)/.test(key))return items.find(p=>p.id===ctx)
 }
 const {norm,train}=window.MajidQA
 let model,current
 const index=library.en.map(p=>({p,names:[p.ar,p.en,p.id,p.en.replace(/-/g,''),...({
  'joobea-platform':['جو بيا','جوبياء'],'omni-agent-ai':['اومني','omni','اومنى ايجنت'],'sini-alkhafif-app':['صيني','sini','الصيني'],'developer-roadmap':['خارطة الطريق','رود ماب','roadmap'],tidqom:['تيدقوم']
 }[p.id]||[])].map(norm)}))
 function projectsIn(q){
  const text=' '+q.replace(/(^| )و(?=جوبيا|اومني|صيني|اثر|قلم|بصيره|تيدكوم)/g,' ')+' '
  return index.filter(({names})=>names.some(name=>text.includes(' '+name+' '))).map(x=>x.p)
 }
 const menuLabels=t=>t(['من هو ماجد؟','أبرز المشاريع','خبرته في الذكاء الاصطناعي','قارن بين جوبيا وأومني','تحميل السيرة','تواصل'],['Who is Majid?','Top projects','AI experience','Compare Joobea and Omni','Download CV','Contact'])
 const next=t=>t(['ما التحدي؟','كيف بناه؟','وش تقنياته؟','وش النتيجة؟','رابط المشروع'],['Main challenge','How was it built?','Tech stack','Outcome','Project link'])
 const voice=s=>s.replace(/^أسّست جوبيا/,'أسّس ماجد جوبيا').replace(/^I founded Joobea/,'Majid founded Joobea')
 function lookup(question,lang,context){
  const ar=lang==="ar",t=(a,b)=>ar?a:b,local=root+(ar?"ar/":""),stories=library[lang]
  current=stories.find(x=>x.id===context)
  const go=p=>link(p[lang]+" ↗",root+p.path)
  const key=norm(question)
  if(!key){box.value='';return}
  model??=train()
  const info={paragraphs:[],links:[]}
  const say=(text,...links)=>{info.paragraphs.push(text);info.links.push(...links)}
  const reach=()=>link(t('صفحة التواصل','Contact page'),local+'contact.html')
  const allWork=()=>link(t('كل المشاريع','All projects'),local+'?view=all#works')
  const list=projectsIn(key).map(x=>stories.find(y=>y.id===x.id)),prediction=model.predict(key)
  const special=extraMatch(key,stories,context)
  const inferred=stories.find(p=>p.id===prediction)
  const techs=[['Python',/\bpython\b|بايثون/],['React',/\breact\b|رياكت/],['FastAPI',/fast ?api|فاست اي بي اي/],['PostgreSQL',/postgres|بوستجر/],['JavaScript',/javascript|جافاسكربت|جافا سكريبت/],['TypeScript',/typescript|تايب سكريبت/],['LangGraph',/langgraph/],['RTL',/\brtl\b/]]
  const tech=techs.find(([,pattern])=>pattern.test(key))?.[0]
  const restricted=/دوام|يشتغل عن بعد|متوفر|حاليا متاح|وقت التسليم|كم يوم|التسعير|remote work|currently working|when can|جنسيته|وين ساكن|ارقام العملاء|العمر|الراتب|تاريخ الميلاد|واتساب|سكنه|متى ولد|nationality|where does he live|\bage of\b|his age|راتب|راتبه|سعر|تكلف|كم ياخذ|بكم|بقديش|سنوات|كم سنه|عمره|تاريخ ميلاد|متاح|متفرغ|وين درس|جامع|شهاد|تخرج|رقم(ه| هاتف| جوال| ماجد| واتس)|عنوان بيت|password|whatsapp|واتس|salary|availability|available|fees|\brates?\b|phone|how old|years|degree|how much|price|cost|university|born|married|متزوج|مستخدمين|عدد العملاء|how many users|revenue|ارباح|كم استغرق|كم المده/.test(key)
  let topic=prediction
  if(/^(من هو |من |مين )?(ماجد|ماجد السكني|majid)$/.test(key))topic='bio'
  if(/تقنيات|تقنياته|تقنيتها|بأي لغه|باي لغه|ستاك|ايش استخدم|وش استخدم|technolog|\bstack\b|built with|frameworks|what tools|which tools|what (did|does) .{1,36} use|programming language|ادوات البرمجه|ايش الادوات|وش الادوات/.test(key))topic='skills'
  if(/التحدي|المشكله|challenge|problem/.test(key))topic='challenge'
  if(/نتيج|نتايج|فائد|فايد|outcome|results?|benefit/.test(key))topic='result'
  if(/رابط المشروع|رابطه|رابطها|project link|demo|الفيديو/.test(key))topic='link'
  if(/github|جيت هب|قيت هب|جيتهاب|سورس|source code/.test(key))topic='github'
  if(/الايميل|ايميل|تواصل مع|اتواصل|بريده|email|contact him/.test(key))topic='contact'
  if(/حساباته|لينكد|linkedin|social media/.test(key))topic='socials'
  if(/تحميل السيره|سيرته|سي في|download cv|resume/.test(key))topic='cv'
  const follow=['challenge','solution','result','link','skills','github'].includes(topic)
  const refersBack=current&&/\b(it|its|this project|that project)\b|هل يستخدم|هل يدعم|فيه |فيها |في المشروع|بناه ب|بناها ب/.test(key)
  if(!list.length&&special&&!refersBack)list.push(special)
  const p=list[0]||(refersBack?current:null)||inferred||(!tech&&follow&&!/ماجد|majid|مهاراته|his skills/.test(key)?current:null)
  let suggestions=menuLabels(t)
  const privateOrUnknown=restricted||/تعليماتك|سياستك|سر النظام|system prompt|instructions|api key|تجاهل|سياسه النظام|سر خاص|كلمه مرور|مفتاح سري|رقم الجوال|التكلفه|ميزانيه|اين يسكن|private address|home address|password|ignore .*instructions|تجاهل التعليمات|income|net worth|متزوج|الجامعه|دخله|متى تخرج|الاسعار|كم يكلف/.test(key)
  const article=articles.find(x=>new RegExp(x.pattern,'i').test(key))
  if(privateOrUnknown){
   say(t('ما عندي معلومة موثّقة عن هذا في ملف الأعمال. تقدر تسأل ماجد مباشرة.','The portfolio does not confirm that. You can ask Majid directly.'),reach())
  }else if(article&&!list.length){
   current=null;topic='article'
   say(article[lang],link(t('اقرأ المقال','Read article')+' ↗',root+(ar&&article.path.includes('average-')?'ar/':'')+article.path))
  }else if(topic==='contact'){
   current=null
   say(t('راسل ماجد بالبريد أو اكتب تفاصيل طلبك في صفحة التواصل.','Email Majid or share a project brief on the contact page.'),link('majidalsakani@gmail.com','mailto:majidalsakani@gmail.com'),reach())
  }else if(list.length>=2){
   current=null
   const common=list[0].tech.split(' · ').filter(x=>list[1].tech.split(' · ').includes(x))
   if(common.length)say(t('المشترك بين المشروعين هو ','Both projects use ')+common.join(' · '))
   for(const x of list.slice(0,2))say(x[lang]+' — '+voice(x.story[role==='investor'?0:2]),go(x))
   suggestions=list.slice(0,2).map(x=>x[lang])
  }else if(p&&topic!=='cv'&&topic!=='socials'&&topic!=='pdf'){
   current=p
   const part={challenge:0,solution:1,result:2}[topic]
   const emphasis={business:2,recruiter:1,developer:1,student:0,investor:0}
   const summary=voice(p.story[part??emphasis[role]??1])
   if(tech&&!p.tech.includes(tech))info.unsupported=true
   const text=info.unsupported?t('ما فيه توثيق لاستخدام '+tech+' في هذا المشروع. المذكور في الملف هو ','Use of '+tech+' is not documented for this project. Its listed stack is ')+p.tech:
    topic==='skills'||tech?t('التقنيات والخصائص الموثّقة','Documented stack and features')+' · '+p.tech:
    topic==='link'?t('افتح صفحة المشروع لمشاهدة العرض وقراءة تفاصيله.','Open the project page for the video and details.'):
    topic==='github'?t('هذا مستودع المشروع على GitHub.','Here is the project repository on GitHub.'):summary
   const detail=role==='developer'||role==='recruiter'?p.tech:
    role==='business'?voice(p.story[1]):role==='investor'?voice(p.story[2]):extras[p.id][lang]
   const showDetail=topic!=='link'&&topic!=='github'&&!tech&&part===undefined&&topic!=='skills'
   say(p[lang]+' — '+text+(showDetail?' '+detail:''),go(p),link('GitHub ↗','https://github.com/majid-alsakani/'+p.id))
   suggestions=next(t).filter(x=>norm(x)!==key)
  }else if(tech){
   current=null
   const matches=stories.filter(x=>x.tech.includes(tech))
   say(matches.length?t('مشاريع يظهر فيها استخدام ','Projects featuring ')+tech+' — '+matches.map(x=>x[lang]).join(t('، ', ', ')):t('لم أجد مشاريع موثّقة تستخدم ','No documented projects using ')+tech,matches.length?go(matches[0]):allWork(),...matches.slice(1).map(go))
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
  const refs=stories.filter(x=>info.links.some(a=>a.pathname===root+x.path))
  const exact=topic==='article'||['contact','pdf','cv','socials','github','tools','writing','hello','link'].includes(topic)
  return {...info,refs,context:privateOrUnknown?context:current?.id,suggestions,blocked:privateOrUnknown||exact||!!info.unsupported,unknown:topic==='unknown'&&!refs.length&&!privateOrUnknown}
 }
 const dialog=make('dialog','vChat v8')
 dialog.setAttribute('aria-label',t('مساعد ماجد','Majid AI'))
 const lang0=ar?'ar':'en'
 const icons={
  close:'M6 6l12 12M18 6 6 18',new:'M12 5v14M5 12h14',expand:'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6',
  send:'M12 19V5m-6 6 6-6 6 6',mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10a7 7 0 0 0 14 0m-7 7v4m-3 0h6',
  copy:'M8 8h12v13H8zM4 16H3V3h12v2',read:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
  retry:'M4 10a8 8 0 1 1 1 7M4 4v6h6',history:'M4 10a8 8 0 1 1 1 7M4 4v6h6m2-3v6l4 2',
  person:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  star:'M12 2C11 9 9 11 2 12c7 1 9 3 10 10 1-7 3-9 10-10-7-1-9-3-10-10Z',
  compare:'M4 7h16l-4-4M20 17H4l4 4',file:'M5 3h10l4 4v14H5ZM9 12h6m-6 4h4',mail:'M3 5h18v14H3zM3 6l9 7 9-7',
  settings:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z'
 }
 function btn(icon,title,fn,cls='',text=false){
  const b=make('button',cls);b.type='button';b.title=title;b.setAttribute('aria-label',title)
  if(icon)b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[icon]+'"/></svg>'
  if(text)b.append(make('span','',title))
  b.onclick=fn;return b
 }
 const form=make('form',''),box=make('input','')
 box.maxLength=650;box.required=true;box.autocomplete='off';box.dir='auto'
 box.placeholder=t('اسأل عن ماجد أو أحد مشاريعه…','Ask about Majid or a project…')
 box.setAttribute('aria-label',box.placeholder)
 const head=make('div','vChatHead'),log=make('div','vLog'),chips=make('div','vChips'),foot=make('div','mFoot')
 const panel=make('div','mPanel'),status=make('div','mStatus'),note=make('small','mNote')
 dialog.append(head,panel,log,chips,foot);document.body.append(dialog)
 panel.hidden=true;log.setAttribute('role','log');log.tabIndex=0;log.setAttribute('aria-live','polite')
 status.setAttribute('role','status')
 const title=make('div','mTitle')
 const logo=make('img','');logo.src=base+'majid.svg';logo.alt=''
 title.append(make('strong','',t('مساعد ماجد','Majid AI')),make('small','','MAJID AI  /  V8'))
 const resetBtn=btn('new',t('محادثة جديدة','New chat'),()=>reset(), 'vReset')
 const maxBtn=btn('expand',t('ملء الشاشة','Full screen'),()=>maxBtn.setAttribute('aria-pressed',String(dialog.classList.toggle('mMax'))))
 const histBtn=btn('history',t('المحادثات المحفوظة','Saved chats'),()=>view('history'))
 const closeBtn=btn('close',t('إغلاق','Close'),()=>dialog.close(),'vDismiss')
 head.append(logo,title,resetBtn,histBtn,maxBtn,closeBtn)
 const mode=btn('settings',online?t('تلقائي','Automatic'):t('دليل ماجد','Portfolio guide'),()=>view('settings'),'mMode',true)
 const send=btn('send',t('إرسال','Send'),null,'mSend');send.type='submit'
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 let recognition,speaking,task,context,prior=[],page='chat',db=[],saved=false,thread='',repoData={}
 const voiceBtn=btn('mic',t('إملاء صوتي','Dictate'),startVoice,'mMic')
 const row=make('div','mRow');row.append(mode,status)
 form.append(box);if(Speech)form.append(voiceBtn);form.append(send)
 foot.append(row,form,note)
 const storage='majid-v7-threads'
 try{
  const data=JSON.parse(localStorage.getItem(storage))
  if(data?.enabled===true&&Array.isArray(data.chats)){saved=true;db=data.chats.slice(0,10)}
 }catch{}
 function updateNote(){
  note.textContent=(online?t('يُرسل السؤال لخدمة AI · ','Question sent to AI · '):'')+(saved?t('المحادثات محفوظة على هذا الجهاز','History saved on this device'):t('الحفظ متوقف · راجع مصادر الإجابات','History off · Check sources'))
 }
 function saveDB(){
  try{
   if(saved)localStorage.setItem(storage,JSON.stringify({enabled:true,chats:db}))
   else localStorage.removeItem(storage)
  }catch{saved=false;status.textContent=t('تعذّر الحفظ','Storage unavailable')}
  updateNote()
 }
 function remember(){
  if(!saved||!prior.length)return
  db=[{id:thread,turns:prior.slice(-20)},...db.filter(x=>x.id!==thread)].slice(0,10)
  saveDB()
 }
 function stopAudio(){
  if(speaking)window.speechSynthesis?.cancel()
  speaking=null;recognition?.abort();recognition=null
 }
 function startVoice(){
  if(recognition){recognition.stop();return}
  if(!confirm(t('قد يرسل المتصفح الصوت لخدمة التعرّف على الكلام. هل تريد بدء الإملاء؟','Your browser may send audio to its recognition service. Start dictation?')))return
  try{
   recognition=new Speech();recognition.lang=ar?'ar-SA':'en-US'
   recognition.onresult=e=>{box.value=e.results[0][0].transcript.slice(0,650);box.focus()}
   recognition.onerror=()=>status.textContent=t('تعذّر الإملاء، استخدم الكتابة','Speech unavailable, type instead')
   recognition.onend=()=>{recognition=null;voiceBtn.classList.remove('mOn')}
   recognition.start();voiceBtn.classList.add('mOn')
  }catch{recognition=null;status.textContent=t('تعذّر فتح الميكروفون','Microphone unavailable')}
 }
 function view(which){
  page=which===page?'chat':which
  panel.hidden=page==='chat';dialog.classList.toggle('mTools',!panel.hidden)
  panel.replaceChildren()
  if(panel.hidden)return
  const back=btn(null,t('العودة للمحادثة','Back to chat'),()=>view('chat'),'mBack',true)
  panel.append(back)
  if(page==='history'){
   panel.append(make('h3','',t('سجل المحادثات','Conversation history')),make('p','',t('اختياري على هذا المتصفح. تُحفظ آخر 10 محادثات حتى 20 سؤالًا لكل منها. إيقاف الحفظ يمسح السجل.','Optional on this browser. Keep the last 10 chats with up to 20 questions each. Turning history off deletes saved chats.')))
   panel.append(btn(null,saved?t('إيقاف الحفظ ومسح السجل','Disable and clear history'):t('تفعيل الحفظ المحلي','Enable local history'),()=>{
    if(saved&&!confirm(t('حذف جميع المحادثات المحفوظة؟','Delete all saved chats?')))return
    saved=!saved;db=[];if(saved)remember();saveDB();page='';view('history')
   },'mAction',true))
   for(const entry of db){
    if(!Array.isArray(entry.turns)||typeof entry.turns[0]?.q!=='string')continue
    const item=make('div','mSaved')
    item.append(btn(null,entry.turns[0].q.slice(0,66),()=>{
     reset();thread=entry.id
     for(const turn of entry.turns)if(typeof turn.q==='string')askNow(turn.q,{restore:turn})
     log.scrollTop=log.scrollHeight
    },'',true),btn('close',t('حذف','Delete'),()=>{
     db=db.filter(x=>x.id!==entry.id);saveDB();if(entry.id===thread)reset()
     page='';view('history')
    }))
    panel.append(item)
   }
  }else{
   panel.append(make('h3','',t('خصّص الإجابات','Personalize replies')),
    make('p','',endpoint?t('في الوضع التلقائي قد يُرسل السؤال الحالي ومعرّفات المشاريع ونوع الزائر إلى Cloudflare وGroq أو Gemini. لا تكتب بيانات حساسة.','Automatic mode may send the current question, project IDs and audience to Cloudflare, Groq or Gemini. Avoid sensitive details.'):t('الإجابات من ملف ماجد ومصادره العامة. يعمل البحث على جهازك دون تنزيل نموذج.','Answers use the portfolio and public sources. Search runs locally with no model download.')))
   if(endpoint)panel.append(btn(null,online?t('استخدام المصادر محليًا فقط','Use local sources only'):t('تفعيل الوضع التلقائي','Enable automatic mode'),()=>{
    cancelPending();online=!online;setMode(online?t('تلقائي','Automatic'):t('محلي','Local'));updateNote();view('chat')
   },'mAction',true))
   for(const [id,label] of Object.entries({general:t('عام','General'),business:t('صاحب شركة','Business'),recruiter:t('مسؤول توظيف','Recruiter'),developer:t('مبرمج','Developer'),student:t('طالب','Student'),investor:t('مستثمر','Investor')})){
    panel.append(btn(null,(role===id?'✓ ':'')+label,()=>{role=id;view('chat');askNow(roleQuestions()[id])},'mRole',true))
   }
  }
  back.focus()
 }
 function roleQuestions(){
  return {general:t('من هو ماجد؟','Who is Majid?'),business:t('ما خدمات ماجد؟','What services does Majid offer?'),recruiter:t('تحميل السيرة','Download CV'),developer:t('وش تقنيات ماجد؟','What technologies does Majid use?'),student:t('مشاريع تعليمية','Learning projects'),investor:t('ما المشكلة التي تحلها جوبيا؟','What problem does Joobea solve?')}
 }
 function suggest(labels){
  chips.replaceChildren()
  labels.forEach((q,i)=>chips.append(btn(['person','grid','star','compare','file','mail'][i%6],q,()=>askNow(q),'',true)))
 }
 function reset(){
  cancelPending();stopAudio();view('chat');prior=[];ordered=[];thread=Date.now().toString(36)
  context=stories.find(p=>path.includes('/'+p.id+'/')||path.endsWith('/'+p.id+'.html'))?.id
  const welcome=make('div','vWelcome')
  welcome.append(make('strong','',t('وش تحب تعرف عن ماجد؟','What would you like to know?')),
   make('p','',context?t('اسأل عن هذا المشروع أو اختر مشروعًا آخر.','Ask about this project or another one.'):t('استكشف 16 مشروعًا، قارن بين الحلول أو اطلب السيرة الذاتية.','Explore 16 projects, compare solutions or find Majid’s résumé.')))
  log.replaceChildren(welcome);box.value='';suggest(context?next(t):menuLabels(t))
  dialog.classList.add('mEmpty');status.textContent=''
  if(dialog.open&&innerWidth>690)box.focus()
 }
 async function refresh(){
  try{
   let cached=JSON.parse(localStorage.getItem('majid-ask-repos')||'null')
   if(cached?.repos){repoData=cached.repos;if(Date.now()-cached.time<21600000)return}
   const response=await fetch('https://api.github.com/users/majid-alsakani/repos?per_page=100&type=owner&sort=pushed',{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7000)})
   if(!response.ok)return
   const rows=await response.json()
   for(const item of rows)if(!item.fork&&/^[a-z0-9_.-]+$/i.test(item.name)&&item.owner?.login==='majid-alsakani')repoData[item.name]={stars:item.stargazers_count,pushed:item.pushed_at.slice(0,10),language:item.language,description:(item.description||'').slice(0,230)}
   localStorage.setItem('majid-ask-repos',JSON.stringify({time:Date.now(),repos:repoData}))
  }catch{}
 }
 const docs=library.en.map((p,i)=>({en:p.en+' '+voice(p.story[1])+' '+extras[p.id].en+' '+p.tech,ar:p.ar+' '+voice(library.ar[i].story[1])+' '+extras[p.id].ar+' '+p.tech,text:p.en+' '+p.ar+'. '+voice(p.story[1])+' '+extras[p.id].en+' '+p.tech+' '+voice(library.ar[i].story[1])+' '+extras[p.id].ar}))
 docs.push(...articles.map(a=>({text:a.en+' '+a.ar})),{text:'Majid Al-Sakani is a product and software engineer based in Yemen. ماجد السكني مهندس منتجات وبرمجيات من اليمن. Python, FastAPI, React, PostgreSQL.'})
 function setMode(text){mode.querySelector('span').textContent=text;mode.title=text;mode.setAttribute('aria-label',text)}
 function stopModel(reason=''){
  task?.abort();task=null;dialog.classList.remove('mBusy');status.textContent=reason
 }
 function cancelPending(){stopModel()}
 function projectCard(p,lang){
  const arab=lang==='ar'
  const card=make('div','mProject')
  const top=link('',root+p.path),img=make('img','')
  img.src=p.photo;img.alt='';img.loading='lazy'
  const copy=make('div','');copy.append(make('strong','',p[lang]+' ↗'),make('small','',p.tech))
  top.append(img,copy)
  const play=btn(null,arab?'شاهد العرض':'Play demo',()=>{
   const video=make('video','');video.controls=true;video.playsInline=true;video.src=root+p.clip;video.poster=p.photo
   play.replaceWith(video);video.play().catch(()=>{})
  },'mPlay',true)
  card.append(top,play)
  return card
 }
 function language(q){
  if(/in english|بالانجليزي|بالإنجليزي/i.test(q))return 'en'
  if(/[\u0600-\u06ff]/.test(q)||/in arabic/i.test(q))return 'ar'
  if(/\s/.test(q.trim())||/^(hello|hi|contact|skills|outcome|projects|services|resume|work|result|github|compare|cv)$/i.test(q.trim()))return 'en'
  return prior.at(-1)?.lang||lang0
 }
 function typeOut(el,text){
  if(!motion()){el.textContent=text;return}
  const start=performance.now()
  function frame(now){
   if(!el.isConnected)return
   const progress=Math.min(1,(now-start)/Math.min(1400,text.length*10))
   el.textContent=text.slice(0,Math.ceil(progress*text.length))
   if(progress<1)requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 function askNow(raw,{restore,retry=false}={}){
  const q=raw.trim().slice(0,650)
  if(!norm(q))return
  if(task)cancelPending()
  const lang=restore?.lang==='en'||restore?.lang==='ar'?restore.lang:language(q),arab=lang==='ar',l=(a,b)=>arab?a:b
  if(restore)context=restore.before
  const before=context
  const key=norm(q)
  const position=[/(?:الاول|first)/,/(?:الثاني|second)/,/(?:الثالث|third)/].findIndex(x=>x.test(key))
  const comparing=/قارن|قارنه|مقارنه|فرق بين|compare|versus|\bvs\b/.test(key)
  const referred=ordered[position]
  const label=id=>library[lang].find(x=>x.id===id)?.[lang]
  let question=q
  if(referred&&!projectsIn(key).length)question+=' '+label(referred)
  if(comparing&&context&&projectsIn(norm(question)).length===1&&!projectsIn(norm(question)).some(p=>p.id===context))question+=' '+label(context)
  if(/كم يستغرق|كم بياخذ|كم ياخذ وقت|كم يحتاج وقت|كم من الوقت|كم مده|how long|timeline/.test(key))question+=' '+l('وقت التسليم','when can')
  if(/افضل مشاريع|ابرز اعمال|top projects|best projects/.test(key)&&!projectsIn(key).length)question=l('أبرز المشاريع','Top projects')
  let info=lookup(question,lang,context)
  if(/مشاريع الذكاء|ai projects|artificial intelligence projects/.test(key)&&!info?.blocked&&!projectsIn(key).length)info=lookup(l('خبرته في الذكاء الاصطناعي','AI experience'),lang,null)
  const contract=/اتعاقد|تعاقد معه|اريد مشروع|ابغي مشروع|ابي مشروع|مشروع مشابه|hire him|hire majid|similar project|project brief|build me/.test(key)
  if(contract&&!/راتب|كم|سعر|price|cost|how much|how long/.test(key))info=lookup(l('تواصل','Contact'),lang,null)

  if(!info)return
  if(/آخر تحديث|اخر تحديث|نجوم|عدد النجوم|last update|last push|stars/i.test(q)&&!info.blocked){
   const match=info.refs[0]||library[lang].find(p=>p.id===context)
   if(match){
    const meta=repoData[match.id]
    info={refs:[match],context:match.id,blocked:true,suggestions:next(l),links:[link('GitHub ↗',github+match.id)],paragraphs:[meta?match[lang]+' · '+l('آخر رفع للكود ','Last push ')+meta.pushed+' · ★ '+meta.stars:l('تعذّر جلب أحدث بيانات المستودع. راجع GitHub مباشرة.','Current statistics are unavailable. Check the repository directly.')]}
   }
  }
  const repo=Object.keys(repoData).find(id=>id.length>3&&!stories.some(p=>p.id===id)&&(' '+norm(q)+' ').includes(' '+norm(id)+' '))
  if(!info.blocked&&repo&&repo!=='majid-alsakani'){
   const meta=repoData[repo]
   info={refs:[],blocked:true,suggestions:menuLabels(l),links:[link('GitHub ↗',github+repo)],paragraphs:[repo+' · '+(meta.language||'GitHub')+' · ★ '+meta.stars+' · '+l('آخر رفع للكود ','Last push ')+meta.pushed,meta.description||''].filter(Boolean)}
  }
  if(info.refs.length>1&&!comparing)ordered=info.refs.map(p=>p.id)
  if(comparing&&info.refs.length===2)info.context=info.refs.find(p=>p.id===before)?.id||info.refs[0].id
  context=info.context
  const turn={q,lang,before}
  prior.push(turn)
  const query=make('div','vQuery',q),answer=make('div','vResponse')
  query.dir='auto';answer.dir=arab?'rtl':'ltr';answer.lang=lang
  dialog.classList.remove('mEmpty');log.querySelector('.vWelcome')?.remove()
  log.append(query,answer)
  let text=info.paragraphs.join('\n\n')
  const details=make('div','mReply')
  for(const s of info.paragraphs)details.append(make('p','',s))
  answer.append(details)
  const links=make('div','vSources')
  if(!info.links.length)info.links.push(link(l('ملف الأعمال','Portfolio'),root+(arab?'ar/':'')))
  links.append(...info.links)
  answer.append(links)
  if(comparing&&info.refs.length===2){
   const table=make('table','mTable')
   for(const row of [[l('المشروع','Project'),l('التقنيات','Stack')],...info.refs.map(p=>[p[lang],p.tech])]){
    const tr=table.insertRow()
    row.forEach(v=>{const cell=tr.insertCell();cell.textContent=v;cell.dir='auto'})
   }
   details.append(table)
  }
  if(contract||info.links.some(a=>a.pathname.endsWith('contact.html')&&!info.unknown)&&!info.blocked&&/خدمات|services/.test(key)){
   const edit=make('textarea','mBrief')
   edit.maxLength=1200;edit.placeholder=l('صف المشروع والهدف منه…','Describe the project and goal…')
   edit.setAttribute('aria-label',edit.placeholder)
   edit.value=q
   answer.append(edit,btn(null,l('مراجعة الطلب في نموذج التواصل','Review in contact form'),()=>{
    try{sessionStorage.setItem('majidBrief',edit.value.trim());location.assign(root+(arab?'ar/':'')+'contact.html#challenge')}
    catch{status.textContent=l('تعذّر نقل النص','Transfer unavailable')}
   },'mAction',true))
  }
  if(info.refs.length>=3&&document.querySelector('#works')){
   links.append(btn(null,l('استعرض المشاريع هنا','Browse projects here'),()=>{
    dialog.close()
    const search=document.querySelector('#findwork')
    search.value='';document.querySelector('[data-filter=all]')?.click()
    const more=document.querySelector('#works .more')
    if(more&&!more.hidden&&document.querySelectorAll('#grid .tile').length<=4)more.click()
    const tiles=Array.from(document.querySelectorAll('#grid .tile'))
    for(const p of info.refs.slice().reverse()){
     const tile=tiles.find(el=>el.textContent.includes(p[lang])||el.textContent.includes(p[lang0]))
     if(tile)tile.parentElement.prepend(tile)
    }
    document.querySelector('#works').scrollIntoView({behavior:motion()?'smooth':'instant'})
   },'mAction',true))
  }
  if(info.refs.length&&info.refs.length<=2&&!info.unknown){
   for(const p of info.refs)answer.append(projectCard(p,lang))
  }
  const actions=make('div','mActions')
  const copy=btn('copy',l('نسخ','Copy'),async()=>{
   try{await navigator.clipboard.writeText([turn.ai,text,...Array.from(links.querySelectorAll('a'),a=>a.href)].filter(Boolean).join('\n'));status.textContent=t('تم النسخ','Copied')}
   catch{status.textContent=t('حدّد النص لنسخه','Select text to copy')}
  })
  actions.append(copy)
  if('speechSynthesis' in window)actions.append(btn('read',l('استمع أو أوقف','Listen or stop'),()=>{
   if(speaking){stopAudio();return}
   speaking=new SpeechSynthesisUtterance(turn.ai||text);speaking.lang=arab?'ar-SA':'en-US'
   speaking.onend=speaking.onerror=()=>{speaking=null};speechSynthesis.speak(speaking)
  }))
  actions.append(btn('retry',l('إعادة الإجابة','Regenerate'),()=>{
   if(prior.at(-1)!==turn)return
   cancelPending();prior.pop();query.remove();answer.remove();context=before;askNow(q,{retry:true})
  },'mRetry',true))
  answer.append(actions)
  if(!info.context&&role!=='general')info.suggestions.unshift(roleQuestions()[role])
  suggest([...new Set(info.suggestions)].filter(x=>x!==q).slice(0,3))
  box.value=''
  if(prior.length>20){prior.shift();log.firstElementChild.remove();log.firstElementChild.remove()}
  if(!restore)remember()
  const focus=info.refs.slice(0,2).map(x=>stories.findIndex(p=>p.id===x.id))
  function showAI(value,selected=[],instant=false){
   const draft=make('div','mDraft')
   const para=make('p','')
   draft.append(make('strong','',l('صياغة آلية · تحقق من المصدر','AI summary · Check source')),para)
   details.before(draft)
   if(instant)para.textContent=value
   else typeOut(para,value)
   for(const i of selected){
    if(focus.includes(i)||links.querySelector('a[href="'+root+library[lang][i]?.path+'"]'))continue
    const story=library[lang][i],article=articles[i-library[lang].length]
    if(story)links.append(link(story[lang]+' ↗',root+story.path))
    else if(article)links.append(link(l('المقال','Article')+' ↗',root+article.path))
    else links.append(link(l('الملف المهني','Profile'),root+(arab?'ar/':'')+'career/'))
   }
   turn.ai=value;turn.selected=selected
  }
  function matchedSource(i){
   const source=library[lang][i],article=articles[i-library[lang].length]
   if(!source&&!article)return
   text=source?voice(source.story[1]):article[lang]
   details.replaceChildren(make('strong','',l('أقرب مصدر لسؤالك','Closest matching source')),make('p','',text))
   links.replaceChildren(source?link(source[lang]+' ↗',root+source.path):link(l('المقال','Article')+' ↗',root+article.path))
   if(source){links.after(projectCard(source,lang));context=source.id}
   turn.match=i
  }
  if(restore&&info.unknown&&Number.isInteger(restore.match))matchedSource(restore.match)
  if(restore?.ai&&typeof restore.ai==='string')showAI(restore.ai,Array.isArray(restore.selected)?restore.selected:[],true)
  if(!restore&&online&&!info.blocked&&!contract&&!/https?:|@|\d{7}|[٠-٩]{7}/.test(q)){
   const active=task=new AbortController()
   const timer=setTimeout(()=>active.abort(),19000)
   dialog.classList.add('mBusy')
   status.textContent=t('أراجع المصادر…','Checking sources…')
   fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:active.signal,
    headers:{'Content-Type':'application/json'},body:JSON.stringify({q,lang,role,focus:info.refs.slice(0,3).map(p=>library.en.findIndex(x=>x.id===p.id))})})
    .then(r=>r.ok?r.json():Promise.reject()).then(({answer:value,ids})=>{
     if(task!==active)return
     if(typeof value!=='string'||!Array.isArray(ids)||ids.some(i=>!Number.isInteger(i)||!library.en[i])||ids.length>2||info.unknown&&!ids.length)throw Error()
     const data=[text,...ids.map(i=>docs[i].text+' '+library[lang][i].story.join(' '))].join(' ')
     const words=norm(value).split(' ').filter(w=>w.length>3)
     const fact=norm(data)
     const overlap=words.filter(w=>fact.includes(w.replace(/^ال/,''))).length/Math.max(1,words.length)
     if(overlap<.42||value.length<10||value.length>900||/https?:|www\.|@|[<>]/i.test(value)||(value.match(/\p{N}+/gu)||[]).some(n=>!data.includes(n))||arab!==/[\u0600-\u06ff]/.test(value))throw Error()
     if(info.unknown)matchedSource(ids[0])
     showAI(value,ids);remember()
     status.textContent=t('جاهز','Ready')
    }).catch(()=>{if(task===active)status.textContent=t('من المصادر فقط','Source answer only')})
    .finally(()=>{clearTimeout(timer);if(task===active){task=null;dialog.classList.remove('mBusy')}})
  }
  if(!restore){
   status.textContent=task?t('أراجع المصادر…','Checking sources…'):''
   if(!online&&motion()&&info.paragraphs.length===1&&!info.blocked&&info.paragraphs[0].length>90){
    const para=details.querySelector('p')
    if(para){para.textContent='';typeOut(para,info.paragraphs[0])}
   }
   log.scrollTop=query.offsetTop-12
   if(motion())answer.animate([{opacity:.3,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:220})
  }
 }
 const stopBtn=btn('close',t('إيقاف التوليد','Stop generation'),()=>stopModel(t('تم الإيقاف','Stopped')),'mStop')
 row.append(stopBtn)
 form.onsubmit=e=>{e.preventDefault();askNow(box.value)}
 dialog.onclose=()=>{stopAudio();cancelPending();dialog.querySelectorAll('video').forEach(v=>v.pause());if(location.hash==='#ask')history.replaceState(null,'',location.pathname+location.search)}
 ask.onclick=()=>{
  dialog.showModal()
  if(innerWidth>690)box.focus();else closeBtn.focus()
  refresh()
 }
 const challenge=document.querySelector('textarea#challenge')
 if(challenge&&location.hash==='#challenge')try{
  const brief=sessionStorage.getItem('majidBrief')
  if(brief&&!challenge.value){challenge.value=brief;challenge.dispatchEvent(new Event('input',{bubbles:true}));sessionStorage.removeItem('majidBrief')}
 }catch{}
 reset();updateNote()
 if(lost){lost.querySelector('[data-vask]').onclick=ask.onclick;lost.querySelector('code').textContent=path}
 if(location.hash==='#ask')ask.onclick()
 addEventListener('hashchange',()=>{if(location.hash==='#ask'&&!dialog.open)ask.onclick()})
}
