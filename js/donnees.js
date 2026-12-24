// KMS Digitals : langues, prix, couleurs et cartes des trois commerces d'exemple.
import{TEXTES}from'./textes.js';
export const LANGUES=['fr','en','nl','es','ar'],NOM='Maison Lune';
export const etat={nom:NOM,ecrit:'',genre:'cafe',couleur:'#0E5A48',langue:'fr',plats:[]};

// ---------- Langue ----------
const I={en:0,nl:1,es:2,ar:3};
const colle=s=>s.replace(/\b(e)-(mail)/gi,'$1\u2060-\u2060$2').replace(/puis-je/g,'puis\u2060-\u2060je');
const typo=s=>colle(s).replace(/ ([:;?!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/'/g,'’');
export const trL=(s,l)=>{const c=s.split('§')[0];if(l==='fr')return typo(c);const t=TEXTES[s]||TEXTES[c];if(!t){manque.add(s);return c}return l==='ar'||l==='es'?t[I[l]]:colle(t[I[l]]).replace(/'/g,'’')};
export const manque=new Set();
export const tr=s=>trL(s,etat.langue);
export const eurL=(n,l)=>{const v=n.toFixed(2),f=v.replace('.',',');return{fr:f+'\u00a0€',es:f+'\u00a0€',en:'€'+v,nl:'€\u00a0'+f,ar:'\u2066'+f+'\u00a0€\u2069'}[l]};
export const eur=n=>eurL(n,etat.langue);
export const rtl=()=>etat.langue==='ar';

// ---------- Couleurs du commerce ----------
export const COULEURS=[['Vert sapin','#0E5A48'],['Terre cuite','#CF4526'],['Bordeaux','#7A1F3D'],['Bleu nuit','#1B2F86'],['Noir','#23252E']],TEINTE={cafe:'#0E5A48',snack:'#CF4526',boutique:'#7A1F3D'};

// ---------- Cartes ----------
const taille=['Taille',[['Petit',0],['Grand',.8]]],sucre=['Sucre',[['Sans sucre',0],['Avec sucre',0]]],glace=['Glaçons',[['Avec glaçons',0],['Sans glaçons',0]]],chauffe=['Service',[['Nature',0],['Réchauffé',0]]],mie=['Pain',[['Pain blanc',0],['Pain complet',0]]],
eau=["Type d'eau",[['Eau plate',0],['Eau pétillante',0]]],formule=['Formule',[['Burger seul',0],['Avec frites et boisson',4.5]]],sauce=['Sauce',[['Mayonnaise',0],['Ketchup',0],['Sans sauce',0]]],ml=['Taille',[['50 ml',0],['100 ml',28]]],cadeau=['Emballage cadeau',[['Sans emballage',0],['Avec emballage',2]]];
export const EXTRA=[['Œuf',1],['Avocat',1.5],['Sauce maison',.5],['Sans oignons',0]];
export const GENRES={
cafe:{lieu:'Café§lieu',cuisine:'Cuisine',ecranCuisine:'Écran de la cuisine',nav:'La carte',accroche:'Le bon café du matin',cats:['Boissons chaudes','Boissons fraîches','Pâtisseries','Sandwichs'],une:[0,6,3,7],idees:[6,3,8,0,7,4],
 plats:[{n:'Café',p:2.5,c:0,i:'cafe',g:[taille,sucre]},{n:'Thé à la menthe',p:2.8,c:0,i:'the',g:[taille,sucre]},{n:'Chocolat chaud',p:3.4,c:0,i:'chocolat',g:[taille]},{n:"Jus d'orange",p:3.9,c:1,i:'jus',g:[taille,glace]},{n:'Limonade',p:3.2,c:1,i:'limonade',g:[taille,glace]},{n:'Eau',p:2,c:1,i:'eau',g:[eau]},{n:'Croissant',p:1.8,c:2,i:'croissant',g:[chauffe]},{n:'Tarte citron',p:4.5,c:2,i:'tarte',g:[]},{n:'Cookie',p:2.2,c:2,i:'cookie',g:[chauffe]},{n:'Sandwich poulet',p:6.5,c:3,i:'sandpoulet',g:[mie],s:1},{n:'Sandwich fromage',p:5.5,c:3,i:'sandfromage',g:[mie],s:1},{n:'Sandwich légumes',p:5.9,c:3,i:'sandlegumes',g:[mie],s:1}],
 cmd:[[40,'À emporter','prete',[[0,1,['Grand','Sans sucre']]]],[41,'Sur place','cours',[[9,1,['Pain complet','Avocat']],[5,1,['Eau plate']]]],[42,'Sur place','neuve',[[6,2,['Réchauffé']],[1,2,['Petit','Avec sucre']]]]],
 pubs:{ecran:['cafe','Café du matin','Servi dès 7 h, tous les jours'],story:['jus','Jus pressé','À emporter'],affiche:['croissant','Croissant pur beurre','Cuit ici, chaque matin'],post:[['croissant','cafe'],'Croissant + café','La formule du matin']}},
snack:{lieu:'Snack§lieu',cuisine:'Cuisine',ecranCuisine:'Écran de la cuisine',nav:'La carte',accroche:'Le burger fait minute',cats:['Burgers','Accompagnements','Boissons','Desserts'],une:[0,3,4,7],idees:[3,4,7,8],
 plats:[{n:'Burger bœuf',p:8.5,c:0,i:'burger',g:[formule],s:1},{n:'Burger poulet',p:8.2,c:0,i:'burgpoulet',g:[formule],s:1},{n:'Burger végétarien',p:7.9,c:0,i:'burgvege',g:[formule],s:1},{n:'Frites',p:3.5,c:1,i:'frites',g:[taille,sauce]},{n:'Soda',p:2.8,c:2,i:'soda',g:[taille,glace]},{n:'Limonade',p:3.2,c:2,i:'limonade',g:[taille,glace]},{n:'Eau',p:2,c:2,i:'eau',g:[eau]},{n:'Coupe glacée',p:4.9,c:3,i:'glace',g:[]},{n:'Cookie',p:2.2,c:3,i:'cookie',g:[chauffe]}],
 cmd:[[40,'À emporter','prete',[[0,1,['Burger seul']]]],[41,'Sur place','cours',[[1,1,['Avec frites et boisson']],[6,1,['Eau plate']]]],[42,'Sur place','neuve',[[2,1,['Burger seul','Avocat']],[3,2,['Grand','Ketchup']]]]],
 pubs:{ecran:['burger','Burger maison','Préparé à la commande'],story:['glace','Coupe glacée','À partager, ou pas'],affiche:['frites','Frites dorées','Cuites deux fois'],post:[['burger','frites'],'Burger + frites','La formule du midi']}},
boutique:{lieu:'Boutique§lieu',cuisine:'Réserve',ecranCuisine:'Écran de la réserve',nav:'Nos produits',accroche:'Le parfum qui vous ressemble',cats:['Senteurs','Soins','Cadeaux'],une:[0,4,2,5],idees:[2,3,4,5],
 plats:[{n:'Parfum',p:59,c:0,i:'parfum',g:[ml,cadeau]},{n:'Diffuseur',p:32,c:0,i:'diffuseur',g:[cadeau]},{n:'Savon',p:9.5,c:1,i:'savon',g:[cadeau]},{n:'Crème mains',p:14,c:1,i:'creme',g:[cadeau]},{n:'Bougie',p:24,c:2,i:'bougie',g:[cadeau]},{n:'Coffret cadeau',p:35,c:2,i:'coffret',g:[]}],
 cmd:[[40,'À emporter','prete',[[2,2,['Sans emballage']]]],[41,'À emporter','cours',[[4,1,['Avec emballage']]]],[42,'À emporter','neuve',[[0,1,['50 ml','Avec emballage']],[3,1,['Sans emballage']]]]],
 pubs:{ecran:['parfum','Le nouveau parfum','À découvrir en boutique'],story:['bougie','Bougie parfumée','Une lumière douce, chez vous'],affiche:['savon','Savon doux','Pour toute la famille'],post:[['parfum','coffret'],'Parfum + coffret','Le cadeau est prêt']}}};
export const genre=()=>GENRES[etat.genre];
export const une=()=>genre().une.map(i=>({n:genre().plats[i].n,p:genre().plats[i].p,img:genre().plats[i].i}));
export const photo=k=>`${RACINE}img/p/${k}.webp`;
// racine du site : la page peut être dans un dossier de langue
export const RACINE=document.documentElement.dataset.racine||'';
