/* gaya visual kongsi: ACES, cahaya tepi, AO tiruan, air, bulu, sinar dan glow. Semuanya satu laluan lukis sahaja, tiada post-processing */
EK.gaya=(()=>{
let T;const U={t:{value:0}},kesan=[],G={low:0,U};
const rep=(k,a,b)=>{const s=T.ShaderChunk[k];if(!s.includes(a)){console.warn('gaya: tak jumpa',k,a.slice(0,30));return}T.ShaderChunk[k]=s.replace(a,b)};
/* dipanggil sekali sebelum bahan pertama dibina */
G.pasang=t=>{T=t;
/* ACES filmic + color grading: bayang sejuk, cahaya hangat, warna kekal ceria */
rep('tonemapping_pars_fragment','vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 CustomToneMapping(vec3 c){c*=toneMappingExposure*.93;
#define ACES(x) clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.)
float p=max(max(c.r,max(c.g,c.b)),1e-4);c=mix(c*(ACES(p)/p),ACES(c),.22);float l=dot(c,vec3(.2126,.7152,.0722));
c=mix(vec3(l),c,1.1);c*=mix(.72,1.,smoothstep(0.,.22,l));c*=mix(vec3(.96,.985,1.05),vec3(1.025,1.005,.975),smoothstep(.04,.6,l));return clamp(c,0.,1.);}`);
/* AO tiruan dari arah normal, fresnel rim, dan tembus cahaya hangat (SSS tiruan) */
T.ShaderChunk.lights_fragment_end+=`
#if defined(STANDARD) && !defined(AIR)
{vec3 gU=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float gY=dot(geometryNormal,gU);float gF=1.-saturate(dot(geometryNormal,geometryViewDir));gF*=gF*gF;
float gT=1.-smoothstep(.86,.98,gY);
reflectedLight.indirectDiffuse*=mix(.66,1.05,smoothstep(-1.,.35,gY));
reflectedLight.directDiffuse+=(diffuseColor.rgb*vec3(1.1,.82,.68)*.5+vec3(.05,.06,.075))*gF*gT*smoothstep(-.6,.7,gY);}
#endif`;
/* tepi bayang lebih lembut */
const sm=T.ShaderChunk.shadowmap_pars_fragment,i=sm.indexOf('defined( SHADOWMAP_TYPE_PCF_SOFT )');if(i>0)T.ShaderChunk.shadowmap_pars_fragment=sm.slice(0,i)+sm.slice(i).replace('vec2 texelSize = vec2( 1.0 ) / shadowMapSize;','vec2 texelSize = vec2( 1.35 ) / shadowMapSize;')
/* empat sudut dulu: kalau semua terang atau semua gelap, tak perlu 16 bacaan. Tepi bayang kekal lembut */
.replace('shadow = (',`float k4=(texture2DCompare(shadowMap,uv+vec2(-dx,-dy),shadowCoord.z)+texture2DCompare(shadowMap,uv+vec2(2.*dx,-dy),shadowCoord.z)+texture2DCompare(shadowMap,uv+vec2(-dx,2.*dy),shadowCoord.z)+texture2DCompare(shadowMap,uv+vec2(2.*dx,2.*dy),shadowCoord.z))*.25;if(k4==0.||k4==1.)shadow=k4;else shadow = (`)};
/* telefon: clearcoat dan sheen ialah dua lapis cahaya tambahan pada setiap piksel. Bahan biasa yang lebih licin nampak hampir sama */
G.ringan=T=>{const B=T.MeshStandardMaterial;T.MeshPhysicalMaterial=class extends B{constructor(o={}){const{clearcoat:c=0,clearcoatRoughness,clearcoatMap,clearcoatNormalMap,sheen,sheenColor,sheenRoughness,transmission,thickness,ior,reflectivity,specularIntensity,specularColor,iridescence,...r}=o;super(r);if(c>.2){this.roughness=Math.min(this.roughness,this.roughness*(1-.5*c)+.05)}}}};
G.tick=dt=>{U.t.value=(U.t.value+dt)%2000};
/* phone perlahan: buang kesan tambahan */
const daftar=o=>{o.userData.gy=1;if(G.low)o.visible=false;kesan.push(new WeakRef(o));return o};
G.rendah=()=>{G.low=1;kesan.forEach(r=>{const o=r.deref();if(o)o.visible=false})};
/* air: ombak, dua lapis normal, kaustik, pantulan langit ikut sudut */
G.air=({c='#1690d8',c2='#4fd0f5',langit='#d8f4ff',s=1,ombak=.05,op=1,ka=.5}={})=>{const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:.16,metalness:0,transparent:op<1,opacity:op,depthWrite:op==1,envMapIntensity:.7});m.defines={STANDARD:'',AIR:''};const u={uT:U.t,uN:{value:EK.w3.R.nz},uW:{value:EK.w3.R.wn},uA:{value:new T.Color(c)},uB:{value:new T.Color(c2)},uL:{value:new T.Color(langit)},uS:{value:new T.Vector3(s,ombak,ka)}};
m.onBeforeCompile=q=>{Object.assign(q.uniforms,u);q.vertexShader='varying vec3 vW;uniform float uT;uniform vec3 uS;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vW=(modelMatrix*vec4(transformed,1.)).xyz;transformed+=normal*uS.y*(sin(vW.x*1.1*uS.x+uT*1.8)+cos(vW.z*1.3*uS.x+uT*1.4));`);
q.fragmentShader='varying vec3 vW;uniform float uT;uniform vec3 uS,uA,uB,uL;uniform sampler2D uN,uW;vec2 aN;\n'+q.fragmentShader.replace('#include <map_fragment>',`
vec2 aq=vW.xz*uS.x;float ad=1./(1.+length(vViewPosition)*.03);
aN=texture2D(uW,aq*.085+vec2(uT*.014,uT*.009)).xy+texture2D(uW,aq*.052-vec2(uT*.010,-uT*.012)).xy-1.;
float n1=texture2D(uN,aq*.055+aN*.03+uT*.006).b,n2=texture2D(uN,aq*.047-aN*.03-uT*.007+.37).b;
float ca=1.-min(1.,abs(n1-n2)*7.);ca*=ca*ca;
diffuseColor.rgb=mix(uA,uB,smoothstep(.3,.72,n1*.6+n2*.4))+vec3(.75,.95,1.)*ca*uS.z*ad*.8;`)
.replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(normalize(vec3(aN.x*.9*ad,1.,aN.y*.9*ad)),0.)).xyz);')
.replace('#include <emissivemap_fragment>','{float f=1.-saturate(dot(normal,normalize(vViewPosition)));f*=f;totalEmissiveRadiance+=uL*f*f*.55;}')};m.customProgramCacheKey=()=>'air';return m};
/* daun dan rumput bergoyang */
G.angin=(m,k=.06)=>{const a={value:k};m.onBeforeCompile=q=>{q.uniforms.uT=U.t;q.uniforms.uG=a;q.vertexShader='uniform float uT,uG;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
{float g=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.5,h=max(0.,position.y+.21);transformed.x+=sin(uT*1.9+g)*uG*h;transformed.z+=cos(uT*1.5+g)*uG*.6*h;}
#endif`)};m.customProgramCacheKey=()=>'angin';return m};
/* noise displacement sekali masa bina: gumpalan daun atau batu */
G.gumpal=(g,k=.16,f=3.1)=>{const p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*f+1.3)*Math.cos(v.y*f*1.1)+Math.sin(v.z*f*1.2+v.y*f)*.6+Math.sin((v.x+v.z)*f*2.1)*.35;v.multiplyScalar(1+n*k*.5);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
/* bulu: beberapa lapis dalam satu draw call */
G.bulu=(o,{n=5,l=.07,s=5}={})=>{const m=new T.MeshStandardMaterial({color:o.material.color,roughness:.95,envMapIntensity:.8}),q=new T.InstancedMesh(o.geometry,m,n),I=new T.Matrix4();for(let i=0;i<n;i++)q.setMatrixAt(i,I);
m.onBeforeCompile=h=>{Object.assign(h.uniforms,{uN:{value:EK.w3.R.nz},uF:{value:new T.Vector3(n,l,s)}});h.vertexShader='varying float vL;varying vec2 vF;uniform vec3 uF;\n'+h.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vL=(float(gl_InstanceID)+1.)/uF.x;vF=uv*vec2(2.,1.)*uF.z;transformed+=normal*vL*uF.y;transformed.y-=vL*vL*uF.y*.55;`);
h.fragmentShader='varying float vL;varying vec2 vF;uniform sampler2D uN;\n'+h.fragmentShader.replace('#include <map_fragment>','float fn=texture2D(uN,vF*.22).r;if(fn<.34+vL*.3)discard;diffuseColor.rgb*=mix(.84,1.12,vL);')};m.customProgramCacheKey=()=>'bulu';
q.raycast=()=>{};q.castShadow=false;q.receiveShadow=true;o.add(q);return daftar(q)};
/* glow: cakera aditif di belakang benda bercahaya */
let gt;G.glow=(c='#ffd76a',r=1,op=.7)=>{if(!gt){const e=document.createElement('canvas');e.width=e.height=128;const x=e.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.5)');g.addColorStop(.6,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);gt=new T.CanvasTexture(e)}const o=new T.Sprite(new T.SpriteMaterial({map:gt,color:c,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false}));o.scale.setScalar(r*2);o.raycast=()=>{};return daftar(o)};
/* sinar cahaya tiruan: helaian bergradien */
let st;G.sinar=(n=3,{c='#fff3c4',w=1.6,h=9,op=.13}={})=>{if(!st){const e=document.createElement('canvas');e.width=64;e.height=128;const x=e.getContext('2d'),I=x.createImageData(64,128);for(let j=0;j<128;j++)for(let i=0;i<64;i++){const k=(j*64+i)*4,a=Math.sin(i/63*Math.PI)**2*Math.sin(Math.min(1,j/40)*1.57)*(1-j/127)**.8;I.data[k]=I.data[k+1]=I.data[k+2]=255;I.data[k+3]=a*255}x.putImageData(I,0,0);st=new T.CanvasTexture(e)}const g=new T.Group();for(let i=0;i<n;i++){const o=new T.Mesh(new T.PlaneGeometry(w*(1+i%2*.7),h),new T.MeshBasicMaterial({map:st,color:c,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,fog:false,side:T.DoubleSide}));o.position.set((i-(n-1)/2)*w*1.9,0,-i*.4);o.rotation.z=-.42;o.raycast=()=>{};o.renderOrder=4;g.add(o)}g.tick=t=>g.children.forEach((o,i)=>o.material.opacity=op*(.72+.28*Math.sin(t*.7+i*2)));return daftar(g)};
return G})();
