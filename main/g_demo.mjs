/* uji demo.html: hanya game terpilih boleh dibuka, yang lain berkunci dan kodnya tiada. HT=<demo.html> node g_demo.mjs */
import {boot} from './lib.mjs';import fs from 'fs';
const o=await boot(360,640,{snd:false}),p=o.p;await p.waitForSelector('#utama.d3',{timeout:60000});await p.waitForTimeout(500);await o.s('dm_utama');
const D=await p.evaluate(()=>EK.DEMO);console.log(JSON.stringify(D));
await p.evaluate(()=>EK.show('home'));await p.waitForTimeout(400);
for(let d=0;d<6;d++){await p.click(`#dj [data-j="${d}"]`);await p.waitForTimeout(150);console.log(d+1,await p.evaluate(()=>[...document.querySelectorAll('.pg button')].map(b=>b.dataset.go+(b.classList.contains('kc')?'x':'')).join(' ')))}
await p.click('#dj [data-j="2"]');await p.waitForTimeout(300);await p.screenshot({path:'dm_ikon.png'});
const kunci=await p.$('.pg .kc');if(kunci){await kunci.click();await p.waitForTimeout(300);console.log('ketuk yang berkunci:',await p.evaluate(()=>[document.querySelector('.scr.on').id,document.querySelector('#toast').textContent]))}
for(const g of D.game){await p.evaluate(g=>EK.show(g),g);const r=await p.waitForFunction(g=>EK.w3.cur&&document.querySelector('#'+g+'.on'),g,{timeout:25000}).then(()=>'buka',e=>'GAGAL');await p.waitForTimeout(900);console.log(g,r);await p.evaluate(()=>EK.show('home'))}
for(const k of['cr','ws','wt']){await p.evaluate(k=>EK.show(k),k);await p.waitForTimeout(1200);console.log(k,await p.evaluate(()=>document.querySelector('.scr.on').id));await p.evaluate(()=>EK.show('utama'))}
console.log('kod game yang masih ada:',await p.evaluate(()=>Object.keys(EK.NM).filter(k=>EK.G[k]).join(' ')));
await o.b.close();
