import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780);const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});await W(900);await s('01home');
await p.evaluate(()=>document.querySelector('#sg [data-go=co]').click());await p.waitForFunction(()=>EK.w3.cur==EK.co.st&&EK.co.ob,{timeout:30000});await W(900);await s('02co');
// warna semua bahagian guna sentuhan sebenar pada beberapa titik
const box=await p.locator('#co canvas').boundingBox();const cols=await p.$$('#pal [data-c]');
for(const[i,x,y]of[[2,195,330],[1,150,300],[0,240,330],[5,110,330],[8,195,270],[3,270,330],[7,170,380]]){await cols[i].evaluate(e=>e.click());await p.mouse.click(x,y);await W(60)}
console.log('warna',await p.evaluate(()=>JSON.stringify(EK.S.a3.ikan.f)));
await p.click('[data-m=stick]');await p.click('#pal [data-c="#8a4fd0"]');for(const[x,y]of[[180,320],[210,350],[150,340]])await p.mouse.click(x,y);console.log('pelekat',await p.evaluate(()=>EK.S.a3.ikan.s.length));await W(400);await s("03co");await b.close();process.exit();
for(const k of['kucing','rumah','wau']){await p.click(`#pics [data-k=${k}]`);await p.click('[data-m=fill]');await p.evaluate(()=>{const q=EK.S.a3,k=document.querySelector('#pics [aria-pressed=true]').dataset.k;q[k]={f:Object.fromEntries(EK.co.ob.parts.map((x,i)=>[i,x.c])),s:[]}});await p.click(`#pics [data-k=${k}]`);await W(800);await s('04'+k)}
for(const k of['durian','perahu','rama','bunga']){await p.evaluate(k=>{EK.S.open.push(k);EK.S.a3[k]={f:Object.fromEntries(EK.MODEL[k]().parts.map((x,i)=>[i,x.c])),s:[]}},k);await p.evaluate(k=>document.querySelector(`#pics [data-k=${k}]`).click(),k);await p.evaluate(k=>document.querySelector(`#pics [data-k=${k}]`).click(),k);await W(700);await s('05'+k)}
await p.evaluate(()=>document.querySelector('#pics [data-k=kucing]').click());await p.click('[data-m=math]');await W(800);await s('06math');
await p.evaluate(()=>{const n=EK.co.ob.parts.length;for(let i=0;i<n;i++){if(EK.co.sum.done[i])continue;const c=EK.co.ob.parts[i].c;[...document.querySelectorAll('#pal button')].find(b=>b.dataset.c==c).click();document.querySelector(`#cog [data-i="${i}"]`)?.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))}});
await p.waitForSelector('#xa',{timeout:15000});console.log(await p.textContent('#sheet'));await p.click('#xh');
await p.evaluate(()=>EK.show('fl'));await p.waitForFunction(()=>EK.w3.cur==EK.fl.st&&!EK.fl.busy,{timeout:30000});await W(700);await s('07fl');
await p.mouse.click(195,400);await W(900);await s('08flb');
for(const d of['bi','sf','jw','sn']){await p.click(`#decks [data-k=${d}]`);await W(700);if(d!='bi')await s('09'+d);if(d=='sn'||d=='sf')for(let i=0;i<14&&!await p.locator('#xa').isVisible();i++){await p.waitForFunction(()=>!EK.fl.busy||document.querySelector('#veil.on'));if(await p.locator('#xa').isVisible())break;await p.mouse.click(195,400);await W(250);if(i==1&&d=='sn')await s('09snb');if(i%2){await p.mouse.move(150,400);await p.mouse.down();await p.mouse.move(210,400,{steps:3});await p.mouse.move(300,400,{steps:3});await p.mouse.up()}else await p.click('#f1');await W(400)}
if(await p.locator('#xa').isVisible()){console.log(d,await p.textContent('#sheet'));await p.click('#xa')}}
await b.close();
