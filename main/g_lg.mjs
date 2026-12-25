/* lagu: tukar darjah tak tukar lagu; lagu habis baru tukar rawak */
import {boot} from './lib.mjs';const {b,p}=await boot(390,780,{snd:true});await p.waitForSelector('#utama.d3',{timeout:60000});const q=()=>p.evaluate(()=>[document.querySelector('.scr.on').id,EK.S.dj,EK.lagu.kini,EK.lagu.ulang].join(' '));
await p.mouse.click(195,400);await p.waitForTimeout(2000);console.log(await q());await p.click('.ukd [data-k=home]');await p.waitForSelector('#home.d3');
for(let i=0;i<6;i++){await p.evaluate(i=>document.querySelectorAll('#dj button')[i]?.click(),i);await p.waitForTimeout(1500);console.log('darjah',await q())}
await p.evaluate(()=>EK.show('bt'));await p.waitForTimeout(3000);console.log('game',await q());await p.evaluate(()=>EK.show('utama'));await p.waitForTimeout(1500);console.log('balik',await q());
let a='',T=Date.now();while(Date.now()-T<(+process.argv[2]||200)*1000){const k=await q();if(k!=a)console.log(((Date.now()-T)/1000|0)+'s',a=k);await p.waitForTimeout(500)}await b.close();
