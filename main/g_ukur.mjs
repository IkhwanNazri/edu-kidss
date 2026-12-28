/* ukur kos satu bingkai pada 2x (GPU perisian, untuk banding relatif) dan CPU */
import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info','--js-flags=--expose-gc']});
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await p.route(/^https:/,r=>r.request().url().includes('three.min')?r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}):r.abort());
await p.addInitScript(()=>localStorage.getItem('edukids-main-1')||localStorage.setItem('edukids-main-1',JSON.stringify({name:'I',credit:300,snd:false})));
const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
const t0=Date.now();await p.goto('file://'+process.env.HT);await p.waitForSelector('#utama.d3',{timeout:120000});console.log('buka app sampai menu (CPU 4x perlahan)',Date.now()-t0,'ms');
await c.send('Emulation.setCPUThrottlingRate',{rate:1});
for(const k of ['utama','home',...process.argv.slice(2)]){if(k!='utama'){await p.evaluate(k=>EK.show(k),k);await p.waitForFunction(k=>EK.w3.cur&&EK.w3.cur.sc&&document.getElementById(k).contains(EK.w3.cv),k,{timeout:60000});}
await p.evaluate(k=>{const g=EK[k];g&&g.mulai&&0;EK.w3.stop();EK.w3.render()},k);await p.waitForTimeout(300);
console.log(k,JSON.stringify(await p.evaluate(()=>{const W=EK.w3,rd=W.rd,g=rd.getContext(),px=new Uint8Array(4);W.stop();const M=(n,f)=>{const t=performance.now();for(let i=0;i<n;i++){f(i)}g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);return +((performance.now()-t)/n).toFixed(1)};const R=()=>{EK.w3.lukis?EK.w3.lukis():W.render()};R();const s=M(6,R);rd.shadowMap.autoUpdate=false;const ns=M(6,()=>W.render());rd.shadowMap.autoUpdate=!W.lukis;W.fast=0;const tk=M(20,()=>W.step(.016));const I=rd.info;return{bingkai:s,tanpaBayang:ns,cpuTick:tk,pr:rd.getPixelRatio(),geo:I.memory.geometries,tex:I.memory.textures,prog:I.programs.length,heapMB:Math.round(performance.memory.usedJSHeapSize/1e6)}})));}
await b.close();
