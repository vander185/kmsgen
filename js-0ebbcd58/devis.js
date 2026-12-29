// KMS Digitals : le devis se commande sur la borne. Choisir, vérifier, envoyer ; le ticket sort.
import{etat,tr,rtl,metierDit}from'./donnees.js';
const net=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
export function creeDevis({calme,dessous,trajet,pret}){ // dessous : le bas du menu à l'écran ; trajet : fait défiler la page en douceur ; pret : donne le message prêt au bouton WhatsApp
 const F=document.querySelector('#devis'),C=document.querySelector('#contact'),$=s=>F.querySelector(s),$$=s=>[...F.querySelectorAll(s)],T=C.querySelector('.ticket'),papier=T.firstElementChild,champ=i=>F.querySelector('#f-'+i),v=i=>champ(i).value.trim();
 let e=1,nb=1,corps='',sorti=0,copie=0;
 const pris=()=>$$('.tuile input').filter(x=>x.checked),mot=x=>tr({p1:'Borne§quai',p2:'Site web§quai',p6:'IA§menu'}[x.id]||x.value);
 const ote=(k,n)=>`<button type="button" class="d-ote" data-ote="${k}" aria-label="${tr('Retirer')} : ${n}"></button>`;// à une seule borne, « moins » devient « retirer »
 const lignes=ed=>pris().map(x=>{const i=x.parentElement.querySelector('img'),n=mot(x);return`<li>${i?`<img src="${i.getAttribute('src')}" alt="" width="480" height="538">`:`<i class="${x.parentElement.querySelector('.plume').className}" aria-hidden="true"></i>`} <b>${ed||x.id!=='p1'||nb<2?'':nb+' × '}${n}</b> ${ed?`${x.id==='p1'?`<span class="d-pas">${nb>1?`<button type="button" data-n="-1" aria-label="${tr('Moins')}">−</button>`:ote(x.id,n)}<output>${nb}</output><button type="button" data-n="1" aria-label="${tr('Plus')}">+</button></span>`:ote(x.id,n)}`:''}</li>`}).join(' ');
 const titre=()=>e===1?tr('Votre projet'):v('commerce')||tr('Votre demande');
 // ce qui dépend de la langue, de l'étape ou du choix
 const montre=()=>{F.dataset.etape=e;F.classList.toggle('libre',$('#p4').checked);$('[for=f-message]').textContent=tr($('#p4').checked?'Votre demande':'Message (facultatif)');$('.d-nom').textContent=titre();$('.d-retour').hidden=e===1;$$('.d-etapes li').forEach((l,i)=>{l.className=i+1===e?'ici':i+1<e?'fait':'';i+1===e?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')});$$('.pan').forEach(p=>{p.inert=+p.dataset.pan!==e});
  const n=pris().length,b=$('.d-bas .d-bt');b.firstElementChild.textContent=tr(e===2?'Envoyer ma demande':n?'Vérifier ma demande':"Choisissez d'abord un service");b.lastElementChild.hidden=e>1||!n;b.lastElementChild.textContent=n;b.classList.toggle('vide',!n);b.setAttribute('aria-disabled',!n);$('.d-bas').hidden=e===3;
  $$('.tuile').forEach(t=>t.classList.toggle('prise',t.firstElementChild.checked));const L=$$('.d-lignes');L[0].innerHTML=e===2?lignes(1):'';L[1].innerHTML=e===3?lignes(0):'';if(!copie)$('#copie-message span').textContent=tr('Copier le message');if(e===3&&!sorti)$('#retour').textContent=tr("Comment voulez-vous l'envoyer ?")};
 // le message, prêt à partir
 const ecrit=()=>{const l=[tr('Bonjour,'),''],P=pris().map(x=>(x.id==='p1'&&nb>1?nb+' × ':'')+tr(x.value)),c=v('commerce'),q=metierDit();l.push(P.length?tr('Je souhaite un devis pour :')+' '+P.join(rtl()?'، ':', '):tr('Je souhaite un devis.'));if(c||q)l.push(tr('Mon commerce :')+' '+(c&&q?`${c} (${q})`:c||q));if(v('tel'))l.push(tr('Mon téléphone :')+' '+v('tel'));if(v('message'))l.push('',v('message'));corps=l.join('\n').replace(/[\u00a0\u202f]/g,' ').replace(/\u2060/g,'');
  const s=encodeURIComponent(tr('Demande de devis')+(c?' : '+c:''));$('#courriel').href='mailto:contact@kmsgen.com?subject='+s+'&body='+encodeURIComponent(corps.replace(/\n/g,'\r\n'));$('#gmail').href='https://mail.google.com/mail/?view=cm&fs=1&to=contact@kmsgen.com&su='+s+'&body='+encodeURIComponent(corps);pret(corps)};
 const imprime=()=>{papier.innerHTML=`<b>${net(v('commerce')||tr('Votre demande'))}</b>${pris().map(x=>`<span>${x.id==='p1'?nb:1} × ${mot(x)}</span>`).join('')}<i>KMS Digitals<br><bdi>${new Date().toLocaleString({fr:'fr-BE',nl:'nl-BE',en:'en-GB',es:'es-ES',ar:'ar-MA'}[etat.langue],{dateStyle:'short',timeStyle:'short'})}</bdi></i>`;T.classList.remove('sort');void T.offsetWidth;T.classList.add('sort')};
 // où s'arrêter pour voir tout l'écran : le titre entier au-dessus de la borne, sinon la borne seule, sinon l'écran seul. Le menu ne coupe jamais une ligne en deux.
 const place=()=>{const r=F.getBoundingClientRect(),t=C.querySelector('h2').getBoundingClientRect(),m=dessous(),bas=r.bottom+12-innerHeight,D=r.top-m-8;return t.bottom<r.top?[t.top-m-14,r.top-r.width*.1513-m-4,D].find(x=>x>=bas)??D:Math.max(C.getBoundingClientRect().top,Math.min(bas,D))};
 // l'écran de la borne commence toujours sous le menu : aucune ligne ne se cache derrière lui ; à la fin, le ticket sort juste en dessous
 const cale=(doux=1)=>{const r=F.getBoundingClientRect(),H=innerHeight,h=dessous()+8;let d=0;
  if(e===3){const bas=T.getBoundingClientRect().top+papier.offsetHeight+14-H;if(r.top<h||bas>0)d=r.top-h}
  else if(r.top<h||r.bottom+12>H)d=place();if(Math.abs(d)>4)trajet(scrollY+d,doux)};
 const va=(n,foyer=1)=>{const av=e;if(n===e)return;e=n;F.classList.toggle('recule',n<av);if(n!==3){T.classList.remove('sort');sorti=0;pret('')}if(n===3){ecrit();imprime()}montre();const p=$(`[data-pan="${n}"]`);p.scrollTop=0;if(foyer)(n===3?p.querySelector('h4'):n===2?$('.d-nom'):p.querySelector('input')).focus({preventScroll:true});cale()};
 $('.d-nom').tabIndex=-1;
 F.addEventListener('submit',x=>{x.preventDefault();if(e<3&&!pris().length){if(e===2)va(1);F.classList.remove('hoche');void F.offsetWidth;F.classList.add('hoche');cale();return}if(e<3)va(e+1)});
 F.addEventListener('change',x=>{if(x.target.closest('.tuile'))montre()});
 F.addEventListener('click',x=>{const b=x.target.closest('button,a');if(!b)return;if(b.dataset.n){const k=+b.dataset.n;nb=Math.min(20,Math.max(1,nb+k));montre();($(`[data-n="${k}"]`)||$('[data-ote=p1]')).focus({preventScroll:true})}
  else if(b.dataset.ote){F.querySelector('#'+b.dataset.ote).checked=false;if(b.dataset.ote==='p1')nb=1;if(pris().length){montre();$('[data-pan="2"] button').focus({preventScroll:true})}else va(1)}
  else if(b.classList.contains('d-retour'))va(e-1);
  else if(b.id==='courriel'||b.id==='gmail'){sorti=1;$('#retour').textContent=tr(b.id==='gmail'?'Vérifiez le message dans votre messagerie, puis envoyez-le.':"Votre messagerie s'ouvre avec le message déjà écrit.")}});
 $('#copie-message').onclick=async()=>{try{await navigator.clipboard.writeText(corps)}catch{const t=document.createElement('textarea');t.value=corps;document.body.append(t);t.select();document.execCommand('copy');t.remove()}const s=$('#copie-message span');s.textContent=tr('Copié');clearTimeout(copie);copie=setTimeout(()=>{copie=0;s.textContent=tr('Copier le message')},2200)};
 const grandit=()=>{const m=champ('message');m.style.height='auto';m.style.height=Math.min(220,m.scrollHeight+2)+'px'};champ('message').addEventListener('input',x=>{x.target.dataset.main=1;grandit()});champ('commerce').addEventListener('input',x=>{x.target.dataset.main=1;$('.d-nom').textContent=titre()});
 montre();
 return{parti(){if(e===3){sorti=1;$('#retour').textContent=tr("WhatsApp s'ouvre avec le message déjà écrit.")}},langue(){if(e===3){ecrit();imprime()}montre()},montre,
  // arriver au devis : p, ce qui est déjà choisi ; mot : le message préparé par l'aide
  ouvre(p=[],m){for(const k of p){const x=F.querySelector('#'+k);if(x)x.checked=true}if(m&&!champ('message').dataset.main){champ('message').value=m;grandit()}if(e===3)va(1,0);montre();trajet(scrollY+place())},
  nomme(n){if(!champ('commerce').dataset.main){champ('commerce').value=n;if(e>1)$('.d-nom').textContent=titre()}}}
}
