// KMS Digitals : les images vivantes posées sur l'enseigne, la borne, le téléphone et l'écran publicitaire.
import{etat,tr,eur,rtl,genre,photo}from'./donnees.js';
const T='"Red Hat Display",Alexandria,system-ui,sans-serif',S='"Tenor Sans",Alexandria,serif',ENCRE='#16181F',GRIS='#6B6F7B',PALE='#F4F1EB';
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,l,h,r){const[a,b,c,d]=Array.isArray(r)?r:[r,r,r,r];this.moveTo(x+a,y);this.arcTo(x+l,y,x+l,y+h,b);this.arcTo(x+l,y+h,x,y+h,c);this.arcTo(x,y+h,x,y,d);this.arcTo(x,y,x+l,y,a);this.closePath()};
export const toile=(l,h)=>{const c=document.createElement('canvas');c.width=l;c.height=h;const x=c.getContext('2d');x.textBaseline='alphabetic';return x};
const cache={};
export const charge=k=>cache[k]||=new Promise(r=>{const i=new Image;i.onload=()=>{i.pret=1;r(i)};i.onerror=()=>r(null);i.src=photo(k);cache[k+'_']=i});
const im=k=>{charge(k);const i=cache[k+'_'];return i.pret?i:null};
const place=(x,k,cx,cy,t,r=0)=>{const i=im(k);if(!i)return;x.save();x.translate(cx,cy);x.rotate(r);x.drawImage(i,-t/2,-t/2,t,t);x.restore()};
const rr=(x,a,b,l,h,r)=>{x.beginPath();x.roundRect(a,b,l,h,r)};
const B=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
const ressort=t=>t<=0?0:t>=1?1:1-Math.cos(t*4.5)*Math.exp(-t*5.5);
// texte ajusté à une largeur
function mot(x,t,cx,y,o){const{l=1e9,c=ENCRE,p=600,q=T,a='center',e=0}=o;let s=o.s;x.font=`${p} ${s}px ${q}`;x.letterSpacing=rtl()||q===T&&!e?'0px':e*s+'px';const w=x.measureText(t).width;if(w>l){s*=l/w;x.font=`${p} ${s}px ${q}`;x.letterSpacing=rtl()?'0px':e*s+'px'}x.textAlign=a;x.fillStyle=c;x.direction=rtl()?'rtl':'ltr';x.fillText(t,cx,y);x.letterSpacing='0px';return s}
// coupe un texte en lignes équilibrées
function lignes(x,t,l,s,p,max=3){x.font=`${p} ${s}px ${T}`;const m=t.replace(/ \+ /g,'\u00a0+ ').split(' ');let meilleur=null;const essai=(i,L)=>{if(i===m.length){const w=Math.max(...L.map(z=>x.measureText(z).width));if(!meilleur||w<meilleur.w-1)meilleur={w,L};return}if(L.length<max)essai(i+1,[...L,m[i]]);if(L.length)essai(i+1,[...L.slice(0,-1),L[L.length-1]+' '+m[i]])};if(m.length>7){let L=[''];for(const w of m)x.measureText(L[L.length-1]+' '+w).width>l&&L[L.length-1]?L.push(w):L[L.length-1]=(L[L.length-1]+' '+w).trim();return L}for(let n=1;n<=max;n++){meilleur=null;const g=max;max=n;essai(0,[]);max=g;if(meilleur&&meilleur.w<=l)break}return meilleur.L}
function titre(x,t,cx,y,o){const{l,s:s0,p=800,c,i:i0=.95,a='center',max=3,anc='haut'}=o,i=rtl()?Math.max(1.14,i0):i0,s=rtl()?s0*.86:s0;let L=lignes(x,t,l,s,p,max),z=s;const w=Math.max(...L.map(u=>x.measureText(u).width));if(w>l)z=s*l/w;const h=z*i*L.length;let v=anc==='bas'?y-h+z*.80:anc==='mil'?y-h/2+z*.80:y+z*.80;for(const u of L){mot(x,u,cx,v,{s:z,p,c,a,e:-.02});v+=z*i}return h}
const melange=(a,b,t)=>{const h=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),p=h(a),q=h(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const nom=()=>etat.nom;

// ---------- L'enseigne : cœur des lettres (rouge), halo (vert), rang de la lettre (bleu) ----------
export function enseigne(x,texte){const{width:l,height:h}=x.canvas,ar=/[\u0590-\u08ff]/.test(texte),t=ar?texte:texte.toLocaleUpperCase(etat.langue),L=ar?[t]:[...t],n=L.length,e=ar?0:.13;
 x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,l,h);x.textAlign='left';x.direction='ltr';
 // position de chaque lettre : on garde l'approche naturelle et on ajoute l'espacement nous-mêmes
 let s=h*.50;const police=()=>x.font=`${ar?500:400} ${s}px ${S}`,places=()=>{const P=[];let p='';for(let i=0;i<n;i++){P.push(x.measureText(p).width+i*e*s);p+=L[i]}P.push(x.measureText(p).width+(n-1)*e*s);return P};police();let P=places();if(P[n]>l*.90){s*=l*.90/P[n];police();P=places()}
 const x0=(l-P[n])/2,y=h/2+s*(ar?.30:.36);
 // rang des lettres : bandes de bleu croissant, pour les allumer une à une
 if(n<2){x.fillStyle='#000080';x.fillRect(0,0,l,h)}else L.forEach((c,i)=>{const a=i?x0+P[i]-e*s/2:0;x.fillStyle=`rgb(0,0,${Math.round(255*(i+.5)/n)})`;x.fillRect(a,0,(i===n-1?l:x0+P[i+1]-e*s/2)-a+1,h)});
 const ecris=(d=0)=>{L.forEach((c,i)=>x.fillText(c,x0+P[i]-d,y))};x.globalCompositeOperation='lighter';
 // halo : ombres portées seules, les lettres sont dessinées hors du cadre
 x.shadowOffsetX=l*2;x.fillStyle='#000';for(const[f,o]of[[.030,.55],[.085,.55],[.19,.5]]){x.shadowBlur=2*f*h;x.shadowColor=`rgba(0,255,0,${o})`;ecris(l*2)}
 x.shadowColor='transparent';x.shadowBlur=x.shadowOffsetX=0;x.fillStyle='#ff0000';ecris();x.globalCompositeOperation='source-over';return s/h}

