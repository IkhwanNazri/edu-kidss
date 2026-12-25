import {boot} from './lib.mjs';const {b,p,s}=await boot(390,780,{kel:1});const W=t=>p.waitForTimeout(t);
await p.waitForSelector('#home.d3',{timeout:60000});await W(400);await s('u0');
await p.evaluate(()=>EK.show('ke'));await p.waitForSelector('[data-l="1"]',{timeout:60000});await p.click('[data-l="1"]');await p.waitForFunction(()=>EK.ke.ready,null,{timeout:60000});await W(500);await s('u1');
await p.evaluate(()=>{const e=EK.ke,k=Object.keys(e.s.want)[0],g=e.rack.find(g=>g.userData.k==k);e.st.cam.updateMatrixWorld();const v=g.getWorldPosition(new THREE.Vector3());v.y+=.4;const[x,y]=EK.w3.proj(v),r=EK.w3.cv.getBoundingClientRect();window.__c=[r.left+x,r.top+y]});const c=await p.evaluate(()=>__c);await p.mouse.click(...c);await W(430);await s('u2');
await b.close();
