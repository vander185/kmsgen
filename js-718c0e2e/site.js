// KMS Digitals : la vitrine, ses quatre lieux, les langues et le devis.
import{etat,tr,trL,NOMS,RACINE,GENRES,TEINTE,rtl,LANGUES,genreDe,metierDit}from'./donnees.js';
import*as EC from'./ecrans.js';
import{creeVue}from'./vue.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],html=document.documentElement;
const garde=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},lit=k=>{try{return localStorage.getItem(k)}catch{return null}};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,test=html.hasAttribute('data-test');
const borne01=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};

// ---------- Langues : la page est écrite en français, on traduit en place ----------
const cles=(()=>{const e=$('#cles');return e?JSON.parse(e.textContent):null})(),noeuds=[];
{const saute=n=>n.closest('script,#langue,#essai,#exemple,#aide,[data-nom]'),w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.data.trim()&&!saute(n.parentElement))noeuds.push([n,'data',n.parentElement.dataset.cle||n.data.trim(),n.data.match(/^\s*/)[0],n.data.match(/\s*$/)[0]]);
 $$('[aria-label],[placeholder]').forEach(e=>{if(!saute(e.parentElement))for(const a of['aria-label','placeholder'])if(e.hasAttribute(a))noeuds.push([e,a,e.getAttribute(a)])});if(cles)noeuds.forEach((x,i)=>x[2]=cles[i])}
const parle=l=>{etat.langue=l;html.lang=l;html.dir=l==='ar'?'rtl':'ltr';for(const[n,a,k,g='',d='']of noeuds)a==='data'?n.data=g+tr(k)+d:n.setAttribute(a,tr(k));$('#langue').value=l;$$('[data-img]').forEach(i=>{const f=`${RACINE}img/v/${i.dataset.img}-${l}.webp`;if(i.getAttribute('src')!==f)i.src=f});document.title=tr('KMS Digitals : bornes, sites web et publicité à Bruxelles');quandLangue.forEach(f=>f());html.classList.remove('attend')},quandLangue=[];
$('#langue').onchange=e=>{const l=e.target.value;garde('langue',l);parle(l);if(RACINE==='/')adresse(l);mesure()};

// ---------- Samsung Internet, mode sombre forcé : ses images perdent un tiers de leur lumière. Une photo témoin dit combien, et on le leur rend ----------
let clair=1;
if(/SamsungBrowser/.test(navigator.userAgent)&&self.createImageBitmap)(async()=>{try{const MOYENNE=94.65,u=RACINE+'img/temoin.webp',o={premultiplyAlpha:'none',colorSpaceConversion:'none'},c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});
 const part=async s=>{const b=await createImageBitmap(s,o);c.width=b.width;c.height=b.height;x.drawImage(b,0,0);const d=x.getImageData(0,0,b.width,b.height).data;let n=0;for(let k=0;k<d.length;k+=4)n+=d[k]+d[k+1]+d[k+2];return n/d.length/.75/MOYENNE},perdu=k=>k>.35&&k<.93;
 const i=new Image;i.src=u;await i.decode();const k=await part(i);if(perdu(k)){html.classList.add('force');html.style.setProperty('--eclat',(1/k).toFixed(3))}
 const q=await part(await(await fetch(u)).blob());if(perdu(q))clair=1/q}catch{}})();

// ---------- La scène ----------
const cv=$('#scene'),LIEUX=['s0','s1','s2','s3'],SECT={s0:'accueil',s1:'bornes',s2:'sites',s3:'publicite'},lieu={};$$('.lieu').forEach(e=>lieu[e.dataset.v]=e);
let vue=null;try{vue=creeVue(cv,RACINE)}catch(e){console.warn(e)}if(/[?&]sans3d/.test(location.search))vue=null;
if(!vue)html.classList.add('sans-3d');
const EX=Object.entries(NOMS).map(([g,n])=>[n,g]);
let ici='s0',de='s0',vers=null,m=0,anim=null,W=1,H=1,fmt='p',cadres={},but={},touche=false,visible=true,choisi=false,ex=0,tEx=0,affiche=0,tAff=-9,tLieu=0;
const lum={ciel:.25,anneau:0,dedans:0,ens:0,ecran:0,tour:0,salle:1},T0=performance.now()/1000,now=()=>performance.now()/1000-T0+(test?window.__t||0:0);
const nomVue=s=>s+fmt;

