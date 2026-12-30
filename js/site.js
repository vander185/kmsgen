// KMS Digitals : la vitrine, ses quatre lieux, les langues et le devis.
import{etat,tr,trL,lienWa,NOMS,RACINE,GENRES,TEINTE,rtl,LANGUES,genreDe,metierDit}from'./donnees.js';
import*as EC from'./ecrans.js';
import{creeVue,lieuDe,ecranDe,optique,FOYER,AMPLI}from'./vue.js';
import{creeDevis}from'./devis.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],html=document.documentElement;
const VIDEO='/video/';
const garde=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},lit=k=>{try{return localStorage.getItem(k)}catch{return null}};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,test=html.hasAttribute('data-test');
const entre=(a,b,x)=>Math.min(b,Math.max(a,x)),borne01=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};

// ---------- Langues : la page est écrite en français, on traduit en place ----------
const cles=(()=>{const e=$('#cles');return e?JSON.parse(e.textContent):null})(),noeuds=[];
{const saute=n=>n.closest('script,#langue,#essai,#exemple,#aide,[data-nom],.rep bdi'),w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(n.data.trim()&&!saute(n.parentElement))noeuds.push([n,'data',n.parentElement.dataset.cle||n.data.trim(),n.data.match(/^\s*/)[0],n.data.match(/\s*$/)[0]]);
 $$('[aria-label],[placeholder]').forEach(e=>{if(!saute(e.parentElement))for(const a of['aria-label','placeholder'])if(e.hasAttribute(a))noeuds.push([e,a,e.getAttribute(a)])});if(cles)noeuds.forEach((x,i)=>x[2]=cles[i])}
const parle=l=>{etat.langue=l;html.lang=l;html.dir=l==='ar'?'rtl':'ltr';for(const[n,a,k,g='',d='']of noeuds)a==='data'?n.data=g+tr(k)+d:n.setAttribute(a,tr(k));$('#langue').value=l;$$('[data-img]').forEach(i=>{const f=`${RACINE}img/v/${i.dataset.img}-${l}.webp`;if(i.getAttribute('src')!==f)i.src=f});$$('[data-wa]').forEach(a=>a.href=lienWa());$$('[data-autre]').forEach(e=>e.lang={fr:'nl',es:'en'}[l]||'fr');document.title=tr('KMS Digitals : informatique, applications, IA et publicité à Bruxelles');quandLangue.forEach(f=>f());html.classList.remove('attend')},quandLangue=[];
$('#langue').onchange=e=>{const l=e.target.value;garde('langue',l);parle(l);if(RACINE==='/')adresse(l);mesure()};

// ---------- Samsung Internet, mode sombre forcé : ses images perdent un tiers de leur lumière. Une photo témoin dit combien, et on le leur rend ----------
let clair=1;
if(/SamsungBrowser/.test(navigator.userAgent)&&self.createImageBitmap)(async()=>{try{const MOYENNE=94.65,u=RACINE+'img/temoin.webp',o={premultiplyAlpha:'none',colorSpaceConversion:'none'},c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});
 const part=async s=>{const b=await createImageBitmap(s,o);c.width=b.width;c.height=b.height;x.drawImage(b,0,0);const d=x.getImageData(0,0,b.width,b.height).data;let n=0;for(let k=0;k<d.length;k+=4)n+=d[k]+d[k+1]+d[k+2];return n/d.length/.75/MOYENNE},perdu=k=>k>.35&&k<.93;
 const i=new Image;i.src=u;await i.decode();const k=await part(i);if(perdu(k)){html.classList.add('force');html.style.setProperty('--eclat',(1/k).toFixed(3))}
 const q=await part(await(await fetch(u)).blob());if(perdu(q))clair=1/q}catch{}})();

// ---------- Un anneau de repère pour qui se déplace au clavier, et seulement alors ----------
addEventListener('keydown',e=>{if(/^(Tab|Arrow|Home|End|Page|Enter| )/.test(e.key))html.classList.add('clavier')},true);for(const n of['pointerdown','touchstart','mousedown'])addEventListener(n,()=>html.classList.remove('clavier'),{capture:true,passive:true});

// ---------- La scène ----------
const cv=$('#scene'),LIEUX=['s0','s1','s2','s3'],SECT={s0:'accueil',s1:'bornes',s2:'sites',s3:'publicite'},lieu={};$$('.lieu').forEach(e=>lieu[e.dataset.v]=e);
const visite=$('#visite'),doigt=matchMedia('(pointer:coarse)').matches;let lieuX=0,vit=0,pasV=1,finV=0,decal=0;
const mobile=matchMedia('(max-width:699px) and (min-height:501px)');// téléphone debout
// sur téléphone, l'aide IA et la langue sont dans la barre ; ailleurs, elles restent dans l'en-tête
const ranger=()=>{const A=$('#ouvre-aide'),L=$('.langue'),G=$('#garde');if(G&&!G.hidden&&G.contains(A))return;$('#menu .devis').before(A);$('#menu .devis').after(L)};ranger();
let vue=null;try{vue=creeVue(cv,RACINE)}catch(e){console.warn(e)}if(/[?&]sans3d/.test(location.search))vue=null;
if(!vue)html.classList.add('sans-3d');
const EX=Object.entries(NOMS).map(([g,n])=>[n,g]);
let ici='s0',de='s0',vers=null,m=0,anim=null,W=1,H=1,fmt='p',cadres={},but={},touche=false,visible=true,choisi=false,ex=0,tEx=0,affiche=0,vueAff=0,tAff=-9;const tL={s1:0,s2:0};
const lum={ciel:.25,anneau:0,dedans:0,ens:0,ecran:0,tour:0,salle:1},T0=performance.now()/1000,now=()=>performance.now()/1000-T0+(test?window.__t||0:0);
const nomVue=s=>s+fmt;

