// KMS Digitals : les images vivantes posées sur l'enseigne, la borne, le téléphone et l'écran publicitaire.
import{etat,trD as tr,eur,rtl,genre,photo}from'./donnees.js';
const T='"Red Hat Display",Alexandria,system-ui,sans-serif',S='"Tenor Sans",Alexandria,serif',ENCRE='#16181F',GRIS='#6B6F7B',PALE='#F4F1EB';
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,l,h,r){const[a,b,c,d]=Array.isArray(r)?r:[r,r,r,r];this.moveTo(x+a,y);this.arcTo(x+l,y,x+l,y+h,b);this.arcTo(x+l,y+h,x,y+h,c);this.arcTo(x,y+h,x,y,d);this.arcTo(x,y,x+l,y,a);this.closePath()};
export const toile=(l,h)=>{const c=document.createElement('canvas');c.width=l;c.height=h;const x=c.getContext('2d');x.textBaseline='alphabetic';return x};
const cache={};
export const charge=k=>cache[k]||=new Promise(r=>{const i=new Image;i.onload=()=>{i.pret=1;r(i)};i.onerror=()=>r(null);i.src=photo(k);cache[k+'_']=i});
export const prete=k=>!!cache[k+'_']?.pret;// la photo est arrivée
const im=k=>{charge(k);const i=cache[k+'_'];return i.pret?i:null};
const place=(x,k,cx,cy,t,r=0)=>{const i=im(k);if(!i)return;x.save();x.translate(cx,cy);x.rotate(r);x.drawImage(i,-t/2,-t/2,t,t);x.restore()};
const rr=(x,a,b,l,h,r)=>{x.beginPath();x.roundRect(a,b,l,h,r)};
const B=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
const ressort=t=>t<=0?0:t>=1?1:1-Math.cos(t*4.5)*Math.exp(-t*5.5);
// texte ajusté à une largeur
function mot(x,t,cx,y,o){const{l=1e9,c=ENCRE,p=600,q=T,a='center',e=0}=o;let s=o.s;x.font=`${p} ${s}px ${q}`;x.letterSpacing=rtl()||q===T&&!e?'0px':e*s+'px';const w=x.measureText(t).width;if(w>l){s*=l/w;x.font=`${p} ${s}px ${q}`;x.letterSpacing=rtl()?'0px':e*s+'px'}x.textAlign=a;x.fillStyle=c;x.direction=rtl()?'rtl':'ltr';x.fillText(t,cx,y);x.letterSpacing='0px';return s}
// coupe un texte en lignes équilibrées
function lignes(x,t,l,s,p,max=3,q=T){x.font=`${p} ${s}px ${q}`;const m=t.replace(/ \+ /g,'\u00a0+ ').split(' ');let meilleur=null;const essai=(i,L)=>{if(i===m.length){const w=Math.max(...L.map(z=>x.measureText(z).width));if(!meilleur||w<meilleur.w-1)meilleur={w,L};return}if(L.length<max)essai(i+1,[...L,m[i]]);if(L.length)essai(i+1,[...L.slice(0,-1),L[L.length-1]+' '+m[i]])};if(m.length>7){let L=[''];for(const w of m)x.measureText(L[L.length-1]+' '+w).width>l&&L[L.length-1]?L.push(w):L[L.length-1]=(L[L.length-1]+' '+w).trim();return L}for(let n=1;n<=max;n++){meilleur=null;const g=max;max=n;essai(0,[]);max=g;if(meilleur&&meilleur.w<=l)break}return meilleur.L}
function titre(x,t,cx,y,o){const{l,s:s0,p=800,c,i:i0=.95,a='center',max=3,anc='haut',q=T,e=-.02}=o,i=rtl()?Math.max(1.14,i0):i0,s=rtl()?s0*.86:s0;let L=lignes(x,t,l,s,p,max,q),z=s;const w=Math.max(...L.map(u=>x.measureText(u).width));if(w>l)z=s*l/w;const h=z*i*L.length;let v=anc==='bas'?y-h+z*.80:anc==='mil'?y-h/2+z*.80:y+z*.80;for(const u of L){mot(x,u,cx,v,{s:z,p,c,a,q,e});v+=z*i}return h}
const melange=(a,b,t)=>{const h=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),p=h(a),q=h(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const nom=()=>etat.nom;

// ---------- L'enseigne : cœur des lettres (rouge), halo (vert), rang de la lettre (bleu) ----------
// allumee : dessinée en vraies couleurs, pour se poser sur la photo fixe de la façade
export function enseigne(x,texte,allumee){const{width:l,height:h}=x.canvas,ar=/[\u0590-\u08ff]/.test(texte),t=ar?texte:texte.toLocaleUpperCase(etat.langue),L=ar?[t]:[...t],n=L.length,e=ar?0:.13;
 x.globalCompositeOperation='source-over';x.fillStyle='#000';allumee?x.clearRect(0,0,l,h):x.fillRect(0,0,l,h);x.textAlign='left';x.direction='ltr';
 // position de chaque lettre : on garde l'approche naturelle et on ajoute l'espacement nous-mêmes
 let s=h*.50;const police=()=>x.font=`${ar?500:400} ${s}px ${S}`,places=()=>{const P=[];let p='';for(let i=0;i<n;i++){P.push(x.measureText(p).width+i*e*s);p+=L[i]}P.push(x.measureText(p).width+(n-1)*e*s);return P};police();let P=places();if(P[n]>l*.90){s*=l*.90/P[n];police();P=places()}
 const x0=(l-P[n])/2,y=h/2+s*(ar?.30:.36);
 if(allumee){const ecris=(d=0)=>L.forEach((c,i)=>x.fillText(c,x0+P[i]-d,y));x.shadowOffsetX=l*2;x.fillStyle='#000';for(const[f,c]of[[.19,'rgba(255,132,40,.55)'],[.085,'rgba(255,164,82,.75)'],[.030,'rgba(255,206,142,.95)']]){x.shadowBlur=2*f*h;x.shadowColor=c;ecris(l*2)}x.shadowColor='transparent';x.shadowBlur=x.shadowOffsetX=0;x.fillStyle='#FFF4DE';ecris();return s/h}
 // rang des lettres : bandes de bleu croissant, pour les allumer une à une
 if(n<2){x.fillStyle='#000080';x.fillRect(0,0,l,h)}else L.forEach((c,i)=>{const a=i?x0+P[i]-e*s/2:0;x.fillStyle=`rgb(0,0,${Math.round(255*(i+.5)/n)})`;x.fillRect(a,0,(i===n-1?l:x0+P[i+1]-e*s/2)-a+1,h)});
 const ecris=(d=0)=>{L.forEach((c,i)=>x.fillText(c,x0+P[i]-d,y))};x.globalCompositeOperation='lighter';
 // halo : ombres portées seules, les lettres sont dessinées hors du cadre
 x.shadowOffsetX=l*2;x.fillStyle='#000';for(const[f,o]of[[.030,.55],[.085,.55],[.19,.5]]){x.shadowBlur=2*f*h;x.shadowColor=`rgba(0,255,0,${o})`;ecris(l*2)}
 x.shadowColor='transparent';x.shadowBlur=x.shadowOffsetX=0;x.fillStyle='#ff0000';ecris();x.globalCompositeOperation='source-over';return s/h}

// ---------- La borne : accueil, articles, panier, paiement, numéro ----------
const plats=()=>genre().plats,TAPS=[[4.0,0],[4.9,1],[5.8,2],[6.7,3]],PAN=8.2,OTE=10.45,VAL=12.1,CB=12.5,FINI=15.1,TOUR=19.4;// moments de la démonstration, en secondes
const nbT=t=>TAPS.filter(([a])=>t>a).length,total=(u,P,t=99)=>TAPS.reduce((s,[a,i])=>s+(t>a?P[u[i]].p:0),0),reste=(u,P)=>total(u,P)-P[u[2]].p;// le troisième article est retiré dans le panier
const doigt=(x,cx,cy,a,t,r=44,c='20,24,40')=>{const e=B(a-.16,a,t)-B(a,a+.25,t);if(e>0){x.beginPath();x.arc(cx,cy,r+r*.7*e,0,7);x.fillStyle=`rgba(${c},${.24*e})`;x.fill()}};
const sac=(x,cx,cy,r,c)=>{x.save();x.translate(cx,cy);x.scale(r/24,r/24);x.strokeStyle=c;x.lineWidth=3.6;x.lineJoin=x.lineCap='round';x.beginPath();x.moveTo(-15,-8);x.lineTo(15,-8);x.lineTo(18,20);x.lineTo(-18,20);x.closePath();x.stroke();x.beginPath();x.moveTo(-8,-2);x.lineTo(-8,-12);x.arc(0,-12,8,Math.PI,0);x.lineTo(8,-2);x.stroke();x.restore()};
export function borne(x,t,o={}){const{width:l,height:h}=x.canvas,k=l/720,m=etat.couleur;x.save();x.scale(k,k);const L=720,H=1280,P=plats(),u=genre().une;t%=TOUR;
 const phase=o.accueil||t<2.6?0:t<PAN?1:t<CB?2:t<FINI?3:4;
 if(phase===0||t<3.1&&!o.accueil){veille(x,t,m,u,P)}
 if(phase===1||phase===2&&t<PAN+.5){const e=B(2.6,3.15,t);x.save();x.translate((rtl()?1:-1)*B(PAN,PAN+.45,t)*220,(1-e)*H);carte(x,t,m,u,P);x.restore()}
 if(phase>=2&&t<FINI+.5){const e=B(PAN,PAN+.45,t);x.save();x.translate((rtl()?-1:1)*(1-e)*L,0);if(e<1){x.shadowColor='#0005';x.shadowBlur=40}panier(x,t,m,u,P);x.restore()}
 if(phase>=3&&t<FINI+.5){const e=B(CB,CB+.5,t);x.fillStyle=`rgba(12,14,22,${.62*e})`;x.fillRect(0,0,L,H);x.save();x.translate(0,(1-e)*720);rr(x,0,600,L,760,[46,46,0,0]);x.fillStyle='#fff';x.fill();mot(x,tr('Approchez votre carte'),360,700,{s:46,p:700,l:620});mot(x,eur(reste(u,P)),360,806,{s:84,p:800,c:m,l:560});const a=(t*1.4)%1,g=10*Math.sin(t*3.2);x.save();x.translate(262+g,984);x.rotate(-.10);rr(x,-118,-74,236,148,22);x.fillStyle=m;x.fill();x.fillStyle='#ffffff2e';x.fillRect(-118,-40,236,26);rr(x,-92,12,46,34,8);x.fillStyle='#F2CF8E';x.fill();x.restore();x.strokeStyle=m;x.lineCap='round';x.lineWidth=16;for(let i=0;i<3;i++){x.globalAlpha=.25+.75*Math.max(0,Math.sin((a-i*.16)*Math.PI*2));x.beginPath();x.arc(398,984,44+42*i,-.72,.72);x.stroke()}x.globalAlpha=1;x.restore()}
 if(phase===4){const e=B(FINI,FINI+.5,t);x.save();x.beginPath();x.arc(360,980,e*1320,0,7);x.clip();x.fillStyle=m;x.fillRect(0,0,L,H);const r=ressort((t-FINI-.4)/1);x.save();x.translate(360,350);x.scale(r,r);x.beginPath();x.arc(0,0,104,0,7);x.fillStyle='#fff';x.fill();x.strokeStyle=m;x.lineWidth=20;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-42,4);x.lineTo(-10,38);x.lineTo(46,-32);x.stroke();x.restore();mot(x,tr('Merci'),360,600,{s:78,p:700,c:'#fff',l:600});mot(x,tr('Votre numéro'),360,720,{s:38,p:500,c:'#ffffffcc',l:600});mot(x,'42',360,1010,{s:330,p:800,c:'#fff'});mot(x,nom(),360,1190,{s:42,p:400,q:S,c:'#ffffffd9',l:600,e:.04});x.restore()}
 x.restore()}