// cadrage : le sujet de chaque lieu remplit la place libre entre l'en-tête et le texte
const SUJET={s0:[[-1.60,-.1,0],[1.60,-.1,0],[0,-.1,2.90],[0,-.06,3.52]],s0k:[[-1.52,-.06,3.60],[1.52,-.06,2.75]],s1:[[-.34,1.40,.60],[.34,1.40,1.93],[-.34,1.49,1.93],[.34,1.40,.60]],s2:[[-.292,4.315,1.072],[-.208,4.322,1.232],[-.292,4.315,1.232],[-.208,4.322,1.072]],s3:[[4.13,-.1,.57],[5.27,-.1,2.55]]};
const PART={s0:.87,s0k:.92,s1:.66,s2:.56,s3:.70};
// sans carte graphique : une photo par lieu, cadrée comme la scène (b : le sujet, k : l'enseigne seule, e : la place du nom sur la façade)
const FIXE={s0p:{l:906,h:1902,b:[.1322,.1668,.8678,.5509],k:[.1526,.1581,.8474,.2506],e:[.1342,.1493,.8658,.219]},s1p:{l:906,h:1902,b:[.2716,.1571,.6932,.5824]},s2p:{l:906,h:1902,b:[.2942,.1583,.6993,.543]},s3p:{l:906,h:1902,b:[.2574,.1661,.7355,.5644]},s0l:{l:1930,h:1197,b:[.5135,.1208,.8545,.724],k:[.5229,.1071,.8451,.2525],e:[.5144,.0934,.8537,.2028]},s1l:{l:1930,h:1197,b:[.3145,.108,.509,.7572]},s2l:{l:1930,h:1197,b:[.2498,.1965,.4021,.7067]},s3l:{l:1930,h:1197,b:[.5829,.1711,.8016,.797]}},pose2={};let nomFixe=null;
// sur téléphone, l'ombre commence juste au-dessus du texte : l'image reste claire et le titre se lit
const sommet={},ombre=()=>{const a=sommet[de],b=vers?sommet[vers]:a,h=100*(a+(b-a)*(vers?borne01(.3,.7,m):0)),y=$('.voile').style,haut=fmt==='p'||W<1000&&H>500;y.setProperty('--v0',haut?(h-10).toFixed(1)+'%':'50%');y.setProperty('--v1',haut?(h+5).toFixed(1)+'%':'77%')};
function mesure(){const r=$('#vitrine').getBoundingClientRect();W=Math.max(1,r.width);H=Math.max(1,r.height);const f=html.classList.contains('saisie')?fmt:W/H>1?'l':'p',change=f!==fmt;fmt=f;releve();eclaire();for(const s of LIEUX)sommet[s]=(lieu[s].querySelector('.texte').getBoundingClientRect().top-r.top)/H;ombre();const bas=sousMenu();
 if(vue){const dpr=Math.min(devicePixelRatio||1,W<700?2.5:2)*net;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
 for(const s of LIEUX){const v=nomVue(s),L=vue?.repere(v),J=L?L.J:FIXE[v],saisie=html.classList.contains('saisie')&&s==='s0',q=L?(saisie?SUJET.s0k:SUJET[s]).map(p=>L.uv(p)):(([a,b,c,d])=>[[a,b],[c,d]])(saisie?J.k:J.b),u0=Math.min(...q.map(p=>p[0])),u1=Math.max(...q.map(p=>p[0])),v0=Math.min(...q.map(p=>p[1])),v1=Math.max(...q.map(p=>p[1]));
  const t=lieu[s].querySelector('.texte').getBoundingClientRect(),bw=(u1-u0)*J.l,bh=(v1-v0)*J.h,vert=fmt==='p'||W<1000&&H>500;let x0=0,x1=W,y0=saisie?10:bas+(s==='s0'?12:8),y1=saisie?H-86:t.top-r.top-(s==='s0'?14:16),part=saisie?PART.s0k:PART[s];
  if(!vert){const g=s==='s1'||s==='s2';x0=g?0:t.width+t.left-r.left;x1=g?t.left-r.left:W;y0=H<500?bas-6:{s0:bas+30,s1:bas-16,s2:bas-20,s3:bas+16}[s];y1=H*(s==='s0'?.90:.93);part={s0:.90,s1:.6,s2:.6,s3:.7}[s]}
  const cw=W*1.05/J.l,ch=H*1.02/J.h;let z=Math.min(part*(x1-x0)/bw,Math.max(60,y1-y0)/bh);z=Math.max(z,cw,ch);if(!vert&&s!=='s2')z=Math.max(cw,ch,Math.min(z,Math.max(cw,ch)*1.18));
  let X=(x0+x1)/2-((u0+u1)/2-.5)*J.l*z,jeu=y1-y0-bh*z,Y=!vert?(y0+y1)/2-((v0+v1)/2-.5)*J.h*z:s==='s0'&&jeu<0?y0-(v0-.5)*J.h*z:y1-(v1-.5)*J.h*z-Math.max(0,jeu*(s==='s0'?.35:.45));
  const mx=J.l*z/2-W*.02,my=J.h*z/2-H*.004;if(!vert&&s==='s0')Y=Math.max(Y,(bas+(H<500?6:14))-(v0-.5)*J.h*z);X=Math.min(mx,Math.max(W-mx,X));Y=Math.min(my,Math.max(H-my,Y));
  but[s]={sx:J.l*z/W,sy:J.h*z/H,ox:2*X/W-1,oy:1-2*Y/H};pose2[s]=[X-J.l*z/2,Y-J.h*z/2,J.l*z,J.h*z]}
 if(!vue){secours();return}
 if(change||!cadres.s0||calme)for(const s of LIEUX)cadres[s]={...but[s]};if(change&&parti)vue.charge(nomVue(ici)).promesse.then(()=>{reveille();prepare()},()=>{});reveille()}
let net=1,parti=false,vise=null;

// ---------- Écrans vivants ----------
const X=vue&&{enseigne:EC.toile(1280,256),borne:EC.toile(720,1280),tel:EC.toile(540,1168),pub:EC.toile(864,1536)},teinte={};
const moyenne=(()=>{const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';return n=>{x.drawImage(X[n].canvas,0,0,4,4);const d=x.getImageData(0,0,4,4).data;let r=0,g=0,b=0;for(let i=0;i<64;i+=4){r+=(d[i]/255)**2.2;g+=(d[i+1]/255)**2.2;b+=(d[i+2]/255)**2.2}teinte[n]=[r/16,g/16,b/16]}})();
const der={};
function ecrans(t){const actif=new Set([de,vers].filter(Boolean)),cad=(n,i)=>{if(der[n]!==undefined&&t-der[n]<i)return false;der[n]=t;return true};
 const s1=actif.has('s1');if((actif.has('s0')||s1)&&cad('borne',calme?9e9:s1?1/26:1/8)){EC.borne(X.borne,calme?7.4:s1?Math.max(0,t-tLieu)+1.3:t,{accueil:!s1});vue.pose('borne',X.borne.canvas);moyenne('borne')}
 if(actif.has('s2')&&cad('tel',calme?9e9:1/26)){EC.site(X.tel,calme?1.2:Math.max(0,t-tLieu));vue.pose('tel',X.tel.canvas);moyenne('tel')}
 if(actif.has('s3')&&(t-tAff<.7||der.pub===undefined||der.cle!==cleAff())&&cad('pub',1/40)){der.cle=cleAff();EC.affiche(X.pub,affiche,calme?1:borne01(0,.55,t-tAff));vue.pose('pub',X.pub.canvas);moyenne('pub')}}
const cleAff=()=>[affiche,etat.genre,etat.nom,etat.langue].join();
const enseigne=()=>{if(!vue){if(nomFixe)EC.enseigne(nomFixe,etat.nom,1);return}EC.enseigne(X.enseigne,etat.nom);vue.pose('enseigne',X.enseigne.canvas)};
const redessine=()=>{html.style.setProperty('--m',etat.couleur);for(const k in der)delete der[k];enseigne();reveille()};

// ---------- Allumage ----------
let allume=null; // {t0, tout} : tout = première fois (anneau, salle, enseigne)
const vacille=t=>t<=0?0:t<.06?.55:t<.13?.12:t<.20?.8:t<.26?.45:borne01(.26,.7,t)*.55+.45;
function lumieres(t){if(!allume)return;const s=t-allume.t0;if(allume.tout){lum.ciel=.25+.75*borne01(0,1.1,s);lum.tour=borne01(.15,1.35,s);lum.anneau=borne01(.1,.5,s);lum.dedans=vacille(s-1.05);lum.ecran=borne01(1.45,1.8,s);lum.ens=borne01(1.5,2.6,s);if(s>2.7)fini()}
 else{lum.ens=s<.28?1-borne01(0,.22,s):borne01(.42,1.35,s);const p=s<.42?1-.45*borne01(0,.3,s):.55+.45*borne01(.42,1.0,s);lum.dedans=.55+.45*p+.10*Math.exp(-(((s-.75)/.22)**2));lum.anneau=lum.dedans;if(!allume.pose&&s>.30){allume.pose=1;allume.fait?.()}if(s>1.5)fini()}}
const fini=()=>{allume=null;Object.assign(lum,{ciel:1,anneau:1,dedans:1,ens:1,ecran:1,tour:1})};
const rallume=f=>{if(!vue||calme){f?.();fini();if(nomFixe){const s=nomFixe.canvas.style;s.animation='none';void nomFixe.canvas.offsetWidth;s.animation=''}return}if(allume?.tout){f?.();return}allume={t0:now(),fait:f};reveille()};

// ---------- Boucle ----------
let dessus=0,cx=0,cy=0,px=0,py=0,dernier=0,lente=0,image=0,arret=false;
let geste=0;const reveille=()=>{dessus=Math.max(dessus,performance.now()+400)},REPOS=60000;for(const n of['pointerdown','pointermove','keydown','scroll','focus','visibilitychange'])addEventListener(n,()=>{geste=performance.now()},{passive:true,capture:true});
function trame(h){if(!arret)requestAnimationFrame(trame);if(!visible||document.hidden||$('dialog[open]'))return;const t=now(),vif=anim||allume||h<dessus||glisse,dt=h-dernier;if(!vif&&(calme||dt<31||h-geste>REPOS))return;dernier=h;rend(t,dt);
 if(vif&&dt<200){lente=lente*.94+dt*.06;if(++image>60&&lente>27&&net>.55){net=Math.max(.55,net*.82);image=0;lente=16;mesure()}}}
function rend(t,dt=16){if(!vue||!vue.pret(nomVue(de)))return;lumieres(t);if(anim)anim(t);
 if(!choisi&&!allume&&!calme&&ici==='s0'&&!vers&&!html.classList.contains('saisie')&&t-tEx>5.2){tEx=t;exemple(ex+1)}
 for(const s of LIEUX)if(but[s])for(const k in but[s]){const c=cadres[s];c[k]+=(but[s][k]-c[k])*(1-Math.exp(-dt/130))}
 if(!allume)lum.ecran=1-(ici==='s3'&&!vers?.7*Math.exp(-(((t-tAff-.07)/.09)**2)):0);
 const bx=calme?0:Math.sin(t*.33)*.8,by=calme?0:Math.sin(t*.27+1)*.6;cx+=(px-cx)*.06;cy+=(py-cy)*.06;ecrans(t);
 vue.rendu({de:nomVue(de),vers:vers&&nomVue(vers),m,cadre:Object.fromEntries(LIEUX.map(s=>[nomVue(s),cadres[s]])),lum,teinte,dx:bx+cx,dy:by+cy,t,im:clair});cv.classList.add('pret')}
const exemple=i=>{ex=i%EX.length;rallume(()=>{etat.nom=EX[ex][0];etat.genre=EX[ex][1];etat.couleur=TEINTE[etat.genre];redessine()});une(EX[(ex+1)%EX.length][1],1)};// la photo du commerce suivant arrive d'avance

// ---------- Passer d'un lieu à l'autre ----------
const pose=(s,o,x)=>{const e=lieu[s],t=e.querySelector('.texte');e.classList.toggle('passe',o>0&&s!==ici);t.style.opacity=o;t.style.transform=x?`translateX(${x}px)`:''};
function textes(){const sens=vers?Math.sign(LIEUX.indexOf(vers)-LIEUX.indexOf(de)):0;for(const s of LIEUX){if(!vers)pose(s,s===ici?1:0,0);else if(s===de)pose(s,1-borne01(0,.36,m),-sens*60*borne01(0,.6,m));else if(s===vers)pose(s,borne01(.62,1,m),sens*60*(1-borne01(.55,1,m)));else pose(s,0,0)}const dr=s=>s==='s1'||s==='s2'?1:0,v=vers?dr(de)+(dr(vers)-dr(de))*borne01(.3,.7,m):dr(ici),y=$('.voile').style;y.setProperty('--vd',v);y.setProperty('--vg',1-v);ombre();eclaire()}
function arrive(s){if(calme)for(const k in der)delete der[k];ici=s;de=s;vers=null;m=0;anim=null;for(const k of LIEUX){const on=k===s;lieu[k].classList.toggle('ici',on);lieu[k].inert=!on}textes();marque();const h=SECT[s];try{history.replaceState(null,'',s==='s0'?location.pathname+location.search:'#'+h)}catch{}secours();prepare();if(suite){const x=suite;suite=null;if(x!==s)va(x)}}
const secours=()=>{const p=pose2[ici];if(!html.classList.contains('sans-3d')||!p)return;const v=nomVue(ici),b=$('.secours').style;b.backgroundImage=`url(${RACINE}img/v/x-${v}.webp)`;b.backgroundPosition=`${p[0]}px ${p[1]}px`;b.backgroundSize=`${p[2]}px ${p[3]}px`;
 if(!nomFixe)return;const e=FIXE[v].e,s=nomFixe.canvas.style;s.display=e?'':'none';if(e){s.left=p[0]+e[0]*p[2]+'px';s.top=p[1]+e[1]*p[3]+'px';s.width=(e[2]-e[0])*p[2]+'px';s.height=(e[3]-e[1])*p[3]+'px'}};
// la scène ne peut pas tourner ici : on passe aux photos, l'enseigne garde le nom du visiteur
const passeAuxPhotos=()=>{vue=null;html.classList.add('sans-3d');nomFixe||=EC.toile(1280,256);nomFixe.canvas.className='ens';$('.secours').append(nomFixe.canvas);fini();mesure();enseigne()};
// la lumière du menu suit le doigt d'un lieu à l'autre ; sur la façade et au devis, elle s'éteint
const menu=$('#menu'),neon=menu.querySelector('.neon');let postes={},enBas=false;
const releve=()=>{postes={};menu.querySelectorAll('[data-va]').forEach(b=>postes[b.dataset.va]=[b.offsetLeft,b.offsetWidth])};
function eclaire(){const a=postes[de],b=vers?postes[vers]:a,k=vers?borne01(.12,.82,m):0,p=a&&b?[0,1].map(i=>a[i]+(b[i]-a[i])*k):a||b;if(p){neon.style.transform=`translateX(${p[0]}px)`;neon.style.width=p[1]+'px'}neon.style.opacity=enBas||!p?0:a&&b?1:b?k:1-k}
const sousMenu=()=>parseFloat(getComputedStyle(menu).marginTop)+menu.offsetHeight;
const marque=()=>{$$('#menu [data-va]').forEach(b=>b.setAttribute('aria-current',b.dataset.va===(vers||vise||ici)&&!enBas))};
let suite=null;
function va(s,o={}){if(anim&&!o.force){suite=s;haut();return}if(s===ici&&!vers){haut();return}touche=choisi=true;const a=ici;if(vue)(s==='s3'?garnit:une)(etat.genre);if(!vue){arrive(s);haut();return}if(calme){haut();vise=s;marque();vue.charge(nomVue(s)).promesse.then(()=>{if(vise!==s)return;vise=null;arrive(s);tLieu=now();rend(now());reveille()},()=>{});return}
 const v=nomVue(s),depart=()=>{de=a;vers=s;m=o.m||0;const t0=now(),m0=m,dir=Math.abs(LIEUX.indexOf(s)-LIEUX.indexOf(a)),D=(a==='s0'&&s==='s1'||a==='s1'&&s==='s0'?1.6:1.05)*(1-m0*.6);tLieu=t0+D*.5;if(s==='s3')tAff=-9;marque();anim=t=>{const k=Math.min(1,(t-t0)/D);m=m0+(1-m0)*(o.m?1-(1-k)**3:k);textes();if(k>=1)arrive(s)}};
 haut();vise=s;marque();const part=()=>{if(vise!==s)return;vise=null;depart()};if(vue.pret(v))part();else vue.charge(v).promesse.then(part,()=>{vise=null;arrive(s)})}
const haut=()=>{if(scrollY>40)scrollTo({top:0,behavior:calme?'auto':'smooth'})};
const leger=(c=>c&&(c.saveData||/2g|3g/.test(c.effectiveType)))(navigator.connection);
const prepare=()=>{if(leger)return;const f=()=>LIEUX.forEach(s=>vue?.charge(nomVue(s)).promesse.catch(()=>{}));self.requestIdleCallback?requestIdleCallback(f,{timeout:900}):setTimeout(f,200)};

// glisser avec le doigt
let glisse=null;const zone=$('#vitrine');
zone.addEventListener('pointerdown',e=>{if(e.button||anim||e.target.closest('input,select'))return;glisse={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,h:0,sur:e.target}});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!glisse){px=(e.clientX/innerWidth*2-1)*-1;py=(e.clientY/innerHeight*2-1);reveille()}
 if(!glisse||e.pointerId!==glisse.id)return;const dx=e.clientX-glisse.x,dy=e.clientY-glisse.y;if(!glisse.h){if(Math.abs(dx)<12&&Math.abs(dy)<12)return;if(Math.abs(dy)>Math.abs(dx)*.9){glisse=null;return}glisse.h=1;try{zone.setPointerCapture(e.pointerId)}catch{}}
 const s=dx*(rtl()?-1:1)<0?1:-1,i=LIEUX.indexOf(ici)+s,c=LIEUX[i];if(!vue||!c||!vue.pret(nomVue(c))){if(vers){vers=null;m=0;textes()}px=-Math.max(-1,Math.min(1,dx/W*2));return}if(vers!==c){vers=c;de=ici;tLieu=now()}m=Math.min(.94,Math.abs(dx)/(W*.95));textes();reveille()});
