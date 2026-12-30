// L'aide : des réponses prêtes pour les questions courantes, une IA pour tout le reste.
import{etat,tr,trL}from'./donnees.js';
import{trouve,reponse,inconnue}from'./reponses.js';

// les quatre questions proposées au départ : le sujet de la réponse prête, et le service qu'elle concerne
const PUCES=[['Comment marche la borne ?','borne','p1'],['Que peut faire mon site ?','site','p2'],['Combien ça coûte ?','prix'],['Comment ça se passe ?','etapes']];
const BOUTONS={borne:'Essayer la borne',site:"Ouvrir l'exemple",pub:'Voir une affiche',applis:'Voir les applications',film:'Voir la vidéo',devis:'Demander mon devis gratuit',info:'Tous les détails',ia:'Tous les détails',contact:'Contactez-nous'};

// le texte visible, et les boutons que l'IA place entre doubles crochets
const colle=t=>t.replace(/\+32[ \u00a0]476[ \u00a0]17[ \u00a0]24[ \u00a0]55/g,'+32\u00a0476\u00a017\u00a024\u00a055');// un numéro ne se coupe pas en deux
export function lis(brut){const b=[];const t=brut.replace(/\[\[([\s\S]*?)(\]\][^\n[]*|$)/g,(m,x,f)=>{if(f)b.push(x.trim());return''}).replace(/\[$/,'').replace(/\*\*|__|^#+ /gm,'').replace(/\n{3,}/g,'\n\n').trim();return{t,b}}
const bouton=x=>{const[tete,...reste]=x.split('|'),[nom0,...p]=tete.trim().toLowerCase().split(/[\s:,]+/),nom=nom0==='whatsapp'?'contact':nom0;return BOUTONS[nom]?{nom,p:p.filter(k=>/^p[1-7]$/.test(k)),mot:reste.join('|').trim().slice(0,600)}:null};

// ---------- Les moteurs ----------
// dans l'aperçu : Claude, avec le compte de la personne qui regarde
async function claude(){const c=globalThis.claude;if(!c?.use)return null;const s=await c.use('sample').catch(()=>null);if(!s)return null;const{consigne}=await import('./savoir.js');
 return{demande:async(fil,sur,signal)=>(await s([{role:'user',content:consigne(etat.langue)},...fil.map(m=>({role:m.moi?'user':'assistant',content:m.brut}))],{cache:false,signal,onText:({text})=>sur(text)})).text}}
// en ligne : l'agent de KMS Digitals, chez ElevenLabs. « connus » : ce que cette conversation a déjà lu.
export function agent(id,url='wss://api.elevenlabs.io'){let ws=null,pret=null,att=null,dit='',connus=new Set();const dis=o=>ws?.readyState===1&&ws.send(JSON.stringify(o));
 const perdu=()=>{const a=att;att=null;pret=null;ws=null;a?.non(Object.assign(Error('perdu'),{code:'perdu'}))};
 const ouvre=()=>pret||=new Promise((ok,non)=>{connus=new Set();const w=ws=new WebSocket(`${url}/v1/convai/conversation?agent_id=${id}`),garde=setTimeout(()=>w.close(),9000);
  w.onopen=()=>dis({type:'conversation_initiation_client_data',dynamic_variables:{langue:{fr:'French',en:'English',nl:'Dutch',es:'Spanish',ar:'Arabic'}[etat.langue]}});
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}const y=m.type;
   if(y==='conversation_initiation_metadata'){clearTimeout(garde);setTimeout(ok,300)}
   else if(y==='ping')setTimeout(()=>dis({type:'pong',event_id:m.ping_event.event_id}),m.ping_event.ping_ms||0);
   else if(y==='agent_chat_response_part'){const p=m.text_response_part;if(p.type==='start')dit='';dit+=p.text||'';if(att&&dit)att.sur(dit)}
   else if(y==='agent_response'){const t=m.agent_response_event.agent_response,a=att;if(t){connus.add(t);att=null;a?.ok(t)}}
   else if(y==='client_error')w.close()};
  w.onclose=w.onerror=()=>{clearTimeout(garde);non(Object.assign(Error('fermé'),{code:'ferme'}));if(ws===w)perdu()}});
 const ferme=()=>{const w=ws;ws=pret=att=null;w?.close()},stop=()=>Object.assign(Error('annulé'),{code:'cancelled'});
 return{prepare:ouvre,ferme,demande:async(fil,sur,signal)=>{await ouvre();if(signal?.aborted)throw stop();const q=fil.at(-1).brut,avant=fil.slice(0,-1).filter(m=>!connus.has(m.brut));if(avant.length)dis({type:'contextual_update',text:'Earlier in this chat:\n'+avant.map(m=>(m.moi?'Visitor: ':'You: ')+m.brut).join('\n')});fil.forEach(m=>connus.add(m.brut));dit='';
  return new Promise((ok,non)=>{const t=setTimeout(()=>{att=null;non(Error('délai'))},40000),fin=f=>x=>{clearTimeout(t);f(x)};att={sur,ok:fin(ok),non:fin(non)};signal?.addEventListener('abort',()=>{ferme();fin(non)(stop())},{once:true});dis({type:'user_message',text:q})})}}}

// ---------- La fenêtre ----------
export function creeAide(D,agir,opt={}){
 const el=(n,c,t)=>{const e=document.createElement(n);if(c)e.className=c;if(t)e.textContent=t;return e};
 D.innerHTML=`<div class="a-tete"><i class="rond"></i><div><h2 id="titre-aide"></h2> <p class="a-qui"></p></div> <button type="button" class="ferme"></button></div> <div class="a-fil" role="log" aria-live="polite" tabindex="0"></div> <form class="a-saisie" autocomplete="off"><input type="text" maxlength="400" enterkeyhint="send"><button class="bt lum" type="submit"></button></form> <p class="a-note"></p>`;
 const q=s=>D.querySelector(s),fil=q('.a-fil'),champ=q('input'),envoi=q('form button');let moteur,tours=[],cours=null,puces=null,combien=0,avant=null,muette=0;
 const cherche=()=>moteur??=opt.moteur?opt.moteur():(async()=>{const id=document.documentElement.dataset.agent;return id?agent(id):await claude()})().catch(()=>null);
 // une IA absente ne fait attendre personne : les réponses prêtes la remplacent un moment
 const la=()=>combien<25&&Date.now()>muette&&navigator.onLine!==false,seTait=min=>{muette=Date.now()+min*6e4};
 const bas=()=>{fil.scrollTop=fil.scrollHeight};
 const textes=()=>{q('h2').innerHTML=tr('Comment puis-je vous aider ?').replace(/[^\s<]+-[^\s<]+/g,'<span class="uni">$&</span>');q('.a-qui').textContent=tr("Je suis l'assistant IA de KMS Digitals. Je peux me tromper.");q('.ferme').setAttribute('aria-label',tr('Fermer'));champ.placeholder=tr('Écrivez votre question');champ.setAttribute('aria-label',tr('Écrivez votre question'));envoi.setAttribute('aria-label',tr('Envoyer la question'));q('.a-note').textContent=tr("Une IA lit votre question. N'y mettez rien de confidentiel.")};
 const montrePuces=()=>{puces?.remove();puces=el('div','a-puces');for(const c of PUCES){const b=el('button','',tr(c[0]));b.type='button';b.onclick=()=>prete(c);puces.append(b,' ')}fil.append(puces);bas()};
 const boutons=(m,l,langue=etat.langue)=>{const v=l.map(bouton).filter(Boolean).filter((b,i,t)=>t.findIndex(x=>x.nom===b.nom)===i).slice(0,2);if(!v.length)return;const d=el('div','a-act');for(const b of v){const e=el('button','bt '+(b.nom==='devis'?'lum':'verre'),trL(BOUTONS[b.nom],langue));e.type='button';e.onclick=()=>{D.close();agir[b.nom]?.(b.p,b.mot)};d.append(e,' ')}m.append(' ',d);bas()};
 const bulle=(moi,t)=>{const m=el('div',moi?'a-moi':'a-ia'),p=el('p','',colle(t||''));p.dir='auto';m.append(p);fil.append(m,' ');bas();return m};
 const vide=()=>{tours=[];avant=null;fil.textContent='';montrePuces();fil.scrollTop=0};
 // une réponse prête, dans la langue de la question
 const dit=(r,m=bulle(0,''))=>{m.classList.remove('attend');m.firstChild.textContent=colle(r.t);tours.push({brut:r.t});boutons(m,r.b,r.l);avant=r;if(r.puces)montrePuces();bas()};
 function prete([q,id,...p]){if(cours)return;puces?.remove();const t=tr(q);tours.push({moi:1,brut:t});bulle(1,t);dit(reponse(id,etat.langue,p));focus()}
 const focus=()=>{if(matchMedia('(pointer:fine)').matches)champ.focus()};
 async function demande(texte){texte=texte.trim();if(!texte||cours)return;puces?.remove();champ.value='';tours.push({moi:1,brut:texte});bulle(1,texte);
  const r=trouve(texte,etat.langue,avant);
  if(r&&(r.sur||!la())){dit(r);focus();return}// une question simple, ou pas d'IA : la réponse prête, tout de suite
  D.classList.add('pense');const m=bulle(0,tr('Je cherche la réponse…')),p=m.firstChild,c=cours=new AbortController;m.classList.add('attend');envoi.disabled=true;let parle=false;
  // l'IA a quelques secondes pour commencer, moins longtemps quand une réponse prête attend
  const garde=setTimeout(()=>parle||c.abort('lente'),r?7000:15000),coupe=new Promise((_,non)=>c.signal.addEventListener('abort',()=>non({code:c.signal.reason==='lente'?'lente':'cancelled'}),{once:true}));coupe.catch(()=>{});
  try{const mo=la()?await Promise.race([cherche(),coupe]):null;if(!mo)throw{code:'sans'};combien++;const brut=await Promise.race([mo.demande(tours.slice(-14),t=>{const l=lis(t);if(l.t&&cours===c){parle=true;m.classList.remove('attend');p.textContent=colle(l.t);bas()}},c.signal),coupe]),l=lis(brut);if(!l.t)throw{code:'vide'};m.classList.remove('attend');p.textContent=colle(l.t);tours.push({brut});boutons(m,l.b);avant=null}
  catch(e){if(e.code==='cancelled'){m.remove();tours.pop()}else{if(['sans','not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(e.code))moteur=Promise.resolve(null);else seTait(e.code==='ferme'?10:1);
    if(!r&&navigator.onLine===false){m.classList.remove('attend');p.textContent=tr("Je n'ai pas pu répondre. Réessayez, ou écrivez à contact@kmsgen.com.");tours.push({brut:p.textContent});boutons(m,['contact','devis'])}else dit(r||inconnue(texte,etat.langue),m)}}
  finally{clearTimeout(garde);cours=null;envoi.disabled=false;D.classList.remove('pense');bas();focus()}}
 q('form').onsubmit=e=>{e.preventDefault();demande(champ.value)};q('.ferme').onclick=()=>D.close();D.addEventListener('close',()=>cours?.abort());
 let repos=0;champ.addEventListener('input',()=>{if(la()&&!cours)cherche().then(m=>m?.prepare?.()).catch(()=>seTait(10))});D.addEventListener('close',()=>{clearTimeout(repos);repos=setTimeout(()=>{if(!D.open)moteur?.then(m=>m?.ferme?.())},90000)});
 // le clavier du téléphone réduit la fenêtre, la saisie reste visible
 const vv=globalThis.visualViewport,cale=()=>{if(!D.open||!vv)return;D.style.setProperty('--ah',Math.round(vv.height)+'px');D.style.setProperty('--ay',Math.round(vv.offsetTop)+'px');bas()};vv?.addEventListener('resize',cale);vv?.addEventListener('scroll',cale);
 textes();vide();
 return{ouvre(texte){D.showModal();cale();cherche();if(texte)demande(texte);else focus();bas()},langue(){textes();if(!tours.length)vide()},demande}}
