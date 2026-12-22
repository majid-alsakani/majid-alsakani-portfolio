import assert from 'node:assert/strict'
import worker from '../cloud/worker.mjs'
const pass={limit:async()=>({success:true})}
const valid={answer:'Joobea helps job seekers in Yemen.',ids:[0]}
const env={AI:{run:async()=>({response:JSON.stringify(valid)})},PER_VISITOR:pass,SITE:pass}
const call=(options={},input={},origin='https://majid-alsakani.github.io')=>{
 const body=JSON.stringify({q:'What does Joobea do?',lang:'en',focus:[0],...input})
 return worker.fetch(new Request('https://example.org/ask',{method:'POST',headers:{origin,'content-type':'application/json','content-length':String(Buffer.byteLength(body))},body}),{...env,...options},{})
}
assert.deepEqual(await (await call()).json(),valid)
assert.equal((await call({}, {},'https://other.example')).status,403)
assert.equal((await call({},{q:'x'.repeat(651)})).status,400)
assert.equal((await call({},{focus:[99]})).status,400)
assert.equal((await call({SITE:{limit:async()=>({success:false})}})).status,429)
assert.equal((await call({AI:null})).status,503)
for(const invalid of [{ids:[2]},{answer:'https://example.com'},{answer:'Joobea has 98344 users'}]){
 assert.equal((await call({AI:{run:async()=>({response:JSON.stringify({...valid,...invalid})})}})).status,422)
}
const old=globalThis.fetch
const urls=[]
globalThis.fetch=async url=>{urls.push(url);return new Response('',{status:429})}
try{
 assert.deepEqual(await (await call({GROQ_API_KEY:'mock',GEMINI_API_KEY:'mock'})).json(),valid)
 assert.equal(urls.length,2)
}finally{globalThis.fetch=old}
console.log('Worker validation, limits, citations, provider fallback passed with mocked models')
