import {mula} from './g1.mjs';const {b,p,W}=await mula('mc');
await p.evaluate(()=>{window.LG=[];const o=EK.mc.say;let l='';setInterval(()=>{const m=EK.mc._md&&EK.mc._md();if(!m)return;const k=m.md+' '+document.querySelector('#mc .bb').innerText.slice(0,46).replace(/\n/g,' ');if(k!=l){l=k;LG.push((performance.now()/1000|0)+' '+k+' ax'+m.ax.toFixed(2)+' so'+m.so[0]+' F'+m.F.map(f=>f.n))}},50)});
setTimeout(async()=>{console.log((await p.evaluate(()=>LG)).join('\n'));process.exit()},45000);