// cadrage : le sujet de chaque lieu remplit la place libre entre l'en-tête et le texte
const SUJET={s0:[[-1.60,-.1,0],[1.60,-.1,0],[0,-.1,2.90],[0,-.06,3.52]],s0k:[[-1.52,-.06,3.60],[1.52,-.06,2.75]],s1:[[-.34,1.40,.60],[.34,1.40,1.93],[-.34,1.49,1.93],[.34,1.40,.60]],s2:[[-.292,4.315,1.072],[-.208,4.322,1.232],[-.292,4.315,1.232],[-.208,4.322,1.072]],s3:[[4.13,-.1,.57],[5.27,-.1,2.55]]};
const PART={s0:.87,s0k:.92,s1:.66,s2:.56,s3:.70};
// sans carte graphique : une photo par lieu, cadrée comme la scène (b : le sujet, k : l'enseigne seule, e : la place du nom sur la façade)
const FIXE={s0p:{l:906,h:1902,b:[.1322,.1668,.8678,.5509],k:[.1526,.1581,.8474,.2506],e:[.1342,.1493,.8658,.219]},s1p:{l:906,h:1902,b:[.2716,.1571,.6932,.5824]},s2p:{l:906,h:1902,b:[.2942,.1583,.6993,.543]},s3p:{l:906,h:1902,b:[.2574,.1661,.7355,.5644]},s0l:{l:1930,h:1197,b:[.5135,.1208,.8545,.724],k:[.5229,.1071,.8451,.2525],e:[.5144,.0934,.8537,.2028]},s1l:{l:1930,h:1197,b:[.3145,.108,.509,.7572]},s2l:{l:1930,h:1197,b:[.2498,.1965,.4021,.7067]},s3l:{l:1930,h:1197,b:[.5829,.1711,.8016,.797]}},pose2={};let nomFixe=null;
// sur téléphone, l'ombre commence juste au-dessus du texte et devient pleine avant lui : l'image reste claire et aucun titre n'est posé dessus
const sommet={},cotes={},ombre=()=>{const S=html.classList.contains('saisie'),bas0=s=>mobile.matches&&s==='s0'&&!S,q=vers?borne01(.3,.7,m):0,mi=f=>{const a=f(de);return vers?a+(f(vers)-a)*q:a},h=H*mi(s=>sommet[s]),y=$('.voile').style,haut=fmt==='p'||W<1000&&H>500,c=mi(s=>s==='s3'?1:0),k=mi(s=>s==='s3'||bas0(s)&&cotes[s]?.[0]>0?1:0),gr=H>500;/* c : devant l'affiche, l'ombre du bas s'écarte ; le prix reste bien éclairé */for(const[n,i,p,l]of[['--v0',0,-60+22*c,(gr?66:50)+18*c],['--v1',1,-12,(gr?90:77)+7*c],['--v2',2,26,100]])y.setProperty(n,haut?(h+mi(s=>bas0(s)?[-34,-15,-1][i]:p)).toFixed(1)+'px':l.toFixed(1)+'%');y.setProperty('--vc',k.toFixed(3));y.setProperty('--vb',mi(s=>cotes[s]?.[0]||0).toFixed(1)+'px');y.setProperty('--ve',mi(s=>cotes[s]?.[1]||0).toFixed(1)+'px');const plus=W>=600||H<=600?.10:0,nuit={s0:.48+plus,s1:.58+plus,s2:.67+plus,s3:.52},N=mi(s=>bas0(s)?1:nuit[s]);/* le cadre est vide : c'est la scène entière qui s'assombrit un peu en bas, assez pour lire le blanc */y.setProperty('--va',(haut?mi(s=>bas0(s)?.70:nuit[s]*.42):.16).toFixed(3));y.setProperty('--vf',(haut?N:.42).toFixed(3));y.setProperty('--vt',1)};
// la hauteur de l'écran sans le clavier : la page garde sa longueur quand on écrit
const sonde=document.createElement('i');sonde.className='sonde';document.body.append(sonde);let hFixe=0,lFixe=0,tFixe=0;
const fixe=force=>{clearTimeout(tFixe);const h=sonde.offsetHeight,ecrit=document.activeElement?.matches('input:not([type=checkbox]),textarea');if(!h||h===hFixe)return;if(!force&&innerWidth===lFixe&&(ecrit||h<hFixe)){if(!ecrit)tFixe=setTimeout(()=>{fixe(1);mesure()},700);return}hFixe=h;lFixe=innerWidth;html.style.setProperty('--h0',h+'px')};
// le texte d'attente d'un champ tient toujours en entier : sa taille suit la place, la langue et le téléphone
const stylo=document.createElement('canvas').getContext('2d'),ajuste=()=>{for(const e of $$('.rang input,#t-autre input')){if(!e.offsetWidth)continue;const s=getComputedStyle(e),d=e.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-3;stylo.font=`${getComputedStyle(e,'::placeholder').fontWeight} ${s.fontSize} ${s.fontFamily}`;e.style.setProperty('--pl',Math.min(1,Math.max(.66,d/stylo.measureText(e.placeholder).width)).toFixed(3)+'em')}};
function mesure(){fixe();grossit();calibre();ajusteBarre();ajuste();const r=$('#vitrine').getBoundingClientRect(),h0=H;W=Math.max(1,r.width);H=Math.max(1,r.height);pasV=visite.offsetHeight/4*.92;finV=visite.offsetHeight-H;if(parti&&vue&&doigt&&!calme&&!html.classList.contains('saisie')&&Math.abs(H-h0)<220)decal+=h0-H;const f=html.classList.contains('saisie')?fmt:W/H>1?'l':'p',change=f!==fmt;fmt=f;releve();eclaire();for(const s of LIEUX)sommet[s]=(lieu[s].querySelector('.texte').getBoundingClientRect().top-r.top)/H;ombre();const bas=sousMenu(),basDe=s=>mobile.matches&&s!=='s0'?barreFine()+6:bas;// sur téléphone, passé la façade, il ne reste en haut que la barre fine
 if(vue){const dpr=Math.min(devicePixelRatio||1,W<700?2.5:2)*net;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
 for(const s of LIEUX){const v=nomVue(s),L=vue?.repere(v),J=L?L.J:FIXE[v],saisie=html.classList.contains('saisie')&&s==='s0',q=L?(saisie?SUJET.s0k:SUJET[s]).map(p=>L.uv(p)):(([a,b,c,d])=>[[a,b],[c,d]])(saisie?J.k:J.b),u0=Math.min(...q.map(p=>p[0])),u1=Math.max(...q.map(p=>p[0])),v0=Math.min(...q.map(p=>p[1])),v1=Math.max(...q.map(p=>p[1]));
  const t=lieu[s].querySelector('.texte').getBoundingClientRect(),bw=(u1-u0)*J.l,bh=(v1-v0)*J.h,vert=fmt==='p'||W<1000&&H>500;let haute=mobile.matches&&s==='s0'&&!saisie,x0=0,x1=W,y0=saisie?10:basDe(s)+(s==='s0'?haute?9:12:8),y1=saisie?H-86:t.top-r.top-({s0:haute?28:20,s3:46}[s]||26),part=saisie?PART.s0k:haute?.93:PART[s];
  if(!vert){const g=s==='s1'||s==='s2';x0=g?0:Math.max(t.width+t.left-r.left,s==='s3'?W*.5:0);x1=g?t.left-r.left:W;y0=H<500?bas-6:{s0:bas+30,s1:bas-16,s2:bas-20,s3:bas+16}[s];y1=H*(s==='s0'?.90:.93);part={s0:.90,s1:.6,s2:.6,s3:.7}[s]}
  const cw=W*(doigt?1.015:1.05)/J.l,ch=H*1.02/J.h;let z=Math.min(part*(x1-x0)/bw,Math.max(60,y1-y0)/bh);if(haute)z=Math.min(z,H*.435/bh);const etroit=haute?.5:vert&&s==='s3'?.9:1;z=Math.max(z,cw*etroit,haute?0:ch);/* téléphone : la façade tient dans le haut de l'écran, enseigne comprise ; plus étroite que lui, ses côtés fondent dans la nuit */if(!vert&&s!=='s2')z=Math.max(cw,ch,Math.min(z,Math.max(cw,ch)*1.18));
  let X=(x0+x1)/2-((u0+u1)/2-.5)*J.l*z,jeu=y1-y0-bh*z,Y=!vert?(y0+y1)/2-((v0+v1)/2-.5)*J.h*z:jeu<0?y0-(v0-.5)*J.h*z:y1-(v1-.5)*J.h*z-Math.max(0,jeu*(haute?.6:s==='s0'?.35:.45));
  const mx=J.l*z/2-W*(doigt?.004:.02),my=J.h*z/2-H*.004,plus=vert?J.h*z*.1:0;if(!vert&&s==='s0')Y=Math.max(Y,(bas+(H<500?6:14))-(v0-.5)*J.h*z);if(J.l*z>=W)X=Math.min(mx,Math.max(W-mx,X));{const v=Math.max(0,(W-J.l*z)/2+Math.abs(X-W/2));cotes[s]=s==='s3'?[v,v*3.4]:s==='s0'&&haute?[v,v?v+44:0]:[0,0]}/* téléphone peu haut : l'affiche entière d'abord ; les bords de la photo fondent dans le bleu nuit */Y=Math.min(my+plus,haute?Y:Math.max(H-my,Y));
  but[s]={sx:J.l*z/W,sy:J.h*z/H,ox:2*X/W-1,oy:1-2*Y/H};pose2[s]=[X-J.l*z/2,Y-J.h*z/2,J.l*z,J.h*z]}
 if(!vue){secours();filPose();return}
 if(change||!cadres.s0||calme)for(const s of LIEUX)cadres[s]={...but[s]};filPose();if(change&&parti)vue.charge(nomVue(ici)).promesse.then(()=>{reveille();prepare()},()=>{});reveille()}
let net=1,parti=false,vise=null;
// un téléphone réglé sur de grands textes les agrandit aussi ici : on mesure de combien, et le haut de la page garde ses proportions (il ne grandit que de 6 % au plus)
const etalon=document.createElement('i');etalon.className='etalon';etalon.textContent='K';document.body.append(etalon);
let gros=1;const grossit=()=>{const z=gros=etalon.offsetHeight/100||1;const u=Math.abs(z-1)<.02;html.style.setProperty('--zh',u?1:(Math.min(z,1.06)/z).toFixed(4));html.style.setProperty('--z1',u?1:(1/z).toFixed(4))};
// la barre du téléphone, selon la place et la langue : le mot Menu à côté des trois traits ; sinon les traits seuls ; sinon le nom plus serré, puis sans le logo
const calibre=()=>{if(!mobile.matches)return;const n=$('#menu'),C=n.classList,P=()=>[...n.children].filter(e=>e.matches('.enhaut,.aider,.devis,.langue')),c=getComputedStyle(n),bord=parseFloat(c.paddingLeft)+parseFloat(c.paddingRight)+3*parseFloat(c.columnGap);for(const s of[[],['petit'],['petit','nu'],['petit','nu','fin'],['petit','logo']]){C.remove('mots','petit','nu','fin','logo');C.add(...s);if(P().reduce((t,e)=>t+e.getBoundingClientRect().width+parseFloat(getComputedStyle(e).marginLeft)*(e.matches('.devis')?2:0),bord+6)<=n.clientWidth)break}C.add('pret')};
// la hauteur réelle de la barre, pour que l'enseigne reste entière dessous, même si un libellé passe sur deux lignes
const ajusteBarre=()=>{const n=$('#menu');if(!mobile.matches){n.style.removeProperty('--h');n.style.removeProperty('--h1');html.style.removeProperty('--mb');return}const h=Math.ceil(n.getBoundingClientRect().height);if(h<80)return;n.style.setProperty('--h',h+'px');n.style.setProperty('--h1',(h+5)+'px');html.style.setProperty('--mb',(h+5)+'px')};

// ---------- Écrans vivants ----------
const X=vue&&{enseigne:EC.toile(1280,256),borne:EC.toile(720,1280),tel:EC.toile(540,1168),pub:EC.toile(864,1536)},teinte={};
const moyenne=(()=>{const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';return n=>{x.drawImage(X[n].canvas,0,0,4,4);const d=x.getImageData(0,0,4,4).data;let r=0,g=0,b=0;for(let i=0;i<64;i+=4){r+=(d[i]/255)**2.2;g+=(d[i+1]/255)**2.2;b+=(d[i+2]/255)**2.2}teinte[n]=[r/16,g/16,b/16]}})();
const der={};
function ecrans(t){const actif=new Set([de,vers].filter(Boolean)),cad=(n,i)=>{if(der[n]!==undefined&&t-der[n]<i)return false;der[n]=t;return true};
 const s1=actif.has('s1');if((actif.has('s0')||s1)&&cad('borne',calme?9e9:s1?1/26:1/8)){EC.borne(X.borne,calme?7.4:s1?Math.max(0,t-tL.s1)+1.3:t,{accueil:!s1});vue.pose('borne',X.borne.canvas);moyenne('borne')}
 if(actif.has('s2')&&cad('tel',calme?9e9:1/26)){EC.site(X.tel,calme?1.2:Math.max(0,t-tL.s2));vue.pose('tel',X.tel.canvas);moyenne('tel')}
 if(actif.has('s3')&&(der.pub===undefined||der.cle!==cleAff())&&cad('pub',lente>21?1/40:1/70)){if(peintAff(X.pub,t))der.cle=cleAff();vue.pose('pub',X.pub.canvas);moyenne('pub')}}
const cleAff=()=>[vueAff,etat.genre,etat.nom,etat.langue].join();
// l'affiche glisse comme sur un panneau déroulant, vite et sans à-coup : l'ancienne s'en va, la suivante arrive derrière un fin joint sombre. Rend vrai quand elle est en place
const NA=4,DUREE=.44;let rouleau=null,sensAff=1,voulue=0;
const peintAff=(x,t)=>{const k=!rouleau?1:entre(0,1,(t-tAff)/DUREE);if(k>=1){EC.affiche(x,vueAff);compte();return true}
 if(!der.suit){der.suit=1;EC.affiche(rouleau[1],vueAff)}const h=x.canvas.height;if(calme){if(k>=.45)compte();x.fillStyle='#070B1C';x.fillRect(0,0,x.canvas.width,h);x.globalAlpha=k<.45?1-borne01(0,.45,k):borne01(.45,1,k);x.drawImage(rouleau[k<.45?0:1].canvas,0,0);x.globalAlpha=1;return false}/* mouvement réduit demandé par l'appareil : un fondu, l'une puis l'autre */const e=1-(1-k)**3,p=h*1.02*sensAff;if(e>.5)compte();/* le numéro change à l'instant où la nouvelle affiche occupe l'écran */x.fillStyle='#070B1C';x.fillRect(0,0,x.canvas.width,h);x.drawImage(rouleau[0].canvas,0,-e*p);x.drawImage(rouleau[1].canvas,0,(1-e)*p);return false};
const enseigne=()=>{if(!vue){if(nomFixe)EC.enseigne(nomFixe,etat.nom,1);return}EC.enseigne(X.enseigne,etat.nom);vue.pose('enseigne',X.enseigne.canvas)};
const redessine=()=>{html.style.setProperty('--m',etat.couleur);for(const k in der)delete der[k];enseigne();if(affF)roule();if(borneF)poseBorne();reveille()};

// ---------- Allumage ----------
let allume=null; // {t0, tout} : tout = première fois (anneau, salle, enseigne)
const vacille=t=>t<=0?0:t<.06?.55:t<.13?.12:t<.20?.8:t<.26?.45:borne01(.26,.7,t)*.55+.45;
function lumieres(t){if(!allume)return;const s=t-allume.t0;if(allume.tout){lum.ciel=.25+.75*borne01(0,1.1,s);lum.tour=borne01(.15,1.35,s);lum.anneau=borne01(.1,.5,s);lum.dedans=vacille(s-1.05);lum.ecran=borne01(1.45,1.8,s);lum.ens=borne01(1.5,2.6,s);if(s>2.7)fini()}
 else{lum.ens=s<.28?1-borne01(0,.22,s):borne01(.42,1.35,s);const p=s<.42?1-.45*borne01(0,.3,s):.55+.45*borne01(.42,1.0,s);lum.dedans=.55+.45*p+.10*Math.exp(-(((s-.75)/.22)**2));lum.anneau=lum.dedans;if(!allume.pose&&s>.30){allume.pose=1;allume.fait?.()}if(s>1.5)fini()}}
const fini=()=>{allume=null;Object.assign(lum,{ciel:1,anneau:1,dedans:1,ens:1,ecran:1,tour:1})};
const rallume=f=>{if(!vue||calme){f?.();fini();if(nomFixe){const s=nomFixe.canvas.style;s.animation='none';void nomFixe.canvas.offsetWidth;s.animation=''}return}if(allume?.tout){f?.();return}allume={t0:now(),fait:f};reveille()};

// ---------- Le fil : une ligne de lumière va de la bulle à l'écran dont elle parle : la borne, le téléphone ou l'affiche ----------
const fil=$('#fil'),fx=fil.getContext('2d'),mire=$('.mire'),VISEE={s0:'borne',s1:'borne',s2:'tel',s3:'pub'};let filA=null,filB=null,filR=null,filT=null,filE=-9,filPlace=true,balX=0,balY=0;/* filB : la bulle ; filR : la zone peinte ; filT : début du tracé ; filE : départ de la dernière étincelle */
const debout=()=>fmt==='p'||W<1000&&H>500;
// les quatre coins de l'écran, en pixels : haut gauche, haut droite, bas droite, bas gauche. Ils suivent le léger balancement de la caméra
const viseur=(k=cadres[ici])=>{const v=nomVue(ici),Q=ecranDe(v,VISEE[ici]),p=pose2[ici],[ox,oy]=optique(v),a=AMPLI[ici];return[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j])=>{const[u,w,d]=lieuDe(v,[0,1,2].map(n=>Q.c[n]+i*Q.u[n]+j*Q.v[n]));if(!vue||!k)return[p[0]+u*p[2],p[1]+w*p[3]];const e=1/FOYER[ici]-1/d;return[((u*2-1)*k.sx+k.ox+ox*k.sx*balX*a*e+1)/2*W,(1-(1-w*2)*k.sy-k.oy-oy*k.sy*balY*a*.6*e)/2*H]})};
// le trajet : il quitte la bulle, tourne deux fois et s'arrête au bord de l'écran. a et b : la place des mots, au-dessus de la ligne
const auBord=(p,q,y)=>p[0]+(q[0]-p[0])*entre(0,1,(y-p[1])/(q[1]-p[1]||1)),chemin=Q=>{const B=filB,t=entre(8,16,W*.02);if(debout()){const T=ici==='s0'&&mobile.matches,y=Q[1][1]+(Q[2][1]-Q[1][1])*(T?.70:.64),x1=auBord(Q[1],Q[2],y)+(ici==='s2'?12:6),x=T?Math.min(B.d-25,Math.max(x1+58,arche(1.60)+9)):Math.min(B.d-30,x1+entre(58,112,(B.d-30-x1)*.92));/* téléphone, façade : le fil descend à droite de l'arche, sans la toucher */if(x<x1-4&&x>Q[3][0]){const yb=Q[3][1]+(Q[2][1]-Q[3][1])*(x-Q[3][0])/(Q[2][0]-Q[3][0]);return{P:[[x,B.h],[x,Math.min(B.h-10,yb+(ici==='s2'?14:9))]],a:0,b:0,y:yb}}/* le cadre est sous l'écran : la ligne s'arrête à son bord du bas */return x-t<x1+4?{P:[[x,B.h],[x,Math.min(B.h-10,y)]],a:0,b:0,y}:{P:[[x,B.h],[x,y+t],[x-t,y],[x1,y]],a:x1+(T?5:9),b:T?arche(1.43)-3:x-t-2,y}}
 const g=(B.g+B.d)/2<(Q[0][0]+Q[1][0])/2,s=g?1:-1,[p,q]=g?[Q[0],Q[3]]:[Q[1],Q[2]],x0=g?B.d:B.g,y=entre(p[1]+12,q[1]-12,p[1]+(q[1]-p[1])*.30),x1=auBord(p,q,y)-(ici==='s2'?14:8)*s,y0=B.h+(B.b-B.h)*.42,L=(x1-x0)*s,d=Math.min(Math.abs(y-y0),Math.max(0,L-46)),yd=entre(B.h+24,B.b-24,y),y2=y0+Math.sign(y-y0)*d,x=x0+s*entre(16,Math.max(16,L-d-30),L*.2);
 return{P:d<10?[[x0,yd],[auBord(p,q,yd)-(ici==='s2'?14:8)*s,yd]]:[[x0,y0],[x,y0],[x+d*s,y2],[x1,y2]],a:Math.max(x+d+6,x1-190),b:x1-10,y:d<10?yd:y2}};
// le bord droit de l'arche, à la hauteur de son milieu, en pixels. n : le rayon
const arche=n=>{const v=nomVue('s0'),p=pose2.s0,k=but.s0,[u]=lieuDe(v,[n,-.1,1.3]);return vue&&k?((u*2-1)*k.sx+k.ox+1)/2*W:p[0]+u*p[2]};
const encart=s=>s==='s0'?lieu.s0.querySelector('.avant:not([hidden])>.encart,.apres:not([hidden])>.encart'):lieu[s].querySelector('.encart');
const filPose=()=>{const b=encart(ici);if(!b||!pose2[ici])return;const r=zone.getBoundingClientRect(),q=b.getBoundingClientRect(),dy=new DOMMatrixReadOnly(getComputedStyle(lieu[ici].querySelector('.texte')).transform).m42;filB={g:q.left-r.left,h:q.top-r.top-dy,d:q.right-r.left,b:q.bottom-r.top-dy};for(const k of LIEUX){const e=encart(k);if(e)boite(e)}peintBarre();
 const Q=viseur(but[ici]),X=Q.map(p=>p[0]),Y=Q.map(p=>p[1]),c=chemin(Q),bord=ici==='s0'?34:44,x0=Math.floor(Math.max(0,Math.min(...X,...c.P.map(p=>p[0]))-bord)),y0=Math.floor(Math.max(0,Math.min(...Y,...c.P.map(p=>p[1]))-bord)),x1=Math.ceil(Math.min(W,Math.max(...X,...c.P.map(p=>p[0]))+bord)),y1=Math.ceil(Math.min(H,Math.max(...Y,...c.P.map(p=>p[1]))+bord)),dpr=Math.min(devicePixelRatio||1,ici==='s0'?3:2);
 filA=[c.P[0][0]-filB.g,c.P[0][1]-filB.h];filR=[x0,y0,x1-x0,y1-y0,dpr];fil.width=Math.max(1,(x1-x0)*dpr);fil.height=Math.max(1,(y1-y0)*dpr);fil.style.cssText=`left:${x0}px;top:${y0}px;width:${x1-x0}px;height:${y1-y0}px`;
 // les mots tiennent au-dessus de la ligne, sinon ils ne s'affichent pas
 const l=c.b-c.a;mire.style.maxWidth=Math.max(0,l)+'px';mire.style.width='max-content';mire.style.textAlign=debout()?'left':'right';filPlace=ici==='s0'&&l>40&&mire.scrollWidth<=l+1&&mire.offsetHeight<(mobile.matches?46:debout()?40:25);if(!filPlace&&ici==='s0'&&l>40){mire.style.maxWidth='none';mire.style.width='max-content';filPlace=mire.scrollWidth<=Math.max(l,W-c.a-12)+1&&mire.offsetHeight<28;if(filPlace)mire.style.maxWidth=Math.ceil(mire.scrollWidth+2)+'px'}if(filPlace&&mobile.matches&&mire.offsetHeight>28){const q=document.createRange();q.selectNodeContents(mire);mire.style.width=Math.ceil(q.getBoundingClientRect().width+17)+'px'}/* sur deux lignes, l'étiquette se resserre sur ses mots */if(!vue){peintFil(now());peintCadres(now())}};
const TRAITS=[[8,'5,9,28',.30],[19,'255,184,98',.014],[14.5,'255,186,100',.021],[10.8,'255,190,106',.032],[7.8,'255,195,114',.050],[5.4,'255,202,126',.085],[3.6,'255,212,146',.17],[2.2,'255,224,170',.46],[1.15,'255,247,230',.96]];
const trait=(c,a,fort=1,nu=0,x=fx)=>{for(const[l,k,o]of nu?TRAITS.slice(1):TRAITS){x.lineWidth=l*(fort>1?1.35:1);x.strokeStyle=`rgba(${k},${Math.min(1,o*a*fort)})`;x.stroke(c)}};
function peintFil(t){if(!filR)return;const[x0,y0,l,h,dpr]=filR;let a=html.classList.contains('saisie')?0:!vers?1:de===ici?1-borne01(0,.15,m):vers===ici?borne01(.85,1,m):0;if(allume?.tout&&t-allume.t0<1.75||!lum.ecran&&vue)a=0;
 fx.setTransform(dpr,0,0,dpr,-x0*dpr,-y0*dpr);fx.clearRect(x0,y0,l,h);if(a<=0){if(filT!==null){filT=null;mire.style.opacity=0}return}if(lieu.s0.querySelector('.avant').hidden||etat.ecrit)mire.style.opacity=0;
 if(filT===null){filT=t;filE=t+.75}const s=calme?9:t-filT,k=borne01(0,.8,s),Q=viseur(),c=chemin(Q),P=c.P,L=P.slice(1).reduce((n,p,i)=>n+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0);
 fx.lineCap='round';fx.lineJoin='round';const p=new Path2D;p.moveTo(...P[0]);for(let i=1;i<P.length-1;i++)p.arcTo(...P[i],...P[i+1],7);p.lineTo(...P[P.length-1]);
 // l'étincelle part de la bulle, arrive à l'écran, et le cadre répond
 if(!calme&&t-filE>4.2)filE=t;const e=calme?9:t-filE,v=entre(0,1,e/1.05),coup=e<1||e>2.2?0:Math.exp(-(e-1)*3.2);
 if(k<1)fx.setLineDash([L*k,L*2]);trait(p,a);fx.setLineDash([]);
 if(e>0&&v<1&&k>=1){const q=v*v*(3-2*v)*(L+44);for(const[n,o]of[[44,.35],[26,.6],[10,1]]){fx.setLineDash([n,L*3]);fx.lineDashOffset=-(q-n);trait(p,a*o,1.6,1)}fx.setLineDash([]);fx.lineDashOffset=0}
 // la prise sur le bord de la bulle
 const o=debout(),g=fx.createRadialGradient(...P[0],0,...P[0],22);g.addColorStop(0,`rgba(255,214,146,${.55*a})`);g.addColorStop(1,'rgba(255,196,110,0)');fx.fillStyle=g;fx.fillRect(P[0][0]-22,P[0][1]-22,44,44);const r=new Path2D;r.moveTo(P[0][0]-(o?12:0),P[0][1]-(o?0:12));r.lineTo(P[0][0]+(o?12:0),P[0][1]+(o?0:12));trait(r,a,1.4,1);
 // le cadre se referme sur l'écran : quatre angles, courts sur un grand écran
 const f=borne01(.55,1.05,s);if(f>0){const cx=(Q[0][0]+Q[2][0]+Q[1][0]+Q[3][0])/4,cy=(Q[0][1]+Q[2][1]+Q[1][1]+Q[3][1])/4,gr=ici==='s0'?1:0,z=(gr?1.09:1.035)+(gr?.5:.16)*(1-f)+(gr?.035:.012)*coup,E=Q.map(q=>[cx+(q[0]-cx)*z+Math.sign(q[0]-cx)*2,cy+(q[1]-cy)*(z-(gr?.03:.012))+Math.sign(q[1]-cy)*2]),b=new Path2D,vers2=(q,u,n)=>{const d=Math.hypot(u[0]-q[0],u[1]-q[1])||1,x=Math.min(n,30/d);return[q[0]+(u[0]-q[0])*x,q[1]+(u[1]-q[1])*x]};E.forEach((q,i)=>{if(o&&q[1]>filB.h-6&&q[0]>filB.g-6&&q[0]<filB.d+6)return;/* l'écran descend derrière la bulle : ses angles du bas ne croisent pas son bord */const u=E[(i+3)%4],w=E[(i+1)%4];b.moveTo(...vers2(q,u,i%2?.28:.16));b.arcTo(...q,...w,gr?5:9);b.lineTo(...vers2(q,w,i%2?.16:.28))});trait(b,a*f*(.86+.14*coup),1+.7*coup);
  // le point d'arrivée
  const q=P[P.length-1];fx.fillStyle=`rgba(255,248,232,${a*f})`;fx.beginPath();fx.arc(...q,2.7,0,7);fx.fill();fx.lineWidth=1.1;fx.strokeStyle=`rgba(255,226,172,${.75*a*f})`;fx.beginPath();fx.arc(...q,5.6,0,7);fx.stroke();if(coup>.02){fx.strokeStyle=`rgba(255,226,172,${.7*a*coup})`;fx.beginPath();fx.arc(...q,5.6+15*(1-coup),0,7);fx.stroke()}}
 mire.style.opacity=filPlace&&!lieu.s0.querySelector('.avant').hidden&&!etat.ecrit?(a*borne01(.8,1.25,s)).toFixed(3):0;let nx=o?c.a:c.b;if(o&&mobile.matches&&ici==='s0'){const bord=arche(1.52)+8;if(nx<bord)nx=Math.min(bord,W-mire.offsetWidth-8);const xs=Q.map(q=>q[0]),ys=Q.map(q=>q[1]),mr={l:nx,t:c.y-6-mire.offsetHeight,r:nx+mire.offsetWidth,b:c.y-6};if(mr.r>Math.min(...xs)-4&&mr.l<Math.max(...xs)+4&&mr.b>Math.min(...ys)-4&&mr.t<Math.max(...ys)+4)mire.style.opacity=0}mire.style.transform=`translate(${nx.toFixed(1)}px,${(c.y-6).toFixed(1)}px) translate(${o?0:-100}%,-100%)`}

// ---------- Le cadre : une boîte de lumière en perspective, ouverte au milieu. Son devant entoure le texte, son fond recule vers la boutique ----------
const PERS=760,MARGE=34,boites=new Map,opac={},penche={x:0,y:0,vx:0,vy:0};let naitT=null;
const boite=e=>{let k=boites.get(e);if(!k){const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');e.prepend(c);k={c,x:c.getContext('2d'),r:e.querySelector('.relief')};boites.set(e,k);e.classList.add('trace');
  // la souris ou le doigt fait pencher le cadre, qui revient ensuite à plat
  if(!calme){e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();penche.vx=entre(-1,1,(v.clientX-r.left)/r.width*2-1);penche.vy=entre(-1,1,(v.clientY-r.top)/r.height*2-1);reveille()});for(const n of['pointerleave','pointerup','pointercancel'])e.addEventListener(n,()=>{penche.vx=penche.vy=0;reveille()})}}
 const l=e.offsetWidth,h=e.offsetHeight,d=Math.min(devicePixelRatio||1,3);if(l&&(k.l!==l||k.h!==h||k.d!==d)){k.l=l;k.h=h;k.d=d;{const p=getComputedStyle(k.r);k.p=[p.paddingLeft,p.paddingTop,p.paddingBottom].map(parseFloat)}k.c.width=(l+2*MARGE)*d;k.c.height=(h+2*MARGE)*d;k.c.style.cssText=`left:${-MARGE}px;top:${-MARGE}px;width:${l+2*MARGE}px;height:${h+2*MARGE}px`}return k};
