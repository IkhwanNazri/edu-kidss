import {boot} from './lib.mjs';import fs from 'fs';
const o=await boot(360,640,{snd:true});await o.p.waitForSelector('#utama.d3',{timeout:60000});await o.p.evaluate(()=>EK.show('home'));await o.p.waitForSelector('#home.d3',{timeout:60000});await o.p.waitForTimeout(800);await o.p.screenshot({path:'pk_map.png'});
const PASTEL=['#ffd3a8','#ffc4dc','#b5e2ff','#d8c8ff','#c3f0c0','#ffc6c4'];
const r=await o.p.evaluate(async P=>{const out={};const st=EK.w3.cur;EK.home.semua();st.tick=()=>{};let V=await EK.pov(EK.w3);const L=EK.PG.flatMap((p,j)=>p[1].map((k,n)=>[k,(n+j*2)%6]));for(const[k,c]of L){const m=EK.home.sp[k].m;m.traverse(x=>{if(x.isPoints)x.visible=false});m.tick&&m.tick(.1,1);out[k]=EK.foto(V,m,{n:512,zum:.95,bg:P[c],dir:[.55,1.5,4.3]})}return out},PASTEL);
fs.writeFileSync('ikon.json',JSON.stringify(r));await o.b.close();