const lache=e=>{const g=glisse;if(!g||e.pointerId!==g.id)return;glisse=null;if(!g.h){if(e.type==='pointerup'&&performance.now()-g.t<600)tape(e.clientX,e.clientY,g.sur);return}if(!vers)return;const v=Math.abs(e.clientX-g.x)/(performance.now()-g.t),c=vers,p=m;if(e.type==='pointerup'&&(p>.24||v>.45)){vers=null;ici=de;va(c,{m:p,force:1})}else{const t0=now();anim=t=>{const k=Math.min(1,(t-t0)/.35);m=p*(1-k)*(1-k);textes();if(k>=1)arrive(ici)}}};
addEventListener('pointerup',lache);addEventListener('pointercancel',lache);
// toucher un écran dans l'image
const coins=(s,q)=>{const L=vue.repere(nomVue(s)),k=cadres[s],Q=L.J.quads[q];return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=L.uv([0,1,2].map(i=>Q.c[i]+a*Q.u[i]+b*Q.v[i]));return[((p[0]*2-1)*k.sx+k.ox+1)/2*W,(1-((1-p[1]*2)*k.sy+k.oy))/2*H]})};
const dans=(P,x,y)=>{let r=false;for(let i=0,j=3;i<4;j=i++)if(P[i][1]>y!==P[j][1]>y&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])r=!r;return r};
const cible=(x,y)=>{if(!vue||vers)return null;const r=zone.getBoundingClientRect();x-=r.left;y-=r.top;const q={s0:'borne',s1:'borne',s2:'tel',s3:'pub'}[ici];return dans(coins(ici,q),x,y)?ici:null};
function tape(x,y,sur){if(sur.closest('button,a,input,select,label'))return;const c=cible(x,y);if(c==='s0')va('s1');else if(c==='s1')essaie();else if(c==='s2')exempleSite();else if(c==='s3')suivante()}
zone.addEventListener('mousemove',e=>{zone.style.cursor=!e.target.closest('button,a,input')&&cible(e.clientX,e.clientY)?'pointer':''});
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select,dialog')||scrollY>H*.5)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const c=LIEUX[LIEUX.indexOf(ici)+d*(rtl()?-1:1)];if(c){e.preventDefault();va(c)}});
const suivante=()=>{choisi=true;affiche++;tAff=now();if(calme||!vue)redessine();reveille()};

