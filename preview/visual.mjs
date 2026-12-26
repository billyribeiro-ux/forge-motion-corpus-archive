import {chromium} from 'playwright-core'
import fs from 'node:fs'
let b=await chromium.launch({channel:'chrome',chromiumSandbox:true,args:['--mute-audio']})
let p=await b.newPage({viewport:{width:1200,height:790}})
p.on('pageerror',e=>console.log(e.stack.slice(0,450)))
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,300))})
const url='http://127.0.0.1:4760'
await p.goto(url)
await p.waitForTimeout(500)
console.log(await p.locator('#count').textContent())
await p.screenshot({path:'/tmp/forge-home.jpg'})
const rows=await (await fetch(url+'/catalog')).json()
await p.setContent('<style>body{margin:0;display:grid;grid-template-columns:repeat(6,1fr)}img{display:block;width:198px;height:124px}</style>'+rows.filter(r=>fs.existsSync('preview/thumbs/'+r.id+'.jpg')).map(r=>'<div>'+r.id+' '+r.name.slice(0,17)+'<img src="'+url+'/thumbs/'+r.id+'.jpg"></div>').join(''))
await p.screenshot({path:'/tmp/forge-sheet.jpg',fullPage:true})
for(const r of rows.filter(r=>process.argv.slice(2).includes(r.name))){
 console.log(r.name);await p.goto(r.origin+'/'+r.main,{waitUntil:'domcontentloaded'});await p.waitForTimeout(3500)
}
await b.close()
