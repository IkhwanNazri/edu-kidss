import {boot} from './lib.mjs';const [w,h]=(process.argv[2]||'390x780').split('x').map(Number);const {b,p,s}=await boot(w,h,{snd:false,dj:1});const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:120000});await W(900);await s('i0');for(let i=1;i<18;i++){await p.click('#arr');await W(1200);await s('i'+i)}
console.log(await p.evaluate(()=>{EK.w3.render();const i=EK.w3.rd.info;return[i.render.calls,i.render.triangles,i.memory.geometries]+''}));await b.close();
