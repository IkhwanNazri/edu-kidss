import {boot} from './lib.mjs';
const {b,p,s}=await boot(390,780,{});const W=t=>p.waitForTimeout(t);await p.waitForSelector('#home.d3',{timeout:60000});await p.mouse.click(5,130);await W(1500);
console.log('suara',await p.evaluate(async()=>{const bad=[];let n=0;for(const d of EK.suaraData)for(const k in d.k){n++;if(!await EK.cakap(k))bad.push(k)}EK.diam();return n+' klip, gagal: '+bad}));
const inf=n=>p.evaluate(n=>{EK.w3.render();const r=EK.w3.rd.info.render;return n+' '+r.calls+' lukisan, '+r.triangles+' segi tiga'},n).then(console.log);await inf('menu');
await p.evaluate(()=>EK.show('co'));await p.waitForFunction(()=>EK.co.ob,null,{timeout:60000});await p.evaluate(()=>document.querySelector('#pics [data-k=kucing]').click());await p.click('[data-m=math]');await W(4500);await s('n1');await inf('warna');
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg');await p.click('#eg');await W(400);await inf('terokai');await p.evaluate(()=>EK.show('bo'));await p.waitForSelector('#m1');await inf('papan');await p.click('#mx');await W(500);
await p.evaluate(()=>EK.show('ke'));await p.waitForSelector('[data-l]');await W(300);await inf('kedai');await b.close();
