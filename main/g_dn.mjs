import {mula} from './g1.mjs';const R=+process.argv[2]||0,[w,h]=(process.argv[3]||'390x780').split('x').map(Number);const {b,p,s,W,tap}=await mula('dn',w,h);
await p.waitForSelector('.gam');await W(400);await s('dn_m');await p.click(`.gam [data-i="${R}"]`);let n=0,shot={};
for(let i=0;i<400;i++){if(await p.locator('#xa').isVisible())break;const z=await p.evaluate(()=>[document.querySelector('#dn .bb').textContent,!!EK.dn.seretan,!!EK.dn.tunggu]);const k=z[0].slice(0,9);
if(z[1]){await W(400);const c=await p.evaluate(()=>{const[x,y]=EK.w3.proj(new THREE.Vector3(0,.5,-1.65)),r=EK.w3.cv.getBoundingClientRect();return[r.left+x,r.top+y]});await p.mouse.move(c[0]+40,c[1]);await p.mouse.down();for(let a=0;a<130&&await p.evaluate(()=>!!EK.dn.seretan);a++){await p.mouse.move(c[0]+Math.cos(a*.4)*42,c[1]+Math.sin(a*.4)*30);if(a==26)await s('dn_k')}await p.mouse.up();continue}
if(z[2]){if(!shot[k]){shot[k]=1;await W(500);await s('dn_'+R+(n++))}
let r;const c=await p.evaluate(()=>{const t=document.querySelector('#dn .bb');const g=EK.dn;return g.tunggu&&g.tunggu.list.length==2&&/cawan/.test(t.textContent)?{'¼':1,'½':2,'¾':3}[t.textContent[0]]:0});
if(c){for(let j=0;j<c;j++){await p.waitForFunction(()=>EK.dn.tunggu);r=await tap('dn','(o,i)=>i==0');if(j==0){await W(350);await s('dn_sc')}else await W(60);await p.waitForFunction(()=>EK.dn.tunggu,null,{timeout:9000})}r=await tap('dn','(o,i)=>i==1');await W(200)}
else{const nm=await p.evaluate(()=>{const g=EK.dn,t=document.querySelector('#dn .bb').textContent.trim();return t});r=await tap('dn',`o=>!o.k||{nasi:'Nasi',telur:'Telur',timun:'Timun',bilis:'Ikan bilis',kacang:'Kacang',sambal:'Sambal'}[o.k]==${JSON.stringify(nm)}`);}
if(r<1)console.log('gagal ketuk',r,z[0])}await W(150)}
await p.waitForSelector('#xa',{timeout:9000});await s('dn_x');console.log(await p.textContent('#sheet'),n);await b.close();