// ---------- Le type de commerce : un bouton, une liste ----------
const champ=$('#nom'),autre=$('#autre'),types=$('#types'),frais=()=>{for(const k in der)delete der[k];reveille()},une=(g,n=5)=>{const G=GENRES[g];G.une.concat(G.idees.filter(i=>!G.une.includes(i))).slice(0,n).forEach(i=>EC.charge(G.plats[i].i).then(frais))},garnit=g=>GENRES[g].plats.forEach(p=>EC.charge(p.i).then(frais));let appel=null;// une : les produits que montre la scène ; garnit : toute la carte, pour l'affiche, la borne d'essai et le site d'exemple. Une photo arrivée redessine les écrans
const nomme=n=>{etat.ecrit=n.trim();etat.nom=etat.ecrit||NOMS[etat.genre];const f=$('#f-commerce');if(!f.dataset.main)f.value=etat.ecrit;redessine()};
// le choix se voit partout : sur l'accueil, dans le devis et dans les réglages de la borne
const habille=b=>{b.querySelector('.med').dataset.k=etat.metier;b.querySelector('.valeur').textContent=metierDit()||tr(etat.metier?'Autre':'Choisissez');b.classList.toggle('vide',!etat.metier)};
const montreMetier=()=>{$$('.type').forEach(habille);types.querySelectorAll('[data-metier]').forEach(b=>{const k=b.dataset.metier,p=k==='autre'&&etat.metier===k&&etat.precise;b.setAttribute('aria-pressed',k===etat.metier);const m=b.lastElementChild;if(p){m.dataset.mot=p;b.setAttribute('aria-label',p)}else{delete m.dataset.mot;b.removeAttribute('aria-label')}})};
const metier=k=>{choisi=true;etat.metier=k;const g=genreDe(k),change=g!==etat.genre;etat.genre=g;if(change){etat.couleur=TEINTE[g];(ici==='s3'?garnit:une)(g)}
 const pose=()=>{if(!etat.ecrit&&!champ.value.trim())etat.nom=NOMS[g];redessine()};montreMetier();if(!visible||$('dialog[open]'))pose();else if(change||etat.nom!==NOMS[g])rallume(pose);borneE?.metier()};