function veille(x,t,m,u,P){const f=x.createLinearGradient(0,0,0,1280);f.addColorStop(0,melange(m,'#ffffff',.10));f.addColorStop(1,melange(m,'#000000',.30));x.fillStyle=f;x.fillRect(0,0,720,1280);
 const g=x.createRadialGradient(360,640,20,360,640,430);g.addColorStop(0,'#ffffff38');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,200,720,900);
 mot(x,tr('Bienvenue'),360,128,{s:34,p:500,c:'#ffffffc8',l:560});mot(x,nom(),360,224,{s:84,p:400,q:S,c:'#fff',l:620,e:.02});
 const fl=Math.sin(t*1.6)*9;place(x,P[u[0]].i,360,650+fl,620);
 const b=1+.018*Math.sin(t*4);x.save();x.translate(360,1112);x.scale(b,b);rr(x,-280,-62,560,124,62);x.fillStyle='#fff';x.fill();mot(x,tr('Touchez pour commander'),0,14,{s:38,p:700,c:m,l:490});x.restore()}
function carte(x,t,m,u,P){x.fillStyle='#fff';x.fillRect(0,0,720,1280);const d=rtl(),X=(v,l=0)=>d?720-v-l:v;
 mot(x,nom(),X(44),104,{s:52,p:400,q:S,l:560,a:d?'right':'left'});mot(x,tr('Touchez un article'),X(44),152,{s:27,p:500,c:GRIS,l:600,a:d?'right':'left'});
 u.forEach((q,i)=>{const p=P[q],a=X(36+(i%2)*332,316),b=190+(i>>1)*440,tap=TAPS.find(z=>z[1]===i),n=tap&&t>tap[0]?1:0,pr=tap?ressort((t-tap[0])/.6):0,ap=tap?B(tap[0]-.16,tap[0],t)-B(tap[0],tap[0]+.2,t):0;
  x.save();x.translate(a+158,b+208);x.scale(1-.04*ap,1-.04*ap);x.translate(-158,-208);rr(x,0,0,316,416,34);x.fillStyle=n?melange(m,'#ffffff',.86):PALE;x.fill();if(n){x.lineWidth=7*Math.min(1,pr);x.strokeStyle=m;x.stroke()}
  place(x,p.i,158,150,264);mot(x,tr(p.n),158,328,{s:33,p:700,l:280});mot(x,eur(p.p),158,374,{s:30,p:500,c:GRIS,l:200});
  if(tap&&n){x.save();x.translate(270,46);x.scale(pr,pr);x.beginPath();x.arc(0,0,34,0,7);x.fillStyle=m;x.fill();mot(x,'1',0,13,{s:36,p:800,c:'#fff'});x.restore()}x.restore();
  if(ap>0){x.beginPath();x.arc(a+158,b+200,44+30*ap,0,7);x.fillStyle=`rgba(20,24,40,${.20*ap})`;x.fill()}});
 const n=nbT(t),e=B(3.9,4.4,t),r=ressort((t-(TAPS[n-1]?.[0]??99))/.6);x.save();x.translate(0,(1-e)*190);rr(x,36,1096,648,130,38);x.fillStyle=m;x.fill();sac(x,X(92),1160,24*(.86+.14*r),'#fff');x.beginPath();x.arc(X(120),1136,17,0,7);x.fillStyle='#fff';x.fill();mot(x,''+n,X(120),1145,{s:24,p:800,c:m});mot(x,tr('Voir mon panier'),X(158),1175,{s:40,p:700,c:'#fff',a:d?'right':'left',l:318});mot(x,eur(total(u,P,t)||P[u[0]].p),X(648),1175,{s:40,p:700,c:'#fff',a:d?'left':'right',l:170});x.restore();doigt(x,360,1160,7.9,t,52,'255,255,255')}