// ---------- La borne ----------
const plats=()=>genre().plats;
export function borne(x,t,o={}){const{width:l,height:h}=x.canvas,k=l/720,m=etat.couleur;x.save();x.scale(k,k);const L=720,H=1280,P=plats(),u=genre().une;t%=15;
 const phase=o.accueil?0:t<2.6?0:t<8.6?1:t<11.2?2:3;
 if(phase===0||t<3.1&&!o.accueil){veille(x,t,m,u,P)}
 if(phase>=1){const e=B(2.6,3.15,t);x.save();x.translate(0,(1-e)*H);carte(x,t,m,u,P);x.restore()}
 if(phase>=2){const e=B(8.6,9.1,t);x.fillStyle=`rgba(12,14,22,${.62*e})`;x.fillRect(0,0,L,H);x.save();x.translate(0,(1-e)*720);rr(x,0,600,L,760,[46,46,0,0]);x.fillStyle='#fff';x.fill();mot(x,tr('Approchez votre carte'),360,700,{s:46,p:700,l:620});mot(x,eur(total(u,P)),360,806,{s:84,p:800,c:m,l:560});const a=(t*1.4)%1,g=10*Math.sin(t*3.2);x.save();x.translate(262+g,984);x.rotate(-.10);rr(x,-118,-74,236,148,22);x.fillStyle=m;x.fill();x.fillStyle='#ffffff2e';x.fillRect(-118,-40,236,26);rr(x,-92,12,46,34,8);x.fillStyle='#F2CF8E';x.fill();x.restore();x.strokeStyle=m;x.lineCap='round';x.lineWidth=16;for(let i=0;i<3;i++){x.globalAlpha=.25+.75*Math.max(0,Math.sin((a-i*.16)*Math.PI*2));x.beginPath();x.arc(398,984,44+42*i,-.72,.72);x.stroke()}x.globalAlpha=1;x.restore()}
 if(phase===3){const e=B(11.2,11.7,t);x.save();x.beginPath();x.arc(360,980,e*1320,0,7);x.clip();x.fillStyle=m;x.fillRect(0,0,L,H);const r=ressort((t-11.6)/1);x.save();x.translate(360,350);x.scale(r,r);x.beginPath();x.arc(0,0,104,0,7);x.fillStyle='#fff';x.fill();x.strokeStyle=m;x.lineWidth=20;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-42,4);x.lineTo(-10,38);x.lineTo(46,-32);x.stroke();x.restore();mot(x,tr('Merci'),360,600,{s:78,p:700,c:'#fff',l:600});mot(x,tr('Votre numéro'),360,720,{s:38,p:500,c:'#ffffffcc',l:600});mot(x,'42',360,1010,{s:330,p:800,c:'#fff'});mot(x,nom(),360,1190,{s:42,p:400,q:S,c:'#ffffffd9',l:600,e:.04});x.restore()}
 x.restore()}