// la liste se déplie autour du bouton touché, toujours entière à l'écran, même quand le clavier est ouvert
const place=()=>{if(!types.open)return;const v=visualViewport||{width:innerWidth,height:innerHeight,offsetTop:0},r=appel.getBoundingClientRect(),c=(appel.closest('.barre')||appel).getBoundingClientRect(),L=Math.min(v.width-24,Math.max(400,Math.min(460,c.width))),x=Math.max(12,Math.min(c.left+(c.width-L)/2,v.width-L-12)),S=types.style;
 S.setProperty('--l',L+'px');S.setProperty('--hm',v.height-24+'px');const h=types.offsetHeight,y=v.offsetTop+Math.max(12,Math.min(r.top-v.offsetTop+r.height/2-h/2,v.height-h-12));S.setProperty('--x',x+'px');S.setProperty('--y',y+'px');
 [['--ct',r.top-y],['--cb',y+h-r.bottom],['--cl',r.left-x],['--cr',x+L-r.right]].forEach(([k,n])=>S.setProperty(k,Math.max(0,n)+'px'))};
const ouvreTypes=b=>{appel=b;types.classList.remove('ecrit','part');montreMetier();types.showModal();place();b.setAttribute('aria-expanded',true);(types.querySelector('[aria-pressed=true]')||types.querySelector('ul button')).focus({preventScroll:true})};
const prends=k=>{types.classList.add('part');setTimeout(()=>{types.close();metier(k)},calme?0:210)};
document.addEventListener('click',e=>{const b=e.target.closest('.type');if(b)ouvreTypes(b)});types.addEventListener('close',()=>appel?.setAttribute('aria-expanded',false));
types.querySelectorAll('ul button').forEach(b=>b.onclick=()=>{const k=b.dataset.metier;if(k!=='autre'){types.querySelectorAll('ul button').forEach(x=>x.setAttribute('aria-pressed',x===b));prends(k);return}types.classList.add('ecrit');autre.value=etat.precise;place();autre.focus({preventScroll:true})});// « Autre » : le visiteur écrit son activité
$('#t-autre').addEventListener('submit',e=>{e.preventDefault();etat.precise=autre.value.trim();prends('autre')});
types.addEventListener('keydown',e=>{const B=[...types.querySelectorAll('ul button')],i=B.indexOf(document.activeElement),n={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:B.length-1}[e.key];if(n===undefined||types.classList.contains('ecrit'))return;e.preventDefault();B[(n+B.length)%B.length].focus()});
visualViewport?.addEventListener('resize',place);visualViewport?.addEventListener('scroll',place);addEventListener('resize',place);
montreMetier();

