'use strict';
{
const $=s=>document.querySelector(s),D=document;
let langue='fr';
const tr=s=>langue==='fr'?s:BORNE_LANGUES[s]?.[langue]??s;
const eur=n=>{const v=n.toFixed(2),f=v.replace('.',',');return{fr:f+'\u00a0€',es:f+'\u00a0€',en:'€'+v,nl:'€\u00a0'+f,ar:'\u2066'+f+'\u00a0€\u2069'}[langue]};
const net=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');

// ---------- La carte ----------
const pain=(a,b)=>`<path d="M5 24Q7 9 29 9t24 15z" fill="#D88A35"/><path d="M16 15l3 5M27 12l1 6M39 14l-2 5" stroke="#F3C987" stroke-width="2.4" stroke-linecap="round"/><path d="M4 26q6 6 12 0 6 6 13 0 6 6 13 0 6 6 12 0v4H4z" fill="${a}"/><path d="M5 31h48v5H5z" fill="${b}"/><path d="M5 37h48q0 8-8 8H13q-8 0-8-8z" fill="#C97A2A"/>`;
const taille=['Taille',[['Petit',0],['Grand',.8]]],sucre=['Sucre',[['Sans sucre',0],['Avec sucre',0]]],glace=['Glaçons',[['Avec glaçons',0],['Sans glaçons',0]]],chauffe=['Service',[['Nature',0],['Réchauffé',0]]],mie=['Pain',[['Pain blanc',0],['Pain complet',0]]];
const extra=[['Œuf',1],['Avocat',1.5],['Sauce maison',.5],['Sans oignons',0]];
const P=[
{n:'Café',p:2.5,c:0,g:[taille,sucre],d:'<path d="M12 16h28q0 24-14 25-14-1-14-25z" fill="#1A2F7E"/><ellipse cx="26" cy="16" rx="14" ry="4" fill="#6B3D22"/><path d="M39 20q10-1 7 7-3 6-10 5" fill="none" stroke="#1A2F7E" stroke-width="3.5"/><ellipse cx="26" cy="45" rx="20" ry="3" fill="#C9A24B"/>'},
{n:'Thé à la menthe',p:2.8,c:0,g:[taille,sucre],d:'<path d="M16 10h26l-4 34H20z" fill="#E3EAF6"/><path d="M17 18h24l-3 25H20z" fill="#D99A2B"/><path d="M17 26h24M18 33h22" stroke="#F0C060" stroke-width="2"/><path d="M29 20q-3-13 6-18 5 10-6 18zM28 20Q18 16 17 6q10 1 11 14z" fill="#2F8F5B"/>'},
{n:'Chocolat chaud',p:3.4,c:0,g:[taille],d:'<path d="M12 17h30v18q0 9-9 9H21q-9 0-9-9z" fill="#7A1B2E"/><path d="M42 21q10-1 9 7-2 8-10 6" fill="none" stroke="#7A1B2E" stroke-width="3.6"/><path d="M10 17q1-8 8-7 3-7 10-5 7-3 10 5 6 0 6 7z" fill="#FFF6E3" stroke="#E2CFA6"/><path d="M20 12l5 2M30 9l5 3M34 14l4-1" stroke="#6B3D22" stroke-width="2.4" stroke-linecap="round"/>'},
{n:"Jus d'orange",p:3.9,c:1,g:[taille,glace],d:'<path d="M17 8h24l-3 38H20z" fill="#E8ECF7"/><path d="M18 17h22l-2.500 29h-17z" fill="#F28C28"/><circle cx="42" cy="10" r="8" fill="#F7A93B" stroke="#fff" stroke-width="2"/>'},
{n:'Limonade',p:3.2,c:1,g:[taille,glace],d:'<path d="M30 20L37 1l5 1-7 20z" fill="#7A1B2E"/><path d="M15 10h26l-3 36H18z" fill="#E8ECF7"/><path d="M16 18h24l-2 28H18z" fill="#F7E27A"/><path d="M20 24h8v8h-8zM29 31h7v7h-7z" fill="#fff" opacity=".75"/><circle cx="16" cy="13" r="8" fill="#F7D64A" stroke="#fff" stroke-width="2"/><path d="M16 7v12M10 13h12" stroke="#fff" stroke-width="1.600"/>'},
{n:'Eau',p:2,c:1,g:[["Type d'eau",[['Eau plate',0],['Eau pétillante',0]]]],d:'<rect x="24" y="1" width="10" height="6" rx="1.500" fill="#1A2F7E"/><path d="M25 7h8q0 6 4 9 2 2 2 5v23q0 4-4 4H23q-4 0-4-4V21q0-3 2-5 4-3 4-9z" fill="#BFE3F2"/><rect x="19" y="25" width="20" height="12" fill="#fff"/><path d="M29 27q5 6 0 8-5-2 0-8z" fill="#2B8FC0"/>'},
{n:'Croissant',p:1.8,c:2,g:[chauffe],d:'<path d="M4 38Q6 12 29 11t25 27q-6 5-11 0-2-13-15-12T14 38q-5 5-10 0z" fill="#D88A35"/><path d="M15 21l7 10M26 12l1 13M39 14l-4 13" stroke="#9C551A" stroke-width="2.6" stroke-linecap="round"/>'},
{n:'Tarte citron',p:4.5,c:2,g:[],d:'<path d="M6 34L46 16q8 6 7 18z" fill="#F7D64A"/><path d="M6 34h47v9H10z" fill="#D88A35"/><path d="M20 27q4-9 9-4 4-9 9-3 5-6 8 0l-8 6z" fill="#fff" stroke="#E6D2A2"/>'},
{n:'Cookie',p:2.2,c:2,g:[chauffe],d:'<circle cx="29" cy="25" r="21" fill="#D39A55"/><path d="M29 4a21 21 0 0 1 21 21" fill="none" stroke="#E8BE83" stroke-width="3"/><g fill="#5B3218"><circle cx="21" cy="17" r="3.600"/><circle cx="35" cy="15" r="3"/><circle cx="39" cy="28" r="3.800"/><circle cx="26" cy="29" r="3.200"/><circle cx="17" cy="32" r="2.800"/><circle cx="32" cy="39" r="3"/></g>'},
{n:'Sandwich poulet',p:6.5,c:3,g:[mie],s:1,d:pain('#5FA64A','#F1D9B0')},
{n:'Sandwich fromage',p:5.5,c:3,g:[mie],s:1,d:pain('#5FA64A','#F7C93E')},
{n:'Sandwich légumes',p:5.9,c:3,g:[mie],s:1,d:pain('#3E8E41','#D9412F')}];
const C=['Boissons chaudes','Boissons fraîches','Pâtisseries','Sandwichs'];
const suite=d=>d.map(tr).join(langue==='ar'?'، ':', ');
const dessin=i=>`<svg viewBox="0 0 58 50" aria-hidden="true">${P[i].d}</svg>`;
const ic={
place:'<path d="M8 10v12a6 6 0 0 0 12 0V10M14 10v44M42 10q-8 6-8 20h8zM42 10v44" />',
sac:'<path d="M12 22h40l4 34H8zM22 28V18a10 10 0 0 1 20 0v10"/>',
carte:'<rect x="6" y="14" width="52" height="36" rx="5"/><path d="M6 25h52M14 40h12"/>',
tel:'<rect x="19" y="5" width="26" height="54" rx="5"/><path d="M28 51h8"/>',
main:'<path d="M8 30h48v26H8zM14 30V14h36v16M24 22h16M20 43h24"/>'};
const icone=k=>`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ic[k]}</svg>`;
const onde='<svg viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M12 17q4 5 0 10M19 13q8 9 0 18M26 9q12 13 0 26"/></svg>';

// ---------- L'état ----------
let vue='veille',mode='Sur place',cat=0,panier=[],opt=null,propose=false,moyen='',dernier=null,num=43,nom='Maison Lune',teinte=0,attente;
const fini=new Set();
const cmd=[
{n:40,m:'À emporter',e:'prete',l:[{i:0,q:1,d:['Grand','Sans sucre']}]},
{n:41,m:'Sur place',e:'cours',l:[{i:9,q:1,d:['Pain complet','Avocat']},{i:5,q:1,d:['Eau plate']}]},
{n:42,m:'Sur place',e:'neuve',l:[{i:6,q:2,d:['Réchauffé']},{i:1,q:2,d:['Petit','Avec sucre']}]}];
const teintes=[['Bleu nuit','#0B1538'],['Bordeaux','#7A1B2E'],['Vert sapin','#14523F'],['Terre cuite','#8A3F1D']];
const prixL=x=>P[x.i].p+x.k.reduce((s,k,j)=>s+P[x.i].g[j][1][k][1],0)+x.s.reduce((s,k)=>s+extra[k][1],0);
const total=()=>panier.reduce((s,x)=>s+prixL(x)*x.q,0),nb=()=>panier.reduce((s,x)=>s+x.q,0);
const details=x=>[...x.k.map((k,j)=>P[x.i].g[j][1][k][0]),...x.s.map(k=>extra[k][0])];

// ---------- Affichage ----------
const pose=(e,h)=>{const k=D.activeElement?.closest?.('[data-a]'),c=k&&e.contains(k)?[k.dataset.a,k.dataset.v]:0,h0=e.querySelector('.corps')?.scrollTop,x0=e.querySelector('.cats')?.scrollLeft;e.innerHTML=h;
if(c)[...e.querySelectorAll('[data-a]')].find(b=>b.dataset.a===c[0]&&b.dataset.v===c[1])?.focus({preventScroll:true});return[h0,x0]};
const tete=(t,b='')=>`<div class="tete"><div class="t">${t}</div>${b}</div>`;
const bt=(a,v,t,c='g')=>`<button type="button" class="${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const plat=i=>{const n=panier.reduce((s,x)=>s+(x.i===i?x.q:0),0);return`<button type="button" class="plat" data-a="plat" data-v="${i}" ${fini.has(i)?'disabled':''}>${dessin(i)}<span>${tr(P[i].n)}</span><i>${fini.has(i)?tr('Épuisé'):eur(P[i].p)}</i>${n?`<b>${n}</b>`:''}</button>`};
const pas=(v,q)=>`<span class="pas"><button type="button" data-a="moins" data-v="${v}" aria-label="${tr('Moins')}">−</button><span>${q}</span><button type="button" data-a="plus" data-v="${v}" aria-label="${tr('Plus')}">+</button></span>`;
const V={
veille:()=>`<button type="button" class="veille" data-a="va" data-v="mode"><span><p>${tr('Bienvenue')}</p><span class="t" style="display:block">${net(nom)}</span></span><span class="deco"><img src="/img/accueil.webp" width="900" height="760" alt=""></span><span class="inv">${tr('Touchez pour commander')}</span></button>`,
mode:()=>tete(net(nom),bt('va','veille',tr('Retour'),''))+`<div class="corps"><h2 class="titre">${tr('Où mangez-vous ?')}</h2><div class="deux">${bt('mode','Sur place',icone('place')+tr('Sur place'),'gros')+bt('mode','À emporter',icone('sac')+tr('À emporter'),'gros')}</div></div>`,
carte:()=>tete(net(nom),bt('va','mode',tr(mode),''))+`<div class="cats">${C.map((c,i)=>`<button type="button" data-a="cat" data-v="${i}" aria-pressed="${i===cat}">${tr(c)}</button>`).join('')}</div><div class="corps"><div class="grille">${P.map((p,i)=>p.c===cat?plat(i):'').join('')}</div></div><div class="pied"><button type="button" class="g" data-a="va" data-v="panier" ${nb()?'':'disabled'}>${nb()?`<span class="n">${nb()}</span>${tr('Voir ma commande')}<span class="d">${eur(total())}</span>`:tr('Votre commande est vide')}</button></div>`,
option:()=>{const p=P[opt.i];return tete(tr(p.n),bt('va','carte',tr('Retour'),''))+`<div class="corps"><div class="fiche">${dessin(opt.i)}<div><div class="t">${tr(p.n)}</div>${eur(p.p)}</div></div>${p.g.map((g,j)=>`<fieldset><legend>${tr(g[0])}</legend><div class="choix">${g[1].map((o,k)=>`<button type="button" data-a="choix" data-v="${j}-${k}" aria-pressed="${opt.k[j]===k}">${tr(o[0])}${o[1]?`<i>+ ${eur(o[1])}</i>`:''}</button>`).join('')}</div></fieldset>`).join('')}${p.s?`<fieldset><legend>${tr('Suppléments')}</legend><div class="choix">${extra.map((o,k)=>`<button type="button" data-a="sup" data-v="${k}" aria-pressed="${opt.s.includes(k)}">${tr(o[0])}${o[1]?`<i>+ ${eur(o[1])}</i>`:''}</button>`).join('')}</div></fieldset>`:''}<div class="qte">${tr('Quantité')}${pas('o',opt.q)}</div></div><div class="pied">${bt('ajoute','',`${tr('Ajouter')}<span class="d">${eur(prixL(opt)*opt.q)}</span>`)}</div>`},
panier:()=>tete(tr('Votre commande'),bt('va','mode',tr(mode),''))+`<div class="corps">${panier.length?panier.map((x,j)=>`<div class="ligne">${dessin(x.i)}<div><b>${tr(P[x.i].n)}</b><small>${suite(details(x))}</small></div><span class="pr">${eur(prixL(x)*x.q)}</span>${pas(j,x.q)}</div>`).join(''):`<p>${tr('Votre commande est vide')}</p>`}</div><div class="pied"><div class="tot"><span>${tr('Total')}</span><span>${eur(total())}</span></div>${panier.length?bt('payer','',tr('Payer')):''}${bt('va','carte',tr('Continuer mes achats'),'g sec')}</div>`,
idee:()=>tete(net(nom),bt('va','panier',tr('Retour'),''))+`<div class="corps"><h2 class="titre" style="margin-bottom:8px">${tr('Et avec ça ?')}</h2><p style="margin-bottom:18px">${tr('Une petite idée pour compléter votre commande.')}</p><div class="grille">${idees().map(plat).join('')}</div></div><div class="pied">${bt('va','moyen',tr('Non merci, je paie'))}</div>`,
moyen:()=>tete(net(nom),bt('va','panier',tr('Retour'),''))+`<div class="corps"><h2 class="titre">${tr('Comment payez-vous ?')}</h2><div class="deux moyens">${[['Bancontact','carte'],['Carte de crédit','carte'],['Avec le téléphone','tel'],['Au comptoir','main']].map(([m,k])=>bt('moyen',m,icone(k)+tr(m),'gros')).join('')}</div></div><div class="pied"><div class="tot"><span>${tr('Total')}</span><span>${eur(total())}</span></div></div>`,
terminal:()=>tete(tr(moyen),bt('va','moyen',tr('Retour'),''))+`<div class="mil"><h2 class="t">${tr(moyen==='Avec le téléphone'?'Approchez votre téléphone':'Approchez votre carte')}</h2><div class="som">${eur(total())}</div><button type="button" class="tpe" data-a="paye" data-v="" aria-label="${tr('Terminal de paiement')}"><span>${eur(total())}</span>${onde}</button><p>${tr('Touchez le terminal pour simuler le paiement.')}</p></div>`,
encours:()=>tete(net(nom))+`<div class="mil" role="status"><div class="tour"></div><h2 class="t">${tr('Paiement en cours')}</h2></div>`,
fin:()=>{const d=dernier;return tete(net(nom))+`<div class="mil" role="status" style="justify-content:safe center"><h2 class="t">${tr(d.av?'Commande enregistrée':'Paiement accepté')}</h2><p>${tr(d.av?'Payez au comptoir avec ce numéro.':'Votre numéro')}</p><div class="num">${d.n}</div><div class="recu ${d.vu?'':'sort'}"><div><b>${net(nom)}</b><span>${tr(d.m)}</span></div>${d.l.map(x=>`<div><span>${x.q} × ${tr(P[x.i].n)}</span><span>${eur(x.p)}</span></div>`).join('')}<div class="tt"><span>${tr('Total')}</span><span>${eur(d.t)}</span></div></div></div><div class="pied"><button type="button" class="g" id="suivre" data-a="onglet" data-v="cuisine">${tr('Suivre ma commande en cuisine')}</button>${bt('neuve','',tr('Nouvelle commande'),'g sec')}</div>`}};
const idees=()=>{const pris=new Set(panier.map(x=>P[x.i].c));return[6,3,8,0,7,4].filter(i=>!pris.has(P[i].c)&&!fini.has(i)).slice(0,2)};
let avant='';
const borne=()=>{if(!panier.length&&['idee','moyen','terminal'].includes(vue))vue='carte';const[h,x]=pose($('#ecran'),V[vue]());const cle=vue+(vue==='carte'?cat:'');if(cle===avant&&h)$('#ecran .corps')&&($('#ecran .corps').scrollTop=h);if(x)$('#ecran .cats')&&($('#ecran .cats').scrollLeft=x);
if(vue==='carte'&&cle!==avant)$('.cats [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'center'});avant=cle};
const etats={neuve:['Nouvelle','Commencer'],cours:['En préparation',"C'est prêt"],prete:['Prête','Remise au client']};
const suivi=()=>{
pose($('#bons'),cmd.length?`<div class="bons">${cmd.map(c=>`<article class="bon ${c.e} ${c.neuf?'neuf':''}"><header><b>${c.n}</b><span>${tr(etats[c.e][0])}<br>${tr(c.m)}</span></header><ul>${c.l.map(x=>`<li>${x.q} × ${tr(P[x.i].n)}<small>${suite(x.d)}</small></li>`).join('')}</ul>${c.av?`<div class="av">${tr('À payer au comptoir')}</div>`:''}<button type="button" data-a="avance" data-v="${c.n}">${tr(etats[c.e][1])}</button></article>`).join('')}</div>`:`<p class="vide">${tr('Aucune commande en cours')}</p>`);
$('#file').innerHTML=`<div><h3>${tr('En préparation')}</h3><div class="e">${cmd.filter(c=>c.e!=='prete').map(c=>`<span>${c.n}</span>`).join('')}</div></div><div class="p"><h3>${tr('Prête')}</h3><div class="e">${cmd.filter(c=>c.e==='prete').map(c=>`<span class="${c.vient?'neuf':''}">${c.n}</span>`).join('')}</div></div>`;
onglets()};
const onglets=()=>{const o=D.body.dataset.o,n=cmd.filter(c=>c.e==='neuve').length;pose($('#onglets'),[['borne','Borne'],['cuisine','Cuisine'],['salle','Salle'],['regler','Réglages']].map(([k,t])=>`<button type="button" data-a="onglet" data-v="${k}" aria-pressed="${k===o}">${tr(t)}${k==='cuisine'&&n?`<i>${n}</i>`:''}</button>`).join(''))};
const reglages=()=>{pose($('#coul'),teintes.map((t,i)=>`<button type="button" data-a="teinte" data-v="${i}" aria-pressed="${i===teinte}" aria-label="${tr(t[0])}" title="${tr(t[0])}" style="background:${t[1]}"></button>`).join(''));
$('#liste').innerHTML=`<div class="px h"><span></span><span>${tr('Prix')} (€)</span><span>${tr('Disponible')}</span></div>`+P.map((p,i)=>`<div class="px"><span>${tr(p.n)}</span><input type="number" min="0" max="99" step="0.1" inputmode="decimal" data-p="${i}" value="${p.p.toFixed(2)}" aria-label="${tr('Prix')} : ${tr(p.n)}"><input type="checkbox" data-f="${i}" ${fini.has(i)?'':'checked'} aria-label="${tr('Disponible')} : ${tr(p.n)}"></div>`).join('')};

// ---------- Actions ----------
const va=v=>{vue=v;borne();$('#ecran .corps')?.scrollTo(0,0)};
const enregistre=av=>{dernier={n:num++,m:mode,e:'neuve',neuf:1,av,t:total(),l:panier.map(x=>({i:x.i,q:x.q,d:details(x),p:prixL(x)*x.q}))};if(num>99)num=1;cmd.push(dernier);panier=[];propose=false;const c=dernier;setTimeout(()=>{c.neuf=0},4000);va('fin');c.vu=1;suivi()};
const A={
va,
mode:v=>{mode=v;va('carte')},
cat:v=>{cat=+v;va('carte')},
plat:v=>{const i=+v;opt={i,k:P[i].g.map(()=>0),s:[],q:1};va('option')},
choix:v=>{const[j,k]=v.split('-').map(Number);opt.k[j]=k;borne()},
sup:v=>{const k=+v;opt.s=opt.s.includes(k)?opt.s.filter(x=>x!==k):[...opt.s,k].sort();borne()},
moins:v=>{if(v==='o')opt.q=Math.max(1,opt.q-1);else if(--panier[v].q<1)panier.splice(v,1);borne()},
plus:v=>{const x=v==='o'?opt:panier[v];x.q=Math.min(20,x.q+1);borne()},
ajoute:()=>{const c=JSON.stringify([opt.i,opt.k,opt.s]),m=panier.find(x=>JSON.stringify([x.i,x.k,x.s])===c);if(m)m.q=Math.min(20,m.q+opt.q);else panier.push(opt);cat=P[opt.i].c;opt=null;va(propose?'panier':'carte')},
payer:()=>{if(!propose&&idees().length){propose=true;va('idee')}else va('moyen')},
moyen:v=>{moyen=v;v==='Au comptoir'?enregistre(true):va('terminal')},
paye:()=>{if(vue!=='terminal')return;va('encours');clearTimeout(attente);attente=setTimeout(()=>enregistre(false),1500)},
neuve:()=>{cat=0;va('veille')},
onglet:v=>{D.body.dataset.o=v;onglets();if(v==='cuisine')(cmd.find(c=>c===dernier)?$('#bons [data-v="'+dernier.n+'"]')?.closest('article'):0)?.scrollIntoView({block:'center'})},
avance:v=>{const j=cmd.findIndex(c=>c.n===+v),c=cmd[j];c.neuf=0;if(c.e==='neuve')c.e='cours';else if(c.e==='cours'){c.e='prete';c.vient=1;setTimeout(()=>{c.vient=0},4000)}else cmd.splice(j,1);suivi()},
teinte:v=>{teinte=+v;D.documentElement.style.setProperty('--c',teintes[teinte][1]);reglages()}};
D.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset.v)});
$('#versborne').onclick=()=>A.onglet('borne');
$('#nom').oninput=e=>{nom=e.target.value.trim()||'Maison Lune';borne()};
$('#liste').oninput=e=>{const d=e.target.dataset;if(d.p){const v=parseFloat(e.target.value);if(v>=0&&v<100)P[d.p].p=Math.round(v*100)/100}else{const i=+d.f;e.target.checked?fini.delete(i):fini.add(i);panier=panier.filter(x=>!fini.has(x.i));if(opt&&fini.has(opt.i)){opt=null;vue='carte'}}borne()};

// ---------- Langue ----------
const parle=l=>{langue=l;const h=D.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';$('#langue').value=l;D.title=tr('Simulation de la borne')+' - KMS Digitals';
$('meta[name=description]').content=tr("Essayez une borne de commande complète : la carte, les options, le paiement, l'écran de la cuisine et celui de la salle.");
const base=l==='fr'?'/':`/${l}/`;$('.haut .m').href=base+'#bornes';$('.haut .or').href=base+'?projet=borne#contact';D.querySelectorAll('[data-t]').forEach(e=>e.textContent=tr(e.dataset.t));D.querySelectorAll('[data-aria]').forEach(e=>e.setAttribute('aria-label',tr(e.dataset.aria)));borne();suivi();reglages()};
let choix=new URLSearchParams(location.search).get('l');try{choix??=localStorage.getItem('langue')}catch{}
const L=['fr','en','nl','es','ar'];
parle(L.includes(choix)?choix:(navigator.languages||[]).map(x=>x.slice(0,2)).find(x=>L.includes(x))||'fr');
$('#langue').onchange=e=>{parle(e.target.value);try{localStorage.setItem('langue',langue)}catch{}};
if(innerWidth>1130)$('#prix').open=false;
}