function veille(x,t,m,u,P){const f=x.createLinearGradient(0,0,0,1280);f.addColorStop(0,melange(m,'#ffffff',.10));f.addColorStop(1,melange(m,'#000000',.30));x.fillStyle=f;x.fillRect(0,0,720,1280);
 const g=x.createRadialGradient(360,640,20,360,640,430);g.addColorStop(0,'#ffffff38');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,200,720,900);
 mot(x,tr('Bienvenue'),360,128,{s:34,p:500,c:'#ffffffc8',l:560});mot(x,nom(),360,224,{s:84,p:400,q:S,c:'#fff',l:620,e:.02});
 const fl=Math.sin(t*1.6)*9;place(x,P[u[0]].i,360,650+fl,620);
 const b=1+.018*Math.sin(t*4);x.save();x.translate(360,1112);x.scale(b,b);rr(x,-280,-62,560,124,62);x.fillStyle='#fff';x.fill();mot(x,tr('Touchez pour commander'),0,14,{s:38,p:700,c:m,l:490});x.restore()}
const TAPS=[[4.2,0],[5.4,1],[6.6,3]];
const nbT=t=>TAPS.filter(([a])=>t>a).length,total=(u,P,t=99)=>TAPS.reduce((s,[a,i])=>s+(t>a?P[u[i]].p:0),0);
function carte(x,t,m,u,P){x.fillStyle='#fff';x.fillRect(0,0,720,1280);const d=rtl(),X=(v,l=0)=>d?720-v-l:v;
 mot(x,nom(),X(44),104,{s:52,p:400,q:S,l:560,a:d?'right':'left'});mot(x,tr('Touchez un article'),X(44),152,{s:27,p:500,c:GRIS,l:600,a:d?'right':'left'});
 u.forEach((q,i)=>{const p=P[q],a=X(36+(i%2)*332,316),b=190+(i>>1)*440,tap=TAPS.find(z=>z[1]===i),n=tap&&t>tap[0]?1:0,pr=tap?ressort((t-tap[0])/.6):0,ap=tap?B(tap[0]-.16,tap[0],t)-B(tap[0],tap[0]+.2,t):0;
  x.save();x.translate(a+158,b+208);x.scale(1-.04*ap,1-.04*ap);x.translate(-158,-208);rr(x,0,0,316,416,34);x.fillStyle=n?melange(m,'#ffffff',.86):PALE;x.fill();if(n){x.lineWidth=7*Math.min(1,pr);x.strokeStyle=m;x.stroke()}
  place(x,p.i,158,150,264);mot(x,tr(p.n),158,328,{s:33,p:700,l:280});mot(x,eur(p.p),158,374,{s:30,p:500,c:GRIS,l:200});
  if(tap&&n){x.save();x.translate(270,46);x.scale(pr,pr);x.beginPath();x.arc(0,0,34,0,7);x.fillStyle=m;x.fill();mot(x,'1',0,13,{s:36,p:800,c:'#fff'});x.restore()}x.restore();
  if(ap>0){x.beginPath();x.arc(a+158,b+200,44+30*ap,0,7);x.fillStyle=`rgba(20,24,40,${.20*ap})`;x.fill()}});
 const n=nbT(t),e=B(4.1,4.6,t);x.save();x.translate(0,(1-e)*190);rr(x,36,1096,648,130,38);x.fillStyle=m;x.fill();mot(x,tr('Payer'),X(80),1176,{s:42,p:700,c:'#fff',a:d?'right':'left',l:300});mot(x,eur(total(u,P,t)||P[u[0]].p),X(640),1176,{s:42,p:700,c:'#fff',a:d?'left':'right',l:280});x.restore();if(n&&t>7.9&&t<8.6){const q=B(8.0,8.3,t);x.beginPath();x.arc(360,1160,44+40*q,0,7);x.fillStyle=`rgba(255,255,255,${.35*(1-q)})`;x.fill()}}

