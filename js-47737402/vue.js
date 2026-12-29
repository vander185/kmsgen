// KMS Digitals : les quatre lieux de la boutique. Chaque image est un rendu photo-réaliste découpé par source
// de lumière, posé sur son relief : on peut allumer, avancer et passer d'un lieu à l'autre.
import VUES from'./vues.js';
const mul=(a,b)=>{const r=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[i*4+k]*b[k*4+j];r[i*4+j]=s}return r}; // matrices en lignes
const pt=(M,p,w=1)=>[0,1,2,3].map(i=>M[i*4]*p[0]+M[i*4+1]*p[1]+M[i*4+2]*p[2]+M[i*4+3]*w);
const inv3=m=>{const[a,b,c,d,e,f,g,h,i]=m,A=e*i-f*h,B=f*g-d*i,C=d*h-e*g,D=a*A+b*B+c*C;return[A/D,(c*h-b*i)/D,(b*f-c*e)/D,B/D,(a*i-c*g)/D,(c*d-a*f)/D,C/D,(b*g-a*h)/D,(a*e-b*d)/D]};
// la place d'un point de la boutique dans une image, et sa distance : sert aussi quand la scène est une photo
export const lieuDe=(v,p)=>{const J=VUES[v],c=pt(mul(plat(J.P),plat(J.V)),p);return[(c[0]/c[3]+1)/2,(1-c[1]/c[3])/2,c[3]]},ecranDe=(v,q)=>VUES[v].quads[q],optique=v=>[VUES[v].P[0][0],VUES[v].P[1][1]];
const plat=a=>a.flat(),lerp=(a,b,t)=>a+(b-a)*t,doux=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};

