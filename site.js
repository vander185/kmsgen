// KMS Digitals : accueil. La page est déjà traduite, ce script anime la borne, la vidéo et le formulaire.
(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],langue=document.documentElement.lang;
const MOTS=({"en":{"Menu":"Menu","Fermer":"Close","Publicité":"Advertising","Touchez un article pour l'ajouter":"Tap an item to add it","Choisissez un article":"Choose an item","Merci":"Thanks","Payer":"Pay","article":"item","articles":"items","Café":"Coffee","Croissant":"Croissant","Jus d'orange":"Orange juice","Tarte citron":"Lemon tart","Adresse copiée":"Address copied","Copie impossible, sélectionnez l'adresse":"Could not copy, please select the address","Borne":"Kiosk","Site web":"Website","Autre":"Other","Nom":"Name","Commerce":"Business","Projet":"Project","Demande de devis":"Quote request","Téléphone":"Phone","Message copié. Envoyez-le à contact@kmsgen.com.":"Message copied. Send it to contact@kmsgen.com.","Copie impossible. Écrivez à contact@kmsgen.com.":"Could not copy. Write to contact@kmsgen.com.","Vérifiez le message dans votre messagerie, puis envoyez-le.":"Check the message in your email app, then send it."},"nl":{"Menu":"Menu","Fermer":"Sluiten","Publicité":"Reclame","Touchez un article pour l'ajouter":"Tik op een artikel om het toe te voegen","Choisissez un article":"Kies een artikel","Merci":"Bedankt","Payer":"Betaal","article":"artikel","articles":"artikelen","Café":"Koffie","Croissant":"Croissant","Jus d'orange":"Sinaasappelsap","Tarte citron":"Citroentaart","Adresse copiée":"Adres gekopieerd","Copie impossible, sélectionnez l'adresse":"Kopiëren lukt niet, selecteer het adres","Borne":"Bestelzuil","Site web":"Website","Autre":"Iets anders","Nom":"Naam","Commerce":"Zaak","Projet":"Project","Demande de devis":"Offerteaanvraag","Téléphone":"Telefoon","Message copié. Envoyez-le à contact@kmsgen.com.":"Bericht gekopieerd. Stuur het naar contact@kmsgen.com.","Copie impossible. Écrivez à contact@kmsgen.com.":"Kopiëren is niet gelukt. Schrijf naar contact@kmsgen.com.","Vérifiez le message dans votre messagerie, puis envoyez-le.":"Controleer het bericht in uw e-mailprogramma en verstuur het."},"es":{"Menu":"Menú","Fermer":"Cerrar","Publicité":"Publicidad","Touchez un article pour l'ajouter":"Toque un artículo para añadirlo","Choisissez un article":"Elija un artículo","Merci":"Gracias","Payer":"Pagar","article":"artículo","articles":"artículos","Café":"Café","Croissant":"Cruasán","Jus d'orange":"Zumo de naranja","Tarte citron":"Tarta de limón","Adresse copiée":"Dirección copiada","Copie impossible, sélectionnez l'adresse":"No se ha podido copiar, seleccione la dirección","Borne":"Quiosco","Site web":"Sitio web","Autre":"Otro","Nom":"Nombre","Commerce":"Negocio","Projet":"Proyecto","Demande de devis":"Solicitud de presupuesto","Téléphone":"Teléfono","Message copié. Envoyez-le à contact@kmsgen.com.":"Mensaje copiado. Envíelo a contact@kmsgen.com.","Copie impossible. Écrivez à contact@kmsgen.com.":"No se ha podido copiar. Escriba a contact@kmsgen.com.","Vérifiez le message dans votre messagerie, puis envoyez-le.":"Compruebe el mensaje en su correo y envíelo."},"ar":{"Menu":"القائمة","Fermer":"إغلاق","Publicité":"الإعلانات","Touchez un article pour l'ajouter":"المس منتجًا لإضافته","Choisissez un article":"اختر منتجًا","Merci":"شكرًا","Payer":"ادفع","article":"منتج","articles":"منتجات","Café":"قهوة","Croissant":"كرواسون","Jus d'orange":"عصير برتقال","Tarte citron":"تارت ليمون","Adresse copiée":"تم نسخ العنوان","Copie impossible, sélectionnez l'adresse":"تعذّر النسخ، حدّد العنوان يدويًا","Borne":"جهاز طلب ودفع","Site web":"موقع إلكتروني","Autre":"غير ذلك","Nom":"الاسم","Commerce":"المحل","Projet":"المشروع","Demande de devis":"طلب عرض سعر","Téléphone":"الهاتف","Message copié. Envoyez-le à contact@kmsgen.com.":"تم نسخ الرسالة. أرسلها إلى contact@kmsgen.com.","Copie impossible. Écrivez à contact@kmsgen.com.":"تعذّر النسخ. اكتب إلى contact@kmsgen.com.","Vérifiez le message dans votre messagerie, puis envoyez-le.":"راجع الرسالة في تطبيق البريد ثم أرسلها."}})[langue]||{};
const typo=s=>s.replace(/ ([:;?!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const tr=s=>langue==='fr'?typo(s):MOTS[s]??s;
const eur=n=>{const v=n.toFixed(2),f=v.replace('.',',');return{fr:f+'\u00a0€',es:f+'\u00a0€',en:'€'+v,nl:'€\u00a0'+f,ar:'\u2066'+f+'\u00a0€\u2069'}[langue]};
const garde=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},lit=k=>{try{return localStorage.getItem(k)}catch{return null}};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};

// Menu
const nav=$('#nav'),menu=$('#menu'),ouvre=o=>{nav.classList.toggle('on',o);menu.setAttribute('aria-expanded',o);menu.textContent=tr(o?'Fermer':'Menu')};
menu.onclick=()=>ouvre(!nav.classList.contains('on'));nav.onclick=()=>ouvre(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('on')){ouvre(false);menu.focus()}});
const tete=$('header'),haut=()=>tete.classList.toggle('plein',scrollY>24);addEventListener('scroll',haut,{passive:true});haut();

