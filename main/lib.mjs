import {chromium} from 'playwright';import fs from 'fs';
export const boot=async(w,h,save={},opt={})=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:w,height:h},...(process.env.MB?{isMobile:true,hasTouch:true}:{})});
p.on('pageerror',e=>console.log('ERR',e.message,e.stack?.split('\n').slice(1,4).join('|')));p.on('console',m=>['error','warning'].includes(m.type())&&!/ERR_FAILED|GPU stall|swiftshader|GL Driver/i.test(m.text())&&(globalThis.nc=(globalThis.nc||0)+1)<6&&console.log('C',m.text().slice(0,400)));
await p.route(/^https:/,r=>r.request().url().includes('three.min')?r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}):r.abort());
await p.addInitScript(s=>localStorage.getItem('edukids-main-1')||localStorage.setItem('edukids-main-1',s),JSON.stringify({name:'Ikhwan',credit:300,...(process.env.WK?{wk:+process.env.WK}:{}),...save}));
if(process.env.MD)await p.addInitScript(()=>setInterval(()=>{if(window.EK)EK.modalUji=1;document.querySelector('.md .go')?.click()},250));
await p.goto('file://'+(process.env.HT||'/home/claude/main/dist.html'));await p.evaluate(()=>EK.w3.fast=true);
const s=async n=>{await p.evaluate(()=>{EK.w3.stop();EK.w3.rd&&EK.w3.render()});await p.screenshot({path:`q_${w}_${n}.png`,timeout:90000});await p.evaluate(()=>{const c=EK.w3.cur;c&&dispatchEvent(new Event('resize'));EK.w3.go2&&EK.w3.go2()})};
return{b,p,s}};
