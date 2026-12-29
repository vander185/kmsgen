// L'aide : des réponses prêtes pour les questions courantes, une IA pour tout le reste.
import{etat,tr}from'./donnees.js';

// question, réponse, boutons proposés, mots qui la reconnaissent quand l'IA n'est pas là
export const PRETES=[
['Combien ça coûte ?','Le prix dépend de votre projet. Dites-nous ce que vous vendez et ce que vous voulez : vous recevez une proposition et un prix.',['devis','contact'],/prix|tarif|co[uû]t|combien(?! de temps)|budget|pric|cost|how much(?! time)|prijs|kost|hoeveel(?! tijd)|precio|cuesta|cu[aá]nto(?! tiempo| tarda)|سعر|أسعار|تكلف|ثمن|شحال|بكم/i],
['Comment ça se passe ?','Vous nous écrivez, nous vous envoyons une proposition et un prix. Ensuite, nous préparons tout avec votre logo, vos photos et vos prix, nous installons et nous testons. Pour finir, nous vous montrons comment changer un prix ou une photo.',['film','devis'],/[ée]tape|install|d[ée]lai|temps|se passe|steps|how long|process|verloop|stappen|hoe lang|pasos|plazo|tiempo|tarda|خطوات|مدة|الوقت|يستغرق|تركيب/i],
['Quelles sont les applications KMS ?','KMS Athan, KMS Player, KMS Tube et KMS TV, pour smartphone Android et pour TV. KMS Pack installe celles qui conviennent à votre appareil.',['applis'],/appli|\bapps?\b|athan|player|tube|android|\bapk|aplicaci|تطبيق|أندرويد/i],
['Quelle publicité faites-vous ?','Nous créons vos vidéos pour écran, vos affiches, vos menus et vos visuels pour les réseaux sociaux, avec la même identité partout.',['pub','devis p3'],/pub|affiche|vid[ée]o|flyer|r[ée]seaux|instagram|poster|advert|social|reclame|cartel|redes|إعلان|ملصق|فيديو/i],
['Que peut faire mon site ?','Il présente votre commerce, prend les commandes et encaisse en ligne, dans une ou plusieurs langues. Vous changez vous-même les prix, les photos et les textes. Il peut être relié à votre borne et à vos écrans.',['site','devis p2'],/\bsite|\bweb|p[aá]gina|en ligne|online|en l[ií]nea|موقع|إنترنت/i],
['Comment marche la borne ?',"Votre client choisit sur l'écran, vérifie son panier, paie par carte ou par téléphone, puis reçoit un numéro. La commande s'affiche aussitôt en cuisine. Quand elle est prête, le numéro s'affiche dans la salle.",['borne','devis p1'],/borne|kios|zuil|quiosco|t[oó]tem|terminal|bancontact|pai(e|em)|pay|betal|pag(o|ar)|جهاز|دفع|بطاقة/i],
['Comment vous contacter ?','Sur WhatsApp ou par téléphone au +32 476 17 24 55, du lundi au samedi, de 09h00 à 18h00. Ou par e-mail : contact@kmsgen.com.',['contact','devis'],/contact|whatsapp|horaire|ouvert|heure|opening|hours|open|horario|واتساب|أوقات|adresse|t[ée]l[ée]phon|mail|bruxelles|phone|address|reach|bereik|brussel|direcci|tel[ée]fono|اتصال|تواصل|عنوان|هاتف/i],
['Que faites-vous en informatique ?','Nous installons vos ordinateurs, vos écrans, vos imprimantes et vos caisses, ainsi que votre réseau et votre Wi-Fi. Nous dépannons aussi vos appareils et nous sauvegardons vos fichiers.',['info','devis p5'],/informati|ordinateur|r[ée]seau|wi-?fi|d[ée]pann|imprimante|computer|\bIT\b|netwerk|ordenador|impresora|printer|معلومات|حاسوب|كمبيوتر|طابعة|شبكة/i],
["Que peut faire l'IA pour moi ?","Un assistant comme moi peut répondre à vos clients sur votre site, jour et nuit, dans leur langue. Nous créons aussi des affiches et des vidéos avec l'IA.",['ia','devis p6'],/\b(ia|ai)\b|intelligence|inteligencia|intelligentie|assistant|asistente|chatbot|ذكاء|مساعد/i]];
const PUCES=[5,4,0,1];
const BOUTONS={borne:'Essayer la borne',site:"Ouvrir l'exemple",pub:'Voir une affiche',applis:'Voir les applis',film:'Voir la vidéo',devis:'Préparer ma demande',info:'Tous les détails',ia:'Tous les détails',contact:'Contactez-nous'};