// Repère : la partie lue est soulignée dans le menu
let partie='';
const vues=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)partie=e.target.id;for(const a of $$('nav a:not(.btn)'))a.hash==='#'+partie?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')},{rootMargin:'-45% 0px -54% 0px'});
$$('main>section[id]').forEach(s=>vues.observe(s));
// Bouton du bas sur téléphone : après l'accueil, jusqu'au formulaire
const caches=new Set(),bas=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?caches.add(e.target):caches.delete(e.target);$('#bas').classList.toggle('on',!caches.size)});
[$('#accueil'),$('#contact'),$('footer')].forEach(e=>bas.observe(e));

// Langues : chaque langue a sa page, on garde la partie lue
const page=l=>l==='fr'?(langue==='fr'?'./':'../'):(langue==='fr'?`${l}/`:`../${l}/`);
$('#langue').value=langue;
$('#langue').onchange=e=>{garde('langue',e.target.value);location.href=page(e.target.value)+(partie&&partie!=='accueil'?'#'+partie:'')};
const deja=lit('langue');if(location.pathname==='/'&&['nl','en','es','ar'].includes(deja)&&!document.referrer.startsWith(location.origin))location.replace(page(deja)+location.search+location.hash);
const AUTRE={fr:'Ce site existe aussi en français',nl:'Deze website bestaat ook in het Nederlands',en:'This website is also available in English',es:'Este sitio web también está en español',ar:'هذا الموقع متوفر أيضًا بالعربية'};
const sien=(navigator.languages||[navigator.language||'']).map(x=>x.slice(0,2)).find(x=>AUTRE[x]);
if(!deja&&sien&&sien!==langue){const b=$('#autre'),a=b.querySelector('a');a.textContent=AUTRE[sien];a.lang=sien;a.dir=sien==='ar'?'rtl':'ltr';a.href=page(sien);a.onclick=()=>garde('langue',sien);b.querySelector('button').onclick=()=>{garde('langue',langue);b.hidden=true};b.hidden=false}