// ---------- Le site sur le téléphone ----------
export function site(x,t){const{width:l}=x.canvas,k=l/540;x.save();x.scale(k,k);const m=etat.couleur,P=plats(),u=genre().une,G=genre(),d=rtl(),X=(v,w=0)=>d?540-v-w:v,g=d?'right':'left',f=d?'left':'right';t%=13;
 x.fillStyle='#fff';x.fillRect(0,0,540,1168);const y=-B(2.4,4.2,t)*650+B(12.2,12.9,t)*650,n=(t>5?1:0)+(t>6.2?1:0);
 x.save();x.translate(0,y);
 const gr=x.createLinearGradient(0,0,0,760);gr.addColorStop(0,melange(m,'#ffffff',.06));gr.addColorStop(1,melange(m,'#000000',.22));x.fillStyle=gr;x.fillRect(0,0,540,770);
 const h=x.createRadialGradient(270,560,10,270,560,300);h.addColorStop(0,'#ffffff40');h.addColorStop(1,'#ffffff00');x.fillStyle=h;x.fillRect(0,250,540,520);
 titre(x,tr(G.accroche),X(34),166,{l:472,s:62,p:700,c:'#fff',a:g,i:1.02,max:3});
 place(x,P[u[0]].i,270,560+Math.sin(t*1.5)*6,430);
 mot(x,tr(G.nav),X(34),846,{s:40,p:700,a:g,l:470});
 u.concat(G.idees.filter(i=>!u.includes(i))).slice(0,5).forEach((q,i)=>{const p=P[q],b=880+i*170;rr(x,24,b,492,152,28);x.fillStyle=PALE;x.fill();place(x,p.i,X(98),b+76,140);mot(x,tr(p.n),X(188),b+68,{s:29,p:700,a:g,l:230});mot(x,eur(p.p),X(188),b+110,{s:27,p:500,c:GRIS,a:g});const on=i<2&&t>(i?6.2:5),r=i<2?ressort((t-(i?6.2:5))/.6):0;x.beginPath();x.arc(X(464),b+76,34,0,7);x.fillStyle=on?m:'#fff';x.fill();x.save();x.translate(X(464),b+76);if(on){x.scale(.6+.4*r,.6+.4*r);x.strokeStyle='#fff';x.lineWidth=7;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-14,1);x.lineTo(-4,12);x.lineTo(15,-11);x.stroke()}else{x.strokeStyle=m;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(-13,0);x.lineTo(13,0);x.moveTo(0,-13);x.lineTo(0,13);x.stroke()}x.restore()});
 x.restore();
 // barre du haut
 const op=B(-60,-300,-0)+Math.min(1,-y/300);x.fillStyle=y<-20?`rgba(255,255,255,${Math.min(.97,-y/200)})`:'#0000';x.fillRect(0,0,540,122);const c=y<-110?ENCRE:'#fff';mot(x,nom(),X(34),88,{s:36,p:400,q:S,c,a:g,l:360,e:.02});
 x.strokeStyle=c;x.lineWidth=4.5;x.lineJoin='round';const bx=X(478);rr(x,bx-19,62,38,34,7);x.stroke();x.beginPath();x.arc(bx,62,10,Math.PI,0);x.stroke();if(n){const r=ressort((t-(n>1?6.2:5))/.6);x.save();x.translate(bx+20,60);x.scale(r,r);x.beginPath();x.arc(0,0,16,0,7);x.fillStyle=c==='#fff'?'#fff':m;x.fill();mot(x,''+n,0,8,{s:22,p:800,c:'#fff'});x.restore()}
 // commande
 if(t>7.4&&t<12.4){const e=B(7.4,7.9,t)-B(11.9,12.4,t),ok=t>10;x.fillStyle=`rgba(12,14,22,${.55*e})`;x.fillRect(0,0,540,1168);x.save();x.translate(0,(1-e)*640);rr(x,0,560,540,640,[42,42,0,0]);x.fillStyle='#fff';x.fill();
  if(!ok){mot(x,tr('Votre commande'),X(36),640,{s:38,p:700,a:g,l:460});[0,1].forEach(i=>{const p=P[u[i]],b=672+i*104;place(x,p.i,X(76),b+50,92);mot(x,tr(p.n),X(136),b+60,{s:27,p:600,a:g,l:230});mot(x,eur(p.p),X(504),b+60,{s:27,p:600,a:f})});x.fillStyle='#E7E3DB';x.fillRect(36,894,468,2);mot(x,tr('Total'),X(36),950,{s:30,p:600,a:g});mot(x,eur(P[u[0]].p+P[u[1]].p),X(504),950,{s:34,p:800,a:f});const ap=B(9.5,9.7,t)-B(9.7,9.95,t);x.save();x.translate(270,1040);x.scale(1-.05*ap,1-.05*ap);rr(x,-234,-46,468,92,28);x.fillStyle=m;x.fill();mot(x,tr('Payer'),0,12,{s:34,p:700,c:'#fff'});x.restore()}
  else{const r=ressort((t-10.05)/.8);x.save();x.translate(270,760);x.scale(r,r);x.beginPath();x.arc(0,0,72,0,7);x.fillStyle=m;x.fill();x.strokeStyle='#fff';x.lineWidth=13;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-28,3);x.lineTo(-7,25);x.lineTo(31,-21);x.stroke();x.restore();titre(x,tr('Commande envoyée'),270,890,{l:440,s:46,p:700,c:ENCRE,i:1.08,max:2});}
  x.restore()}
 x.restore()}

