import {chromium} from 'playwright-core'
import fs from 'node:fs'
const base='http://127.0.0.1:4760',catalog=await (await fetch(base+'/catalog')).json()
const browser=await chromium.launch({channel:'chrome',chromiumSandbox:true,args:['--mute-audio']})
fs.mkdirSync('preview/thumbs',{recursive:true})
const results=fs.existsSync('preview/results.json')?JSON.parse(fs.readFileSync('preview/results.json')):{}
const jobs=catalog.filter(r=>r.main&&(!process.argv[2]||new RegExp(process.argv[2]).test(r.name)))
async function worker(){
 while(jobs.length){
 const r=jobs.shift(),p=await browser.newPage({viewport:{width:1000,height:650},serviceWorkers:'block'})
 const errors=[],missing=[],external=[]
 p.on('pageerror',e=>errors.push(e.message.slice(0,150)))
 p.on('response',res=>{if(res.status()>=400&&res.url().startsWith(r.origin))missing.push(res.url().slice(r.origin.length).split('?')[0])})
 await p.route('**/*',route=>{
 let u=new URL(route.request().url())
 if(/analytics|adpacks|googletagmanager/.test(u.href)||r.name!=='threejs-conference'&&/\.(mp3|ogg|wav|m4a)(\?|$)/i.test(u.href))return route.abort()
 if(u.origin!==r.origin&&['127.0.0.1','localhost'].includes(u.hostname))return route.abort()
 return route.continue()
 })
 p.on('requestfailed',req=>{if(req.resourceType()==='script'&&!req.url().startsWith(r.origin)&&! /analytics|adpacks|googletagmanager/.test(req.url()))external.push(new URL(req.url()).host)})
 let info={}
 try{
 const resp=await p.goto(r.origin+'/'+r.main,{waitUntil:'commit',timeout:7000})
 info.status=resp.status()
 await p.waitForLoadState('domcontentloaded',{timeout:6000}).catch(()=>errors.push('Slow initial load'))
 await p.mouse.move(460,250);await p.waitForTimeout(r.name==="threejs-nanites"?17000:r.name==="threejs-conference"?9000:3200)
 info.dom=await p.evaluate(()=>[document.body?.innerText.trim().slice(0,70),document.querySelectorAll('canvas,svg,img,video').length])
 await p.screenshot({path:'preview/thumbs/'+r.id+'.jpg',quality:78,timeout:15000})
 }catch(e){errors.push(e.message.slice(0,120))}
 results[r.name]={...info,errors:errors.slice(0,3),missing:[...new Set(missing)].slice(0,6),external:[...new Set(external)].slice(0,3)}
 fs.writeFileSync('preview/results.json',JSON.stringify(results,null,2))
 console.log(r.id,r.name,errors[0]||'',missing[0]||'',external[0]||'')
 await p.close()
 }
}
await Promise.all(Array.from({length:1},worker))
await browser.close()