// Borne de démonstration
const plats=[
['Café',2.5,'<path d="M12 16h28q0 24-14 25-14-1-14-25z" fill="#1A2F7E"/><ellipse cx="26" cy="16" rx="14" ry="4" fill="#6B3D22"/><path d="M39 20q10-1 7 7-3 6-10 5" fill="none" stroke="#1A2F7E" stroke-width="3.5"/><ellipse cx="26" cy="45" rx="20" ry="3" fill="#C9A24B"/>'],
['Croissant',1.8,'<path d="M4 38Q6 12 29 11t25 27q-6 5-11 0-2-13-15-12T14 38q-5 5-10 0z" fill="#D88A35"/><path d="M15 21l7 10M26 12l1 13M39 14l-4 13" stroke="#9C551A" stroke-width="2.6" stroke-linecap="round"/>'],
["Jus d'orange",3.9,'<path d="M17 8h24l-3 38H20z" fill="#E8ECF7"/><path d="M18 17h22l-2.500 29h-17z" fill="#F28C28"/><circle cx="42" cy="10" r="8" fill="#F7A93B" stroke="#fff" stroke-width="2"/>'],
['Tarte citron',4.5,'<path d="M6 34L46 16q8 6 7 18z" fill="#F7D64A"/><path d="M6 34h47v9H10z" fill="#D88A35"/><path d="M20 27q4-9 9-4 4-9 9-3 5-6 8 0l-8 6z" fill="#fff" stroke="#E6D2A2"/>']];
const dessin=p=>`<svg viewBox="0 0 58 50" aria-hidden="true">${p[2]}</svg>`;
$('#plats').innerHTML=plats.map((p,i)=>`<button type="button" data-i="${i}">${dessin(p)}<span>${tr(p[0])}</span><i>${eur(p[1])}</i></button>`).join('');
$$('.rayon').forEach(e=>e.innerHTML=plats.slice(0,+e.dataset.n).map(p=>`<div>${dessin(p)}<b>${tr(p[0])}</b>${eur(p[1])}</div>`).join(''));
const q=plats.map(()=>0),borne=$('#borne');let tm,etape=1;
const total=()=>q.reduce((s,n,i)=>s+n*plats[i][1],0);
// La commande passée à la borne s'affiche en cuisine, puis dans la salle
const cuisine=()=>{const c=q.map((n,i)=>[i,n]).filter(x=>x[1]);$('#bons').replaceChildren(...[[41,[[2,1],[3,1]]],[42,etape===3&&c.length?c:[[0,1],[1,1],[2,1]]]].map(([n,l])=>{const d=el('div',n===42?'neuf':''),u=el('ul');d.append(el('strong','',n),u);for(const[i,k]of l){const li=el('li');li.append(el('b','',k),' '+tr(plats[i][0]));u.append(li)}return d}))};
const salle=n=>{$('#cours').replaceChildren(...(n===1?[40,41,42]:[40,41]).map(x=>el('i',x===42?'neuf':'',x)));$('#prete').textContent=n===2?42:39;$('#prete').classList.toggle('neuf',n===2)};
const vue=n=>{for(const i of[1,2,3])$('#v'+i).classList.toggle('on',i===n);borne.classList.toggle('attend',n===2);borne.classList.toggle('paye',n===3);if(n!==etape){clearTimeout(tm);salle(n===3?1:0);if(n===3)tm=setTimeout(()=>salle(2),4000)}etape=n;cuisine();$('#tpeT').textContent=n===2?eur(total()):n===3?tr('Merci'):'KMS';$('#montant').textContent=$('#tk').textContent=eur(total())};
const maj=()=>{$$('#plats button').forEach((b,i)=>{b.querySelector('b')?.remove();if(q[i])b.append(el('b','',q[i]))});const n=q.reduce((a,b)=>a+b,0);$('#payer').disabled=!n;$('#payer').textContent=n?tr('Payer')+' '+eur(total()):tr('Choisissez un article');$('#etat').textContent=!n?tr("Touchez un article pour l'ajouter"):langue==='ar'?'عدد المنتجات: '+n:n+' '+tr(n>1?'articles':'article')};
$('#plats').onclick=e=>{const b=e.target.closest('button');if(b){q[b.dataset.i]=Math.min(9,q[b.dataset.i]+1);maj()}};
$('#payer').onclick=()=>{vue(2);$('#tpe').focus({preventScroll:true})};
$('#tpe').onclick=()=>{if(etape===2){vue(3);$('#encore').focus({preventScroll:true})}};
$('#annuler').onclick=()=>{vue(1);$('#payer').focus({preventScroll:true})};
$('#encore').onclick=()=>{q.fill(0);maj();vue(1);$('#plats button').focus({preventScroll:true})};
salle(0);maj();vue(1);

