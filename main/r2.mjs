import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780,{exl:1});const W=t=>p.waitForTimeout(t);await p.waitForSelector('#home.d3',{timeout:60000});
const inf=async n=>console.log(n,await p.evaluate(()=>{EK.w3.render();const r=EK.w3.rd.info.render;return r.calls+' panggilan, '+r.triangles+' segi tiga'}));await inf('home');
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg');await p.click('#eg');await W(300);await inf('terokai');
// jalan guna joystick sebenar
const J=await p.locator('#joy').boundingBox(),cx=J.x+64,cy=J.y+64;await p.mouse.move(cx,cy);await p.mouse.down();
for(let k=0;k<400;k++){const q=await p.evaluate(()=>{const k=EK.ex.kid.position;return[k.x,k.z,EK.ex.st.ph,EK.ex.st.got]});if(q[2]!='walk')break;const T=[[0,-9],[2.4,-14],[.5,-18.5],[-2.3,-18.5],[-.4,-24],[2.7,-27],[0,-30],[-2.6,-32],[.6,-36],[2.5,-42],[0,-46],[0,-57.4]];globalThis.i??=0;let[x,z]=T[i];if(Math.hypot(x-q[0],z-q[1])<.9&&i<T.length-1)[x,z]=T[++i];const d=Math.hypot(x-q[0],z-q[1])||1;await p.mouse.move(cx+(x-q[0])/d*46,cy+(z-q[1])/d*46);await W(25)}
await p.mouse.up();await p.waitForFunction(()=>EK.ex.st.ph=='boss'&&document.querySelector('#task b'),{timeout:20000});await W(1200);
for(let h=0;h<14;h++){const st=await p.evaluate(()=>EK.ex.st.ph+EK.ex.st.hit);if(!st.startsWith('boss'))break;const q=await p.evaluate(h=>{const e=EK.ex;if(e.st.lock)return null;const d=e.discs.find(d=>!d.bad&&(d.t==e.st.a)==(h!=1));e.cam.updateMatrixWorld();const v=d.getWorldPosition(new THREE.Vector3()),[x,y]=EK.w3.proj(v),r=EK.w3.cv.getBoundingClientRect();return[r.left+x,r.top+y]},h);if(q)await p.mouse.click(q[0],q[1]);await W(1300)}
await p.waitForSelector('#xa',{timeout:20000});console.log('terokai:',await p.textContent('#sheet'));
await p.click('#xh');await W(300);await b.close();