// ---------- Le nom du commerce ----------
champ.addEventListener('input',()=>{choisi=true;etat.nom=champ.value.trim()||NOMS[etat.genre];enseigne();reveille()});
$('#f-commerce').addEventListener('input',e=>{e.target.dataset.main=1});
// avec le clavier du téléphone, on ne garde que le champ et l'enseigne
const doigt=matchMedia('(pointer:coarse)').matches;
champ.addEventListener('focus',()=>{choisi=true;if(!champ.value){etat.nom=NOMS[etat.genre];enseigne()}if(doigt){petit=false;hAv=innerHeight;html.classList.add('saisie');taille();mesure()}});
champ.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement===champ)return;if(html.classList.contains('saisie')){html.classList.remove('saisie');html.style.removeProperty('--h')}mesure()},140));
$('#nommer .bt').addEventListener('mousedown',e=>e.preventDefault());// le bouton ne prend pas le focus : sinon la page bougerait sous le doigt avant le clic
let petit=false,hAv=0;const taille=()=>{const v=visualViewport;if(v&&html.classList.contains('saisie')){if(v.height<hAv*.8)petit=true;else if(petit&&v.height>hAv*.9){petit=false;champ.blur();return}html.style.setProperty('--h',Math.round(v.height)+'px');zone.scrollTop=0;scrollTo(0,0)}};visualViewport?.addEventListener('resize',()=>{taille();mesure()});
const etape=n=>{const b=$('.apres');if(n)b.classList.toggle('choix',!etat.metier);$('.avant').hidden=n;b.hidden=!n;mesure()};
$('#nommer').addEventListener('submit',e=>{e.preventDefault();choisi=true;const n=champ.value.trim();champ.blur();if(!n){champ.focus();return}scrollTo(0,0);if(!vue){rallume(()=>nomme(n));setTimeout(essaie,calme?0:1100);return}rallume(()=>nomme(n));setTimeout(()=>{etape(true);$('.apres h2').focus({preventScroll:true})},calme?0:900)});
$('#changer').onclick=()=>{etape(false);if(doigt)$('.avant .type').focus({preventScroll:true});else{champ.focus();champ.select()}};

// ---------- Fenêtres ----------
let borneE=null,siteE=null;const ouvre=d=>{d.showModal()},ferme=()=>$$('dialog[open]').forEach(d=>d.close());
const agir={nom:n=>{champ.value=n;nomme(n)},couleur:c=>{etat.couleur=c;redessine()},habille,choisir:ouvreTypes,prix:redessine,devis:p=>devisPour(p||'p1')};
const style=()=>style.p||=new Promise(r=>{const l=document.createElement('link');l.rel='stylesheet';l.href=RACINE+'css-718c0e2e/essai.css';l.onload=l.onerror=r;document.head.append(l)});
async function essaie(){choisi=true;garnit(etat.genre);const[m]=await Promise.all([import('./borne.js'),style()]);borneE||=m.creeBorne($('#essai'),agir);borneE.ouvre()}
async function exempleSite(){choisi=true;garnit(etat.genre);const[m]=await Promise.all([import('./exemple.js'),style()]);siteE||=m.creeExemple($('#exemple'),agir);siteE.ouvre()}
let aideE=null;const agirAide={borne:()=>essaie(),site:()=>exempleSite(),pub:()=>{scrollTo({top:0});va('s3')},applis:()=>ouvre($('#d-applis')),film:()=>projette('kms'),
 devis:(p,mot)=>{for(const k of p){const e=document.getElementById(k);if(e)e.checked=true}coche();const m=$('#f-message');if(mot&&!m.dataset.main){m.value=mot;grandit()}devisPour()}};
