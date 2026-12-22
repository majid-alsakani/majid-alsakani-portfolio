const fs=require('node:fs')
const path=require('node:path')
const folder=path.resolve(__dirname,'../docs/assets/portfolio')
const read=f=>fs.readFileSync(path.join(folder,f+'.js'),'utf8')
const projects=lang=>JSON.parse(read('stories-'+lang).split('=')[1].split('if(document')[0].trim().replace(/;$/,''))
const en=projects('en'),ar=projects('ar')
const notes=read('v8').split('const records=[')[1].split('const extras')[0].trim().split('\n').slice(0,-1)
const catalog=en.map((p,i)=>{
 const [id,a,e]=notes[i].split("'").filter((_,i)=>i%2)
 if(id!==p.id||id!==ar[i].id)throw Error(p.id)
 return {id,tech:p.tech,en:[p.en,...p.story,e].join(' · '),ar:[p.ar,...ar[i].story,a].join(' · ')}
})
fs.writeFileSync(path.join(__dirname,'sources.mjs'),'export default '+JSON.stringify(catalog,null,1)+'\n')
