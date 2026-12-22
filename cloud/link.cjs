// Only a public workers.dev URL belongs here. Keep credentials in Worker secrets.
const fs=require('node:fs')
const file=require('node:path').resolve(__dirname,'../docs/assets/portfolio/v8.js')
const arg=process.argv[2]||''
if(!/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev(\/ask)?\/?$/i.test(arg))throw Error('Provide only the public https://…workers.dev address')
const endpoint=new URL('/ask',arg).href
fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace(/const endpoint='[^']*'/,"const endpoint='"+endpoint+"'"))
console.log('Linked to '+endpoint+'. Publish the updated docs folder.')
