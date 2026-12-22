'use strict';
// Ночной свет: фонари, витрины, ёлка и фары считаются прямо в шейдере для каждой точки улицы.
/* яркость уличного света: фонари, витрины, окна, гирлянды. 1 = как было до 22 декабря, меньше = темнее. Фары, знаки и светофоры не трогает */const DIM=.22;
const LU={lampT:{value:null},shopT:{value:null},hp:{value:new T3.Vector3()},hd:{value:new T3.Vector3(0,0,-1)},hI:{value:0},lampOn:{value:1},shopOn:{value:1},amb:{value:1},fxP:{value:new T3.Vector3()},fxC:{value:new T3.Vector3()}};
{const d=new Uint8Array(64*16*4);lampMask.forEach(([i,s,S])=>{d[((S*2+(s>0?1:0))*64+i)*4]=255});LU.lampT.value=new T3.DataTexture(d,64,16,T3.RGBAFormat);LU.lampT.value.needsUpdate=true;
 const q=new Uint8Array(512*8*4);for(const[z,s,l,S]of shopRuns)for(let k=0;k<512;k++){const Z=500-(k+.5)/512*1140,e=clamp((l/2+1-abs(Z-z))/2,0,1);const o=(S*512+k)*4+(s>0?1:0);q[o]=max(q[o],e*255)}const t=LU.shopT.value=new T3.DataTexture(q,512,8,T3.RGBAFormat);t.minFilter=t.magFilter=T3.NearestFilter;t.needsUpdate=true}
