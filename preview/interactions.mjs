import {chromium} from 'playwright-core'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
const b=await chromium.launch({channel:'chrome',chromiumSandbox:true,args:['--mute-audio']})
const page=await b.newPage({viewport:{width:1100,height:720}})
const results={}
try{
await page.goto('http://127.0.0.1:4760/')
await page.waitForSelector('article')
assert.equal(await page.locator('article').count(),136)
console.log(await page.locator('#count').textContent())
for(const [id,action] of [[7,'.slides-nav__item--next'],[72,'button'],[77,null],[43,null],[98,null],[23,'.container']]){
 await page.goto('http://127.0.0.1:4760/#'+id)
 const frame=page.frameLocator('iframe')
 await frame.locator('body').waitFor({timeout:10000})
 await page.waitForTimeout(2200)
 const snap=async()=>PNG.sync.read(await page.locator('iframe').screenshot({timeout:9000})).data
 const first=await snap()
 if(action)await frame.locator(id===23?'#root > div':action).first().click({timeout:7000})
 await page.waitForTimeout(action?1850:650)
 const second=await snap()
 let changed=0
 for(let i=0;i<first.length;i+=4)if(Math.abs(first[i]-second[i])+Math.abs(first[i+1]-second[i+1])+Math.abs(first[i+2]-second[i+2])>30)changed++
 results[await page.locator('#title').textContent()]={action:action?'click':'wait',changedPixels:changed}
 console.log(id,changed)
 await page.click('#back')
}
}finally{fs.writeFileSync('preview/interactions.json',JSON.stringify(results,null,2));await b.close()}
