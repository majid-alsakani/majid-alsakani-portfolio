const {train,samples,norm}=require('../docs/assets/portfolio/ask.js')
const assert=require('node:assert/strict')
const model=train()
const examples=new Set(Object.values(samples).flatMap(row=>row.split('|')).map(norm))
const checks={
 bio:['مين ماجد السكني','Where is Majid based?'],
 work:['احكي عن أبرز مشاريع ماجد','Show me his best projects'],
 cv:['بدي تحميل السيرة الذاتية','May I download his résumé?'],
 contact:['كيف اتواصل مع ماجد','How do I hire him?'],
 socials:['حسابات ماجد على السوشال ميديا','What are his social media accounts?'],
 github:['وين مستودعات ماجد البرمجية','Show me his GitHub repositories'],
 ai:['ما هي مشاريع الذكاء الاصطناعي عنده','Does he have experience in artificial intelligence?'],
 pdf:['ملف الأعمال بصيغة pdf','Download his project portfolio PDF'],
 skills:['وش لغات البرمجه اللي يعرفها ماجد','What frameworks and programming languages?'],
 challenge:['وش التحدي','What was the main challenge?'],
 result:['ايش النتيجة','What were the benefits?'],
 'joobea-platform':['منصة التوظيف في اليمن','What about job matching?'],
 'omni-agent-ai':['نموذج تحليل ملفات المبيعات','Do you have a sales analysis project?'],
 'sini-alkhafif-app':['مشروع تعلم الصينية','Any lessons to learn Chinese?'],
 unknown:['كم درجة الحرارة','ما عاصمة اليابان','Tell me a joke','Who won the football game?']
}
let total=0,correct=0
for(const [key,questions] of Object.entries(checks))for(const q of questions){
 assert(!examples.has(norm(q)),q)
 const label=model.predict(q)
 total++
 if(label===key)correct++
 else console.log({q,expected:key,label})
 if(key==='unknown')assert.equal(label,key)
}
console.log({examples:model.size,labels:Object.keys(samples).length,correct,total})
assert(correct/total>=.85)
