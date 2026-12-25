import {boot} from './lib.mjs';
const [w,h]=(process.argv[2]||'390x780').split('x').map(Number);
const {b,p,s}=await boot(w,h,{exl:1});const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});await W(500);await s('h1');
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg');await p.click('#eg');await W(500);await s('e1');
// pandu guna seretan jari sebenar
const tg=()=>p.evaluate(()=>{const e=EK.ex,f=e.fruits.find(f=>f.visible&&f.position.z<e.car.position.z+1.2),g=e.st.got>=6||!f?new THREE.Vector3(Math.sin(-27.4*.42)*.95+Math.sin(-27.4*.19+1)*.55,.3,-28):f.position;e.cam.updateMatrixWorld();const d=g.clone().sub(e.car.position);if(d.length()>2.4)d.setLength(2.4);const[x,y]=EK.w3.proj(e.car.position.clone().add(d)),r=EK.w3.cv.getBoundingClientRect();return[r.left+x,r.top+y,e.st.ph,e.st.got,e.car.position.z]});
await p.mouse.move(w/2,h/2);await p.mouse.down();let q,i=0;for(;i<500;i++){q=await tg();if(q[2]!='walk')break;await p.mouse.move(q[0],q[1]);await W(30);if(i==25)await s('e2')}await p.mouse.up();console.log('jalan',i,q);
await W(9000);console.log(await p.evaluate(()=>JSON.stringify([EK.ex.st.ph,EK.ex.st.lock,EK.ex.st.run,document.querySelector('#veil').className])));await p.waitForFunction(()=>EK.ex.st.ph=='boss'&&!EK.ex.st.lock,null,{timeout:30000});await W(900);await s('e3');
for(let k=0;k<34;k++){const v=await p.evaluate(k=>{const e=EK.ex;if(e.st.ph!='boss')return'x';if(e.st.lock)return null;const d=e.discs.find(d=>!d.bad&&(d.t==e.st.a)==(k!=1));e.cam.updateMatrixWorld();const[x,y]=EK.w3.proj(d.position.clone().add(new THREE.Vector3(0,.55,.5))),r=EK.w3.cv.getBoundingClientRect();return[r.left+x,r.top+y]},k);if(v=='x')break;if(v){await p.mouse.click(v[0],v[1]);if(k==0){await W(230);await s('e4');await W(180);await s('e5')}}await W(1500)}
await p.waitForFunction(()=>EK.ex.st.ph=='win');await W(900);await s('e6');
await p.waitForSelector('#xa',{timeout:20000});console.log('terokai:',await p.textContent('#sheet'));
await b.close();