// le panier : on revoit, on retire un article, on valide
function panier(x,t,m,u,P){const d=rtl(),X=v=>d?720-v:v,g=d?'right':'left',f=d?'left':'right',ote=B(OTE+.08,OTE+.50,t);x.fillStyle='#fff';x.fillRect(0,0,720,1280);x.shadowColor='#0000';x.shadowBlur=0;
 mot(x,tr('Votre panier'),X(44),116,{s:62,p:700,a:g,l:560});mot(x,tr('Vérifiez avant de payer'),X(44),166,{s:29,p:500,c:GRIS,a:g,l:620});let y=204;
 u.forEach((k,i)=>{const p=P[k],a=PAN+.14+i*.08,e=ressort((t-a)/.7),v=i===2?1-ote:1,h=192*v;if(v<.02)return;const vu=Math.min(1,Math.max(0,(t-a)/.2));x.save();x.translate(0,(1-e)*46);x.beginPath();x.rect(0,y-4,720,h);x.clip();x.globalAlpha=vu*v;rr(x,30,y,660,176,32);x.fillStyle=PALE;x.fill();place(x,p.i,X(118),y+88,156);
  mot(x,tr(p.n),X(214),y+68,{s:34,p:700,a:g,l:264});mot(x,eur(p.p),X(662),y+68,{s:34,p:700,a:f,l:168});
  const cy=y+124,n=i===2&&t>OTE?0:1;for(const[cx,q]of[[242,0],[384,1]]){x.beginPath();x.arc(X(cx),cy,29,0,7);x.fillStyle='#fff';x.fill();x.strokeStyle=m;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(X(cx)-10,cy);x.lineTo(X(cx)+10,cy);if(q){x.moveTo(X(cx),cy-10);x.lineTo(X(cx),cy+10)}x.stroke()}
  mot(x,''+n,X(313),cy+12,{s:34,p:700});mot(x,tr('Modifier'),X(662),cy+10,{s:27,p:650,c:m,a:f,l:200});if(i===2)doigt(x,X(242),cy,OTE,t,38);x.restore();y+=h});
 const s=total(u,P)-(t>OTE?P[u[2]].p:0);mot(x,tr('Total'),X(44),1046,{s:38,p:600,a:g});mot(x,eur(s),X(676),1046,{s:50,p:800,a:f,l:320});const ap=B(VAL-.16,VAL,t)-B(VAL,VAL+.2,t);x.save();x.translate(360,1161);x.scale(1-.04*ap,1-.04*ap);rr(x,-324,-65,648,130,38);x.fillStyle=m;x.fill();mot(x,tr('Valider et payer'),0,15,{s:44,p:700,c:'#fff',l:560});x.restore();doigt(x,360,1161,VAL,t,56,'255,255,255')}