/* x, y, z, радиус и цвет (яркость) */
const SPOTS=[[-21,7,2,30,1,.62,.36],[-215,9,-25,38,.75,.95,1.25],[-196,16,-135,48,1.3,.8,.9],[-262,5,18,24,.8,1,1.2],[-236,15,174,64,4.2,4.4,4.8],[290,6,-80,30,1.3,.9,.5],[-316,7,-77,40,1.5,.9,.5],[-318,5,226,40,1.4,.7,.35]];
LU.spP={value:SPOTS.map(a=>new T3.Vector4(...a.slice(0,4)))};LU.spC={value:SPOTS.map(a=>new T3.Vector3(...a.slice(4)))};
const NU={...LU};
const NIGHT=`uniform sampler2D lampT,shopT;uniform vec3 hp,hd,fxP,fxC;uniform vec4 spP[8];uniform vec3 spC[8];uniform float hI,lampOn,shopOn,amb;varying vec3 vW,vWN;
/* свет одной улицы; w и n уже в её координатах, row: номер улицы */
vec3 lane(vec3 w,vec3 n,float f,float row,float W){vec3 L=vec3(0.);if(abs(w.x)>42.+W)return L;
 for(int a=0;a<2;a++){float s=a==0?-1.:1.,z0=495.+(a==0?0.:11.),i0=floor((z0-w.z)/23.);for(int k=0;k<2;k++){float j=i0+float(k),on=texture2D(lampT,vec2((j+.5)/64.,(row*2.+(a==0?.5:1.5))/16.)).r;vec3 d=vec3(s*(5.25+W),5.45,z0-23.*j)-w;float r=dot(d,d);d*=inversesqrt(r);L+=vec3(1.,.60,.26)*on*lampOn*smoothstep(.18,.85,d.y)*mix(.12+.88*max(dot(n,d),0.),1.,f)*1500./((r+8.)*(r+8.));}
  float x=s*w.x-W;vec4 S=texture2D(shopT,vec2((500.-w.z)/1140.,(row+.5)/8.));float sh=a==0?S.r:S.g;L+=vec3(1.,.55,.22)*sh*shopOn*.95*exp(-max(0.,10.5-x)/2.)*exp(-max(0.,w.y-1.6)/1.5)*step(x,13.)*mix(.2+.8*max(dot(n,normalize(vec3(s,.7,0.))),0.),1.,f);}
 return L;}
vec3 night(vec3 w,vec3 n,float f){float c0=w.x<-150.?4.:w.x<150.?0.:2.,x0=w.x<-150.?-300.:w.x<150.?0.:300.;vec3 L=lane(vec3(w.x-x0,w.yz),n,f,c0,w.x<-150.?3.8:0.);
 if(abs(w.x)<326.){float r0=w.z<-75.5?5.:w.z<193.5?1.:3.,z0=w.z<-75.5?-210.:w.z<193.5?59.:328.;L+=lane(vec3(z0-w.z,w.y,w.x),vec3(-n.z,n.y,n.x),f,r0,0.);}
 /* отдельные источники: ёлка, каток, колесо, стадион, музей, опера, ярмарка... */
 for(int i=0;i<8;i++){vec3 t=spP[i].xyz-w;float r=dot(t,t),R=spP[i].w;if(r<R*R)L+=spC[i]*lampOn*60./(r+50.)*mix(.2+.8*max(dot(n,t*inversesqrt(r)),0.),1.,f)*smoothstep(R,R*.25,sqrt(r));}
 vec3 h=w-hp;float d=length(h);h/=d;float c=dot(h,hd);L+=vec3(1.,.86,.62)*hI*(smoothstep(.80,.985,c)*.75+smoothstep(.955,.995,c)*.9)*mix(.4+.6*max(dot(n,-h),0.),1.,f)*150./(d*d+110.)*smoothstep(.0,1.5,d);
 vec3 q=fxP-w;float qr=dot(q,q);L+=fxC*(30./(qr+22.))*mix(.25+.75*max(dot(n,q*inversesqrt(qr+.01)),0.),1.,f);
 return L;}
`;
function lit(m){if(!m||m.userData.lit||!(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial))return;m.userData.lit=1;m.onBeforeCompile=s=>{Object.assign(s.uniforms,NU);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vWN;').replace('#include <project_vertex>','#include <project_vertex>\nvec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;\n#endif\nvW=(modelMatrix*wq).xyz;vWN=mat3(modelMatrix)*wn;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NIGHT).replace('#include <envmap_fragment>','outgoingLight+=diffuseColor.rgb*night(vW,normalize(vWN),0.);\n#include <envmap_fragment>')
 // в этой версии three.js у стандартного материала нет envmap_fragment
 ;if(m.isMeshStandardMaterial)s.fragmentShader=s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','outgoingLight+=diffuseColor.rgb*night(vW,normalize(vWN),0.);gl_FragColor = vec4( outgoingLight, diffuseColor.a );')};m.needsUpdate=true}
const litAll=()=>sc.traverse(o=>{for(const m of[].concat(o.material||[]))lit(m)});
snow.material.onBeforeCompile=s=>{SNOWV(s);Object.assign(s.uniforms,NU);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vWN;').replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;vWN=vec3(0.);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NIGHT).replace('outgoingLight = diffuseColor.rgb;','outgoingLight = diffuseColor.rgb*(vec3(.13,.16,.25)*(.6+.4*amb)+night(vW,vec3(0.),1.)*3.2);')};
/* видимые столбы света: мягкие конусы, яркие у источника */
const coneM=(c,k)=>new T3.ShaderMaterial({uniforms:{c:{value:COL(c).multiplyScalar(k)}},transparent:true,depthWrite:false,blending:T3.AdditiveBlending,vertexShader:MVT+'varying vec3 N,V;varying float h,D;void main(){vec4 p=mvT(vec4(position,1.));N=normalize(normalMatrix*normal);V=normalize(-p.xyz);h=uv.y;D=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;varying vec3 N,V;varying float h,D;void main(){float a=pow(abs(dot(normalize(N),normalize(V))),2.2)*pow(h,1.7)*smoothstep(1.,6.,D)*exp(-D/75.)*(1.-smoothstep(60.,170.,D));gl_FragColor=vec4(c*a,1.);gl_FragColor=linearToOutputTexel(gl_FragColor);}'});
{const g=new T3.CylinderGeometry(.16,2.9,5.3,28,1,true),I=new T3.InstancedMesh(g,null,lamps.length);I.material=coneM(0xffb060,.34);LU.cone=I.material;LU.coneC=I.material.uniforms.c.value.clone();I.material.vertexShader=I.material.vertexShader.replace('vec4(position,1.)','instanceMatrix*vec4(position,1.)');const o=new T3.Object3D();lamps.forEach(([,,x,z],i)=>{o.position.set(x,2.8,z);o.updateMatrix();I.setMatrixAt(i,o.matrix)});I.frustumCulled=false;I.renderOrder=4;sc.add(I)}
const beamG=new T3.CylinderGeometry(.13,1.25,9,20,1,true);beamG.translate(0,-4.5,0);beamG.rotateZ(PI/2);const BEAMV=coneM(0xffe0a8,.20);
const addBeams=(g,x=2.1)=>{for(const z of[-.62,.62]){const b=mesh(beamG,BEAMV,g,x,.72,z);b.rotation.z=-.03;b.renderOrder=4}};

/* смена дня: d = дневной свет 0..1, off = отключили электричество */
{const A=sc.userData.sky.geometry.attributes,P=A.position,C=A.color,N0=C.array.slice(),B0=COL(0x7f8fb4),T0=COL(0x4a5f96),q=new T3.Color(),F0=new T3.Color(0x283046),F1=new T3.Color(0x616d8a),HZ=new T3.Color();let ld=-1,pw=1;
 LU.set=(d,off,dt)=>{pw=lerp(pw,off?0:1,min(1,5*dt));LU.lampOn.value=DIM*pw*(1-.55*d);LU.shopOn.value=DIM*(.35+.65*pw)*(1-.5*d);LU.amb.value=1+d*7;bulbU.pw.value=sqrt(DIM)*pw*(1-.35*d);decals.m.color.setScalar(DIM*pw*(1-.4*d));LU.cone.uniforms.c.value.copy(LU.coneC).multiplyScalar(DIM*pw*(1-.8*d));M_WALL.emissiveIntensity=sqrt(DIM)*.95*(.12+.88*pw)*(1-.25*d);M_SHOP.emissiveIntensity=sqrt(DIM)*1.05*(.35+.65*pw);
  if(abs(d-ld)>.004){ld=d;hemiW.intensity=.06*DIM+d*.6;moon.intensity=.045*DIM+d*.2;sc.fog.color.copy(F0).lerp(F1,d*2.2);HZ.copy(sc.fog.color).convertSRGBToLinear();for(let i=0;i<P.count;i++){const y=clamp(P.getY(i)/380*1.6,0,1);q.copy(B0).lerp(T0,y);const h=.30+.70*Math.exp(-max(0,P.getY(i))/70);C.setXYZ(i,lerp(lerp(N0[i*3],q.r,d*.8),HZ.r,h),lerp(lerp(N0[i*3+1],q.g,d*.8),HZ.g,h),lerp(lerp(N0[i*3+2],q.b,d*.8),HZ.b,h))}C.needsUpdate=true}}}
