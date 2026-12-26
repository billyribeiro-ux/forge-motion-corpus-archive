import {chromium} from 'playwright-core'
import fs from 'node:fs'
const rows=await (await fetch('http://127.0.0.1:4760/catalog')).json()
const jobs=rows.filter(r=>!r.main&&r.http==='200')
const b=await chromium.launch({channel:'chrome',chromiumSandbox:true,args:['--mute-audio']})
const checks={}
async function run(){
 while(jobs.length){
 const r=jobs.shift(),p=await b.newPage({viewport:{width:1000,height:650},serviceWorkers:'block'})
 await p.route('**/*',route=>{
 const req=route.request(),u=new URL(req.url())
 return u.protocol!=='https:'||/localhost|^127\.|^192\.168\.|^10\./.test(u.hostname)||req.resourceType()==='media'||/\.(mp3|aac|wav|m4a|flac|ogg|opus|mp4|webm)(\?|$)/i.test(u.href)?route.abort():route.continue()
 })
 let c={}
 try{
 const res=await p.goto(r.site,{timeout:14000,waitUntil:'commit'})
 c.http=res.status()
 await p.waitForLoadState('domcontentloaded',{timeout:9500}).catch(()=>{})
 await p.waitForTimeout(2400)
 c.title=await p.title()
 c.visible=await p.evaluate(()=>document.body?.innerText.trim().slice(0,90))
 if(c.http===200)await p.screenshot({path:'preview/thumbs/'+r.id+'.jpg',quality:76,timeout:5000})
 }catch(e){c.error=e.message.slice(0,80)}
 checks[r.name]=c;fs.writeFileSync('preview/external.json',JSON.stringify(checks,null,2));await p.close()
 }
}
await Promise.all(Array.from({length:3},run));await b.close()