async function aider(q){choisi=true;const[m]=await Promise.all([import('./aide.js'),style()]);aideE||=m.creeAide($('#aide'),agirAide);aideE.ouvre(q)}
const grandit=()=>{const m=$('#f-message');m.style.height='auto';m.style.height=Math.min(320,m.scrollHeight+2)+'px'};$('#f-message').addEventListener('input',e=>{e.target.dataset.main=1;grandit()});$('#ouvre-aide').onclick=()=>aider();
quandLangue.push(()=>{borneE?.langue();siteE?.langue();aideE?.langue();montreMetier();$('.langue').dataset.court=etat.langue==='ar'?'ع':etat.langue.toUpperCase();redessine()});
// on vient de toucher « Télécharger » : la suite s'écrit sous cette application, et seulement là ; refermer la fenêtre l'efface
const APRES={tel:["Ouvrez le fichier téléchargé.","Si le téléphone demande votre accord, touchez Paramètres, puis autorisez cette source.","Revenez en arrière et touchez Installer."],tv:["Sur la télé, ouvrez le Play Store et installez l'application Downloader.","Ouvrez Downloader et tapez","Choisissez KMS Pack, puis autorisez l'installation quand la télé le demande."]};
const suiteAppli=a=>{$$('.suite').forEach(x=>x.remove());const tv=a.id==='l-tv',main=matchMedia('(pointer:coarse)').matches,d=document.createElement('div');d.className='suite';d.setAttribute('role','status');
 const pas=L=>`<ol>${L.map(t=>`<li>${tr(t)}${t.endsWith('tapez')?' <b dir="ltr">kmsgen.com/tv</b>':''}</li>`).join('')}</ol>`;
 d.innerHTML=`<div>${tv?pas(APRES.tv):main?pas(APRES.tel)+`<p>${tr("Téléphone Samsung : si le Bloqueur automatique empêche l'installation, désactivez-le un instant (Paramètres, Sécurité et confidentialité), puis réactivez-le.")}</p>`:`<div class="code"><img src="${RACINE}img/code-applis.png" width="104" height="104" alt=""><p>${tr("Sur un ordinateur ? Scannez ce code avec votre téléphone Android.")}</p></div>`}</div>`;
 a.closest('li').append(d);setTimeout(()=>d.scrollIntoView({block:'nearest',behavior:calme?'auto':'smooth'}),360)};
$$('.applis .tel').forEach(a=>a.addEventListener('click',()=>suiteAppli(a)));$('#d-applis').addEventListener('close',()=>$$('.suite').forEach(x=>x.remove()));
$$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',reveille)});
const FILMS={film:'Film KMS Digitals',kms:'Vidéo : comment ça marche'};// le film est large partout, avec des légendes plus grandes sur un téléphone ; « comment ça marche » y passe en vertical
const cine=$('#cinema'),lect=cine.querySelector('video');function projette(k){const f=innerHeight>innerWidth?'p':'l';cine.classList.toggle('haut',f==='p'&&k!=='film');cine.lastElementChild.hidden=k!=='film';cine.setAttribute('aria-label',tr(FILMS[k]));lect.src=`${RACINE}video/${k}-${f}-${etat.langue}.mp4?v=f6b3051a`;lect.poster=`${RACINE}video/${k}-${f}-${etat.langue}.jpg`;ouvre(cine);anime();lect.play().catch(()=>{})}cine.addEventListener('close',()=>{if(cine.open)return;lect.pause();lect.removeAttribute('src');lect.load()});
// l'image du film s'anime, sans le son, quand elle est à l'écran ; en économie de données, sur un réseau lent ou en mouvement réduit, la photo reste
const toile=$('.toile'),vif=toile.querySelector('video');let vue2=false;
const anime=()=>{if(calme||leger)return;if(!vue2||document.hidden||$('dialog[open]')){vif.pause();return}const u=`${RACINE}video/boucle-${matchMedia('(max-width:599px)').matches?'p':'l'}.mp4?v=f6b3051a`;if(vif.getAttribute('src')!==u)vif.src=u;vif.play().then(()=>toile.classList.add('vit'),()=>{})};
new IntersectionObserver(e=>{vue2=e[e.length-1].isIntersecting;anime()},{threshold:.12}).observe(toile);document.addEventListener('visibilitychange',anime);$$('dialog').forEach(d=>d.addEventListener('close',anime));
const coche=()=>$$('.tuile').forEach(t=>t.classList.toggle('prise',t.querySelector('input').checked));$$('.tuile input').forEach(i=>i.addEventListener('change',coche));
const devisPour=p=>{ferme();if(p){const e=document.getElementById(p);if(e){e.checked=true;coche()}}$('#contact').scrollIntoView({behavior:calme?'auto':'smooth'})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-aide],[data-va],[data-essai],[data-exemple],[data-affiche],[data-detail],[data-film],a[href="#contact"]');if(!b)return;const d=b.dataset;if('aide'in d)aider();else if(d.va){e.preventDefault();va(d.va)}else if('essai'in d)essaie();else if('exemple'in d)exempleSite();else if('affiche'in d)suivante();else if(d.detail)ouvre(document.getElementById(d.detail));else if(d.film)projette(d.film);else{e.preventDefault();devisPour(d.projet)}});