function peintCadre(s,t){const e=encart(s),[o,dy]=opac[s]||[0,0];if(!e||o<=0)return;const k=boites.get(e)||boite(e);if(!k.l)return;const{x,l,h,d}=k,grand=l>420||W>=1000,X=l/2,Y=h/2,jeu=k.p[0]-6,creux=(jeu+3)/l,prof=PERS*creux/(1-creux);/* jeu : la place entre le bord et le texte ; la boîte est juste assez profonde pour que son fond s'arrête avant les lettres */
 naitT??=t;const nait=calme?1:borne01(.1,1.25,t-naitT),tr=Math.min(borne01(.02,.8,o),borne01(0,.7,nait)),pr=Math.min(borne01(.3,1,o),borne01(.45,1,nait));
 // d'un arrêt à l'autre, le panneau tourne comme sur un cylindre ; sous la souris ou le doigt, il penche
 const rx=calme?0:-dy/70*38-penche.y*7*o,ry=calme?0:penche.x*8*o,plat=Math.abs(rx)+Math.abs(ry)<.05;
 k.r.classList.toggle('penche',!plat);k.r.style.transform=plat?'':`perspective(${PERS}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;k.r.style.setProperty('--z',plat?0:Math.min(1,(Math.abs(rx)+Math.abs(ry))/8).toFixed(3));
 x.setTransform(d,0,0,d,(X+MARGE)*d,(Y+MARGE)*d);x.clearRect(-X-MARGE,-Y-MARGE,l+2*MARGE,h+2*MARGE);x.lineCap='round';x.lineJoin='round';
 const cr=Math.cos(rx*Math.PI/180),sr=Math.sin(rx*Math.PI/180),cy_=Math.cos(ry*Math.PI/180),sy=Math.sin(ry*Math.PI/180),B=s===ici&&filB||{g:0,d:l,h:H-h,b:H},
  // le fond fuit vers le milieu de la boutique, bouge avec la caméra et glisse quand le cadre penche, sans jamais toucher le texte
  tenu=(v,f,mi,ma,w)=>{const n=prof*(v-f);return(n+(entre(mi,ma,n)-n)*w)/prof+f},lx=(jeu-3)/2,ly=Y*creux,
  fx0=tenu(entre(-1,1,(W/2-(B.g+B.d)/2)/(W/2))*.26+(calme?0:Math.sin(t*.52)*.075+cx*.10),sy,-lx,lx,1),fy0=tenu(entre(-1,1,(H*.42-(B.h+B.b)/2)/(H/2))*.24+(calme?0:Math.sin(t*.41+1)*.045+cy*.06),-sr,ly-k.p[2]+7,k.p[1]-7-ly,1-borne01(0,12,Math.abs(dy/70*38))),
  P=(u,v,z)=>{const a=u*cy_+z*sy,z1=-u*sy+z*cy_,b=v*cr-z1*sr,z2=v*sr+z1*cr,q=PERS/(PERS-z2);return[a*q-z*fx0,b*q-z*fy0]},
  g=html.dir==='rtl'?-1:1,cc=grand?20:14,
  // un rectangle, deux coins coupés
  C=[[-X*g+cc*g,-Y],[X*g,-Y],[X*g,Y-cc],[X*g-cc*g,Y],[-X*g,Y],[-X*g,-Y+cc]],av=C.map(p=>P(...p,0)),ar=C.map(p=>P(...p,-prof*pr)),mi=C.map(p=>P(...p,-prof*.52*pr)),chemin2=L=>{const p=new Path2D;L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p},per=L=>L.reduce((n,q,i)=>{const r=L[(i+1)%L.length];return n+Math.hypot(r[0]-q[0],r[1]-q[1])},0);
 x.globalAlpha=1;
 // les parois : une lumière qui s'éteint vers le fond
 if(pr>0)for(let i=0;i<6;i++){const a=av[i],b=av[(i+1)%6],c=ar[(i+1)%6],e2=ar[i],n=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(a[1]-b[1])/n,ny=(b[0]-a[0])/n,fd=((c[0]+e2[0]-a[0]-b[0])*nx+(c[1]+e2[1]-a[1]-b[1])*ny)/2;if(Math.abs(fd)<.6)continue;const G=x.createLinearGradient(a[0],a[1],a[0]+nx*fd,a[1]+ny*fd);G.addColorStop(0,`rgba(255,214,146,${[.22,.27,.42,.34,.27,.42][i]*pr})`);G.addColorStop(1,'rgba(255,214,146,.02)');x.fillStyle=G;x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...c);x.lineTo(...e2);x.fill()}
 // le fond et les arêtes
 if(pr>0){x.lineWidth=2.4;x.strokeStyle=`rgba(5,9,28,${.28*pr})`;const f=chemin2(ar);x.stroke(f);x.lineWidth=1;x.strokeStyle=`rgba(255,222,166,${.62*pr})`;x.stroke(f);x.lineWidth=.8;x.strokeStyle=`rgba(255,222,166,${.30*pr})`;x.stroke(chemin2(mi));
  for(let i=0;i<6;i++){const G=x.createLinearGradient(...av[i],...ar[i]);G.addColorStop(0,`rgba(255,244,222,${.85*pr})`);G.addColorStop(1,`rgba(255,214,146,${.35*pr})`);x.strokeStyle=G;x.lineWidth=1;x.beginPath();x.moveTo(...av[i]);x.lineTo(...ar[i]);x.stroke()}}
 // le devant se trace, puis ses angles s'allument
 const f=chemin2(av),L=per(av);if(tr<1)x.setLineDash([L*tr,L*2]);trait(f,.92,1,0,x);x.setLineDash([]);
 if(pr>0){const n=grand?34:24,b=new Path2D,vers3=(q,r,n)=>{const d=Math.hypot(r[0]-q[0],r[1]-q[1])||1;return[q[0]+(r[0]-q[0])*Math.min(.45,n/d),q[1]+(r[1]-q[1])*Math.min(.45,n/d)]};for(const[i,j]of[[1,1],[4,4],[0,5],[3,2]]){const a=av[i],z=av[j],q=i===j?a:null,p0=av[(i+(i===j?5:1))%6],p1=av[(j+(i===j?1:5))%6];if(q){b.moveTo(...vers3(q,p0,n));b.lineTo(...q);b.lineTo(...vers3(q,p1,n))}else{b.moveTo(...vers3(a,p0,n));b.lineTo(...a);b.lineTo(...z);b.lineTo(...vers3(z,p1,n))}}trait(b,pr,1.5,1,x)}
 // deux lueurs font le tour du cadre et se rejoignent là où part le fil
 const u=(t-filE-3.05)/1.15;if(!calme&&s===ici&&!vers&&u>0&&u<1&&filA){const q=P(filA[0]-X,filA[1]-Y,0);let i0=0,m0=1e9;for(let i=0;i<6;i++){const a=av[i],b=av[(i+1)%6],n=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=entre(0,1,((q[0]-a[0])*(b[0]-a[0])+(q[1]-a[1])*(b[1]-a[1]))/n/n),e3=Math.hypot(a[0]+(b[0]-a[0])*k-q[0],a[1]+(b[1]-a[1])*k-q[1]);if(e3<m0){m0=e3;i0=i}}
  const tour=[...av.slice(i0+1),...av.slice(0,i0+1)],w=u*u*(3-2*u),f1=Math.min(1,u*5,(1-u)*9+.35);for(const T of[tour,[...tour].reverse()]){const p=new Path2D;p.moveTo(...q);T.forEach(r=>p.lineTo(...r));p.lineTo(...q);for(const[n,o2]of[[60,.30],[34,.55],[12,1]]){x.setLineDash([n,L*3]);x.lineDashOffset=-((1-w)*L/2);trait(p,o2*f1,1.6,1,x)}}x.setLineDash([]);x.lineDashOffset=0}
}
// la barre du nom reprend ce dessin, à plat : un filet, deux coins coupés, des angles plus vifs
const barres=[...lieu.s0.querySelectorAll('.barre')],peintBarre=()=>{for(const barreE of barres){const l=barreE.offsetWidth,h=barreE.offsetHeight,d=Math.min(devicePixelRatio||1,3),g=html.dir==='rtl'?-1:1;let c=barreE.firstElementChild;if(!l||!h)continue;if(c.localName!=='canvas'){c=document.createElement('canvas');c.setAttribute('aria-hidden','true');barreE.prepend(c);barreE.classList.add('trace')}const cle=[l,h,d,g].join();if(c.dataset.k===cle)continue;c.dataset.k=cle;
 const M=8,x=c.getContext('2d');c.width=(l+2*M)*d;c.height=(h+2*M)*d;c.style.cssText=`left:${-M}px;top:${-M}px;width:${l+2*M}px;height:${h+2*M}px`;x.setTransform(d*g,0,0,d,(g<0?l+M:M)*d,M*d);x.lineCap='round';x.lineJoin='round';
 const cc=14,C=[[cc,0],[l,0],[l,h-cc],[l-cc,h],[0,h],[0,cc]],p=new Path2D;C.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();x.lineWidth=3;x.strokeStyle='rgba(5,9,28,.30)';x.stroke(p);x.lineWidth=1;x.strokeStyle='rgba(255,222,166,.62)';x.stroke(p);
 const b=new Path2D;for(const L of[[[0,cc+13],[0,cc],[cc,0],[cc+13,0]],[[l-13,0],[l,0],[l,13]],[[l,h-cc-13],[l,h-cc],[l-cc,h],[l-cc-13,h]],[[13,h],[0,h],[0,h-13]]])L.forEach((q,i)=>i?b.lineTo(...q):b.moveTo(...q));trait(b,.9,1,1,x)}};
{const o=new ResizeObserver(peintBarre);barres.forEach(b=>o.observe(b))}
const peintCadres=t=>{penche.x+=(penche.vx-penche.x)*.12;penche.y+=(penche.vy-penche.y)*.12;if(Math.abs(penche.x-penche.vx)+Math.abs(penche.y-penche.vy)>.004)reveille();for(const s of vers?[de,vers]:[ici])peintCadre(s,t)};

// ---------- Boucle ----------
let dessus=0,cx=0,cy=0,px=0,py=0,dernier=0,lente=0,image=0,arret=false;
let geste=0;const reveille=()=>{dessus=Math.max(dessus,performance.now()+400)},REPOS=60000;for(const n of['pointerdown','pointermove','keydown','scroll','focus','visibilitychange'])addEventListener(n,()=>{geste=performance.now()},{passive:true,capture:true});
function trame(h){if(!arret)requestAnimationFrame(trame);if(!visible||document.hidden||$('dialog[open]'))return;const t=now(),vif=anim||allume||h<dessus||vit||decal,dt=h-dernier;if(!vif&&(calme||dt<31||h-geste>REPOS))return;dernier=h;rend(t,dt);
 if(vif&&dt<200){lente=lente*.94+dt*.06;if(++image>60&&lente>27&&net>.55){net=Math.max(.55,net*.82);image=0;lente=16;mesure()}}}
function rend(t,dt=16){if(!vue)return;if(vers)dock();if(!anim)avance(dt);if(decal){decal*=Math.exp(-dt/120);if(Math.abs(decal)<.6)decal=0;textes()}if(!vue.pret(nomVue(de)))return;lumieres(t);if(anim)anim(t);
 /* les scènes d'exemple ne changent plus toutes seules : le nom et le type restent ceux du commerce choisi */
 for(const s of LIEUX)if(but[s])for(const k in but[s]){const c=cadres[s];c[k]+=(but[s][k]-c[k])*(1-Math.exp(-dt/130))}
 if(!allume)lum.ecran=1;
 const bx=calme?0:Math.sin(t*.33)*.8,by=calme?0:Math.sin(t*.27+1)*.6;cx+=(px-cx)*.06;cy+=(py-cy)*.06;ecrans(t);
 balX=bx+cx;balY=by+cy;vue.rendu({de:nomVue(de),vers:vers&&nomVue(vers),m,cadre:Object.fromEntries(LIEUX.map(s=>[nomVue(s),cadres[s]])),lum,teinte,dx:bx+cx,dy:by+cy,t,im:clair});cv.classList.add('pret');peintFil(t);peintCadres(t)}
const exemple=i=>{ex=i%EX.length;rallume(()=>{etat.nom=EX[ex][0];etat.genre=EX[ex][1];etat.couleur=TEINTE[etat.genre];redessine()});une(EX[(ex+1)%EX.length][1],1)};// la photo du commerce suivant arrive d'avance

// ---------- Passer d'un lieu à l'autre ----------
const pose=(s,o,y)=>{const e=lieu[s],t=e.querySelector('.texte');e.classList.toggle('passe',o>0&&s!==ici);t.style.setProperty('--o',o);opac[s]=[o,y];y+=decal;t.style.transform=y?`translateY(${y.toFixed(1)}px)`:''};
const rail=$('.rail'),suivre=$('.descend');
// la barre se replie : sur téléphone dès qu'on quitte la façade, où l'en-tête s'efface ; ailleurs à la fin de la visite. --monte va de 0 (sous l'en-tête) à 1 (tout en haut)
let monte='',serre=false,lieuTel=0;
function replie(){const y=scrollY;if(mobile.matches){const v=(.30*(1-borne01(.04,.62,lieuTel))).toFixed(3);if(v!==monte){monte=v;$('.voile').style.setProperty('--vh',v)}return}
 const k=entre(0,1,(y-finV)/60),mt=k.toFixed(3);if(mt!==monte){monte=mt;for(const e of[menu,$('.ombre')])e.style.setProperty('--monte',mt);$('.voile').style.setProperty('--vh','.62')}
 const q=y>finV+16;if(serre!==q){serre=q;menu.classList.toggle('serre',q);menu.classList.add('vient');setTimeout(()=>menu.classList.remove('vient'),340);releve();eclaire()}}
function textes(){const sens=vers?Math.sign(LIEUX.indexOf(vers)-LIEUX.indexOf(de)):0;for(const s of LIEUX){if(!vers)pose(s,s===ici?1:0,0);else if(s===de)pose(s,1-borne01(0,.36,m),-sens*70*borne01(0,.6,m));else if(s===vers)pose(s,borne01(.62,1,m),sens*70*(1-borne01(.55,1,m)));else pose(s,0,0)}const dr=s=>s==='s1'||s==='s2'?1:0,v=vers?dr(de)+(dr(vers)-dr(de))*borne01(.3,.7,m):dr(ici),y=$('.voile').style;y.setProperty('--vd',v);y.setProperty('--vg',1-v);const i=LIEUX.indexOf(de);const x=vers?i+(LIEUX.indexOf(vers)-i)*m:i;rail.style.setProperty('--x',x.toFixed(3));lieuTel=x;replie();suivre.style.opacity=entre(0,1,1-6*x);suivre.style.visibility=x<.16?'':'hidden';ombre();eclaire()}
// l'adresse dit toujours où en est le visiteur : un lien copié, ou la page rechargée, le ramène au même endroit
let auDevis=false;const situe=()=>{try{history.replaceState(null,'',auDevis?'#contact':service?'#'+service:ici==='s0'?location.pathname+location.search:'#'+SECT[ici])}catch{}};
function arrive(s,muet){if(calme)for(const k in der)delete der[k];ici=s;de=s;vers=null;m=0;anim=null;lieuX=LIEUX.indexOf(s);vit=0;for(const k of LIEUX){const on=k===s;lieu[k].classList.toggle('ici',on);lieu[k].inert=!on}textes();marque();if(!muet)situe();secours();filT=null;filPose();prepare();if(suite){const x=suite;suite=null;if(x!==s)va(x)}}
const secours=()=>{const p=pose2[ici];if(!html.classList.contains('sans-3d')||!p)return;const v=nomVue(ici),b=$('.secours').style;b.backgroundImage=`url(${RACINE}img/v/x-${v}.webp)`;b.backgroundPosition=`${p[0]}px ${p[1]}px`;b.backgroundSize=`${p[2]}px ${p[3]}px`;
 if(!nomFixe)return;const e=FIXE[v].e,s=nomFixe.canvas.style;s.display=e?'':'none';if(e){s.left=p[0]+e[0]*p[2]+'px';s.top=p[1]+e[1]*p[3]+'px';s.width=(e[2]-e[0])*p[2]+'px';s.height=(e[3]-e[1])*p[3]+'px'}
 affF.canvas.style.display=ici==='s3'?'':'none';if(ici==='s3')affF.canvas.style.transform=epouse(affF.canvas,QUAD[fmt].map(([a,b])=>[p[0]+a*p[2],p[1]+b*p[3]]));poseBorne()};
// sans 3D : l'affiche et la borne sont posées sur l'écran de la photo, avec la même perspective (coins : haut gauche, haut droite, bas droite, bas gauche)
let affF=null,borneF=null;const QUAD={p:[[.27035,.16624],[.72362,.17175],[.72362,.55287],[.27035,.55827]],l:[[.5889,.17177],[.79623,.18002],[.79623,.7793],[.5889,.78737]]};
const QUAD_B={s0p:[[.449,.358],[.553,.358],[.547,.464],[.453,.464]],s1p:[[.324,.190],[.656,.194],[.650,.514],[.330,.510]],s0l:[[.661,.418],[.708,.418],[.706,.556],[.662,.556]],s1l:[[.338,.152],[.492,.158],[.486,.612],[.342,.608]]};
const poseBorne=()=>{if(!borneF)return;const p=pose2[ici],q=QUAD_B[nomVue(ici)],on=!!p&&!!q&&(ici==='s0'||ici==='s1');borneF.canvas.style.display=on?'':'none';if(!on)return;EC.borne(borneF,7.4,{accueil:true});borneF.canvas.style.transform=epouse(borneF.canvas,q.map(([a,b])=>[p[0]+a*p[2],p[1]+b*p[3]]))};
const epouse=(c,[A,B,C,D])=>{const l=c.width,h=c.height,x1=B[0]-C[0],x2=D[0]-C[0],y1=B[1]-C[1],y2=D[1]-C[1],sx=A[0]-B[0]+C[0]-D[0],sy=A[1]-B[1]+C[1]-D[1],d=x1*y2-x2*y1,g=(sx*y2-x2*sy)/d,k=(x1*sy-sx*y1)/d;return`matrix3d(${[(B[0]-A[0]+g*B[0])/l,(B[1]-A[1]+g*B[1])/l,0,g/l,(D[0]-A[0]+k*D[0])/h,(D[1]-A[1]+k*D[1])/h,0,k/h,0,0,1,0,A[0],A[1],0,1].map(n=>+n.toPrecision(9)).join()})`};
let roulant=0;const roule=()=>{cancelAnimationFrame(roulant);if(!peintAff(affF,now()))roulant=requestAnimationFrame(roule)};
// la scène ne peut pas tourner ici : on passe aux photos, l'enseigne garde le nom du visiteur
const passeAuxPhotos=()=>{vue=null;html.classList.add('sans-3d');nomFixe||=EC.toile(1280,256);nomFixe.canvas.className='ens';affF||=EC.toile(432,768);affF.canvas.className='aff';borneF||=EC.toile(720,1280);borneF.canvas.className='bor';$('.secours').append(nomFixe.canvas,affF.canvas,borneF.canvas);garnit(etat.genre);fini();mesure();enseigne();let av=0;const file=h=>{if(!calme)requestAnimationFrame(file);if(h-av<31||!visible||document.hidden||$('dialog[open]'))return;av=h;const t=now();peintFil(t);peintCadres(t)};requestAnimationFrame(file)};
// la lumière du menu suit le doigt d'un lieu à l'autre ; sur la façade et au devis, elle s'éteint
const menu=$('#menu'),neon=menu.querySelector('.neon');let postes={},enBas=false;
const releve=()=>{postes={};menu.querySelectorAll('[data-va],[data-vers]').forEach(b=>{if(b.offsetWidth)postes[b.dataset.va||b.dataset.vers]=[b.offsetLeft,b.offsetWidth,b.offsetTop,b.offsetHeight]})};
function eclaire(){const a=postes[enBas?service:de],b=vers&&!enBas?postes[vers]:a,k=vers&&!enBas?borne01(.12,.82,m):0,p=a&&b?[0,1,2,3].map(i=>a[i]+(b[i]-a[i])*k):a||b;if(p){neon.style.transform=`translate(${p[0]}px,${p[2]}px)`;neon.style.width=p[1]+'px';neon.style.height=p[3]+'px'}neon.style.opacity=!p?0:a&&b?1:b?k:1-k}
const taille1=k=>parseFloat(getComputedStyle(menu).getPropertyValue(k)),encoche=()=>parseFloat(getComputedStyle(sonde).paddingTop)||0,barreFine=()=>taille1('--h1')+encoche(),sousMenu=()=>mobile.matches?taille1('--yt')+taille1('--h')+encoche():parseFloat(getComputedStyle(menu).marginTop)+taille1('--h');
const wa=$('#wa'),voiles=$$('[data-voile]');let voile=()=>{};
// La petite barre du bas (téléphone) : dès que la barre du haut se cache, le devis reste sous le pouce. Elle se met en pause quand le clavier est ouvert
const basse=$('#basse'),fiche=$('#devis'),fin2=fiche.querySelector('.d-bas');let piedLa=false;
const clavierLa=()=>!!document.activeElement?.matches('#devis input:not([type=checkbox]):not([type=range]),#devis textarea,#nommer input,textarea');
const bande=$('#garde');
const dansForme=()=>{const r=fiche.getBoundingClientRect();return r.top<innerHeight-48&&r.bottom>72};
const poseGarde=()=>{if(!bande)return;const A=$('#ouvre-aide'),L=$('.langue');bande.hidden=true;if(A.parentElement===bande){$('#menu .devis').before(A);$('#menu .devis').after(L)}document.body.classList.remove('garde-la')};
const dock=()=>{let on=false;if(mobile.matches&&!clavierLa()){const h=innerHeight,f=fiche.getBoundingClientRect(),barreCachee=finP-yP<hb-1;fin2.classList.toggle('large',f.bottom<h-60);on=barreCachee&&!dansForme()}if(on!==piedLa){piedLa=on;basse.classList.toggle('la',on);document.body.classList.toggle('pied-la',on)}basse.classList.remove('cede');voile();poseGarde()};
let service='';// la section de service que l'on lit : informatique, applications ou ia
const marque=()=>{$$('#menu :is([data-va],[data-vers])').forEach(b=>b.setAttribute('aria-current',b.dataset.vers?b.dataset.vers===service:b.dataset.va===(vers?m<.5&&!anim?de:vers:vise||ici)&&!enBas));dock()};
let suite=null;
// Le défilement fait avancer la caméra : la scène reste à l'écran pendant quatre hauteurs de page, et chaque lieu a sa place dans ce trajet (PLAT : la part où il se tient tranquille).
// Un doigt posé garde la main ; dès que la page s'arrête entre deux lieux, la caméra finit seule son passage et la page se range, sans que rien ne bouge à l'écran.
const DERNIER=LIEUX.length-1,PLAT=.2,yDe=i=>Math.round(i*pasV),trajet=y=>{const p=entre(0,DERNIER,y/pasV),i=Math.min(DERNIER-1,Math.floor(p));return i+entre(0,1,(p-i-PLAT)/(1-2*PLAT))};
let doigts=0,sensY=1,yAv=0,tDef=-1e4,verrou=false,route=null;
// La barre du téléphone est posée sur une piste qui s'arrête à finP. On descend : elle part avec la page. On remonte : elle revient avec elle, posée juste au-dessus de ce qu'on voit ; elle ne glisse donc jamais par-dessus un titre, une affiche ou un bouton.
// tenue : pendant un trajet demandé par la barre elle-même, elle reste en haut
const piste=$('.piste'),drap=$('.drap');let finP=-1,yP=0,hb=71,tenue=false,posee=true,tRange=0,animP=0;
const ecrit=()=>document.activeElement?.matches('input:not([type=checkbox]):not([type=range]),textarea'),
tend=f=>{f=Math.max(0,Math.ceil(f));if(f!==finP){finP=f;piste.style.height=f+'px'}const p=finP-yP>=hb-1;if(p!==posee){posee=p;if(p&&!calme){menu.classList.remove('eclat');void menu.offsetWidth;menu.classList.add('eclat')}}dock()},
suisP=()=>{if(!mobile.matches)return;const y=Math.max(0,scrollY),d=y-yP;if(d)cancelAnimationFrame(animP);if(ecrit()){yP=y;tend(Math.min(finP,y));return}if(tenue){yP=y;tend(y+hb);return}if(d>0){const f=Math.min(finP,yP+hb);yP=y;tend(f)}else if(d<0){const f=Math.max(finP,yP);yP=y;tend(f)}},
// v : ce que la barre montre, de 0 (partie) à hb (entière)
vers3=v=>{cancelAnimationFrame(animP);const a=entre(0,hb,finP-yP),t0=performance.now(),D=calme?1:90+Math.abs(v-a)*2.6,pas=()=>{const k=entre(0,1,(performance.now()-t0)/D);tend(yP+a+(v-a)*(1-(1-k)**3));if(k<1)animP=requestAnimationFrame(pas)};pas()};
for(const[n,f]of[['touchstart',e=>e.touches.length],['touchend',e=>e.touches.length],['touchcancel',e=>e.touches.length]])addEventListener(n,e=>{doigts=f(e);if(n==='touchstart'){libere();rangee=false}else{tDef=performance.now();clearTimeout(tRange);tRange=setTimeout(range2,170)}},{passive:true,capture:true});
for(const n of['wheel','keydown'])addEventListener(n,()=>libere(),{passive:true});
const defile=y=>scrollTo({top:y,behavior:'instant'}),saute=y=>{suisP();const v=finP-yP;defile(y);if(mobile.matches){yP=Math.max(0,scrollY);if(!tenue)tend(yP+Math.min(v,hb))}yAv=scrollY},/* la page change de place sans que rien ne bouge à l'écran : la barre non plus */libere=()=>{if(verrou){verrou=false;route=null;tenue=false}};
// un trajet demandé par un bouton : la page glisse, la scène ne change pas en route, et un geste du visiteur reprend la main
const conduit=(y,fait,D0)=>{y=entre(0,html.scrollHeight-innerHeight,y);const y0=scrollY,L=Math.abs(y-y0);if(calme||L<3){saute(y);fait?.();return}const r=route={},t0=performance.now(),D=D0||entre(420,950,330+L*.16);suisP();tenue=mobile.matches&&finP-yP>=hb-1;verrou=true;
 const pas=()=>{if(route!==r)return;const k=entre(0,1,(performance.now()-t0)/D),e=k<.5?4*k**3:1-(2-2*k)**3/2;defile(y0+(y-y0)*e);if(k<1){requestAnimationFrame(pas);return}suit();route=null;verrou=false;fait?.();suit();tenue=false};requestAnimationFrame(pas)};
const entree=s=>{tL[s]=now();if(s==='s3')tAff=-9;(s==='s3'?garnit:une)(etat.genre);vue?.charge(nomVue(s)).promesse.catch(()=>{})};
function montre(x){const i=Math.min(DERNIER-1,Math.floor(x)),f=x-i;if(f<=0||f>=1){const s=LIEUX[Math.round(x)];if(ici!==s||vers)arrive(s);return}const a=LIEUX[i],b=LIEUX[i+1];if(de!==a||vers!==b){entree(vit>=0?b:a);de=a;vers=b}m=f;textes();marque()}
function avance(dt){if(verrou||!parti||arret||html.classList.contains('saisie'))return;const h=performance.now(),q=trajet(scrollY);let but=q;
 if(!doigts&&h-tDef>130&&q%1){const i=Math.floor(q),f=q-i;but=sensY>0?f>.05?i+1:i:f<.95?i:i+1;saute(Math.round((but+(but>i?-PLAT+.02:PLAT-.02))*pasV));tDef=h-90}
 const e=but-lieuX;if(!e&&!vit)return;const w=11-5.5*borne01(.10,.34,Math.abs(e)),n=Math.max(1,Math.ceil(dt/6)),d=Math.min(dt,70)/1000/n;for(let k=0;k<n;k++){vit+=(w*w*(but-lieuX)-2*w*vit)*d;lieuX+=vit*d}
 if(Math.abs(but-lieuX)<.0012&&Math.abs(vit)<.012){lieuX=but;vit=0}lieuX=entre(0,DERNIER,lieuX);montre(lieuX);reveille()}
// photos fixes ou mouvement réduit : on change de lieu d'un coup, en fondu
const fondu=s=>{if(s===ici)return;touche=true;(s==='s3'?garnit:une)(etat.genre);if(vue){vise=s;marque();vue.charge(nomVue(s)).promesse.then(()=>{if(vise!==s)return;vise=null;arrive(s);tL[s]=now();rend(now());reveille()},()=>{});return}
 const a=$('.secours'),c=a.cloneNode(true),o=a.querySelectorAll('canvas');c.querySelectorAll('canvas').forEach((x,i)=>x.getContext('2d').drawImage(o[i],0,0));$$('.secours.sort').forEach(x=>x.remove());c.classList.add('sort');a.after(c);setTimeout(()=>c.remove(),460);arrive(s)};
// un bouton mène droit à un lieu
function va(s){if(anim){suite=s;return}touche=choisi=true;const i=LIEUX.indexOf(s),y=yDe(i);
 if(scrollY>finV+3){lieuX=i;vit=0;arrive(s);conduit(finV,()=>saute(y));return}// plus bas dans la page : la scène change avant de revenir à l'écran
 if(s===ici&&!vers){saute(y);return}if(vers){suite=s;saute(yDe(Math.round(lieuX)));reveille();return}if(!vue||calme){saute(y);fondu(s);return}(s==='s3'?garnit:une)(etat.genre);
 const v=nomVue(s),depart=()=>{const d0=de;vers=s;m=0;const t0=now(),dir=[d0,s].sort().join(''),D=dir==='s0s1'?1.6:1.05;tL[s]=t0+D*.5;if(s==='s3')tAff=-9;marque();anim=t=>{const k=Math.min(1,(t-t0)/D);m=k;textes();if(k>=1)arrive(s)}};
 saute(y);tDef=performance.now();vise=s;marque();const part=()=>{if(vise!==s)return;vise=null;depart()};if(vue.pret(v))part();else{anim=()=>{};vue.charge(v).promesse.then(()=>{anim=null;part()},()=>{anim=null;vise=null;arrive(s)})}}
const leger=(c=>c&&(c.saveData||/2g|3g/.test(c.effectiveType)))(navigator.connection);
const prepare=()=>{if(leger)return;const f=()=>LIEUX.forEach(s=>vue?.charge(nomVue(s)).promesse.catch(()=>{}));self.requestIdleCallback?requestIdleCallback(f,{timeout:900}):setTimeout(f,200)};

// un geste du doigt vers le côté mène au lieu voisin
let geste0=null;const zone=$('#vitrine');
zone.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('input,select'))return;geste0={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId,sur:e.target}});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=(e.clientX/innerWidth*2-1)*-1;py=(e.clientY/innerHeight*2-1);reveille()}});
addEventListener('pointerup',e=>{const g=geste0;if(!g||e.pointerId!==g.id)return;geste0=null;const dx=e.clientX-g.x,dy=e.clientY-g.y,t=e.timeStamp-g.t;if(Math.abs(dx)<12&&Math.abs(dy)<12){if(t<600)tape(e.clientX,e.clientY,g.sur);return}
 if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.5&&t<1200&&!anim){const c=LIEUX[LIEUX.indexOf(ici)+(dx*(rtl()?-1:1)<0?1:-1)];if(c)va(c)}});
addEventListener('pointercancel',()=>{geste0=null});
// toucher un écran dans l'image
const coins=(s,q)=>{const L=vue.repere(nomVue(s)),k=cadres[s],Q=L.J.quads[q];return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=L.uv([0,1,2].map(i=>Q.c[i]+a*Q.u[i]+b*Q.v[i]));return[((p[0]*2-1)*k.sx+k.ox+1)/2*W,(1-((1-p[1]*2)*k.sy+k.oy))/2*H]})};
const dans=(P,x,y)=>{let r=false;for(let i=0,j=3;i<4;j=i++)if(P[i][1]>y!==P[j][1]>y&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])r=!r;return r};
const cible=(x,y)=>{if(!vue||vers)return null;const r=zone.getBoundingClientRect();x-=r.left;y-=r.top;const q={s0:'borne',s1:'borne',s2:'tel',s3:'pub'}[ici];return dans(coins(ici,q),x,y)?ici:null};
function tape(x,y,sur){if(sur.closest('button,a,input,select,label'))return;const c=cible(x,y);if(c==='s0')va('s1');else if(c==='s1')essaie();else if(c==='s2')exempleSite();else if(c==='s3')suivante()}
zone.addEventListener('mousemove',e=>{zone.style.cursor=!e.target.closest('button,a,input')&&cible(e.clientX,e.clientY)?'pointer':''});
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select,dialog')||scrollY>finV+H*.5)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const c=LIEUX[LIEUX.indexOf(ici)+d*(rtl()?-1:1)];if(c){e.preventDefault();va(c)}});
// ---------- L'affiche : le bouton, les points ou un doigt sur l'écran de la borne ----------
const compte=(force)=>{if(affiche===vueAff&&!force&&$('.rep bdi').textContent===`${vueAff+1}/${NA}`)return;affiche=vueAff;const n=$('.rep bdi'),m=`${affiche+1}/${NA}`;if(n.textContent!==m){n.textContent=m;n.classList.remove('neuf');void n.offsetWidth;n.classList.add('neuf')}$$('.points button').forEach((b,i)=>{b.setAttribute('aria-label',`${tr('Affiche')} ${i+1}`);i===affiche?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')})};
// voulue : l'affiche demandée ; vueAff : celle qui est à l'écran ; affiche : celle que disent le numéro et les points, toujours la même que vueAff
const montreAff=(i,sens=1)=>{voulue=(i+NA)%NA;const n=voulue;if(n===vueAff)return;choisi=true;const a=EC.AFFICHES[etat.genre][n],P=[a.k,a.k2].filter(Boolean),pose=()=>{if(voulue!==n||vueAff===n)return;const x=vue?X.pub:affF;rouleau||=[EC.toile(x.canvas.width,x.canvas.height),EC.toile(x.canvas.width,x.canvas.height)];rouleau[0].drawImage(x.canvas,0,0);vueAff=n;sensAff=sens;delete der.suit;delete der.cle;delete der.pub;tAff=now();if(vue){dessus=performance.now()+DUREE*1000+260;if(arret||calme)rend(now())}else roule()};
 // ses photos sont chargées dès l'arrivée devant l'affiche ; sinon on les attend un instant, et le numéro attend avec elles
 if(P.every(EC.prete)){pose();return}Promise.race([Promise.all(P.map(EC.charge)),new Promise(r=>setTimeout(r,900))]).catch(()=>{}).then(pose)};
const suivante=()=>montreAff(voulue+1);
// l'affiche choisie part au devis : « Publicité » est déjà cochée et le message dit laquelle
const veux=()=>{ferme();const nom=tr(EC.AFFICHES[etat.genre][affiche].t[0]),c=document.createElement('canvas');c.width=216;c.height=384;EC.affiche(c.getContext('2d'),affiche);devis.ouvre(['p3'],`${tr('Affiche choisie :')} ${nom} (${affiche+1}/${NA})`,{src:c.toDataURL('image/jpeg',.78),nom,n:`${affiche+1}/${NA}`})};

// ---------- Le type de commerce : un bouton, une liste ----------
const champ=$('#nom'),autre=$('#autre'),types=$('#types'),frais=()=>{for(const k in der)delete der[k];if(affF)roule();reveille()},une=(g,n=5)=>{const G=GENRES[g];G.une.concat(G.idees.filter(i=>!G.une.includes(i))).slice(0,n).forEach(i=>EC.charge(G.plats[i].i).then(frais))},garnit=g=>GENRES[g].plats.forEach(p=>EC.charge(p.i).then(frais));let appel=null;// une : les produits que montre la scène ; garnit : toute la carte, pour l'affiche, la borne d'essai et le site d'exemple. Une photo arrivée redessine les écrans
const nomme=n=>{etat.ecrit=n.trim();etat.nom=etat.ecrit||NOMS[etat.genre];devis.nomme(etat.ecrit);redessine()};
// le choix se voit partout : sur l'accueil, dans le devis et dans les réglages de la borne
const habille=b=>{const i=b.querySelector('.med');if(i)i.dataset.k=etat.metier;b.querySelector('.valeur').textContent=metierDit()||tr(etat.metier?'Autre':'Choisissez');b.classList.toggle('vide',!etat.metier)};
const montreMetier=()=>{$$('.type').forEach(habille);types.querySelectorAll('[data-metier]').forEach(b=>{const k=b.dataset.metier,p=k==='autre'&&etat.metier===k&&etat.precise;b.setAttribute('aria-pressed',k===etat.metier);const m=b.lastElementChild;if(p){m.dataset.mot=p;b.setAttribute('aria-label',p)}else{delete m.dataset.mot;b.removeAttribute('aria-label')}})};
const metier=k=>{choisi=true;etat.metier=k;const g=genreDe(k),change=g!==etat.genre;etat.genre=g;if(change){etat.couleur=TEINTE[g];(ici==='s3'?garnit:une)(g)}
 const pose=()=>{if(!etat.ecrit&&!champ.value.trim())etat.nom=NOMS[g];redessine()};montreMetier();if(!visible||$('dialog[open]'))pose();else if(change||etat.nom!==NOMS[g])rallume(pose);borneE?.metier();devis.montre()};
// la liste se déplie autour du bouton touché, toujours entière à l'écran, même quand le clavier est ouvert
const place=()=>{if(!types.open)return;const v=visualViewport||{width:innerWidth,height:innerHeight,offsetTop:0},r=appel.getBoundingClientRect(),c=(appel.closest('.barre')||appel).getBoundingClientRect(),L=Math.min(v.width-24,Math.max(400,Math.min(460,c.width))),x=Math.max(12,Math.min(c.left+(c.width-L)/2,v.width-L-12)),S=types.style;
 S.setProperty('--l',L+'px');S.setProperty('--hm',v.height-24+'px');const h=types.offsetHeight,y=v.offsetTop+Math.max(12,Math.min(r.top-v.offsetTop+r.height/2-h/2,v.height-h-12));S.setProperty('--x',x+'px');S.setProperty('--y',y+'px');
 [['--ct',r.top-y],['--cb',y+h-r.bottom],['--cl',r.left-x],['--cr',x+L-r.right]].forEach(([k,n])=>S.setProperty(k,Math.max(0,n)+'px'))};
const titreTypes=()=>{$('#titre-types').textContent=tr(types.classList.contains('ecrit')?'Quelle est votre activité ?':'Quel est votre type de commerce ?')};
const ouvreTypes=b=>{appel=b;types.classList.remove('ecrit','part');titreTypes();montreMetier();types.showModal();place();b.setAttribute('aria-expanded',true);(types.querySelector('[aria-pressed=true]')||types.querySelector('ul button')).focus({preventScroll:true})};
const prends=k=>{types.classList.add('part');setTimeout(()=>{types.close();metier(k)},calme?0:210)};
document.addEventListener('click',e=>{const b=e.target.closest('.type');if(b)ouvreTypes(b)});types.addEventListener('close',()=>appel?.setAttribute('aria-expanded',false));
types.querySelectorAll('ul button').forEach(b=>b.onclick=()=>{const k=b.dataset.metier;if(k!=='autre'){types.querySelectorAll('ul button').forEach(x=>x.setAttribute('aria-pressed',x===b));prends(k);return}types.classList.add('ecrit');titreTypes();autre.value=etat.precise;place();ajuste();autre.focus({preventScroll:true})});// « Autre » : le visiteur écrit son activité
$('#t-autre').addEventListener('submit',e=>{e.preventDefault();etat.precise=autre.value.trim();prends('autre')});
types.addEventListener('keydown',e=>{const B=[...types.querySelectorAll('ul button')],i=B.indexOf(document.activeElement),n={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:B.length-1}[e.key];if(n===undefined||types.classList.contains('ecrit'))return;e.preventDefault();B[(n+B.length)%B.length].focus()});
visualViewport?.addEventListener('resize',place);visualViewport?.addEventListener('scroll',place);addEventListener('resize',place);
montreMetier();

// ---------- Le nom du commerce ----------
champ.addEventListener('input',()=>{choisi=true;if(now()-filE>.5)filE=now();etat.nom=champ.value.trim()||NOMS[etat.genre];enseigne();reveille()});
// avec le clavier du téléphone, on ne garde que le champ et l'enseigne
champ.addEventListener('focus',()=>{choisi=true;if(!champ.value){etat.nom=NOMS[etat.genre];enseigne()}if(doigt){petit=false;hAv=innerHeight;html.classList.add('saisie');taille();mesure()}});
champ.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement===champ)return;if(html.classList.contains('saisie')){html.classList.remove('saisie');html.style.removeProperty('--h')}mesure()},140));
$('#nommer .bt').addEventListener('mousedown',e=>e.preventDefault());// le bouton ne prend pas le focus : sinon la page bougerait sous le doigt avant le clic
let petit=false,hAv=0;const taille=()=>{const v=visualViewport;if(v&&html.classList.contains('saisie')){if(v.height<hAv*.8)petit=true;else if(petit&&v.height>hAv*.9){petit=false;champ.blur();return}html.style.setProperty('--h',Math.round(v.height)+'px');zone.scrollTop=0;scrollTo(0,0)}};visualViewport?.addEventListener('resize',()=>{taille();mesure()});
const etape=n=>{const b=$('.apres');if(n)b.classList.toggle('choix',!etat.metier);$('.avant').hidden=n;b.hidden=!n;if(n)mire.style.opacity=0;mesure()};
$('#nommer').addEventListener('submit',e=>{e.preventDefault();choisi=true;const n=champ.value.trim();champ.blur();if(!n){champ.focus();return}scrollTo(0,0);if(!vue){rallume(()=>{nomme(n);etape(true)});setTimeout(essaie,calme?0:1100);return}rallume(()=>nomme(n));setTimeout(()=>{etape(true);$('.apres h2').focus({preventScroll:true})},calme?0:900)});
$('#changer').onclick=()=>{etape(false);if(doigt)$('.avant .type').focus({preventScroll:true});else{champ.focus();champ.select()}};

// ---------- Fenêtres ----------
let borneE=null,siteE=null;const ouvre=d=>{d.showModal();d.scrollTop=0},ferme=()=>$$('dialog[open]').forEach(d=>d.close());
const agir={nom:n=>{champ.value=n;nomme(n)},couleur:c=>{etat.couleur=c;redessine()},habille,choisir:ouvreTypes,prix:redessine,devis:p=>devisPour(p||'p1')};
const style=()=>style.p||=new Promise(r=>{const l=document.createElement('link');l.rel='stylesheet';l.href=RACINE+'css/essai.css';l.onload=l.onerror=r;document.head.append(l)});
async function essaie(){choisi=true;garnit(etat.genre);const[m]=await Promise.all([import('./borne.js'),style()]);borneE||=m.creeBorne($('#essai'),agir);borneE.ouvre()}
async function exempleSite(){choisi=true;garnit(etat.genre);const[m]=await Promise.all([import('./exemple.js'),style()]);siteE||=m.creeExemple($('#exemple'),agir);siteE.ouvre()}
let aideE=null;const agirAide={borne:()=>essaie(),site:()=>exempleSite(),pub:()=>va('s3'),applis:()=>ouvre($('#d-applis')),film:()=>projette('kms'),info:()=>ouvre($('#d-informatique')),ia:()=>ouvre($('#d-ia')),contact:()=>$('#coordonnees').scrollIntoView(),
 devis:(p,mot)=>{ferme();devis.ouvre(p,mot)}};
async function aider(q){choisi=true;const[m]=await Promise.all([import('./aide.js'),style()]);aideE||=m.creeAide($('#aide'),agirAide);aideE.ouvre(q)}
$('#ouvre-aide').onclick=()=>aider();
quandLangue.push(()=>{compte(1);borneE?.langue();siteE?.langue();aideE?.langue();devis.langue();montreMetier();$('.langue').dataset.court=etat.langue==='ar'?'ع':etat.langue.toUpperCase();redessine()});
// on vient de toucher « Télécharger » : la suite s'écrit sous cette application, et seulement là ; refermer la fenêtre l'efface
const APRES={tel:["Ouvrez le fichier téléchargé.","Si le téléphone demande votre accord, touchez Paramètres, puis autorisez cette source.","Revenez en arrière et touchez Installer."],tv:["Sur la télé, ouvrez le Play Store et installez l'application Downloader.","Ouvrez Downloader et tapez","Choisissez KMS Pack, puis autorisez l'installation quand la télé le demande."]};
const suiteAppli=a=>{$$('.suite').forEach(x=>x.remove());const tv=a.id==='l-tv',main=matchMedia('(pointer:coarse)').matches,d=document.createElement('div');d.className='suite';d.setAttribute('role','status');
 const pas=L=>`<ol>${L.map(t=>`<li>${tr(t)}${t.endsWith('tapez')?' <b dir="ltr">kmsgen.com/tv</b>':''}</li>`).join('')}</ol>`;
 d.innerHTML=`<div>${tv?pas(APRES.tv):main?pas(APRES.tel)+`<p>${tr("Téléphone Samsung : si le Bloqueur automatique empêche l'installation, désactivez-le un instant (Paramètres, Sécurité et confidentialité), puis réactivez-le.")}</p>`:`<div class="code"><img src="${RACINE}img/code-applis.png" width="104" height="104" alt=""><p>${tr("Sur un ordinateur ? Scannez ce code avec votre téléphone Android.")}</p></div>`}</div>`;
 a.closest('li').append(d);setTimeout(()=>d.scrollIntoView({block:'nearest',behavior:calme?'auto':'smooth'}),360)};
$$('.applis .tel').forEach(a=>a.addEventListener('click',()=>suiteAppli(a)));$('#d-applis').addEventListener('close',()=>$$('.suite').forEach(x=>x.remove()));
$$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',reveille)});
// ---------- La vidéo ----------
// sur un écran tenu droit, le film est vertical ; ailleurs, il est large ; il est toujours entier. En 2K (« v », « l ») si l'appareil et la connexion suivent, sinon en Full HD (« w », « p »)
const projette=(()=>{
const FILMS={film:'Film KMS Digitals',kms:'Vidéo : comment ça marche'},cine=$('#cinema'),ecr=cine.querySelector('.projo'),lect=cine.querySelector('video'),btn=q=>cine.querySelector('.c-'+q),fil=btn('temps'),duree=cine.querySelector('.duree'),lueur=cine.querySelector('.lueur').getContext('2d');
const petitDebit=()=>{const c=navigator.connection;return !!c&&(c.saveData||/[23]g/.test(c.effectiveType||''))},droit=()=>innerHeight>innerWidth*1.15;
let lourd=true;// la 2K n'est choisie que si l'écran la montre et si l'appareil la lit sans effort
const pese=async()=>{return;const c=navigator.connection,d=droit();lourd=false;if(petitDebit()||c&&c.downlink<8||Math.min(screen.width,screen.height)*devicePixelRatio<900)return;try{const i=await navigator.mediaCapabilities.decodingInfo({type:'file',video:{contentType:'video/mp4; codecs="avc1.640033"',width:d?1440:2560,height:d?2560:1440,bitrate:9e6,framerate:24}});lourd=i.supported&&i.smooth}catch{}};
const forme=k=>k==='film'?droit()?lourd||etat.langue!=='fr'?'v':'w':'l':droit()?'p':'l';
let film='',forma='',finie=false,cache=0,tire=false,souris=false,clavier=false;
// « dehors » : la barre tient sous le film, sans rien couvrir ; elle reste alors toujours visible
const range=()=>{const d=droit();cine.classList.toggle('haut',d);cine.classList.toggle('couche',!d&&innerHeight<=500);cine.classList.toggle('dehors',d&&btn('lire').getBoundingClientRect().top>=lect.getBoundingClientRect().bottom-3)};
const charge=(k,joue)=>{const f=forme(k),u=`${VIDEO}${k}-${f}-${etat.langue}`,t=k===film?lect.currentTime:0;film=k;forma=f;range();if(t)lect.removeAttribute('poster');else lect.poster=`${VIDEO}${k}-${{w:'v',p:k==='film'?'l':'p'}[f]||f}-${etat.langue}.jpg`;lect.preload='auto';lect.src=u+'.mp4';if(t)lect.addEventListener('loadedmetadata',()=>{lect.currentTime=t},{once:true});if(joue)lect.play().catch(()=>{});dit()};
// ce que disent les boutons
const plein=()=>cine.classList.contains('rempli'),dit=()=>{const P=lect.paused;cine.classList.toggle('pause',P);cine.classList.toggle('fin',P&&(finie||lect.ended));cine.classList.toggle('muet',lect.muted);[['lire',P?'Lecture':'Pause'],['son',lect.muted?'Remettre le son':'Couper le son'],['plein',plein()?'Quitter le plein écran':'Plein écran']].forEach(([q,m])=>{btn(q).setAttribute('aria-label',tr(m));btn(q).title=tr(m)})};
// les boutons s'effacent pendant la lecture et reviennent au premier geste
const commandes=()=>{cine.classList.remove('cache');clearTimeout(cache);if(cine.classList.contains('dehors'))return;cache=setTimeout(()=>{if((!lect.paused||finie)&&!tire&&!clavier)cine.classList.add('cache')},2600)};
const lire=()=>{if(lect.paused){if(finie){finie=false;lect.currentTime=0}lect.play().catch(()=>{})}else lect.pause()};
const elargit=()=>{const F=document.fullscreenElement||document.webkitFullscreenElement;if(plein()){cine.classList.remove('rempli');if(F)(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
 else{const f=ecr.requestFullscreen||ecr.webkitRequestFullscreen;if(!f&&lect.webkitEnterFullscreen){lect.webkitEnterFullscreen();return}cine.classList.add('rempli');try{f?.call(ecr,{navigationUI:'hide'})?.catch?.(()=>{})}catch{}}dit()};// si l'appareil refuse le plein écran, la vidéo remplit quand même toute la fenêtre
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{if(!(document.fullscreenElement||document.webkitFullscreenElement)){cine.classList.remove('rempli');dit()}});
const dure=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`,temps=()=>{if(!lect.duration)return;cine.classList.toggle('fin',lect.paused&&(finie||lect.ended));const x=lect.currentTime/lect.duration;if(!tire)fil.value=x*1000;fil.style.setProperty('--p',(tire?fil.value/10:x*100)+'%');const m=`${dure(lect.currentTime)} / ${dure(lect.duration)}`;if(duree.textContent!==m){duree.textContent=m;fil.setAttribute('aria-valuetext',m)}marqueChap()};
const chapitresDe=k=>{if(k==='kms')return[['Informatique',null],['Applications',40],['IA',36],['Publicité',null],['Devis',6.5]];const fr=etat.langue==='fr';return[['Informatique',null],['Applications',fr?48:43],['IA',fr?44:40],['Publicité',fr?40:36],['Devis',null]]};
const dureeConnue=k=>k==='kms'?52.5:etat.langue==='fr'?61.875:54.3;
const chapitres=cine.querySelector('#chapitres');
const poseChap=k=>{if(!chapitres)return;const L=chapitresDe(k);chapitres.hidden=!L.length;chapitres.innerHTML=L.map(([n,t])=>t==null?`<span class="chap absent">${tr(n)}<small>${tr('Pas dans cette vidéo')}</small></span>`:`<button type="button" data-chap="${t}">${tr(n)}</button>`).join('')};
const marqueChap=()=>{if(!chapitres||chapitres.hidden)return;const t=lect.currentTime||0,B=[...chapitres.querySelectorAll('[data-chap]')];let ici=null,best=-1;for(const b of B){const t0=+b.dataset.chap;if(t0<=t+.05&&t0>=best){best=t0;ici=b}}B.forEach(b=>b.toggleAttribute('aria-current',b===ici))};
chapitres?.addEventListener('click',e=>{const b=e.target.closest('[data-chap]');if(!b||!lect.duration)return;finie=false;lect.currentTime=Math.min(lect.duration-.05,+b.dataset.chap);lect.play().catch(()=>{});temps();commandes()});
// les couleurs du film, très floues, prolongent l'image là où il ne remplit pas l'écran
let peinte=0;const eclaireBords=h=>{if(h-peinte<140||lect.readyState<2)return;peinte=h;const c=lueur.canvas,d=droit()?[27,48]:[48,27];if(c.width!==d[0])[c.width,c.height]=d;try{lueur.drawImage(lect,0,0,c.width,c.height)}catch{}};
let image2=0;const file=h=>{temps();eclaireBords(h||performance.now());image2=cine.open&&!lect.paused?requestAnimationFrame(file):0};
// un film trop lourd pour l'appareil ou la connexion : la suite passe en Full HD, au même endroit
let attente=0;const allege=()=>{if(lourd&&film==='film'&&etat.langue==='fr'){lourd=false;charge(film,true)}};
for(const[n,f]of Object.entries({play(){finie=false;dit();commandes();cancelAnimationFrame(image2);file()},pause(){dit();commandes()},volumechange:dit,timeupdate:temps,loadedmetadata:temps,waiting(){cine.classList.add('charge');clearTimeout(attente);attente=setTimeout(allege,3500)},playing(){cine.classList.remove('charge');clearTimeout(attente)},error(){if(lect.getAttribute('src'))allege()},loadeddata(){peinte=0;eclaireBords(performance.now())},seeked(){peinte=0;eclaireBords(performance.now())},canplay(){cine.classList.remove('charge')},ended(){finie=true;dit();commandes()}}))lect.addEventListener(n,f);// à la fin, le logo et l'adresse restent à l'écran, sans bouton posé dessus
fil.addEventListener('input',()=>{tire=true;finie=false;if(lect.duration)lect.currentTime=fil.value/1000*lect.duration;temps();commandes()});for(const n of['change','pointerup','blur'])fil.addEventListener(n,()=>{tire=false;commandes()});
for(const n of['pointermove','pointerdown'])ecr.addEventListener(n,e=>{clavier=false;souris=e.pointerType==='mouse';if(souris)commandes()});
lect.addEventListener('click',()=>{if(!souris&&cine.classList.contains('cache')){commandes();return}lire();commandes()});// un doigt sur l'image : pause ou lecture ; si la barre est cachée, il la rappelle d'abord
lect.addEventListener('dblclick',()=>{if(souris)elargit()});
cine.addEventListener('click',e=>{const q=e.target.closest('[data-cine]')?.dataset.cine;if(!q)return;if(q==='lire')lire();else if(q==='son')lect.muted=!lect.muted;else if(q==='plein')elargit();else{cine.close();return}commandes()});
cine.addEventListener('keydown',e=>{clavier=true;commandes();const d={ArrowRight:5,ArrowLeft:-5}[e.key];if(e.key===' '&&!e.target.closest('button')||e.key==='k'){e.preventDefault();lire()}else if(e.key==='m')lect.muted=!lect.muted;else if(e.key==='f')elargit();else if(d&&e.target!==fil){e.preventDefault();finie=false;lect.currentTime=entre(0,lect.duration||0,lect.currentTime+d)}});
const montre=k=>{film='';finie=false;lect.muted=false;cine.classList.remove('rempli','cache','charge','fin');cine.setAttribute('aria-label',tr(FILMS[k]));fil.value=0;fil.style.setProperty('--p','0%');duree.textContent=`0:00 / ${dure(dureeConnue(k))}`;poseChap(k);lueur.clearRect(0,0,99,99);ouvre(cine);charge(k,true);anime();commandes()};pese();quandLangue.push(()=>{if(film)poseChap(film)});
addEventListener('resize',()=>{if(!cine.open||!film)return;if(forme(film)!==forma)charge(film,!lect.paused);else range();commandes()});// le téléphone tourne : la vidéo change de forme sans revenir au début
cine.addEventListener('close',()=>{if(cine.open)return;clearTimeout(cache);clearTimeout(attente);cine.classList.remove('rempli');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});lect.pause();lect.removeAttribute('src');lect.load()});
return montre})();
// l'image du film s'anime, sans le son, quand elle est à l'écran ; en économie de données, sur un réseau lent ou en mouvement réduit, la photo reste
const toile=$('.toile'),vif=toile.querySelector('video');let vue2=false;
const anime=()=>{if(calme||leger)return;if(!vue2||document.hidden||$('dialog[open]')){vif.pause();return}const u=`${VIDEO}boucle-${matchMedia('(max-width:599px)').matches?'p':'l'}.mp4`;if(vif.getAttribute('src')!==u)vif.src=u;vif.play().then(()=>toile.classList.add('vit'),()=>{})};
new IntersectionObserver(e=>{vue2=e[e.length-1].isIntersecting;anime()},{threshold:.12}).observe(toile);document.addEventListener('visibilitychange',anime);$$('dialog').forEach(d=>d.addEventListener('close',anime));
const devis=creeDevis({calme,pret:t=>{if(wa)wa.href=lienWa(t);requestAnimationFrame(()=>{dock();voile()})},dessous:remonte=>mobile.matches?(remonte||finP-yP>=hb-1?barreFine():Math.max(bande&&!bande.hidden?bande.offsetHeight:52,52)+8)+4:taille1('--h1')+(W<1000?8:12),trajet:(y,doux=1)=>doux?conduit(y):saute(y)}),devisPour=p=>{ferme();menuLa(false);devis.ouvre(p?[p]:[])};
document.addEventListener('click',e=>{const b=e.target.closest('[data-aide],[data-haut],[data-va],[data-vers],[data-essai],[data-exemple],[data-affiche],[data-rang],[data-veux],[data-detail],[data-film],a[href="#contact"]');if(!b)return;const d=b.dataset;if('aide'in d)aider();else if('haut'in d){e.preventDefault();va('s0')}else if(d.va){e.preventDefault();if(b.closest('dialog'))ferme();va(d.va)}else if(d.vers){e.preventDefault();ferme();versSection(d.vers)}else if('essai'in d)essaie();else if('exemple'in d)exempleSite();else if('affiche'in d)suivante();else if(d.rang)montreAff(+d.rang,+d.rang<voulue?-1:1);else if('veux'in d)veux();else if(d.detail)ouvre(document.getElementById(d.detail));else if(d.film)projette(d.film);else{e.preventDefault();devisPour(d.projet)}});