// le texte visible, et les boutons que l'IA place entre doubles crochets
const colle=t=>t.replace(/\+32[ \u00a0]476[ \u00a0]17[ \u00a0]24[ \u00a0]55/g,'+32\u00a0476\u00a017\u00a024\u00a055');// un numéro ne se coupe pas en deux
export function lis(brut){const b=[];const t=brut.replace(/\[\[([\s\S]*?)(\]\][^\n[]*|$)/g,(m,x,f)=>{if(f)b.push(x.trim());return''}).replace(/\[$/,'').replace(/\*\*|__|^#+ /gm,'').replace(/\n{3,}/g,'\n\n').trim();return{t,b}}
const bouton=x=>{const[tete,...reste]=x.split('|'),[nom0,...p]=tete.trim().toLowerCase().split(/[\s:,]+/),nom=nom0==='whatsapp'?'contact':nom0;return BOUTONS[nom]?{nom,p:p.filter(k=>/^p[1-7]$/.test(k)),mot:reste.join('|').trim().slice(0,600)}:null};

// ---------- Les moteurs ----------
// en ligne : l'agent de KMS Digitals, chez ElevenLabs. « connus » : ce que cette conversation a déjà lu.
export function agent(id,url='wss://api.elevenlabs.io'){let ws=null,pret=null,att=null,dit='',connus=new Set();const dis=o=>ws?.readyState===1&&ws.send(JSON.stringify(o));
 const perdu=()=>{const a=att;att=null;pret=null;ws=null;a?.non(Object.assign(Error('perdu'),{code:'perdu'}))};
 const ouvre=()=>pret||=new Promise((ok,non)=>{connus=new Set();const w=ws=new WebSocket(`${url}/v1/convai/conversation?agent_id=${id}`),garde=setTimeout(()=>w.close(),12000);
  w.onopen=()=>dis({type:'conversation_initiation_client_data',dynamic_variables:{langue:{fr:'French',en:'English',nl:'Dutch',es:'Spanish',ar:'Arabic'}[etat.langue]}});
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}const y=m.type;
   if(y==='conversation_initiation_metadata'){clearTimeout(garde);setTimeout(ok,300)}
   else if(y==='ping')setTimeout(()=>dis({type:'pong',event_id:m.ping_event.event_id}),m.ping_event.ping_ms||0);
   else if(y==='agent_chat_response_part'){const p=m.text_response_part;if(p.type==='start')dit='';dit+=p.text||'';if(att&&dit)att.sur(dit)}
   else if(y==='agent_response'){const t=m.agent_response_event.agent_response,a=att;if(t){connus.add(t);att=null;a?.ok(t)}}
   else if(y==='client_error')w.close()};
  w.onclose=w.onerror=()=>{clearTimeout(garde);non(Error('fermé'));if(ws===w)perdu()}});
 const ferme=()=>{const w=ws;ws=pret=att=null;w?.close()},stop=()=>Object.assign(Error('annulé'),{code:'cancelled'});
 return{prepare(){ouvre().catch(()=>{})},ferme,demande:async(fil,sur,signal)=>{await ouvre();if(signal?.aborted)throw stop();const q=fil.at(-1).brut,avant=fil.slice(0,-1).filter(m=>!connus.has(m.brut));if(avant.length)dis({type:'contextual_update',text:'Earlier in this chat:\n'+avant.map(m=>(m.moi?'Visitor: ':'You: ')+m.brut).join('\n')});fil.forEach(m=>connus.add(m.brut));dit='';
  return new Promise((ok,non)=>{const t=setTimeout(()=>{att=null;non(Error('délai'))},40000),fin=f=>x=>{clearTimeout(t);f(x)};att={sur,ok:fin(ok),non:fin(non)};signal?.addEventListener('abort',()=>{ferme();fin(non)(stop())},{once:true});dis({type:'user_message',text:q})})}}}

// ---------- La fenêtre ----------
export function creeAide(D,agir,opt={}){
 const el=(n,c,t)=>{const e=document.createElement(n);if(c)e.className=c;if(t)e.textContent=t;return e};
 D.innerHTML=`<div class="a-tete"><i class="rond"></i><div><h2 id="titre-aide"></h2> <p class="a-qui"></p></div> <button type="button" class="ferme"></button></div> <div class="a-fil" role="log" aria-live="polite" tabindex="0"></div> <form class="a-saisie" autocomplete="off"><input type="text" maxlength="400" enterkeyhint="send"><button class="bt lum" type="submit"></button></form> <p class="a-note"></p>`;
 const q=s=>D.querySelector(s),fil=q('.a-fil'),champ=q('input'),envoi=q('form button');let moteur,tours=[],cours=null,puces=null,combien=0;
 const cherche=()=>moteur??=opt.moteur?opt.moteur():(async()=>{const id=document.documentElement.dataset.agent;return id?agent(id):null})().catch(()=>null);
 const bas=()=>{fil.scrollTop=fil.scrollHeight};
 const textes=()=>{q('h2').textContent=tr('Comment puis-je vous aider ?');q('.a-qui').textContent=tr("Je suis l'assistant IA de KMS Digitals. Je peux me tromper.");q('.ferme').setAttribute('aria-label',tr('Fermer'));champ.placeholder=tr('Écrivez votre question');champ.setAttribute('aria-label',tr('Écrivez votre question'));envoi.setAttribute('aria-label',tr('Envoyer la question'));q('.a-note').textContent=tr("Une IA lit votre question. N'y mettez rien de confidentiel.")};
 const montrePuces=()=>{puces?.remove();puces=el('div','a-puces');for(const i of PUCES){const b=el('button','',tr(PRETES[i][0]));b.type='button';b.onclick=()=>prete(i);puces.append(b,' ')}fil.append(puces)};
 const boutons=(m,l)=>{const v=l.map(bouton).filter(Boolean).filter((b,i,t)=>t.findIndex(x=>x.nom===b.nom)===i).slice(0,2);if(!v.length)return;const d=el('div','a-act');for(const b of v){const e=el('button','bt '+(b.nom==='devis'?'lum':'verre'),tr(BOUTONS[b.nom]));e.type='button';e.onclick=()=>{D.close();agir[b.nom]?.(b.p,b.mot)};d.append(e,' ')}m.append(' ',d);bas()};
 const bulle=(moi,t)=>{const m=el('div',moi?'a-moi':'a-ia'),p=el('p','',colle(t||''));p.dir='auto';m.append(p);fil.append(m,' ');bas();return m};
 const vide=()=>{tours=[];fil.textContent='';montrePuces()};
 function prete(i){if(cours)return;puces?.remove();const[a,b,act]=PRETES[i],r=tr(b);tours.push({moi:1,brut:tr(a)},{brut:r});bulle(1,tr(a));boutons(bulle(0,r),act);focus()}
 const focus=()=>{if(matchMedia('(pointer:fine)').matches)champ.focus()};
 async function demande(texte){texte=texte.trim();if(!texte||cours)return;puces?.remove();champ.value='';tours.push({moi:1,brut:texte});bulle(1,texte);D.classList.add('pense');const m=bulle(0,tr('Je cherche la réponse…')),p=m.firstChild;m.classList.add('attend');cours=new AbortController;envoi.disabled=true;
  const mots=()=>PRETES.find(x=>x[3].test(texte));let brut='';
  try{const mo=combien++<25?await cherche():null;if(!mo)throw{code:'sans'};brut=await mo.demande(tours.slice(-14),t=>{const l=lis(t);if(l.t){m.classList.remove('attend');p.textContent=colle(l.t);bas()}},cours.signal);const l=lis(brut);if(!l.t)throw{code:'vide'};m.classList.remove('attend');p.textContent=colle(l.t);tours.push({brut});boutons(m,l.b)}
  catch(e){m.classList.remove('attend');if(e.code==='cancelled'){m.remove();tours.pop()}else{const x=mots(),perm=['sans','not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e.code);if(perm)moteur=Promise.resolve(null);
    if(x){p.textContent=colle(tr(x[1]));tours.push({brut:tr(x[1])});boutons(m,x[2])}else{p.textContent=tr(perm?"Je n'ai pas cette réponse. Demandez-nous sur WhatsApp, ou écrivez à contact@kmsgen.com.":"Je n'ai pas pu répondre. Réessayez, ou écrivez à contact@kmsgen.com.");tours.push({brut:p.textContent});boutons(m,['contact','devis'])}}}
  finally{cours=null;envoi.disabled=false;D.classList.remove('pense');bas();focus()}}
 q('form').onsubmit=e=>{e.preventDefault();demande(champ.value)};q('.ferme').onclick=()=>D.close();D.addEventListener('close',()=>cours?.abort());
 let repos=0;champ.addEventListener('input',()=>cherche().then(m=>m?.prepare?.()));D.addEventListener('close',()=>{clearTimeout(repos);repos=setTimeout(()=>{if(!D.open)moteur?.then(m=>m?.ferme?.())},90000)});
 // le clavier du téléphone réduit la fenêtre, la saisie reste visible
 const vv=globalThis.visualViewport,cale=()=>{if(!D.open||!vv)return;D.style.setProperty('--ah',Math.round(vv.height)+'px');D.style.setProperty('--ay',Math.round(vv.offsetTop)+'px');bas()};vv?.addEventListener('resize',cale);vv?.addEventListener('scroll',cale);
 textes();vide();
 return{ouvre(texte){D.showModal();cale();cherche();if(texte)demande(texte);else focus();bas()},langue(){textes();if(!tours.length)vide()},demande}}
