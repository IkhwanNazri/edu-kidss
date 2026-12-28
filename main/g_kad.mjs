import {boot} from './lib.mjs';import fs from 'fs';
const o=await boot(780,1200,{snd:false}),p=o.p;await p.waitForSelector('#utama.d3',{timeout:60000});
const r=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('.ukd button')].map(b=>[b.dataset.k,b.firstChild.style.backgroundImage.slice(5,-2)])));
fs.writeFileSync('/home/user/edu-kidss/main/kad.js','/* gambar tiga kad main page, dijana dahulu supaya telefon tak perlu melukisnya semasa buka. Padam fail ini dan bina semula untuk jana baru (g_kad.mjs) */\nEK.KAD='+JSON.stringify(r)+';\n');console.log(Object.values(r).map(x=>x.length));await o.b.close();