// Écran publicitaire
const d=$$('#tele>div');let k=0;
if(!calme)setInterval(()=>{if(document.hidden)return;d[k].classList.remove('on');k=(k+1)%d.length;d[k].classList.add('on')},4200);

// Vidéo : chargée seulement au clic
$('#film-kms').poster=`video/affiche-${langue}.jpg`;
for(const z of $$('.lecteur')){const v=z.querySelector('video'),b=z.querySelector('button');b.onclick=()=>{for(const a of $$('.lecteur video'))a.pause();v.src=v.dataset.film||`video/kms-${langue}.mp4?v=6`;v.controls=true;b.hidden=true;v.play().catch(()=>{});v.focus()};v.onclick=()=>{if(!b.hidden)b.click()};v.onplay=()=>{for(const a of $$('.lecteur video'))if(a!==v)a.pause()}}

// Demande de devis
const copie=async(t,ok,non)=>{try{await navigator.clipboard.writeText(t);return ok}catch{return non}};
$('#copier').onclick=async e=>{const b=e.currentTarget;b.textContent=tr(await copie('contact@kmsgen.com','Adresse copiée',"Copie impossible, sélectionnez l'adresse"))};
const f=$('#devis'),choisit=p=>{const c=$('#'+p);if(c)c.checked=true};
$$('[data-projet]').forEach(a=>a.addEventListener('click',()=>choisit(a.dataset.projet)));
const vient={borne:'p1',site:'p2',publicite:'p3'}[new URLSearchParams(location.search).get('projet')];if(vient)choisit(vient);
let sujet='',corps='';
f.onsubmit=e=>{e.preventDefault();const v=n=>f.elements[n].value.trim(),p=$$('.choix input:checked').map(x=>tr(x.value)).join(', ');
sujet=tr('Demande de devis')+(p?': '+p:'');corps=`${tr('Nom')}: ${v('nom')}\n${tr('Commerce')}: ${v('commerce')||'-'}\n${tr('Téléphone')}: ${v('tel')||'-'}\n${tr('Projet')}: ${p||'-'}\n\n${v('message')}`;
$('#gmail').href='https://mail.google.com/mail/?view=cm&fs=1&to=contact@kmsgen.com&su='+encodeURIComponent(sujet)+'&body='+encodeURIComponent(corps);
$('#retour').textContent=tr('Vérifiez le message dans votre messagerie, puis envoyez-le.');$('#secours').hidden=false;
location.href='mailto:contact@kmsgen.com?subject='+encodeURIComponent(sujet)+'&body='+encodeURIComponent(corps.replace(/\n/g,'\r\n'))};
$('#copie-message').onclick=async()=>{$('#retour').textContent=tr(await copie(sujet+'\n\n'+corps,'Message copié. Envoyez-le à contact@kmsgen.com.','Copie impossible. Écrivez à contact@kmsgen.com.'))};
})();