const SOM=`#version 300 es
precision highp float;uniform sampler2D Z;uniform mat4 C,I;uniform vec4 pj;uniform vec2 zz,pas;uniform float kz,im;in vec2 a;out vec2 u;out float vE;
float iz(vec2 p){p=clamp(p,.003,.997);return mix(zz.x,zz.y,textureLod(Z,vec2(p.x*.5,p.y),0.).r*im);}
float fl(vec2 p){p=clamp(p,.003,.997);return mix(zz.x,zz.y,textureLod(Z,vec2(p.x*.5+.5,p.y),0.).r*im);}
void main(){u=a;float i=iz(a),d=1./mix(fl(a),i,kz);vec2 n=vec2(a.x*2.-1.,1.-a.y*2.);
vec4 v=vec4((n.x+pj.y)*d/pj.x,(n.y+pj.w)*d/pj.z,-d,1.);
vE=(abs(iz(a+vec2(pas.x,0))-i)+abs(iz(a-vec2(pas.x,0))-i)+abs(iz(a+vec2(0,pas.y))-i)+abs(iz(a-vec2(0,pas.y))-i))/i;
gl_Position=v*I*C;}`;
const FRA=`#version 300 es
precision highp float;in vec2 u;in float vE;out vec4 o;
uniform sampler2D A,B,D,E,F,G,X,Y;uniform int m;uniform vec3 wa,wb,wc,cY;uniform vec4 L;uniform vec3 R;uniform mat3 HX,HY,HM,HR;uniform vec4 ecr;uniform float al,bord,etir,tps,gn,mir,rf,im;
vec3 dec(vec3 e){e=min(pow(min(e*im,vec3(1.)),vec3(2.2)),vec3(.985));return e/(1.-e);}
vec3 ton(vec3 x){x=max(x,0.)*.72;float l=dot(x,vec3(.2126,.7152,.0722));vec3 y=clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);float k=pow(clamp((l-.55)/2.6,0.,1.),1.2)*.55,z=clamp(l*(2.51*l+.03)/(l*(2.43*l+.59)+.14),0.,1.);y=min(mix(y,x*(z/max(l,1e-4)),.45),1.);return y*(1.-k)+z*k;}
vec3 srgb(vec3 x){return mix(x*12.92,1.055*pow(max(x,1e-5),vec3(1./2.4))-.055,step(.0031308,x));}
float al1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec2 plan(mat3 H){vec3 q=H*vec3(u.x*2.-1.,1.-u.y*2.,1.);return q.xy/q.z;}
vec4 ecran(vec2 s,float fl){vec2 p=abs(s)*vec2(ecr.x,1.),b=vec2(ecr.x,1.)-ecr.y;float d=length(max(p-b,0.))+min(max(p.x-b.x,p.y-b.y),0.)-ecr.y,w=fwidth(d)+1e-4;return vec4(texture(Y,vec2(s.x*.5+.5,.5-s.y*.5)).rgb,(1.-smoothstep(-w,w,d))*step(0.,fl));}
void main(){vec2 h=vec2(u.x,abs(u.y));vec3 c,ma=dec(texture(A,h).rgb);float r=1.;
 vec2 t=plan(HM);vec3 mt=cY;if(mir>0.){vec2 k=smoothstep(vec2(1.45),vec2(.75),abs(t));vec3 lo=textureLod(Y,clamp(vec2(t.x*.5+.5,.5-t.y*.5),.02,.98),mir).rgb;mt=mix(cY,lo*lo,k.x*k.y);}
 if(m==0){vec2 f=plan(HR);float z=abs(f.y+R.y)-R.y,th=atan(abs(f.x),-z)/3.14159;r=smoothstep(th-.02,th+.05,R.x*1.08-.03);
  vec3 q=dec(texture(D,h).rgb);
  c=ma*wa+dec(texture(B,h).rgb)*wb*r+dec(texture(G,h).rgb)*wc+q.r*.25*vec3(1.,.72,.42)*L.x+q.g*.5*mt*L.y;
  c+=(dec(texture(E,h).rgb)*wb*r+dec(texture(F,h).rgb)*wc*1.1)*L.z*vec3(1.,.80,.55);
  vec2 s=plan(HX);if(abs(s.x)<1.&&abs(s.y)<1.){vec3 e=texture(X,vec2(s.x*.5+.5,.5-s.y*.5)).rgb;float a=L.w*1.12-.06,on=smoothstep(e.b-.03,e.b+.05,a);on*=mix(step(.42,al1(vec2(floor(e.b*40.),floor(tps*22.)))),1.,smoothstep(e.b+.02,e.b+.16,a));
   float bd=smoothstep(1.,.8,abs(s.y))*smoothstep(1.,.94,abs(s.x));c=mix(c,vec3(.030,.026,.022)+ma*wa*.5,e.r*(1.-on)*.85);c+=on*bd*pow(e.g,1.25)*vec3(1.,.56,.22)*(.55+5.*q.r)*1.15;c=mix(c,vec3(3.4,2.75,1.85),e.r*on);}
 }else{c=ma*wa+dec(texture(B,h).rgb)*.5*mt*L.y+dec(texture(E,h).rgb)*wa*L.z*vec3(1.,.84,.62);}
 vec3 g=srgb(ton(c*gn));
 vec4 e=ecran(plan(HY),1.);if(e.a>0.){vec3 refl=srgb(ton(ma*wa*rf*gn));g=mix(g,(e.rgb*ecr.z*(1.-refl*.6)+refl*.9)*pow(gn,.6),e.a*ecr.w);}
 g+=(al1(gl_FragCoord.xy+fract(tps)*61.)-.5)*.020;
 vec2 b=smoothstep(vec2(0.),vec2(.10),u)*smoothstep(vec2(0.),vec2(.10),1.-u);float f=mix(1.,b.x*b.y*(1.-etir*smoothstep(.10,.32,vE)),bord);
 o=vec4(g,1.)*al*f;}`;

