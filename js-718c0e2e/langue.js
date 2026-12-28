// La langue du visiteur est connue avant le premier affichage : le site s'ouvre directement dans celle de son téléphone ou de son ordinateur.
// S'il ne lit pas le français, les mots attendent leur traduction (une fraction de seconde) au lieu d'apparaître d'abord en français.
(function(h){var L=['fr','en','nl','es','ar'],l='',n=navigator,i,k;try{l=localStorage.getItem('langue')||''}catch(e){}
if(L.indexOf(l)<0){l='';if(!/bot|crawl|spider|lighthouse|headless/i.test(n.userAgent)){k=n.languages&&n.languages.length?n.languages:[n.language||''];for(i=0;i<k.length&&!l;i++)if(L.indexOf(k[i].slice(0,2).toLowerCase())>=0)l=k[i].slice(0,2).toLowerCase()}}
h.dataset.sienne=l;if(l&&l!==h.lang&&(!h.dataset.racine||location.pathname==='/')){h.classList.add('attend');setTimeout(function(){h.classList.remove('attend')},4000)}})(document.documentElement);
