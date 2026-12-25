import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780,{exl:1});const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg');await p.click('#eg');await W(300);
await p.evaluate(()=>{EK.ex.st.got=6;EK.ex.car.position.z=-26.95});await p.waitForFunction(()=>EK.ex.st.ph=='boss'&&!EK.ex.st.lock,null,{timeout:30000});await W(600);await s('e3');
await p.evaluate(()=>{EK.ex.st.pull=1;EK.ex.st.aim=EK.ex.discs[3]});await W(400);await s('e4');
// papan: tengah pergerakan
await p.evaluate(()=>EK.show('bo'));await p.waitForSelector('#m1');await p.click('#m1');await W(500);await p.click('#roll');await W(330);await s('b2');
await p.waitForFunction(()=>/dapat [1-6]/.test(document.querySelector('#say').textContent),null,{timeout:9000,polling:20});await W(330);await s('b3');
// main sampai habis
for(let i=0;i<900;i++){if(await p.locator('#xa').isVisible())break;const r=await p.evaluate(()=>{const v=document.querySelector('#veil').classList.contains('on');if(v){const q=document.querySelector('#cy')||document.querySelector('#oi');if(q){q.click();return 'beli'}const o=[...document.querySelectorAll('.opts button')];if(o.length){o[0].click();return'kuiz'}const g=document.querySelector('#sheet .go');g&&g.id!='xa'&&g.click();return}const x=document.querySelector('#roll');if(!x.disabled)x.click()});await W(120);if(i==60||i==160)await s('b'+i)}
console.log('papan',await p.textContent('#sheet'));await b.close();
