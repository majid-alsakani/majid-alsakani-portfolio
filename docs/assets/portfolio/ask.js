// Bilingual examples for supervised local text classification. No visitor data is used.
(() => {
 const samples={
 hello:'مرحبا|سلام عليكم|هلا والله|يا هلا|صباح الخير|أهلين|كيف حالك|hi|hey|hello|good morning|what can you do|كيف استخدمك',
 bio:'ماجد|Majid|ماجد السكني مين هو|ما اسمه|اسم ماجد الكامل|من اي دولة|what is his name|من هو ماجد السكني|مين ماجد|ماجد من وين|وش تخصصه|من اي بلد|شو بيشتغل|عرفني على ماجد|نبذة عنك|وش عمله|احكي لي عنه|who is Majid|about Majid|where is he from|where is he based|what does he do|tell me about him|introduce yourself',
 skills:'تقنياته|وش تقنياتها|ايش استخدم فيه|وش استخدم|بايش بناها|ما التقنيات المستخدمة فيه|what stack did he use|its technology|المهارات التقنية|شو يتقن|التقنيات المستخدمة|وش لغات البرمجة اللي يعرفها|وش مهاراته|خبرته البرمجية|ايش التقنيات|بأي لغة مبرمج|وش الستاك|tools and frameworks|his tech stack|what technologies does he use|programming languages|technical skills|what is his experience|what was it built with',
 work:'أبرز المشاريع|اعمال ماجد|وش افضل اعماله|اعطني مشاريعه|كل المشاريع|كم مشروع عنده|معرض الاعمال|وريني شغله|شو سوا|ما هي مشاريعه|top projects|show me his portfolio|what has he built|how many projects|examples of his work|best projects|all projects',
 contact:'get in touch|reach out to him|كيف اوصل له|للتواصل|تواصل|وش ايميله|راسل ماجد|بريده الالكتروني|بدي اكلمه|كيف اتواصل معه|وين احصل ماجد|ابغى اتعاون معاه|احتاج مبرمج|توظيف ماجد|كيف اوظفه|ابغاه يسوي لي موقع|contact Majid|how to reach him|email address|hire him|work with Majid|send an enquiry|collaborate with him',
 socials:'حساباته|حسابات التواصل الاجتماعي|السوشال ميديا|لينكد ان|حساب اكس|تويتر|social profiles|twitter|linkedin|social media accounts',
 github:'رابط الكود|المصدر المفتوح|قتهب|جيت هب|جيتهاب|مستودعات ماجد|السورس كود|وين الكود|github|source code|his repositories|open source projects|show me the repo',
 cv:'تحميل السيرة الذاتية|ابغى سيرته|السي في|سيفي|ملف التوظيف|وين سيرته الذاتية|سيرة ماجد|اريد ال cv|resume|download CV|résumé pdf|his cv|hiring profile|curriculum vitae',
 pdf:'تحميل ملف الأعمال|البورتفوليو pdf|نسخة من اعماله|ملف المشاريع|ملف اعمال ماجد|portfolio pdf|download portfolio|project brochure|portfolio document',
 ai:'خبرته في الذكاء الاصطناعي|مشاريع الذكاء|مشاريع الذكاء الصناعي|تعلم الالة|وكلاء الذكاء الاصطناعي|هل اشتغل بالذكاء|ai experience|artificial intelligence|machine learning projects|AI projects|agentic systems|ai agents',
 services:'ما هي الخدمات المتاحة|software development services|وش يقدم خدمات|كيف ممكن يفيد شركتي|خدماته|تطوير مواقع|بناء منصات|هل يسوي تطبيقات|ابغى خدمة برمجية|business solutions|services|what can he build for my business|web development services|what can he offer',
 learning:'مشاريع تعليمية|التعليم|منصات تعليمية|منصات التعلم|مشاريع للتعليم|تطبيقات تعليمية|education projects|learning platforms|education apps|edtech|learning products',
 writing:'مقالاته|المدونة|وش يكتب|مقالات ماجد|blog|articles|his writing|technical posts',
 tools:'أدوات الموقع|ادوات المبرمجين|منسق JSON|أدوات مجانية|developer utilities|developer tools|json formatter|free tools',
 challenge:'ما المشكلة|التحدي|وش كانت المشكلة|ايش التحديات|وش يحل|what was the problem|main challenge|what problem does it solve|before',
 solution:'ما الحل|كيف سواه|ايش يسوي|اشرحه لي|كيف اشتغل عليه|كيف بناه|اشرح فكرته|كيف يعمل|كيف انبنى|شو فكرته|الآلية|solution|how does it work|how did he build it|explain it|how was it built',
 result:'نتيجته|وش نتيجتها|وش فايدته|النتيجة|ايش كانت النتيجة|وش النتايج|شو حقق|ايش الفائدة|وش تغير|ما فائدته|ما أثره|what was the result|what changed|outcome|benefits|after',
 link:'رابطها|ابي الرابط|رابطه|رابط المشروع|أبي اجربه|افتح المشروع|وريني الفيديو|هات الرابط|show me the demo|link to it|watch video|open it|project link',
 unknown:'اخبار الطقس|حالة الجو في اليمن|درجة الحرارة في اليمن|التوقعات الجوية|today weather in Yemen|weather forecast|حياته الشخصية|متزوج|رقم الواتساب|كم سعر الموقع|work availability|personal information|كم عمره|كم راتبه|كم التكلفة|رقم جواله|وش تخصصه الجامعي|وين درس|سنوات الخبرة|متى يتفرغ|هل متاح|salary|fees|how old is he|how much|years of experience|available now|phone number|education|degree|where did he study',
 'joobea-platform':'جوبيا|جوبيّا للتوظيف|جوبيا اليمن|جو بيا|منصة الوظائف|بوابة التوظيف اليمنية|موقع التوظيف في اليمن|التقديم على الوظائف|تحليل السير الذاتية|فحص السيرة|موقع التوظيف|Joobea|job listings|jobs in Yemen|CV analysis|job matching platform',
 'omni-agent-ai':'اومني|أومني ايجنت|اومني اجنت|تحليل المبيعات|تحليل ملفات المبيعات|وكلاء المبيعات|Omni Agent|omniagent|sales data|sales analysis|sales CSV',
 'sini-alkhafif-app':'صيني عالخفيف|صيني على الخفيف|تعلم الصينية|منصة لتعليم اللغة الصينية|الصيني|HSK|Chinese lessons|learn Chinese|Sini Al Khafif|Chinese dictionary',
 'athar-quran-platform':'أثر|منصة اثر|متابعة الحفظ|حلقات القرآن|تحفيظ القران|تسميع القران|Quran platform|memorization tracker|recitation progress|Athar',
 'developer-roadmap':'خارطة المطور|خريطة طريق المبرمج|مسارات تعلم البرمجة|مسار المطور|رودماب|developer roadmap|programming roadmap|learning path|coding quizzes',
 tidqom:'تيدكوم|تيدقوم|الاخبار التقنية|منصة اخبار|غرفة الأخبار|tech news|newsroom|Tidqom|bilingual news',
 'qalam-arabic-interface-qa':'قلم|اتجاه الكتابة|النصوص المختلطة|اتجاه النص العربي|Qalam|mixed text directions|bidi text|Arabic interface QA',
 'mizan-data-contract-lab':'ميزان|عقود البيانات|فحص ملفات البيانات|جودة البيانات|Mizan|data contracts|dataset validation|data quality',
 'basira-accessibility-radar':'بصيرة|إمكانية الوصول|قابلية الوصول|الوصول الرقمي|Basira|accessibility issues|accessibility audit',
 signalroom:'غرفة الاشارات|تتبع الحوادث|سجل الحوادث|Signal Room|incident timeline|incident records',
 'wasl-offline-knowledge-kit':'وصل|مكتبة بدون نت|مكتبة دون اتصال|المعرفة بدون انترنت|Wasl|offline knowledge|offline library',
 'codeproof-ai-review':'مراجعة الكود|مراجعة الشيفرة|كود بروف|Code Proof|generated code|AI code review',
 'contractpilot-api-guardian':'توافق الواجهات|عقود البرمجة|تغييرات الواجهات|Contract Pilot|breaking changes|API contracts',
 'tracebench-agent-evaluation-lab':'تقييم الوكلاء|تتبع الوكلاء|تقييم وكلاء الذكاء|Trace Bench|agent evaluation|replay agent steps',
 'envdoctor-configuration-contract':'فاحص الاعدادات|متغيرات البيئة|القيم الحساسة|Env Doctor|environment variables|configuration checks',
 'lockwatch-supply-chain-desk':'مراجعة الحزم|تبعيات المشروع|فحص المكتبات|Lock Watch|dependency review|project dependencies'
 }
 const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\p{M}ـ]/gu,'').replace(/[ىئ]/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 const words=s=>norm(s).split(' ').filter(x=>x&&!/^(وش|ايش|شو|ما|عن|هو|هل|لي|ابغي|ابي|بدي|من|في|حق|the|his|of|to|me|a|an|is|does|you|he|it|can|and|please|tell|about|do|what|who)$/.test(x))
 function features(s){
  const f=new Map()
  for(const word of words(s)){
   const w=word.replace(/^وال(?=.{3})|^ال(?=.{3})/,'')
   f.set('='+w,2.4)
   const padded='^'+w+'$'
   for(let j=0;j<=padded.length-3;j++)f.set(padded.slice(j,j+3),1)
  }
  return f
 }
 // Fit an IDF-weighted nearest-neighbour model and use cosine similarity for voting.
 function train(){
  const docs=[],freq=new Map()
  for(const [label,group] of Object.entries(samples))for(const q of group.split('|')){
   const x=features(q);docs.push({label,x})
   for(const k of x.keys())freq.set(k,(freq.get(k)||0)+1)
  }
  function scale(x){
   let total=0
   for(const [k,v] of x){
    const n=v*(1+Math.log((1+docs.length)/(1+(freq.get(k)||0))))
    x.set(k,n);total+=n*n
   }
   for(const [k,v] of x)x.set(k,v/Math.sqrt(total))
   return x
  }
  docs.forEach(d=>scale(d.x))
  function predict(q){
   const vector=scale(features(q)),votes=new Map()
   for(const {label,x} of docs){
    let score=0
    for(const [key,v] of x)score+=v*(vector.get(key)||0)
    if(score>0)votes.set(label,Math.max(score,votes.get(label)||0))
   }
   const [[label,score]=['unknown',0],[,other]=['',0]]=[...votes].sort((a,b)=>b[1]-a[1])
   return score>=.39&&score-other>.035?label:'unknown'
  }
  return {predict,size:docs.length}
 }
 const api={train,norm,samples}
 if(typeof module!=='undefined')module.exports=api
 else window.MajidQA=api
})()
