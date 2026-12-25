import {mula} from './g1.mjs';const id=process.argv[2];const [w,h]=(process.argv[3]||'390x780').split('x').map(Number);const {b,p,s,W,tap}=await mula(id,w,h);
const T0=Date.now();const bbx=()=>p.evaluate(id=>document.querySelector('#'+id+' .bb').innerText.replace(/\s+/g,' '),id);let n=0,sl=0,g0=0;const sh={};
const pr=f=>p.evaluate(f=>{const c=EK.w3.cur;c.sc.updateMatrixWorld();c.cam.updateMatrixWorld();const v=eval(f)();if(!v)return null;const r=EK.w3.cv.getBoundingClientRect();return[].concat(v).map(q=>{const[x,y]=EK.w3.proj(q.clone());return[r.left+x,r.top+y]})},f);
await W(600);
while(Date.now()-T0<200000){if(await p.locator('#xa').isVisible())break;const t=await bbx(),S=await p.evaluate(id=>[!!EK[id].tunggu,!!EK[id].seretan],id),k=t.replace(/\d+/g,'#').slice(0,14);
if((S[0]||S[1])&&!sh[k]&&n<7){sh[k]=1;await W(500);await s(id+'_'+n++);continue}
if(S[1]&&id=='by'){const c=await pr(`()=>{const V=THREE.Vector3,o=EK.by.arah&&EK.by.arah.o;return o?[new V(0,.3,o.position.z),new V(0,.3,EK.by._zt)]:null}`);if(!c){await W(200);continue}await p.mouse.move(...c[0]);await p.mouse.down();await p.mouse.move(...c[1],{steps:6});await W(300);await p.mouse.up();await W(900);if(!sh.z){sh.z=1;await s('by_z')}continue}
if(S[1]&&id=='bl'){const c=await pr(`()=>{const V=THREE.Vector3,g=EK.bl,s=g._s,P=a=>new V(.5-Math.cos(a)*1.35,.62,.45+Math.sin(a)*1.35);return[...[0,1,2,3,4,5,6,7,8].map(i=>P(s-2+i*.25)),new V(1.3,.4,3.2)]}`);await p.mouse.move(...c[0]);await p.mouse.down();for(let i=0;i<9;i++)await p.mouse.move(...c[i]);await W(100);await p.mouse.up();await W(100);if(!sh.z){sh.z=1;await s('bl_z')}await p.mouse.click(...c[9]);await W(500);continue}
if(S[0]){/* satu silap sengaja */if(!sl&&n>1&&!['bs','ec','jb'].includes(id)){sl=1;const r=await p.evaluate(id=>{const a=EK[id].arah;return a&&a.o?1:0},id);if(r){await tap(id,`(o)=>o!=EK['${id}'].arah.o`);await W(700);continue}}
let r;const A=await p.evaluate(id=>{const a=EK[id].arah;return a?(a.o?'o':'p'):'x'},id);
if(A=='o')r=await tap(id,`(o)=>o==EK['${id}'].arah.o`);else if(A=='p')r=await tap(id,`(o,i,L)=>o.bh&&!o.on&&(L.filter(q=>q.bh&&!q.on).sort((a,b)=>b.n-a.n)[0]==o)`);else{console.log('tiada arah',t);r=0}
if(r<1){g0++;console.log('gagal',r,A,t.slice(0,50));await W(500);if(g0>6)break}}await W(120)}
const ok=await p.locator('#xa').isVisible();await s(id+'_x');console.log(id,process.argv[3]||'',ok?(await p.textContent('#sheet')).slice(0,120):'TAK TAMAT '+await bbx(),((Date.now()-T0)/1000|0)+'s shots',n);await b.close();
