'use strict';
// Рельеф. Вся игра считается на плоскости, а высоту terrH(x,z) добавляет вершинный шейдер каждой модели. JS-версия нужна камере и физике. Формулы в JS и GLSL должны совпадать.
const sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const terrH=(x,z)=>{const q=sst(-40,59,z),w=sst(90,328,z),a=lerp(lerp(110,40,q),90,w),b=lerp(lerp(212,290,q),250,w);
 return(-14*sst(a,b,x)                                        // спуск на восток, на Семенка самый крутой
  +7*(1-sst(-250,-70,x))*(1-sst(-190,40,z))                   // проспект поднимается к Госпрому
  -6*sst(90,320,z)*(1-sst(40,200,x))                          // к югу вниз
  +6*(1-sst(-400,-235,z))*(1-sst(60,160,x))                   // Пушкинская на севере в горку
  +1.6*sin(z*.028)*sst(230,300,x))*sst(8,45,hypot(x,z))};     // у нуля ровно: там рисуются салон и спальня
const TERR=`float terrH(vec2 p){float q=smoothstep(-40.,59.,p.y),w=smoothstep(90.,328.,p.y),a=mix(mix(110.,40.,q),90.,w),b=mix(mix(212.,290.,q),250.,w);
 return(-14.*smoothstep(a,b,p.x)+7.*(1.-smoothstep(-250.,-70.,p.x))*(1.-smoothstep(-190.,40.,p.y))-6.*smoothstep(90.,320.,p.y)*(1.-smoothstep(40.,200.,p.x))+6.*(1.-smoothstep(-400.,-235.,p.y))*(1.-smoothstep(60.,160.,p.x))+1.6*sin(p.y*.028)*smoothstep(230.,300.,p.x))*smoothstep(8.,45.,length(p));}
`,MVT=TERR+'vec4 mvT(vec4 q){vec4 w=modelMatrix*q;w.y+=terrH(w.xz);return viewMatrix*w;}\n';
{const C=T3.ShaderChunk,a='mvPosition = modelViewMatrix * mvPosition;';if(!C.project_vertex.includes(a))throw new Error('project_vertex');C.common+='\n#ifndef TERR_\n#define TERR_\n'+TERR+'#endif\n';C.project_vertex=C.project_vertex.replace(a,'/* без viewMatrix: three.js не передаёт её точкам и теням */{vec3 tU=vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y)/dot(modelMatrix[1].xyz,modelMatrix[1].xyz);mvPosition.xyz+=tU*terrH((modelMatrix*mvPosition).xz);}mvPosition=modelViewMatrix*mvPosition;');
 const S=T3.ShaderLib.sprite,b='vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );';if(!S.vertexShader.includes(b))throw new Error('sprite');S.vertexShader=S.vertexShader.replace(b,b+'mvPosition+=viewMatrix*vec4(0.,terrH(modelMatrix[3].xz),0.,0.);')}
/* отсечение невидимого тоже должно знать про высоту */
{const sp=new T3.Sphere();T3.Frustum.prototype.intersectsObject=function(o){const g=o.geometry;if(g.boundingSphere===null)g.computeBoundingSphere();sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);sp.center.y+=terrH(sp.center.x,sp.center.z);sp.radius+=.5+min(12,sp.radius*.12);return this.intersectsSphere(sp)}}
const slopeAt=(x,z,a,r=2)=>(terrH(x+cos(a)*r,z+sin(a)*r)-terrH(x-cos(a)*r,z-sin(a)*r))/(2*r);
let FLT=null;/* пока задано, всё выше y0 стоит ровно, а не наклоняется с улицей */const fltY=(x,y,z)=>FLT&&y>FLT.y0?y+FLT.h-terrH(x,z):y,setF=(x,z,y0=5.6)=>{FLT={h:terrH(x,z),y0}};
/* Дымка: чем дальше, тем хуже видно. fogNear: откуда начинается, fogFar: на скольких метрах воздух съедает около 63% картинки. AIRK < 1: пробивает дымку лучше (знаки, светофоры), AIRADD: свечение просто гаснет. */
{const C=T3.ShaderChunk,a='float fogFactor = smoothstep( fogNear, fogFar, fogDepth );',b='gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );';if(!C.fog_fragment.includes(a)||!C.fog_fragment.includes(b))throw new Error('fog');C.fog_fragment=C.fog_fragment.replace(a,'#ifndef AIRK\n#define AIRK 1.\n#endif\nfloat fogFactor=1.-exp(-max(0.,fogDepth-fogNear)*float(AIRK)/fogFar);').replace(b,'#ifdef AIRADD\ngl_FragColor.rgb*=1.-fogFactor;\n#else\n'+b+'\n#endif')}
const airy=(m,k=.6,add=1)=>{m.fog=true;m.defines={...(m.defines||{}),AIRK:k.toFixed(2),...(add?{AIRADD:1}:{})};m.needsUpdate=true;return m};
