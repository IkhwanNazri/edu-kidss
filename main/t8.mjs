import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780,{kel:4});const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});
await p.evaluate(()=>EK.show('ke'));await p.waitForSelector('[data-l="4"]',{timeout:30000});await W(500);await s('21ke');await p.click('[data-l="4"]');
// ketuk objek 3D sebenar melalui kedudukan skrin
const tap=async(fn,arg)=>{const q=await p.evaluate(([f,a])=>{const o=eval(f)(a);if(!o)return null;EK.w3.cur.sc.updateMatrixWorld();EK.w3.cur.cam.updateMatrixWorld();const v=new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()),r=EK.w3.cv.getBoundingClientRect(),[x,y]=EK.w3.proj(v);return[r.left+x,r.top+y]},[fn.toString(),arg]);if(!q)throw'tiada '+arg;await p.mouse.click(q[0],q[1])};
for(let c=0;c<5;c++){await p.waitForFunction(()=>EK.ke.ready&&document.querySelector('.tip'),{timeout:40000});await W(500);if(!c)await s('22ke');const q=await p.evaluate(()=>EK.ke.s);if(c==1){const bad=await p.evaluate(()=>EK.ke.rack.find(g=>!EK.ke.s.want[g.userData.k]).userData.k);await tap(k=>EK.ke.rack.find(g=>g.userData.k==k).o,bad);await W(100);await s('22x')}
for(const k in q.want)for(let i=0;i<q.want[k];i++){await tap(k=>EK.ke.rack.find(g=>g.userData.k==k).o,k);await W(80)}
await p.waitForSelector('.pad',{timeout:9000});for(const d of String(q.total))await p.click(`.pad [data-k="${d}"]`);if(!c){await W(500);await s('23ke')}await p.click('.pad [data-k=ok]');await p.waitForSelector('#kg');await W(2200);let d=q.pay-q.total;for(const v of[2000,1000,500,100,50,20,10,5])while(d>=v){await tap(v=>EK.ke.draw.find(g=>g.userData.k==v),v);d-=v;await W(120)}
if(c==2){await tap(v=>EK.ke.draw.find(g=>g.userData.k==v),100);await W(300);const n=await p.evaluate(()=>EK.ke.s.tray.length);await tap(()=>EK.ke.trayI[EK.ke.trayI.length-1]);console.log('dulang',n,'->',await p.evaluate(()=>EK.ke.s.tray.length))}
await W(500);if(!c)await s('24ke');await p.click('#kg');if(!c){await W(150);await s('25ke')}}
await p.waitForSelector('#xa',{timeout:20000});console.log(await p.textContent('#sheet'));
await p.evaluate(()=>EK.show('bo'));await p.waitForSelector('#m1',{timeout:30000});await W(400);await s('31bo');await p.click('#m1');await W(400);await s('32bo');
let n=0,sn=0;while(n++<500){if(await p.locator('#xa').isVisible())break;if(await p.locator('#veil.on').count()){if(await p.locator('#cy').isVisible()){if(!sn++)await s('33bo');await p.click('#cy').catch(()=>{})}else if(await p.locator('.opts button').first().isVisible())await p.locator('.opts button').first().click({timeout:500}).catch(()=>{});else if(await p.locator('#oi').isVisible())await p.click('#oi')}else if(await p.locator('#roll').isEnabled())await p.click('#roll',{timeout:500}).catch(()=>{});if(n==60)await s('34bo');if(n==150)await s('35bo');await W(200)}
console.log('papan',n,await p.textContent('#sheet'));
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg',{timeout:30000});await p.click('#eg');await W(600);await s('41ex');console.log(await p.evaluate(()=>EK.ex.st.ph+' '+EK.w3.rd.info.memory.geometries));
await p.evaluate(()=>EK.show('home'));await W(800);await s('42home');
await b.close();
