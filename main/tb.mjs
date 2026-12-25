import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780);const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});
await p.evaluate(()=>EK.show('co'));await p.waitForFunction(()=>EK.w3.cur==EK.co.st&&EK.co.ob,null,{timeout:60000});await W(900);
await p.evaluate(()=>{document.querySelector('[data-k=kucing]').click()});await W(700);
await p.mouse.move(190,300);await p.mouse.down();for(let i=0;i<8;i++){await p.mouse.move(190+i*4,300+i*3);await W(60)}await s('c1');await p.mouse.up();
console.log(await p.evaluate(()=>JSON.stringify(EK.S.a3.kucing)));
await p.evaluate(()=>EK.show('fl'));await p.waitForFunction(()=>EK.w3.cur==EK.fl.st&&!EK.fl.busy,null,{timeout:60000});await W(700);await s('f1');
await p.mouse.click(195,400);await W(200);await s('f2');await W(1200);await s('f3');
await p.click('#decks [data-k=jw]');await W(2500);await s('f4');
await p.click('#decks [data-k=sf]');await W(2500);await s('f5');
for(let i=0;i<40&&!await p.locator('#xa').isVisible();i++){await p.waitForFunction(()=>!EK.fl.busy||document.querySelector('#veil.on'),null,{timeout:20000});if(await p.locator('#xa').isVisible())break;await p.mouse.click(195,400);await W(120);await p.waitForFunction(()=>!EK.fl.busy);await p.click(i==1?'#f0':'#f1');if(i==3){await W(250);await s('f6')}else await W(150)}
await p.waitForSelector('#xa');console.log(await p.textContent('#sheet'));
await b.close();