// ---------- Le menu des services, sur téléphone : il se déplie sous la barre ; on le referme en choisissant, en touchant à côté ou avec Échap ----------
const bm=$('#ouvre-menu'),rideau=document.createElement('i');rideau.className='rideau';document.body.append(rideau);
const menuLa=(on,foyer)=>{if(!bm||on===menu.classList.contains('ouvert'))return;menu.classList.toggle('ouvert',on);html.classList.toggle('menu-la',on);bm.setAttribute('aria-expanded',on);if(on)vers3(hb);else if(foyer)bm.focus({preventScroll:true})};
if(bm){bm.onclick=()=>menuLa(!menu.classList.contains('ouvert'));rideau.onclick=()=>menuLa(false);addEventListener('keydown',e=>{if(e.key==='Escape')menuLa(false,1)})}$('#volet').addEventListener('click',e=>{if(e.target.closest('.mot'))menuLa(false)});$('#langue').addEventListener('change',()=>menuLa(false));$('#ouvre-aide').addEventListener('click',()=>menuLa(false));

// ---------- Départ ----------
// le rond WhatsApp ne couvre jamais une image de la page : il s'efface pendant qu'elle passe dessous
// ordinateur : comme à l'origine, le rond s'efface seulement devant une image marquée. Téléphone : il s'efface aussi s'il passerait sur un texte ou un bouton, puis revient dès que le coin est libre
const croiseWa=(a,b,m)=>b.width&&b.height&&b.top<a.bottom+m&&b.bottom>a.top-m&&b.left<a.right+m&&b.right>a.left-m;
const geneWa=a=>{for(const e of document.querySelectorAll('h1,h2,h3,h4,p,li,dd,dt,summary,a,button,label,input,textarea,select,.bt,.tuile,#devis,.s-image,.toile,.encart,.causerie,img')){if(e.closest('#wa,#menu,#garde,#basse,.piste,.drap,dialog,[hidden],.vh,[aria-hidden=true]'))continue;const b=e.getBoundingClientRect();if(!b.width||!b.height||b.bottom<0||b.top>innerHeight)continue;if(e.matches('a,button,label,input,textarea,select,summary,.bt,.tuile,#devis,.s-image,.toile,.encart,.causerie,img,li')){if(croiseWa(a,b,3))return true;continue}const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.data.trim())continue;const r=document.createRange();r.selectNodeContents(n);for(const q of r.getClientRects())if(croiseWa(a,q,2))return true}}return false};
voile=()=>{if(!wa)return;const a=wa.getBoundingClientRect(),barre=piedLa&&!basse.classList.contains('cede');if(!mobile.matches){wa.classList.toggle('efface',geneWa(a)||voiles.some(e=>croiseWa(a,e.getBoundingClientRect(),22)));return}
 if(clavierLa()){wa.classList.add('efface');return}if(barre){const btn=basse.querySelector('.bt');wa.classList.toggle('efface',geneWa(a)||!!(btn&&croiseWa(a,btn.getBoundingClientRect(),4)));return}
 wa.classList.toggle('efface',geneWa(a)||(fiche.dataset.etape==='3'&&croiseWa(a,fiche.getBoundingClientRect(),8))||voiles.some(e=>croiseWa(a,e.getBoundingClientRect(),8)))};
