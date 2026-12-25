import {boot} from './lib.mjs';
const {b,p,s}=await boot(360,640,{kid:1,kel:2});const W=t=>p.waitForTimeout(t);await p.waitForSelector('#home.d3',{timeout:60000});await W(600);await s('1');
// ketuk model terus, bukan butang
await p.evaluate(()=>EK.show('bo'));await p.waitForSelector('#m2');await p.click('#m2');await W(500);await s('2');
await p.evaluate(()=>EK.show('co'));await p.waitForFunction(()=>EK.co.ob);await W(600);await p.click('[data-m=stick]');await W(400);await s('3');
await p.evaluate(()=>EK.show('fl'));await p.waitForFunction(()=>!EK.fl.busy);await W(500);await s('4');
await p.evaluate(()=>EK.show('ke'));await p.waitForSelector('[data-l="2"]');await p.click('[data-l="2"]');await p.waitForFunction(()=>EK.ke.ready);await W(400);await s('5');
await p.evaluate(()=>EK.show('me'));await W(200);await p.screenshot({path:'q_360_6.png'});await b.close();
// tanpa 3D: mesti jatuh ke peta 2D
const x=await boot(360,640);await x.p.route(/three/,r=>r.abort());await x.p.reload();await x.p.waitForTimeout(3500);await x.p.screenshot({path:'q_360_7.png'});await x.p.evaluate(()=>EK.show('co'));await x.p.waitForTimeout(1500);console.log('tanpa 3D:',await x.p.textContent('#sheet'));await x.b.close();