// ---------- Le site sur le téléphone ----------
// Le panneau de texte de la page couvre le bas du téléphone : chaque étape de la commande reste dans la moitié haute, assez longtemps pour être lue.
export function site(x,t){const{width:l}=x.canvas,k=l/540;x.save();x.scale(k,k);const m=etat.couleur,P=plats(),u=genre().une,G=genre(),d=rtl(),X=(v,w=0)=>d?540-v-w:v,g=d?'right':'left',f=d?'left':'right';t%=19.2;
 x.fillStyle='#fff';x.fillRect(0,0,540,1168);const y=-B(2.2,4,t)*650+B(18,18.8,t)*650,n=(t>4.8?1:0)+(t>5.8?1:0);
 x.save();x.translate(0,y);
 const gr=x.createLinearGradient(0,0,0,760);gr.addColorStop(0,melange(m,'#ffffff',.06));gr.addColorStop(1,melange(m,'#000000',.22));x.fillStyle=gr;x.fillRect(0,0,540,770);
 const h=x.createRadialGradient(270,560,10,270,560,300);h.addColorStop(0,'#ffffff40');h.addColorStop(1,'#ffffff00');x.fillStyle=h;x.fillRect(0,250,540,520);
 titre(x,tr(G.accroche),X(34),166,{l:472,s:62,p:700,c:'#fff',a:g,i:1.02,max:3});
 place(x,P[u[0]].i,270,560+Math.sin(t*1.5)*6,430);
 mot(x,tr(G.nav),X(34),846,{s:40,p:700,a:g,l:470});
 u.concat(G.idees.filter(i=>!u.includes(i))).slice(0,5).forEach((q,i)=>{const p=P[q],b=880+i*170,on=i<2&&t>(i?5.8:4.8),r=i<2?ressort((t-(i?5.8:4.8))/.6):0;rr(x,24,b,492,152,28);x.fillStyle=on?melange(m,'#ffffff',.88):PALE;x.fill();if(on){x.lineWidth=5;x.strokeStyle=m;x.stroke()}place(x,p.i,X(98),b+76,140);mot(x,tr(p.n),X(188),b+68,{s:29,p:700,a:g,l:230});mot(x,eur(p.p),X(188),b+110,{s:27,p:500,c:GRIS,a:g});x.beginPath();x.arc(X(464),b+76,34,0,7);x.fillStyle=on?m:'#fff';x.fill();x.save();x.translate(X(464),b+76);if(on){x.scale(.6+.4*r,.6+.4*r);mot(x,'1',0,12,{s:32,p:800,c:'#fff'})}else{x.strokeStyle=m;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(-13,0);x.lineTo(13,0);x.moveTo(0,-13);x.lineTo(0,13);x.stroke()}x.restore()});
 x.restore();
 // barre du haut
 const op=B(-60,-300,-0)+Math.min(1,-y/300);x.fillStyle=y<-20?`rgba(255,255,255,${Math.min(.97,-y/200)})`:'#0000';x.fillRect(0,0,540,122);const c=y<-110?ENCRE:'#fff';mot(x,nom(),X(34),88,{s:36,p:400,q:S,c,a:g,l:360,e:.02});
 x.strokeStyle=c;x.lineWidth=4.5;x.lineJoin='round';const bx=X(478);rr(x,bx-19,62,38,34,7);x.stroke();x.beginPath();x.arc(bx,62,10,Math.PI,0);x.stroke();if(n){const r=ressort((t-(n>1?5.8:4.8))/.6);x.save();x.translate(bx+20,60);x.scale(r,r);x.beginPath();x.arc(0,0,16,0,7);x.fillStyle=c==='#fff'?'#fff':m;x.fill();mot(x,''+n,0,8,{s:22,p:800,c:c==='#fff'?m:'#fff'});x.restore()}
 // commande, dans la partie visible du téléphone
 if(t>6.8&&t<18){const e=B(6.8,7.3,t)-B(17.5,18,t),phase=t<10?1:t<13.2?2:t<14.3?3:4,etape=phase+1,tot=P[u[0]].p+P[u[1]].p;x.fillStyle=`rgba(12,14,22,${.42*e})`;x.fillRect(0,0,540,1168);x.save();x.globalAlpha=e;rr(x,18,128,504,500,32);x.fillStyle='#fff';x.fill();
  const noms=['Choisir§étape','Panier§étape','Payer§étape','Confirmé§étape'];noms.forEach((s,i)=>{const cx=78+i*128;x.fillStyle=i+1<=etape?m:'#E6E1D7';rr(x,cx-46,148,92,8,4);x.fill();mot(x,tr(s),cx,182,{s:18,p:i+1===etape?750:550,c:i+1===etape?ENCRE:GRIS,l:112})});
  if(phase===1){mot(x,tr('Votre panier'),X(40),228,{s:32,p:700,a:g,l:450});[0,1].forEach(i=>{const p=P[u[i]],b=252+i*78;place(x,p.i,X(78),b+32,64);mot(x,tr(p.n),X(124),b+28,{s:24,p:650,a:g,l:250});mot(x,'× 1',X(124),b+56,{s:20,p:600,c:GRIS,a:g});mot(x,eur(p.p),X(500),b+40,{s:24,p:700,a:f})});x.fillStyle='#E7E3DB';x.fillRect(40,424,460,2);mot(x,tr('Total'),X(40),462,{s:26,p:650,a:g});mot(x,eur(tot),X(500),462,{s:28,p:800,a:f});const ap=B(9.55,9.75,t)-B(9.75,10,t);x.save();x.translate(270,530);x.scale(1-.04*ap,1-.04*ap);rr(x,-210,-36,420,72,24);x.fillStyle=m;x.fill();mot(x,tr('Valider et payer'),0,10,{s:28,p:700,c:'#fff',l:380});x.restore()}
  else if(phase===2){mot(x,tr('Comment payez-vous ?'),X(40),228,{s:30,p:700,a:g,l:460});mot(x,tr('Simulation : aucun paiement réel.'),X(40),262,{s:18,p:500,c:GRIS,a:g,l:460});[0,1].forEach(i=>{const p=P[u[i]];mot(x,'1 × '+tr(p.n),X(40),300+i*32,{s:20,p:600,a:g,l:320});mot(x,eur(p.p),X(500),300+i*32,{s:20,p:650,a:f})});mot(x,tr('Total'),X(40),372,{s:22,p:700,a:g});mot(x,eur(tot),X(500),372,{s:22,p:800,a:f});['Bancontact','Carte de crédit','Payer au retrait'].forEach((s,i)=>{const b=396+i*52,on=t>12.2&&i===0;rr(x,40,b,460,44,16);x.fillStyle=on?melange(m,'#ffffff',.86):PALE;x.fill();if(on){x.lineWidth=4;x.strokeStyle=m;x.stroke()}mot(x,tr(s),X(58),b+30,{s:22,p:650,a:g,l:420})})}
  else if(phase===3){const a=t*5;x.strokeStyle='#E6E1D7';x.lineWidth=10;x.beginPath();x.arc(270,330,46,0,7);x.stroke();x.strokeStyle=m;x.beginPath();x.arc(270,330,46,a,a+1.8);x.stroke();mot(x,tr('Paiement en cours'),270,430,{s:32,p:700,l:440});mot(x,tr('Simulation : aucun paiement réel.'),270,472,{s:20,p:500,c:GRIS,l:440})}
  else{const r=ressort((t-14.4)/.7);x.save();x.translate(270,236);x.scale(r,r);x.beginPath();x.arc(0,0,36,0,7);x.fillStyle=m;x.fill();x.strokeStyle='#fff';x.lineWidth=8;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(-14,2);x.lineTo(-3,13);x.lineTo(16,-11);x.stroke();x.restore();mot(x,tr('Commande envoyée'),270,300,{s:30,p:700,l:440});mot(x,tr("Vous la recevez aussitôt. Ici, rien n'est envoyé : c'est un exemple."),270,334,{s:16,p:500,c:GRIS,l:450});[0,1].forEach(i=>{const p=P[u[i]];mot(x,'1 × '+tr(p.n),X(48),378+i*32,{s:20,p:600,a:g,l:320});mot(x,eur(p.p),X(492),378+i*32,{s:20,p:650,a:f})});mot(x,tr('Total'),X(48),450,{s:22,p:700,a:g});mot(x,eur(tot),X(492),450,{s:22,p:800,a:f});mot(x,tr('Bancontact'),X(48),486,{s:20,p:650,c:m,a:g,l:440})}
  x.restore()}
 x.restore()}