// passages où la caméra traverse vraiment le lieu
const CHEMIN={s0s1:1},LIEUXO=['s0','s1','s2','s3'];
export const FOYER={s0:7.4,s1:2.15,s2:.39,s3:4.6},AMPLI={s0:.11,s1:.040,s2:.0045,s3:.07},ELAN={s0:1.2,s1:.42,s2:.07,s3:.8};
export function creeVue(cv,racine=''){
 // sans carte graphique, tout serait calculé par le processeur : la page saccaderait. On rend alors la main, et le site montre ses photos fixes (?avec3d force la scène, pour nos essais)
 const force=/[?&]avec3d/.test(location.search),gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!force});if(!gl)return null;
 if(!force){const i=gl.getExtension('WEBGL_debug_renderer_info');if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(gl.getParameter(i?i.UNMASKED_RENDERER_WEBGL:gl.RENDERER))){gl.getExtension('WEBGL_lose_context')?.loseContext();return null}}
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,SOM));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FRA));gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const U={};for(let i=0,n=gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(pr,i);U[a.name]=gl.getUniformLocation(pr,a.name)}
 const NOMS=['A','B','D','E','F','G','X','Y','Z'];NOMS.forEach((n,i)=>U[n]&&gl.uniform1i(U[n],i));
 // une grille pour les images hautes, une pour les larges ; chacune se prolonge au-dessus de la photo, en miroir, pour que la scène puisse descendre sous le menu
 const grille=(gx,gy)=>{const h=Math.ceil(gy*.12),n=gy+h,S=new Float32Array((gx+1)*(n+1)*2),T=new Uint16Array(gx*n*6);for(let j=0,k=0;j<=n;j++)for(let i=0;i<=gx;i++){S[k++]=i/gx;S[k++]=(j-h)/gy}for(let j=0,k=0;j<n;j++)for(let i=0;i<gx;i++){const a=j*(gx+1)+i;T.set([a,a+gx+1,a+1,a+1,a+gx+1,a+gx+2],k);k+=6}
  const o=gl.createVertexArray();gl.bindVertexArray(o);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,S,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,T,gl.STATIC_DRAW);return{o,n:T.length,gx,gy}};
 const GR={p:grille(110,190),l:grille(210,132)};
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);const an=gl.getExtension('EXT_texture_filter_anisotropic');
 const tex=(o,mip)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(mip&&an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);if(o){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,o);if(mip)gl.generateMipmap(gl.TEXTURE_2D)}else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));return t};
 const noir=tex(null),vives={enseigne:tex(null,1),borne:tex(null,1),tel:tex(null,1),pub:tex(null,1)},LIEUX={};
 // lues comme des fichiers : dans une balise d'image, le mode sombre forcé de Samsung Internet les assombrit avant même qu'elles arrivent dans la scène
 const NUES={premultiplyAlpha:'none',colorSpaceConversion:'none'},lis=async f=>{const u=racine+'img/v/'+f+'.webp';if(self.createImageBitmap)try{const r=await fetch(u);if(r.ok)return await createImageBitmap(await r.blob(),NUES)}catch{}const i=new Image;i.decoding='async';i.src=u;await i.decode();if(self.createImageBitmap)try{return await createImageBitmap(i,NUES)}catch{}return i};
 const couches={s0:{A:'a',B:'b',G:'c',D:'d',E:'e',F:'f',Z:'z'},s1:{A:'a',B:'b',E:'e',Z:'z'}};couches.s2=couches.s3=couches.s1;
 const QY={s0:'borne',s1:'borne',s2:'tel',s3:'pub'};
 // prépare un lieu : textures, matrices, repères des écrans
 const repere=v=>LIEUX[v]||=(()=>{const J=VUES[v],P=plat(J.P),V=plat(J.V),PV=mul(P,V),L={J,P,V,PV,t:{},pret:0};const R=V;L.pos=[0,1,2].map(i=>-(R[i]*V[3]+R[4+i]*V[7]+R[8+i]*V[11]));
  const hom=(c,a,b)=>{const p=pt(PV,c),x=pt(PV,a,0),y=pt(PV,b,0);const h=inv3([x[0],y[0],p[0],x[1],y[1],p[1],x[3],y[3],p[3]]);return new Float32Array([h[0],h[3],h[6],h[1],h[4],h[7],h[2],h[5],h[8]])};
  const s=v.slice(0,2),q=J.quads[QY[s]],e=J.quads.enseigne,z0=s==='s2'?1.068:0,mi=(p,w)=>[p[0],p[1],w?2*z0-p[2]:-p[2]];L.HX=hom(e.c,e.u,e.v);L.HY=hom(q.c,q.u,q.v);L.HM=hom(mi(q.c,1),mi(q.u),mi(q.v));L.HR=hom([0,0,J.anneau.z],[1,0,0],[0,0,1]);
  const lg=p=>Math.hypot(...p);L.asp=lg(q.u)/lg(q.v);L.uv=p=>{const c=pt(PV,p);return[(c[0]/c[3]+1)/2,(1-c[1]/c[3])/2]};
return L})();
 const charge=v=>{const L=repere(v);L.promesse||=Promise.all(Object.entries(couches[v.slice(0,2)]).map(async([k,f])=>[k,await lis(v+'-'+f)])).then(l=>{for(const[k,i]of l){L.t[k]=tex(i,v.endsWith('l')&&k!=='Z'&&k!=='E'&&k!=='F');i.close?.()}L.pret=1;return L});return L};
 const met=(n,t)=>{gl.activeTexture(gl.TEXTURE0+NOMS.indexOf(n));gl.bindTexture(gl.TEXTURE_2D,t||noir)};
 // image d'un écran vivant
 const pose=(n,c)=>{gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,vives[n]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D)};
 const cadreM=(L,k)=>{const P=L.P.slice();for(let j=0;j<4;j++){P[j]=k.sx*P[j]+k.ox*P[12+j];P[4+j]=k.sy*P[4+j]+k.oy*P[12+j]}return P};
 const dessine=(v,Pc,Vc,E,al,bord)=>{const g=GR[v[2]];gl.bindVertexArray(g.o);const L=LIEUX[v],J=L.J,s=v.slice(0,2),k=E.lum;for(const n of['A','B','D','E','F','G','Z'])met(n,L.t[n]);met('X',vives.enseigne);met('Y',vives[QY[s]]);
  const C=mul(Pc,Vc),I=new Float32Array(16),V=L.V;for(let i=0;i<3;i++){for(let j=0;j<3;j++)I[i*4+j]=V[j*4+i];I[i*4+3]=L.pos[i]}I[15]=1;
  gl.uniformMatrix4fv(U.C,false,C);gl.uniformMatrix4fv(U.I,false,I);gl.uniform4f(U.pj,L.P[0],L.P[2],L.P[5],L.P[6]);gl.uniform2f(U.zz,...J.z);gl.uniform2f(U.pas,1/g.gx,1/g.gy);
  gl.uniform1i(U.m,s==='s0'?0:1);const w=s==='s0'?2.9*k.ciel/J.kc:k.salle??1;gl.uniform3f(U.wa,...(s==='s0'?[w*.85,w,w*.98]:[w,w,w]));gl.uniform3f(U.wb,k.anneau,k.anneau,k.anneau);gl.uniform3f(U.wc,k.dedans,k.dedans,k.dedans);
  gl.uniform4f(U.L,k.ens*.9,k.ecran*({s0:.9,s1:.9,s2:.85,s3:1.5}[s]),{s0:.25,s1:.22,s2:.14,s3:.3}[s],k.ens);gl.uniform3f(U.R,k.tour,J.anneau.z,0);gl.uniform3f(U.cY,...(E.teinte[QY[s]]||[1,1,1]));
  for(const h of['HX','HY','HM','HR'])gl.uniformMatrix3fv(U[h],false,L[h]);gl.uniform4f(U.ecr,L.asp,{s0:.03,s1:.03,s2:.155,s3:.004}[s],{s0:.98,s1:.95,s2:.95,s3:.93}[s],k.ecran);
  gl.uniform1f(U.kz,E.kz??0);gl.uniform1f(U.im,E.im??1);gl.uniform1f(U.al,al);gl.uniform1f(U.bord,bord);gl.uniform1f(U.etir,E.etir??1);gl.uniform1f(U.tps,E.t%100);gl.uniform1f(U.gn,E.gain??1);gl.uniform1f(U.rf,{s0:.12,s1:.15,s2:.40,s3:.06}[s]);gl.uniform1f(U.mir,{s0:5,s1:0,s2:4.2,s3:4.4}[s]);
  gl.clear(gl.DEPTH_BUFFER_BIT);if(al<1||bord>0){gl.colorMask(false,false,false,false);gl.depthFunc(gl.LESS);gl.disable(gl.BLEND);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0);gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}else{gl.disable(gl.BLEND);gl.depthFunc(gl.LEQUAL)}gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0)};
 // caméra d'un lieu, avec un léger déplacement qui garde le sujet en place
 const camera=(v,k,dx,dy,av=0,la=0)=>{const L=LIEUX[v],s=v.slice(0,2),P=cadreM(L,k),V=L.V.slice(),f=FOYER[s],a=AMPLI[s],x=dx*a,y=dy*a*.6;V[3]-=x;V[7]-=y;V[11]+=av;V[3]-=la;for(let j=0;j<2;j++){const q=j?L.P[5]*k.sy*y/f:L.P[0]*k.sx*x/f;P[j*4+2]-=q}return{P,V}};
 return{gl,charge,repere,pose,LIEUX,pret:v=>!!LIEUX[v]?.pret,uv:(v,p)=>repere(v).uv(p),
  // E : {de,vers,m,cadre,lum,teinte,dx,dy,t}
  rendu(E){gl.viewport(0,0,cv.width,cv.height);gl.enable(gl.DEPTH_TEST);gl.clearColor(.018,.026,.055,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const a=E.de,b=E.vers,m=E.m;
   if(!b||m<=0||a===b||!LIEUX[b]?.pret){const c=camera(a,E.cadre[a],E.dx,E.dy);dessine(a,c.P,c.V,E,1,0);return}
   if(!LIEUX[a]?.pret||m>=1){const c=camera(b,E.cadre[b],E.dx,E.dy);dessine(b,c.P,c.V,E,1,0);return}
   const A=LIEUX[a],B=LIEUX[b],sa=a.slice(0,2),sb=b.slice(0,2),e=m*m*(3-2*m);
   // entrer dans la boutique : on approche de la borne à travers l'anneau, et la vue de près grandit par-dessus, calée sur la même borne. Aucune déformation, même si le doigt s'arrête en route
   if(CHEMIN[sa+sb]||CHEMIN[sb+sa]){const f=sa==='s0'?a:b,p=f===a?b:a,t=f===a?m:1-m,g=t*t*(3-2*t),F=LIEUX[f],Q=LIEUX[p],B0=[0,1.41,1.92],B1=[0,1.41,.80],sur=(L,k,q)=>{const[u,v]=L.uv(q);return[(u*2-1)*k.sx+k.ox,(1-v*2)*k.sy+k.oy]},kf=E.cadre[f],kp=E.cadre[p],h0=sur(F,kf,B0),b0=sur(F,kf,B1),h1=sur(Q,kp,B0),b1=sur(Q,kp,B1),r=(h1[1]-b1[1])/(h0[1]-b0[1]),c0=[(h0[0]+b0[0])/2,(h0[1]+b0[1])/2],c1=[(h1[0]+b1[0])/2,(h1[1]+b1[1])/2],c=[lerp(c0[0],c1[0],g),lerp(c0[1],c1[1],g)],
     autour=(k,q,z)=>({sx:k.sx*z,sy:k.sy*z,ox:c[0]+(k.ox-q[0])*z,oy:c[1]+(k.oy-q[1])*z}),n=1-.42*doux(.10,.50,t)*(1-doux(.52,.88,t)),cf=camera(f,autour(kf,c0,r**g),E.dx*(1-g),E.dy*(1-g)),cp=camera(p,autour(kp,c1,r**(g-1)),E.dx*g,E.dy*g),v=doux(.36,.62,t);
     if(t<.97)dessine(f,cf.P,cf.V,{...E,gain:n*(1-.5*v)},1,0);if(v>0)dessine(p,cp.P,cp.V,{...E,gain:n,etir:0},v,1-doux(.86,.97,t))}
   // sinon : la lumière baisse, la caméra glisse, et le lieu suivant s'allume
   else{const c=sb==='s3'?1:sa==='s3'?-1:0,av=LIEUXO.indexOf(sb)>=LIEUXO.indexOf(sa)?1:-1;if(m<.46){const f=doux(0,.7,m),k=camera(a,E.cadre[a],E.dx,E.dy,c?0:av*ELAN[sa]*f,c*ELAN[sa]*.55*f);dessine(a,k.P,k.V,{...E,gain:1-doux(.06,.46,m)},1,0)}
    else{const f=1-doux(.3,1,m),k=camera(b,E.cadre[b],E.dx,E.dy,c?0:-av*ELAN[sb]*.7*f,-c*ELAN[sb]*.45*f);dessine(b,k.P,k.V,{...E,gain:doux(.44,.88,m)},1,0)}}}}}
