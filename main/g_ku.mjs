import {mula} from './g1.mjs';const [w,h]=(process.argv[2]||'390x780').split('x').map(Number);const {b,p,s,W,tap}=await mula('ku',w,h);
const sh={};let n=0;for(let i=0;i<500;i++){if(await p.locator('#xa').isVisible())break;const t=await p.evaluate(()=>[document.querySelector('#ku .bb').textContent,!!EK.ku.tunggu,!!EK.ku.seretan]);
const k=t[0].slice(0,6);if((t[1]||t[2])&&!sh[k]){sh[k]=1;await W(700);await s('ku_'+n++)}
if(t[2]){await p.mouse.move(w*.8,h*.66);await p.mouse.down();await p.mouse.move(w*.5,h*.5,{steps:4});await W(500);if(!sh.air){sh.air=1;await s('ku_a')}for(let q=0;q<40&&await p.evaluate(()=>!!EK.ku.seretan);q++){await p.mouse.move(w*(.5+.03*Math.sin(q)),h*.5);await W(120)}await p.mouse.up();continue}
if(t[1]){const nm={cili:'cili',tomato:'tomato',terung:'terung',limau:'oren'}[Object.keys({cili:1,tomato:1,terung:1,limau:1}).find(x=>t[0].toLowerCase().includes(x))];const r=await tap('ku',/Tanam/.test(t[0])?`o=>o.k=='${nm}'`:'()=>true');if(r<1){console.log('gagal',r,k);await W(400)}}await W(120)}
await p.waitForSelector('#xa',{timeout:15000});await s('ku_x');console.log(await p.textContent('#sheet'),n);await b.close();