// ---------- Les affiches ----------
export const AFFICHES={
cafe:[{k:'croissant',f:'#EBA63A',c:'#3B1B06',t:'affiche',r:-.10,z:1.18},{k:'jus',f:'#0E5A48',c:'#FBEBCB',t:'story',r:.06,z:1.02},{k:'cafe',f:'#C9502B',c:'#FFEBD2',t:'ecran',r:0,z:1.10}],
snack:[{k:'burger',f:'#D83A1F',c:'#FFE7C2',t:'ecran',r:-.05,z:1.16},{k:'frites',f:'#FFC53A',c:'#57120A',t:'affiche',r:.08,z:1.02},{k:'glace',f:'#F3A5B4',c:'#5B0F2E',t:'story',r:-.03,z:1.06}],
boutique:[{k:'parfum',f:'#6E1B3B',c:'#FCE1CF',t:'ecran',r:-.05,z:1.0},{k:'savon',f:'#F0B9A4',c:'#54161F',t:'affiche',r:0,z:1.12},{k:'coffret',f:'#E8D9BF',c:'#17254F',t:'post',r:.04,z:1.08}],
restaurant:[{k:'tajine',f:'#17305F',c:'#FFE6C0',t:'ecran',r:0,z:1.12},{k:'steak',f:'#F2B632',c:'#3A1505',t:'affiche',r:-.04,z:1.14},{k:'pates',f:'#B4261A',c:'#FFEBD0',t:'story',r:.03,z:1.14}],
boulangerie:[{k:'pain',f:'#A8431C',c:'#FFE8C6',t:'ecran',r:-.03,z:1.10},{k:'baguette',f:'#F3C457',c:'#4A2508',t:'affiche',r:.05,z:1.20},{k:'eclair',f:'#F2BBC4',c:'#4F1420',t:'story',r:-.04,z:1.12}]};
export const affiche=(x,i,e=1)=>{const{width:l}=x.canvas,k=l/864,L=864,H=1536,A=AFFICHES[etat.genre],a=A[i%A.length],[,t1,t2]=genre().pubs[a.t],p=a.t==='post'?null:plats().find(q=>q.i===a.k);x.save();x.scale(k,k);
 x.fillStyle=a.f;x.fillRect(0,0,L,H);
 // disque de lumière derrière le produit
 const g=x.createRadialGradient(L/2,900,40,L/2,900,560);g.addColorStop(0,melange(a.f,'#ffffff',.34));g.addColorStop(1,a.f);x.fillStyle=g;x.fillRect(0,300,L,1236);
 mot(x,nom(),L/2,112,{s:50,p:400,q:S,c:a.c,l:700,e:.08});
 const h=titre(x,tr(t1),L/2,168,{l:772,s:190,p:900,c:a.c,i:.90,max:3});
 const y=Math.max(900,168+h+300);place(x,a.k,L/2,y,700*a.z,a.r+(1-e)*.12);
 mot(x,tr(t2),L/2,1440,{s:46,p:600,c:a.c,l:740});
 if(p){const X=rtl()?170:694,Y=y+190;x.save();x.translate(X,Y);x.rotate(-.10);x.beginPath();x.arc(0,0,112,0,7);x.fillStyle=a.c;x.fill();mot(x,eur(p.p),0,18,{s:56,p:800,c:a.f,l:180});x.restore()}
 x.restore();return a};
