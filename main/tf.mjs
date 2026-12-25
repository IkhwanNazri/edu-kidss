import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780,{});const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});
// menu: ketuk objek sebenar
const q=await p.evaluate(()=>{const b=document.querySelector('#sg [data-go=co]').getBoundingClientRect();return[b.left+b.width/2,b.top-55]});await p.mouse.click(...q);await p.waitForFunction(()=>EK.w3.cur==EK.co.st&&EK.co.ob,null,{timeout:60000});await W(500);
const box=await p.evaluate(()=>{const c=EK.co.ob,v=new THREE.Vector3();c.parts[0].getWorldPosition(v);const[x,y]=EK.w3.proj(v);return[x,y]});
await p.mouse.move(...box);await p.mouse.down();for(let i=0;i<5;i++){await p.mouse.move(box[0]-i*6,box[1]+i*3);await W(90)}await s('c1');await p.mouse.up();
await p.click('[data-m=stick]');for(const d of[-30,0,25])await p.mouse.click(box[0]+d,box[1]+d/3);await W(300);console.log('pelekat',await p.evaluate(()=>EK.S.a3.ikan.s.length));
await p.click('[data-m=fill]');await p.click('#cu');await p.click('#cd');await W(700);await s('c2');
await p.evaluate(()=>{EK.S.open.push('durian','perahu','rama','bunga')});
for(const k of['wau','rumah','durian','perahu','rama','bunga']){await p.evaluate(k=>{EK.S.a3[k]={f:Object.fromEntries(EK.MODEL[k]().parts.map((x,i)=>[i,x.c])),s:[]}},k);for(let i=0;i<2;i++)await p.evaluate(k=>document.querySelector(`#pics [data-k=${k}]`).click(),k);await W(700);await s('m'+k)}
await p.evaluate(()=>document.querySelector('#pics [data-k=kucing]').click());await p.click('[data-m=math]');await W(800);await s('n1');
await p.evaluate(()=>{const n=EK.co.ob.parts.length;for(let i=0;i<n;i++){if(EK.co.sum.done[i])continue;const c=EK.co.ob.parts[i].c;[...document.querySelectorAll('#pal button')].find(b=>b.dataset.c==c).click();document.querySelector(`#cog [data-i="${i}"]`)?.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}});
await p.waitForSelector('#xa',{timeout:15000});console.log('kira',await p.textContent('#sheet'));await p.click('#xh');
await p.evaluate(()=>EK.show('fl'));await p.waitForFunction(()=>EK.w3.cur==EK.fl.st&&!EK.fl.busy,null,{timeout:60000});await W(500);await s('f1');await p.mouse.click(195,400);await W(230);await s('f2');await W(900);
for(const d of['bi','sn']){await p.click(`#decks [data-k=${d}]`);await W(900);for(let i=0;i<40;i++){await p.waitForFunction(()=>!EK.fl.busy||document.querySelector('#veil.on'),null,{timeout:20000});if(await p.locator('#xa').isVisible())break;await p.mouse.click(195,400);await W(100);await p.waitForFunction(()=>!EK.fl.busy);if(i==1&&d=='sn')await s('f3');await p.click('#f1');if(i==2)await W(120),await s('f4'+d);await W(120)}await p.waitForSelector('#xa');console.log(d,await p.textContent('#sheet'));await p.click('#xa');await W(400)}
await b.close();
