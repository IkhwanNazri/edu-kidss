import {chromium} from 'playwright';import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:390,height:780}});
p.on('pageerror',e=>console.log('ERR',e.message,e.stack?.slice(0,400)));p.on('console',m=>m.type()=='error'&&!m.text().includes('ERR_FAILED')&&console.log('C',m.text().slice(0,400)));
await p.route(/^https:/,r=>r.request().url().includes('three.min')?r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}):r.abort());
await p.addInitScript(()=>localStorage.setItem('edukids-main-1',JSON.stringify({name:'Ikhwan',exl:1})));
await p.goto('file:///home/claude/main/index.html');
await p.evaluate(()=>EK.show('ex'));await p.waitForSelector('#eg',{timeout:60000});
await p.evaluate(()=>EK.ex.stop());
const s=async n=>{await p.evaluate(()=>{EK.ex.stop();EK.ex.render()});await p.screenshot({path:'e_'+n+'.png',timeout:90000});console.log(n,await p.textContent('#task'),await p.evaluate(()=>EK.ex.st.ph))};
await p.evaluate(()=>document.getElementById('eg').click());await p.evaluate(()=>EK.ex.stop());
const run=(k)=>p.evaluate(k=>{EK.ex.stop();for(let i=0;i<k;i++)EK.ex.tick(1/30)},k);
await run(15);await s('a');
// gerak ikut laluan buah guna pointer sebenar pada joystick
const J=await p.locator('#joy').boundingBox();const cx=J.x+64,cy=J.y+64;await p.mouse.move(cx,cy);await p.mouse.down();
const T=[[0,-9],[2.4,-14],[.5,-18],[-2.3,-18.500],[-.4,-24],[2.7,-27],[0,-30],[-2.6,-32],[.6,-36],[2.5,-42],[0,-46],[0,-50],[0,-57.4]];
let c=0;for(const[x,z]of T){for(let k=0;k<30;k++){const q=await p.evaluate(()=>[EK.ex.kid.position.x,EK.ex.kid.position.z,EK.ex.st.ph]);if(q[2]!='walk')break;const dx=x-q[0],dz=z-q[1],d=Math.hypot(dx,dz);if(d<.7)break;await p.mouse.move(cx+dx/d*46,cy+dz/d*46);await run(3)}if(++c==5)await s('b')}
await p.mouse.up();await run(25);await s('c');await p.waitForTimeout(2700);await run(20);await s('d');await p.waitForTimeout(1600);await run(40);await s('e');
const shoot=async(good)=>{const q=await p.evaluate(good=>{const e=EK.ex,d=e.discs.find(d=>!d.bad&&(d.t==e.st.a)==good),v=d.getWorldPosition(new THREE.Vector3()).project(e_cam()),r=document.getElementById('gl').getBoundingClientRect();return[r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]},good);await p.mouse.click(q[0],q[1])};
await p.evaluate(()=>{window.e_cam=()=>EK.ex.cam});
await shoot(false);await run(8);await s('f');await run(12);await s('g');
for(let i=0;i<8;i++){await shoot(true);await run(8);if(i==2)await s('h');await run(10);if(i==2)await s('i');if(i==7){await run(14);await s('j')}await p.waitForTimeout(800);await run(6)}
await p.waitForTimeout(2600);await p.screenshot({path:'e_k.png'});console.log(await p.textContent('#sheet'));
await b.close();
