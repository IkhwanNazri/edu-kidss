import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780,{kel:2,exl:1});const W=t=>p.waitForTimeout(t);await p.waitForSelector('#home.d3',{timeout:60000});await W(600);await s('r1');
await p.evaluate(()=>{EK.S.a3.ikan={f:Object.fromEntries(EK.MODEL.ikan().parts.map((x,i)=>[i,x.c])),s:[]};EK.show('co')});await p.waitForFunction(()=>EK.co.ob);await W(500);await s('r2');
await p.evaluate(()=>EK.show('fl'));await p.waitForFunction(()=>!EK.fl.busy);await W(500);await s('r3');
await p.evaluate(()=>EK.show('bo'));await p.waitForSelector('#m2');await p.click('#m2');await W(500);await s('r4');
await p.evaluate(()=>EK.show('ke'));await p.waitForSelector('[data-l="2"]');await p.click('[data-l="2"]');await p.waitForFunction(()=>EK.ke.ready);await W(400);await s('r5');
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg');await p.click('#eg');await W(600);await s('r6');
await p.evaluate(()=>{EK.ex.st.got=6;EK.ex.kid.position.set(0,0,-57)});await W(5500);await s('r7');await b.close();