const SERVICES=['informatique','applications','ia','offre-publicite'].map(i=>document.getElementById(i)),quelService=()=>{const h=Math.min(innerHeight*.45,300);for(const e of SERVICES){const b=e.getBoundingClientRect();if(b.top<h&&b.bottom>h)return e.id}return''};
// la barre du haut s'écarte dès qu'elle toucherait un titre, l'affiche, la vidéo ou le bouton WhatsApp, et revient dès que la place est libre : quand on remonte, ou quand la page s'arrête
const cedent=$$('[data-cede]');let cedee=false,libre2=0,cedeA=0;const cede=v=>{if(v!==cedee){cedee=v;if(v)cedeA=performance.now();menu.classList.toggle('cede',v)}},
gene=(v=0)=>{if(scrollY>finV+4&&scrollY<finV+H)return true;const h=(mobile.matches?barreFine():menu.getBoundingClientRect().height+taille1('--h')*.2)+5,p=Math.min(64,v*3);/* en mouvement, elle s'écarte un peu avant */return cedent.some(e=>{const b=e.getBoundingClientRect();return b.height&&b.top<h+p&&b.bottom>(!mobile.matches&&e.classList.contains('toile')?16:2)-p})},
ecarte=(v=0)=>{clearTimeout(libre2);if(!mobile.matches){cede(false);return}if(mobile.matches||verrou||html.classList.contains('clavier')&&menu.contains(document.activeElement)){cede(false);return}if(gene(v)){cede(true);if(v)libre2=setTimeout(()=>{if(!gene())cede(false)},450);return}if(!cedee)return;const a=Math.max(sensY<0?0:260,450-(performance.now()-cedeA));/* écartée, elle le reste un instant : elle ne sautille pas quand on remonte vite */if(a<=0)cede(false);else libre2=setTimeout(()=>{if(!gene())cede(false)},a)};menu.addEventListener('focusin',()=>{ecarte();if(mobile.matches&&html.classList.contains('clavier'))vers3(hb)});document.addEventListener('focusin',()=>{if(mobile.matches&&ecrit())vers3(0);dock()});document.addEventListener('focusout',()=>setTimeout(dock,80));
// la page s'est arrêtée : une barre à moitié sortie finit son mouvement, et la page se range de quelques points pour qu'aucun titre, aucun bouton, aucune ligne, ni le haut d'une image ne reste coupé sous elle
const LIGNES='p,li,dd,small,.tuile>span',ENTIERS='h2,h3,summary,.bt,.tuile,.s-applis button,input,textarea,label,#coordonnees dl>div,.causerie p',GRANDS='.toile,.s-image,#devis',degage=d=>{const haut=bande&&!bande.hidden?bande.offsetHeight+8:hb-9,sous=haut-6,fin=yP>finV+4&&yP<finV+H+90,L=[],M=[...$$('main>section'),...fin?[lieu[ici]]:[]],
 vu=(e,m=150)=>{const r=e.getBoundingClientRect();return r.height&&r.top-d<haut+90&&r.bottom-d>haut-m?r:null},dans2=q=>M.filter(x=>vu(x,60)).flatMap(x=>[...x.querySelectorAll(q)]).filter(e=>!e.closest('dialog,[aria-hidden=true],details:not([open])>:not(summary)'));/* haut : où commence ce qu'on doit voir entier ; sous : ce qui finit là est tout à fait caché */
 for(const e of dans2(ENTIERS)){const r=vu(e);if(r)L.push([r.top-d,r.bottom-d,90])}
 for(const e of dans2(LIGNES)){if(e.closest('.bt,label:not(.tuile),button,.causerie')||e.querySelector('p,li,.bt'))continue;const r=vu(e);if(!r)continue;const s=getComputedStyle(e),h=parseFloat(s.lineHeight)||r.height,p=parseFloat(s.paddingTop)||0,n=Math.max(1,Math.round((r.height-p-(parseFloat(s.paddingBottom)||0))/h));const e2=entre(0,5,(h-parseFloat(s.fontSize)*1.05)/2);for(let i=0;i<n;i++)L.push([r.top-d+p+i*h+e2,r.top-d+p+(i+1)*h-e2,90])}/* une ligne compte pour la hauteur de ses lettres */
 for(const x of M)for(const e of x.querySelectorAll(GRANDS)){const r=vu(e,8);if(r)L.push([r.top-d,r.bottom-d,100])}if(fin){const r=zone.getBoundingClientRect();L.push([r.top-d+haut,r.bottom-d,140])}/* l'affiche, quand on revient vers elle */
 const coupe=x=>L.filter(([a,b,m])=>a-x<haut-1&&b-x>sous+2&&(m<100||a-x>haut-m)).length;if(!coupe(0))return 0;let mieux=0,note=coupe(0)*200;for(const[a,b,m]of L)for(const x of m<100?[a-haut,b-sous]:[a-haut]){if(x>26||x<-m||d+x<-110)continue;const n=coupe(x)*200+Math.abs(x)*(x>0?2.2:1);if(n<note-1){note=n;mieux=x}}return mieux};/* on remontait : la page continue un peu dans le même sens ; elle ne revient en arrière que d'une ligne au plus */
