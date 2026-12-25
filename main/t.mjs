import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:390,height:780},hasTouch:true,isMobile:true});
p.on('pageerror',e=>console.log('ERR',e.message,e.stack?.slice(0,300)));p.on('console',m=>m.type()=='error'&&!m.text().includes('ERR_FAILED')&&console.log('C',m.text().slice(0,300)));
await p.route(/^https:/,r=>r.request().url().includes('three.min')?r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}):r.abort());
await p.goto('file:///home/claude/main/index.html');
const s=async n=>{await p.waitForTimeout(500);await p.screenshot({path:'o_'+n+'.png',timeout:60000})};
await s('prof');await p.fill('#nm','Ikhwan');await p.click('#pk');await s('home');
await p.click('[data-go=co]');await s('co');
await p.click('[data-m=math]');await s('math');
// selesaikan mod kira
await p.evaluate(async()=>{const sp=EK.co.label('ikan'),c=document.getElementById('cc'),r=c.getBoundingClientRect();for(let i=0;i<sp.length;i++){if(EK.co.sum.done[i])continue;const col=EK.ART.ikan.p[i][1];[...document.querySelectorAll('#pal button')].find(b=>b.dataset.c==col).click();c.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.left+sp[i].x/400*r.width,clientY:r.top+sp[i].y/400*r.height,pointerId:1}))}});
await p.waitForTimeout(900);await s('cowin');await p.click('#xh');
await p.click('[data-go=fl]');await s('fl');for(let i=0;i<8;i++){await p.click('.fc');await p.waitForTimeout(450);if(i==0)await s('flb');await p.click('#f1');await p.waitForTimeout(400)}await s('flwin');await p.click('#xh');
await p.click('[data-tab=me]');await s('me');await p.evaluate(()=>document.getElementById('me').scrollTop=700);await s('me2');await p.evaluate(()=>document.getElementById('me').scrollTop=9999);await s('me3');await p.click('[data-tab=home]');
await p.click('[data-go=bo]');await s('bo0');await p.click('#m1');await p.waitForTimeout(400);await s('bo1');
// main sampai habis
let n=0;while(n++<260){if(await p.locator('#xa').isVisible())break;for(const q of['#cy','#oi','.opts button'])if(await p.locator(q).first().isVisible()){if(n>3&&!globalThis['x'+q]){globalThis['x'+q]=1;await s('b'+q.replace(/\W/g,''))}await p.locator(q).first().click({timeout:900}).catch(()=>{})}if(await p.locator('#roll').isEnabled().catch(()=>0)&&!await p.locator('#veil').evaluate(e=>e.classList.contains('on')))await p.click('#roll',{timeout:500}).catch(()=>{});if(n==70)await s('bo2');await p.waitForTimeout(500)}
console.log('board loops',n);await s('bowin');console.log(await p.evaluate(()=>JSON.stringify({c:EK.S.credit,hs:EK.S.hs,st:EK.S.stamp,w:document.documentElement.scrollWidth})));
await b.close();
