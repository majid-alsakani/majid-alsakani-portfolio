// Separate worker so the chat and the fallback remain responsive during inference.
const cdn='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/'
const speech='onnx-community/Qwen3-0.6B-ONNX', encoder='Xenova/paraphrase-multilingual-MiniLM-L12-v2'
const versions=['79346d370dfae34801d26993fda9ae2372900fd0','2c4055b12046f11709e9df2c122e59ffbdc2f900']
let generator,embed,TextStreamer,docs,vectors
const send=(kind,data={})=>postMessage({kind,...data})
const done=new Map()
function progress(p){
 if(p.status!=='progress')return
 const file=p.name+'/'+p.file, old=done.get(file)||0
 if(p.loaded-old<1500000&&p.loaded!==p.total)return
 done.set(file,p.loaded)
 send('progress',{mb:Math.round([...done.values()].reduce((x,y)=>x+y,0)/1e6)})
}
async function init(items){
 const lib=await import(cdn+'transformers.min.js')
 lib.env.allowLocalModels=false
 lib.env.backends.onnx.wasm.numThreads=1
 lib.env.backends.onnx.wasm.wasmPaths=cdn
 TextStreamer=lib.TextStreamer
 const options={device:'wasm',dtype:'q8',progress_callback:progress}
 docs=items
 embed=await lib.pipeline('feature-extraction',encoder,{...options,revision:versions[1]})
 vectors=[]
 send('index')
 for(let i=0;i<docs.length;i+=4){
  const t=await embed(docs.slice(i,i+4).map(x=>x.text),{pooling:'mean',normalize:true})
  vectors.push(...t.tolist())
 }
 send('indexed')
 generator=await lib.pipeline('text-generation',speech,{...options,revision:versions[0]})
 send('ready')
}
async function reply({id,question,ar,previous,focus,draft}){
 const q=await embed(question,{normalize:true,pooling:'mean'})
 const order=vectors.map((v,i)=>({i,s:v.reduce((n,x,j)=>n+x*q.data[j],0)})).sort((a,b)=>b.s-a.s)
 const selected=[...new Set([...focus,...order.filter(r=>r.s>=.44).map(r=>r.i)])].slice(0,focus.length?focus.length:2)
 if(!selected.length&&!draft)return send('end',{id,text:'',selected:[]})
 const context=(draft||selected.map(i=>docs[i][ar?'ar':'en']||docs[i].text).join('\n')).slice(0,720)
 send('writing',{id,selected,score:order[0]?.s})
 const sys=ar?'أجب بالعربية فقط عن ماجد السكني ومشاريعه. استخدم الحقائق المرفقة فقط. أجب في جملة واحدة بكلمات النص دون أي إضافات. إذا لم تجد الإجابة قل: غير موثّق.':'Answer in English about Majid Al-Sakani. Use only the supplied facts. Write a concise answer in one or two sentences. No links. If the facts do not answer the question, say Unknown.'
 const user=(ar?'الحقائق':'Facts')+'\n'+context+'\n'+(previous&&!focus.length&&question.length<35?'Previous question: '+previous.slice(0,90)+'\n':'')+(ar?'السؤال':'Question')+'\n'+question+' /no_think'
 const tok=generator.tokenizer
 const prompt=tok.apply_chat_template([{role:'system',content:sys},{role:'user',content:user}],{tokenize:false,add_generation_prompt:true,enable_thinking:false})
 const streamer=new TextStreamer(tok,{skip_prompt:true,skip_special_tokens:true,callback_function:chunk=>send('token',{id,chunk})})
 const out=await generator(prompt,{max_new_tokens:86,do_sample:false,repetition_penalty:1.08,return_full_text:false,streamer})
 send('end',{id,text:out[0].generated_text.trim(),selected})
}
onmessage=async({data})=>{
 try{if(data.kind==='init')await init(data.docs);else await reply(data)}
 catch(error){send('error',{id:data.id,message:String(error).slice(0,160)})}
}
