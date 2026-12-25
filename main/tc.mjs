import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780);const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});await W(900);await s('h1');
await p.evaluate(()=>EK.show('bo'));await p.waitForSelector('#m1');await p.click('#m1');await W(900);await s('b1');
await p.click('#roll');await W(700);await s('b2');await W(1500);await s('b3');await W(500);await s('b4');
await b.close();
