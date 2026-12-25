import {boot} from './lib.mjs';
for(const[w,h]of[[390,780],[360,640]]){const {b,p,s}=await boot(w,h,{exl:1});const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg');await p.click('#eg');await W(300);
await p.evaluate(()=>{EK.ex.st.got=6;EK.ex.car.position.z=-26.95});await p.waitForFunction(()=>EK.ex.st.ph=='boss'&&!EK.ex.st.lock,null,{timeout:30000});await W(900);await s('w1');
await p.evaluate(()=>{EK.ex.st.pull=1;EK.ex.st.aim=EK.ex.discs[3]});await W(400);await s('w2');await b.close()}