let rangee=false;/* une seule fois par geste */
const range2=()=>{if(rangee){rangee=false;return}if(!mobile.matches||tenue||verrou||doigts||ecrit()||html.classList.contains('saisie')||$('dialog[open]'))return;suisP();const v=finP-yP,part=v<hb-1;if(v<=0)return;if(part&&sensY>0){vers3(0);return}if(yP<=finV+4||calme){if(part)vers3(hb);return}
 let d=part?v-hb:0;d+=degage(d);if(Math.abs(d)<2){if(part)vers3(hb);return}conduit(yP+d,()=>{rangee=true},150+Math.abs(d)*3.4)};
const suit=()=>{suisP();clearTimeout(tRange);tRange=setTimeout(range2,170);const y=scrollY,d=y-yAv;yAv=y;tDef=performance.now();if(Math.abs(d)>.4)sensY=d>0?1:-1;const b=y>finV+H*.45;dock();voile();if(menu.classList.contains('ouvert')&&Math.abs(d)>3&&!verrou)menuLa(false);
 const c=b&&$('#contact').getBoundingClientRect().top<innerHeight*.55;replie();const sv=b?quelService():'';if(sv!==service){service=sv;marque();eclaire();situe()}ecarte(Math.abs(d));
 if(c!==auDevis){auDevis=c;$('#menu .devis').setAttribute('aria-current',c);situe()}if(b!==enBas){enBas=b;menu.classList.toggle('bas',b);$('.ombre').classList.toggle('la',b);piste.classList.toggle('la',b);marque();eclaire()}
 if(verrou||!parti&&vue)return;if(y>finV+H*.97){if(ici!=='s3'||vers){lieuX=DERNIER;vit=0;arrive('s3',1)}return}if(!vue||calme)fondu(LIEUX[Math.round(trajet(y))]);else reveille()};addEventListener('scroll',suit,{passive:true});
