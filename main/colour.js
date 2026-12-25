{
const {$,qa,S,save,sfx,toast,finish,rnd,shuf,I,paint,ART,art,MODEL,alive}=EK,W=EK.w3;let T;
const PAL=['#f0483e','#ff8a2b','#ffcf3f','#8fd14f','#2f9e5b','#8fdcf2','#2b7ec2','#8a4fd0','#ff8fb0','#9a5b2c','#ffe9c9','#4a3a36'];
S.a3=S.a3||{};let cur='ikan',mode='fill',col=PAL[0],sh=0,ob=null,sum=null,dirty=false,spin=0,vx=0,idle=0,live=0,tm=0,undo={};
const pic=()=>S.a3[cur]=S.a3[cur]||{f:{},s:[]};
let V,rig,br,jars;const st={async init(){T=W.T;V=await EK.pov(W);const sc=st.sc=V.stage({back:1});EK.bendera(V,st.sc);st.cam=new T.PerspectiveCamera(34,1,.1,90);const K=V.kit;
/* pusingan tanah liat */
const w=st.whl=new T.Group();K.ms(K.lathe([[.001,0],[1.5,0],[1.58,.05],[1.56,.14],[1.5,.17],[.001,.17]],72),K.std({color:'#9aa0a4',metalness:.9,roughness:.38}),w);for(const r of[.5,.85,1.2])K.ms(new T.TorusGeometry(r,.008,6,72),K.std({color:'#70767a',metalness:.9,roughness:.4}),w,0,.172,0).rotation.x=1.5708;w.position.set(0,0,-.2);sc.add(w);V.blob(3.1,3.1,sc).position.z=-.2;
jars=new T.Group();[['#f0483e',-2.35,-2.2],['#ffcf3f',-1.6,-2.65],['#2f9e5b',1.55,-2.65],['#2b7ec2',2.3,-2.2],['#8a4fd0',2.75,-1.45],['#ff8a2b',-2.8,-1.45]].forEach(([c,x,z])=>{const j=V.jar(c);j.position.set(x,0,z);jars.add(j);V.blob(.55,.55,j)});sc.add(jars);
st.piv=new T.Group();st.piv.position.set(0,1.52,-.2);st.piv.scale.setScalar(.72);sc.add(st.piv);
rig={R:await V.rig(sc,{home:[1.55,1.0,2.35]}),L:await V.rig(sc,{left:1,home:[-1.9,.32,2.6],yaw:.35,g0:.08})};br=V.brush();br.rotation.set(1.05,0,-.5);sc.add(br);
let pt=0;const T0=W.touch(e=>tap(e),(dx,dy)=>{vx=dx*.011;spin+=vx;idle=0},()=>{});
st.h={onpointerdown(e){const h=ob&&mode=='fill'&&W.hit(e,[ob]);if(h&&W.own(h.object,'part')){pt=1;try{W.cv.setPointerCapture(e.pointerId)}catch(_){}push();stroke(h)}else{pt=0;T0.onpointerdown(e)}},onpointermove(e){if(pt){const h=W.hit(e,[ob]);h&&stroke(h)}else T0.onpointermove(e)},onpointerup(e){if(pt){pt=0;st.off=.5;save()}else T0.onpointerup(e)}};st.off=0},
size(){V.fit(st,[0,.85,-.1],2.0,2.2,$('cot').offsetHeight,$('cob').offsetHeight)},
tick(dt){tm+=dt;idle+=dt;live=Math.max(0,live-dt);V.camt(st,dt);spin+=vx*.9;vx*=.9;if(live>0)spin+=dt*1.6;st.piv.rotation.y=spin;st.whl.rotation.y=spin;if(ob){ob.rotation.set(0,0,0);ob.position.x=0;ob.scale.setScalar(ob.s0);alive(ob,tm,live>0?Math.min(1,live):0);ob.parts.forEach(p=>{const u=p.u;if(u.uR.value<9)u.uR.value+=dt*(u.uR.value<.35?1.6:5)})}
rig.R.tick(dt);rig.L.tick(dt);
/* berus ikut titik sentuh */
const h=rig.R.g;if(st.pt){const k=Math.min(1,dt*18),q=st.pt.clone().add(new T.Vector3(.62,1.0+Math.sin(tm*26)*.03,1.62));h.position.lerp(q,k);h.rotation.x+=(-.62-h.rotation.x)*k;rig.R.act=1;rig.R.pose(.55,1);if(st.off>0&&(st.off-=dt)<=0){st.pt=null;rig.R.back()}}br.position.copy(h.position).add(new T.Vector3(-.62,-1.0,-1.62));br.visible=live<=0;
if(sum&&mode=='math')tags()}};
let gs=0;const stroke=h=>{const p=W.own(h.object,'part');if(!p)return;const i=p.userData.part;idle=0;vx=0;st.pt=h.point.clone();st.off=9;dirty=true;br.tip.color.set(col);const n=performance.now();if(n-gs>110){gs=n;sfx.gosok()}if(pic().f[i]!=col){pic().f[i]=col;cat(p,col,h.point)}};
/* sayu cat yang merebak dari titik sentuh */
const glaze=p=>{const u=p.u={uP:{value:new T.Vector3()},uR:{value:99},uC2:{value:p.mt.color.clone()}};const o=p.mt,m=V.kit.phy({color:o.color,roughness:.3,clearcoat:.85,clearcoatRoughness:.1,envMapIntensity:.85});m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='varying vec3 vWq;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vWq=(modelMatrix*wq).xyz;`);s.fragmentShader='varying vec3 vWq;uniform vec3 uP;uniform vec3 uC2;uniform float uR;\n'+s.fragmentShader.replace('#include <map_fragment>','float dq=length(vWq-uP)+sin(vWq.x*19.)*.025+sin(vWq.y*23.+vWq.z*17.)*.025;diffuseColor.rgb=mix(uC2,diffuseColor.rgb,smoothstep(uR-.05,uR,dq));').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.12,roughnessFactor,smoothstep(uR-.25,uR,dq));')};m.customProgramCacheKey=()=>'sayu';p.mt=m;p.traverse(q=>{if(q.isMesh)q.material=m});};
const cat=(p,c,at)=>{p.mt.color.copy(p.u.uC2.value);p.u.uC2.value.set(c);if(at){p.u.uP.value.copy(at);p.u.uR.value=.05}else p.u.uR.value=99};
const show=()=>{if(!st.sc)return;if(ob)st.piv.remove(ob);ob=MODEL[cur](true);ob.s0=1;ob.y0=0;ob.parts.forEach(glaze);{const b=new T.Box3().setFromObject(ob);ob.y0=-1.86-b.min.y;ob.position.y=ob.y0}st.piv.add(ob);spin=mode=='math'?.0:-.35;vx=0;fill();W.tw(.5,k=>st.piv.scale.setScalar(.72*Math.max(.01,W.back(k))))};
const BIS='#e9e2d3';const SH=[()=>W.flat(W.star(.26),.05,.03),()=>W.flat(W.heart(.21),.05,.03),()=>W.cyl(.19,.19,.08,20).rotateX(Math.PI/2)];
const stick=a=>{const o=new T.Mesh(SH[a[0]](),V.kit.phy({color:a[1],roughness:.25,clearcoat:.8}));o.position.set(a[2],a[3],a[4]);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(a[5],a[6],a[7]));o.userData.stk=1;o.castShadow=true;ob.add(o);return o};
const fill=()=>{ob.parts.forEach((p,i)=>cat(p,mode=='math'?(sum.done[i]?p.c:BIS):pic().f[i]||BIS));ob.children.filter(o=>o.userData.stk).forEach(o=>ob.remove(o));if(mode!='math')pic().s.forEach(stick)};
const pop=o=>W.tw(.35,k=>o.scale.setScalar(1+Math.sin(k*Math.PI)*.16));
const push=()=>{(undo[cur]=undo[cur]||[]).push(JSON.stringify(pic()));if(undo[cur].length>40)undo[cur].shift()};
const tap=e=>{if(!ob)return;idle=0;const h=W.hit(e,[ob]);if(!h)return;const p=W.own(h.object,'part');if(mode=='stick'){if(pic().s.length>=70)return toast('Dah penuh pelekat!');push();dirty=true;const n=h.face.normal.clone().transformDirection(h.object.matrixWorld),q=ob.worldToLocal(h.point.clone()),l=ob.worldToLocal(h.point.clone().add(n)).sub(q).normalize(),a=[sh,col,...[q.x,q.y,q.z,l.x,l.y,l.z].map(v=>+v.toFixed(3))];pic().s.push(a);save();const o=stick(a);W.tw(.3,k=>o.scale.setScalar(Math.max(.01,W.back(k))));sfx.kertas();st.pt=h.point.clone();st.off=.35;return}
if(!p)return;const i=p.userData.part;if(mode=='math')return answer(i,h.point);
};
/* soalan melekat pada bahagian */
const newSum=()=>{const g=MODEL[cur](true),cs=[...new Set(g.parts.map(p=>p.c))],nums=shuf([4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,cs.length);sum={cs,nums,done:{},miss:0,q:g.parts.map(p=>{const n=nums[cs.indexOf(p.c)];if(Math.random()<.5){const a=1+rnd(n-1);return a+'+'+(n-a)}const b=1+rnd(8);return(n+b)+'−'+b})};col=cs[0]};
const tags=()=>{const g=$('cog');if(g.dataset.k!=sum.q.join()){g.dataset.k=sum.q.join();g.innerHTML=sum.q.map((q,i)=>`<b data-i="${i}">${q}</b>`).join('');}
ob.updateWorldMatrix(true,true);const used=[];ob.parts.forEach((p,i)=>{const e=g.querySelector(`[data-i="${i}"]`);if(!e)return;if(sum.done[i]){e.remove();return}let b=null,bz=-1e9;p.children.forEach(o=>{if(o.isInstancedMesh)return;const v=new T.Vector3();o.geometry.boundingSphere||o.geometry.computeBoundingSphere();v.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);if(v.z>bz+.02){bz=v.z;b=v}});let[x,y]=W.proj(b);const ok=(X,Y)=>!used.some(u=>Math.abs(u[0]-X)<60&&Math.abs(u[1]-Y)<28);if(!ok(x,y)){const o=[];for(const X of[0,-62,62,-31,31,-124,124])for(const Y of[0,-29,29,-58,58])o.push([X,Y,Math.abs(X)*.6+Math.abs(Y)]);o.sort((a,b)=>a[2]-b[2]);const c=o.find(([X,Y])=>ok(x+X,y+Y));if(c){x+=c[0];y+=c[1]}}used.push([x,y]);e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`})};
const answer=(i,at)=>{const p=ob.parts[i];if(sum.done[i])return;if(p.c!=col){sum.miss++;sfx.no();EK.cakap('cuba');W.tw(.35,k=>p.position.x=Math.sin(k*18)*.1*(1-k));return}
sum.done[i]=1;cat(p,p.c,at);st.pt=at.clone();st.off=.6;br.tip.color.set(p.c);sfx.gosok();sfx.ok();if(ob.parts.every((_,j)=>sum.done[j])){live=3;sfx.win();EK.cakap('cantik');setTimeout(()=>W.cur==st&&finish('co',Math.max(60,ob.parts.length*12-sum.miss*5),'Semua betul!',`${ART[cur].n} siap diwarna. Silap ${sum.miss} kali.`,()=>{newSum();ui();show()}),2300)}};
/* ketuk pada label pun boleh */
$('cog').onpointerdown=e=>{const b=e.target.closest('b');if(!b)return;e.preventDefault();e.stopPropagation();const i=+b.dataset.i;answer(i,new T.Box3().setFromObject(ob.parts[i]).getCenter(new T.Vector3()))};
const ui=()=>{$('pics').innerHTML=Object.keys(ART).map(k=>{const lk=ART[k].k&&!S.open.includes(k);return`<button data-k="${k}" class="${lk?'lk':''}" aria-pressed="${k==cur}" aria-label="${ART[k].n}${lk?', buka dengan 40 kredit':''}">${art(k,'a')}${lk?`<em>${I.coin}40</em>`:''}</button>`}).join('');
qa('#pics button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(b.classList.contains('lk')){if(S.credit<40){sfx.no();return toast('Kredit tak cukup. Main lagi!')}S.credit-=40;S.open.push(k);save();paint();sfx.coin()}else sfx.tap();cur=k;dirty=false;if(mode=='math')newSum();ui();show()});
qa('#cm button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.m==mode);b.onclick=()=>{sfx.tap();mode=b.dataset.m;if(mode=='math'){newSum();toast('Kira, lepas tu pilih nombor')}else if(!PAL.includes(col))col=PAL[0];ui();show()}});
const cs=mode=='math'?sum.cs:PAL;$('pal').innerHTML=(mode=='stick'?['M12 2l3 6.600 7 .8-5.200 4.800 1.500 7L12 17.700 5.700 21.200l1.500-7L2 9.400l7-.8z','M12 21C3 14.500 1.500 10.500 2.200 7.500 3 4 8 2.500 12 7c4-4.500 9-3 9.800.5.7 3-.8 7-9.800 13.500z','M12 3a9 9 0 1 0 .01 0z'].map((d,i)=>`<button data-h="${i}" style="grid-column:span 2;background:#fff" aria-pressed="${i==sh}" aria-label="Pelekat ${['bintang','hati','bulat'][i]}"><svg width="30" height="30" viewBox="0 0 24 24" fill="${col}"><path d="${d}"/></svg></button>`).join(''):'')+cs.map((c,i)=>`<button data-c="${c}" style="background:${c};color:${['#ffcf3f','#ffe9c9','#8fdcf2','#8fd14f','#ff8fb0'].includes(c)?'#12352f':'#fff'}" aria-pressed="${c==col}" aria-label="${mode=='math'?'Nombor '+sum.nums[i]:'Warna '+(i+1)}">${mode=='math'?sum.nums[i]:''}</button>`).join('');
qa('#pal [data-c]').forEach(b=>b.onclick=()=>{sfx.tap();col=b.dataset.c;ui()});qa('#pal [data-h]').forEach(b=>b.onclick=()=>{sfx.tap();sh=+b.dataset.h;ui()});
$('cu').style.display=$('cx').style.display=mode=='math'?'none':'';$('cd').textContent=mode=='math'?'Soalan baru':'Hidupkan!';$('cog').style.display=mode=='math'?'':'none';$('cog').dataset.k='';if(W.cur==st)st.size()};
$('cu').onclick=()=>{const u=undo[cur];if(!u||!u.length)return;S.a3[cur]=JSON.parse(u.pop());sfx.tap();save();fill()};
$('cx').onclick=()=>{push();S.a3[cur]={f:{},s:[]};sfx.no();save();fill()};
$('cd').onclick=()=>{if(!ob)return;if(mode=='math'){sfx.tap();newSum();ui();return show()}const n=ob.parts.length,c=Object.keys(pic().f).length,q=Math.ceil(n*.6);live=3;sfx.win();EK.cakap(c<q?'hebat':'cantik');if(c<q)return toast(`Warnakan lagi ${q-c} bahagian untuk dapat kredit`);if(!dirty)return toast('Dah siap. Cuba yang lain!');dirty=false;W.burst(new T.Vector3(0,1.6,.4),26,3,.07);setTimeout(()=>W.cur==st&&finish('co',60+c*4,'Dia hidup!',`${ART[cur].n} dah siap dan disimpan.`,()=>{const o=Object.keys(ART).filter(k=>!ART[k].k||S.open.includes(k));cur=o[(o.indexOf(cur)+1)%o.length];ui();show()},'Yang lain'),2300)};
EK.G.co={async enter(){if(mode=='math')newSum();ui();if(await W.open('co',st)){st.size();show()}},leave(){EK.diam();W.close()}};
EK.co={get sum(){return sum},get ob(){return ob},st};
}