// ---------- Les affiches ----------
// quatre par commerce : chacune a son produit, son prix, son accroche, sa couleur et sa mise en page (s : 1 pleine couleur, 2 grand prix, 3 nuit, 4 motif)
export const AFFICHES={
cafe:[{k:'croissant',t:['Croissant pur beurre','Cuit ici, chaque matin'],s:1,f:'#EBA63A',c:'#3B1B06',r:-.10,z:1.18},{k:'cafe',k2:'croissant',t:['Croissant + café','La formule du matin'],s:2,f:'#F4E4C8',d:'#C9502B',c:'#4A1E0A',r:0,z:.80},{k:'cafe',t:['Café du matin',"Moulu à l'instant"],s:3,f:'#24120A',r:0,z:1.02},{k:'jus',t:['Jus pressé','À emporter'],s:4,f:'#F6A92B',d:'#FFF1CF',c:'#0E4A3A',r:.05,z:1.02}],
snack:[{k:'burger',t:['Burger maison','Préparé à la commande'],s:1,f:'#D83A1F',c:'#FFE7C2',r:-.05,z:1.16},{k:'burger',k2:'frites',t:['Burger + frites','La formule du midi'],s:2,f:'#FFC53A',d:'#1F2A5A',c:'#4A160A',r:0,z:.86},{k:'glace',t:['Coupe glacée','À partager, ou pas'],s:3,f:'#2A1030',r:0,z:1.04},{k:'frites',t:['Frites dorées','Cuites deux fois'],s:4,f:'#E8492F',d:'#FFE3A1',c:'#5B1408',r:.05,z:1.0}],
boutique:[{k:'savon',t:['Savon doux','Pour toute la famille'],s:1,f:'#F0B9A4',c:'#54161F',r:0,z:1.12},{k:'coffret',t:['Parfum + coffret','Le cadeau est prêt'],k2:'parfum',s:2,f:'#E8D9BF',d:'#17254F',c:'#17254F',r:0,z:.84},{k:'parfum',t:['Le nouveau parfum','À découvrir en boutique'],s:3,f:'#3A0E22',r:0,z:.98},{k:'bougie',t:['Bougie parfumée','Une lumière douce, chez vous'],s:4,f:'#B9A6DB',d:'#FBF1DC',c:'#3A2458',r:0,z:1.0}],
restaurant:[{k:'pates',t:['Pâtes maison','Tomate et basilic frais'],s:1,f:'#B4261A',c:'#FFEBD0',r:.03,z:1.14},{k:'steak',t:['Steak-frites','Grillé à la commande'],s:2,f:'#F2B632',d:'#2A1207',c:'#3A1505',r:-.06,z:1.16},{k:'tajine',t:['Tajine fondant','Mijoté au citron et aux olives'],s:3,f:'#0E2047',r:0,z:1.08},{k:'salade',t:['Salade fraîche','Croquante et de saison'],s:4,f:'#8CC26B',d:'#FFF6DA',c:'#1C4A27',r:0,z:1.06}],
boulangerie:[{k:'pain',t:['Pain rustique','Croûte dorée, mie tendre'],s:1,f:'#A8431C',c:'#FFE8C6',r:-.03,z:1.10},{k:'baguette',t:['Baguette dorée','Cuite ici, toute la journée'],s:2,f:'#F3C457',d:'#7A2A10',c:'#4A2508',r:-.10,z:1.22},{k:'eclair',t:['Éclair chocolat','Préparé ce matin'],s:3,f:'#1D1230',r:-.05,z:1.06},{k:'tarte',t:['Tarte citron','Acidulée et fondante'],s:4,f:'#9FD6C0',d:'#FFF3C4',c:'#123F33',r:0,z:1.06}]};
const L=864,H=1536,OR='#EBCB92',plat=k=>plats().find(q=>q.i===k),prix=a=>[a.k,a.k2].reduce((n,k)=>n+(k?plat(k).p:0),0);
// l'ombre douce sous un produit
const sol=(x,cx,cy,l,o)=>{x.save();x.translate(cx,cy);x.scale(1,.16);const g=x.createRadialGradient(0,0,0,0,0,l);g.addColorStop(0,`rgba(0,0,0,${o})`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,l,0,7);x.fill();x.restore()};
const STYLES={
 // 1. pleine couleur : grand titre, produit au centre, prix dans une pastille
 1(x,a,t1,t2){x.fillStyle=a.f;x.fillRect(0,0,L,H);const g=x.createRadialGradient(L/2,900,40,L/2,900,560);g.addColorStop(0,melange(a.f,'#ffffff',.34));g.addColorStop(1,a.f);x.fillStyle=g;x.fillRect(0,300,L,1236);
  mot(x,nom(),L/2,112,{s:50,p:400,q:S,c:a.c,l:700,e:.08});const h=titre(x,t1,L/2,168,{l:772,s:190,p:900,c:a.c,i:.90,max:3}),y=Math.max(900,168+h+300);place(x,a.k,L/2,y,700*a.z,a.r);mot(x,t2,L/2,1440,{s:46,p:600,c:a.c,l:740});
  x.save();x.translate(rtl()?170:694,y+190);x.rotate(-.10);x.beginPath();x.arc(0,0,112,0,7);x.fillStyle=a.c;x.fill();mot(x,eur(prix(a)),0,18,{s:56,p:800,c:a.f,l:180});x.restore()},
 // 2. grand prix : deux couleurs en diagonale, titre au bord, prix géant
 2(x,a,t1,t2){const r=rtl(),d=r?L-60:60,al=r?'right':'left',X=v=>r?L-v:v,pan=(e,c)=>{x.beginPath();x.moveTo(X(0),1096+e);x.lineTo(X(L),872+e);x.lineTo(X(L),H);x.lineTo(X(0),H);x.closePath();x.fillStyle=c;x.fill()};x.fillStyle=a.f;x.fillRect(0,0,L,H);pan(-30,melange(a.f,a.d,.28));pan(0,a.d);
  mot(x,nom(),d,104,{s:42,p:700,c:a.c,l:700,a:al});x.fillStyle=a.d;x.fillRect(r?L-60-96:60,128,96,8);titre(x,t1,d,168,{l:744,s:168,p:900,c:a.c,i:.90,a:al,max:2});
  if(a.k2){place(x,a.k2,X(272),850,640*a.z,-.06);place(x,a.k,X(592),826,700*a.z,a.r)}else place(x,a.k,X(480),826,700*a.z,r?-a.r:a.r);
  mot(x,eur(prix(a)),d,1356,{s:228,p:900,c:a.f,l:700,a:al});mot(x,t2,d,1470,{s:48,p:600,c:melange(a.f,'#ffffff',.45),l:744,a:al})},
 // 3. nuit : fond sombre, cadre doré, lettres fines
 3(x,a,t1,t2){x.fillStyle=a.f;x.fillRect(0,0,L,H);const g=x.createRadialGradient(L/2,620,20,L/2,620,640);g.addColorStop(0,melange(a.f,'#E2A95C',.52));g.addColorStop(.5,melange(a.f,'#E2A95C',.16));g.addColorStop(1,a.f);x.fillStyle=g;x.fillRect(0,0,L,H);
  x.strokeStyle=OR;const cadre=(m,q,e)=>{x.lineWidth=e;x.beginPath();x.moveTo(m+q,m);x.lineTo(L-m-q,m);x.arc(L-m,m,q,Math.PI,Math.PI/2,true);x.lineTo(L-m,H-m-q);x.arc(L-m,H-m,q,-Math.PI/2,Math.PI,true);x.lineTo(m+q,H-m);x.arc(m,H-m,q,0,-Math.PI/2,true);x.lineTo(m,m+q);x.arc(m,m,q,Math.PI/2,0,true);x.closePath();x.stroke()};cadre(40,46,4);x.globalAlpha=.55;cadre(56,46,1.6);x.globalAlpha=1;
  mot(x,nom(),L/2,168,{s:48,p:400,q:S,c:OR,l:600,e:.12});sol(x,L/2,900,330,.55);place(x,a.k,L/2,620,700*a.z,a.r);
  const z=rtl()?107:124,n=lignes(x,t1,690,z,400,2,S).length,v=n>1?974:1046,h=titre(x,t1,L/2,v,{l:690,s:124,p:400,q:S,c:'#FFF6E4',i:1.08,max:n>1?2:1,e:.01}),y=Math.min(1282,v+h+52);x.fillStyle=OR;x.fillRect(L/2-150,y-1.5,116,3);x.fillRect(L/2+34,y-1.5,116,3);x.save();x.translate(L/2,y);x.rotate(Math.PI/4);x.fillRect(-9,-9,18,18);x.restore();
  mot(x,t2,L/2,y+62,{s:42,p:500,c:'#E9DCC6',l:660});mot(x,eur(prix(a)),L/2,Math.min(1450,y+176),{s:92,p:400,q:S,c:OR,l:520,e:.02})},
 // 4. motif : rayures, arche claire, étiquette en étoile
 4(x,a,t1,t2){const r=rtl();x.fillStyle=a.f;x.fillRect(0,0,L,H);x.fillStyle=melange(a.f,'#ffffff',.26);for(let i=0;i<12;i+=2)x.fillRect(i*72,0,72,H);
  x.fillStyle=a.d;x.beginPath();x.arc(L/2,512,344,Math.PI,0);x.lineTo(L/2+344,1112);x.lineTo(L/2-344,1112);x.closePath();x.fill();x.strokeStyle=a.c;x.lineWidth=7;x.beginPath();x.arc(L/2,512,318,Math.PI,0);x.stroke();
  mot(x,nom(),L/2,292,{s:44,p:700,c:a.c,l:360});sol(x,L/2,1000,320,.26);place(x,a.k,L/2,716,760*a.z,a.r);
  x.fillStyle=a.c;x.beginPath();x.moveTo(0,1092);for(let i=0;i<8;i++){const u=i*108;x.quadraticCurveTo(u+54,1092-46*(i%2?-1:1),u+108,1092)}x.lineTo(L,H);x.lineTo(0,H);x.closePath();x.fill();
  const n=lignes(x,t1,760,rtl()?114:132,900,2).length,y=n>1?1154:1206,h=titre(x,t1,L/2,y,{l:760,s:n>1?132:156,p:900,c:a.d,i:.92,max:n>1?2:1});mot(x,t2,L/2,y+h+(n>1?60:72),{s:46,p:600,c:melange(a.d,a.f,.35),l:760});
  x.save();x.translate(r?118:746,168);x.rotate(r?-.14:.14);x.beginPath();for(let i=0;i<36;i++){const q=i%2?92:108,w=i*Math.PI/18;x[i?'lineTo':'moveTo'](Math.cos(w)*q,Math.sin(w)*q)}x.closePath();x.fillStyle=a.c;x.fill();mot(x,eur(prix(a)),0,16,{s:48,p:900,c:a.d,l:168});x.restore()}};
export const affiche=(x,i)=>{const A=AFFICHES[etat.genre],a=A[(i%4+4)%4];x.save();x.scale(x.canvas.width/L,x.canvas.width/L);STYLES[a.s](x,a,tr(a.t[0]),tr(a.t[1]));x.restore();return a};