new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)reveille()}).observe(zone);
const poseP=()=>{if(!mobile.matches)return;ajusteBarre();hb=drap.offsetHeight||96;yP=Math.max(0,scrollY);finP=-1;tend(yP+hb);dock()};poseP();
mobile.addEventListener('change',()=>{menuLa(false);ranger();monte='';serre=false;menu.classList.remove('serre','cede','eclat');menu.style.removeProperty('--monte');$('.ombre').style.removeProperty('--monte');cedee=false;poseP();replie();mesure()});
const remesure=()=>{if(!html.classList.contains('saisie'))mesure()};addEventListener('resize',remesure);document.fonts.addEventListener?.('loadingdone',remesure);// une police arrivée change la hauteur des textes
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!vue)return;arret=true;passeAuxPhotos()});
const versSection=(id,doux=1)=>{const e=document.getElementById(id),t=e.querySelector('h2'),haut=()=>W<1000?(mobile.matches?Math.max(barreFine(),68):barreFine())+(mobile.matches?18:30):96,y=()=>Math.min(t.getBoundingClientRect().top,e.getBoundingClientRect().top)+scrollY-haut();t.tabIndex=-1;const fait=()=>{saute(y());t.focus({preventScroll:true});voile()};if(doux)conduit(y(),fait);else fait()};
// ce qui s'anime une fois, quand on y arrive : les repères du poste informatique, la conversation
{const o=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.add('est-vu');o.unobserve(e.target)}}),{threshold:.35});$$('.reperes,.causerie').forEach(e=>{e.classList.add('avant-vu');o.observe(e)})}
// l'image de la vidéo, à l'accueil : quatre moments du film se succèdent
if(!leger)setTimeout(()=>{const v=$('.vignette'),a=v.querySelector('img');for(const n of[2,3,4]){const i=new Image(288,180);i.alt='';i.src=a.getAttribute('src').replace('-1.',`-${n}.`);i.style.setProperty('--n',n-1);v.insertBefore(i,v.lastElementChild)}Promise.all([...v.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>v.classList.add('vit'))},1800);
const adresse=l=>history.replaceState(null,'',(l==='fr'?'/':`/${l}/`)+location.search+location.hash);
// à l'adresse générale, le site s'ouvre dans la langue déjà choisie, sinon dans celle de l'appareil (langue.js) ; /nl/, /en/… gardent la leur
{const racine=RACINE==='/',l=!racine||location.pathname==='/'?html.dataset.sienne||'fr':html.lang;if(racine&&l!==html.lang)adresse(l);parle(l)}
const ancreDe=()=>({bornes:'s1',sites:'s2',publicite:'s3'}[location.hash.slice(1)]);
const ancre=ancreDe();LIEUX.forEach(k=>lieu[k].inert=k!=='s0');textes();mesure();
addEventListener('hashchange',()=>{const s=ancreDe();if(s)va(s)});
Promise.all(['400 40px "Tenor Sans"','400 40px "Red Hat Display"','600 40px "Red Hat Display"','700 40px "Red Hat Display"','800 40px "Red Hat Display"','900 40px "Red Hat Display"'].map(f=>document.fonts.load(f,'aéA')).concat(rtl()?[document.fonts.load('500 40px Alexandria','م')]:[])).catch(()=>{}).then(()=>{mesure();redessine()});
if(vue){Promise.all(GENRES.cafe.une.map(i=>EC.charge(GENRES.cafe.plats[i].i))).then(()=>{delete der.borne});
 vue.charge(nomVue('s0')).promesse.then(()=>{enseigne();tEx=now()+3;if(calme)fini();else{allume={t0:now()+.15,tout:1}}if(ancre&&scrollY<=finV+3)setTimeout(()=>va(ancre),calme?0:300);requestAnimationFrame(trame);parti=true;suit();prepare();une(EX[1][1],1);if(!leger)setTimeout(()=>une(etat.genre),1500)},passeAuxPhotos)}else{passeAuxPhotos();if(ancre&&scrollY<=finV+3)va(ancre);else suit()}
// les fenêtres s'ouvrent sans attendre : leur code arrive pendant que le visiteur regarde la façade
if(!leger)setTimeout(()=>{const f=()=>{style();for(const k of['borne','exemple','aide'])import(`./${k}.js`).catch(()=>{})};self.requestIdleCallback?requestIdleCallback(f,{timeout:5000}):f()},2500);
// adresses directes : #essai ouvre la borne d'essai, #video le film ; #informatique, #applications et #ia mènent à leur section
{const h=location.hash.slice(1),l={essai:essaie,video:()=>$('#film').scrollIntoView()}[h];if(l)setTimeout(()=>{l();history.replaceState(null,'',location.pathname+location.search)},calme?0:700);else if(SERVICES.some(e=>e.id===h))for(const t of[60,700])setTimeout(()=>{if(t===60||Math.abs(document.getElementById(h).getBoundingClientRect().top)<innerHeight)versSection(h,0)},t)}
const pj={borne:'p1',site:'p2',publicite:'p3',informatique:'p5',ia:'p6',application:'p7'}[new URLSearchParams(location.search).get('projet')];if(pj)devisPour(pj);
if(test)window.KMS={va,lum,rend,mesure,get etat(){return{ici,de,vers,m,W,H,fmt,cadres,but,net}},vue,fini,etatD:etat,coins,fige(){arret=true;for(const s of LIEUX)Object.assign(cadres[s],but[s])},pose(s,mm=0,v=null){de=ici=s;vers=v;m=mm;textes();for(const k of LIEUX){lieu[k].classList.toggle('ici',k===s);Object.assign(cadres[k],but[k])}},temps(t){tL.s1=tL.s2=0;return t},get visite(){return{lieuX,vit,pasV,finV,decal,verrou,doigts,scrollY}},exemple(i){[etat.nom,etat.genre]=EX[i];etat.couleur=TEINTE[etat.genre];redessine()},affiche(i){affiche=vueAff=voulue=i;compte(1);tAff=-9;delete der.pub;delete der.cle}};
