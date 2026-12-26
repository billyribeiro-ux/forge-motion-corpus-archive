import fs from 'node:fs'
import {chromium} from 'playwright-core'
const rows=await (await fetch('http://127.0.0.1:4760/catalog')).json()
const pages=rows.flatMap(r=>r.pages.map(path=>({name:r.name,path,url:r.origin+'/'+path.split('/').map(encodeURIComponent).join('/')})))
async function pool(queue,limit,fn){
 let i=0
 await Promise.all(Array.from({length:limit},async()=>{while(i<queue.length)await fn(queue[i++])}))
}
await pool(pages,12,async p=>{
 const res=await fetch(p.url,{redirect:'manual'})
 p.http=res.status;p.bytes=(await res.arrayBuffer()).byteLength
})
fs.writeFileSync('preview/routes.json',JSON.stringify(pages,null,2))
console.log('HTTP',pages.length,pages.filter(p=>p.http!==200).map(p=>p.path).slice(0,10))
if(process.argv[2]==='http')process.exit()
const jobs=pages.filter(p=>/^(ScrollAnimationsGrid|ScrollBasedLayoutAnimations|SlideshowAnimations|codrops-sketches|DistortedPixels|videoTransitions|LineTextHoverAnimations|Scroll3DGrid|ScrollBlurTypography|DistortedMenuLinkEffects)$/.test(p.name)||p.name==='anime'&&p.path.startsWith('examples/')||p.name==='webgpu-samples'&&p.path.startsWith('sample/')||p.name==='crashcat'&&p.path.startsWith('examples/'))
if(process.argv[2]==='retry'){
const old=JSON.parse(fs.readFileSync('preview/variants.json'))
for(const j of jobs){const prev=old.find(x=>x.url===j.url);if(prev?.errors?.length===0)Object.assign(j,prev)}
}
const browser=await chromium.launch({channel:'chrome',chromiumSandbox:true,args:['--mute-audio']})
await pool(jobs.filter(j=>!j.errors),3,async j=>{
 const p=await browser.newPage({serviceWorkers:'block'})
 const errors=new Set()
 p.on('pageerror',e=>errors.add(e.message.slice(0,160)))
 p.on('response',r=>{if(r.status()>=400&&r.url().startsWith('http://127.0.0.1'))errors.add(r.url().split('?')[0])})
 await p.route('**/*',route=>/adpacks|analytics|googletagmanager|\.(mp3|ogg|wav)(\?|$)/.test(route.request().url())?route.abort():route.continue())
 try{await p.goto(j.url,{waitUntil:'domcontentloaded',timeout:9000});await p.waitForTimeout(850);j.nodes=await p.locator('body *').count()}catch(e){errors.add(e.message.slice(0,80))}
 j.errors=[...errors].slice(0,6);await p.close()
 fs.writeFileSync('preview/variants.json',JSON.stringify(jobs,null,2))
})
console.log('Chrome',jobs.length,jobs.filter(p=>p.errors.length).length)
await browser.close()