// ---------- Devis ----------
let corps='';$('#devis').addEventListener('submit',e=>{e.preventDefault();const P=$$('#devis [type=checkbox]:checked').map(x=>tr(x.value)),v=i=>$('#f-'+i).value.trim(),l=[];const c=v('commerce');l.push(tr('Bonjour,'),'',P.length?tr('Je souhaite un devis pour :')+' '+P.join(rtl()?'، ':', '):tr('Je souhaite un devis.'));const q=metierDit();if(c||q)l.push(tr('Mon commerce :')+' '+(c&&q?`${c} (${q})`:c||q));if(v('tel'))l.push(tr('Mon téléphone :')+' '+v('tel'));if(v('message'))l.push('',v('message'));corps=l.join('\n');const sujet=tr('Demande de devis')+(c?' : '+c:'');
 $('#gmail').href='https://mail.google.com/mail/?view=cm&fs=1&to=contact@kmsgen.com&su='+encodeURIComponent(sujet)+'&body='+encodeURIComponent(corps);$('#retour').textContent=tr('Vérifiez le message dans votre messagerie, puis envoyez-le.');$('#secours').hidden=false;location.href='mailto:contact@kmsgen.com?subject='+encodeURIComponent(sujet)+'&body='+encodeURIComponent(corps.replace(/\n/g,'\r\n'))});
$('#copie-message').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(corps)}catch{const t=document.createElement('textarea');t.value=corps;document.body.append(t);t.select();document.execCommand('copy');t.remove()}b.textContent=tr('Copié');setTimeout(()=>b.textContent=tr('Copier le message'),2200)};

// ---------- Départ ----------
let auDevis=false;const suit=()=>{const b=scrollY>H*.55,c=b&&$('#contact').getBoundingClientRect().top<innerHeight*.55;if(c!==auDevis){auDevis=c;$('#menu .devis').setAttribute('aria-current',c)}if(b!==enBas){enBas=b;menu.classList.toggle('bas',b);marque();eclaire()}};addEventListener('scroll',suit,{passive:true});
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)reveille()}).observe(zone);
addEventListener('resize',()=>{if(!html.classList.contains('saisie'))mesure()});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!vue)return;arret=true;passeAuxPhotos()});
const adresse=l=>history.replaceState(null,'',(l==='fr'?'/':`/${l}/`)+location.search+location.hash);
// à l'adresse générale, le site s'ouvre dans la langue déjà choisie, sinon dans celle de l'appareil (langue.js) ; /nl/, /en/… gardent la leur
{const racine=RACINE==='/',l=!racine||location.pathname==='/'?html.dataset.sienne||'fr':html.lang;if(racine&&l!==html.lang)adresse(l);parle(l)}
const ancre={bornes:'s1',sites:'s2',publicite:'s3'}[location.hash.slice(1)];LIEUX.forEach(k=>lieu[k].inert=k!=='s0');textes();mesure();
Promise.all(['400 40px "Tenor Sans"','400 40px "Red Hat Display"','600 40px "Red Hat Display"','700 40px "Red Hat Display"','800 40px "Red Hat Display"','900 40px "Red Hat Display"'].map(f=>document.fonts.load(f,'aéA')).concat(rtl()?[document.fonts.load('500 40px Alexandria','م')]:[])).catch(()=>{}).then(()=>{mesure();redessine()});
if(vue){Promise.all(GENRES.cafe.une.map(i=>EC.charge(GENRES.cafe.plats[i].i))).then(()=>{delete der.borne});
 vue.charge(nomVue('s0')).promesse.then(()=>{enseigne();tEx=now()+3;if(calme)fini();else{allume={t0:now()+.15,tout:1}}if(ancre)setTimeout(()=>va(ancre),calme?0:300);requestAnimationFrame(trame);parti=true;prepare();une(EX[1][1],1);if(!leger)setTimeout(()=>une(etat.genre),1500)},passeAuxPhotos)}else{passeAuxPhotos();if(ancre)va(ancre)}
// les fenêtres s'ouvrent sans attendre : leur code arrive pendant que le visiteur regarde la façade
if(!leger)setTimeout(()=>{const f=()=>{style();for(const k of['borne','exemple','aide'])import(`./${k}.js`).catch(()=>{})};self.requestIdleCallback?requestIdleCallback(f,{timeout:5000}):f()},2500);
// adresses directes : #essai ouvre la borne d'essai, #applications les applis, #video le film
{const l={essai:essaie,applications:()=>ouvre($('#d-applis')),video:()=>$('#film').scrollIntoView()}[location.hash.slice(1)];if(l)setTimeout(()=>{l();history.replaceState(null,'',location.pathname+location.search)},calme?0:700)}
const pj={borne:'p1',site:'p2',publicite:'p3'}[new URLSearchParams(location.search).get('projet')];if(pj)devisPour(pj);
if(test)window.KMS={va,lum,rend,mesure,get etat(){return{ici,de,vers,m,W,H,fmt,cadres,but,net}},vue,fini,etatD:etat,coins,fige(){arret=true;for(const s of LIEUX)Object.assign(cadres[s],but[s])},pose(s,mm=0,v=null){de=ici=s;vers=v;m=mm;textes();for(const k of LIEUX){lieu[k].classList.toggle('ici',k===s);Object.assign(cadres[k],but[k])}},temps(t){tLieu=0;return t},exemple(i){[etat.nom,etat.genre]=EX[i];etat.couleur=TEINTE[etat.genre];redessine()},affiche(i){affiche=i;tAff=-9;delete der.pub}};
