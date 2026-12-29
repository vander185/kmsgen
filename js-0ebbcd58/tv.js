// kmsgen.com/tv : la page que l'on ouvre depuis la télé. Elle parle la langue de la télé ; la première application est déjà sélectionnée.
(function () {
  var T = {
    en: ['The KMS apps for your TV', 'Choose with the remote, then allow the installation.', 'Install all', 'Your channels and video playlists', 'For your M3U and Xtream lists', 'Prayer times, Quran and Qibla'],
    nl: ['De KMS-apps voor uw tv', 'Kies met de afstandsbediening en sta de installatie toe.', 'Alles installeren', 'Uw kanalen en video-afspeellijsten', 'Voor uw M3U- en Xtream-lijsten', 'Gebedstijden, Koran en Qibla'],
    es: ['Las aplicaciones KMS para su televisor', 'Elija con el mando y autorice la instalación.', 'Instalar todo', 'Sus canales y listas de vídeo', 'Para sus listas M3U y Xtream', 'Horarios de oración, Corán y Qibla'],
    ar: ['تطبيقات KMS لتلفازك', 'اختر بجهاز التحكم، ثم اسمح بالتثبيت.', 'تثبيت الكل', 'قنواتك وقوائم الفيديو الخاصة بك', 'لقوائم M3U وXtream الخاصة بك', 'مواقيت الصلاة والقرآن والقبلة']
  };
  var L = navigator.languages || [navigator.language || ''], l = 'fr', i, E = document.querySelectorAll('[data-t]');
  for (i = 0; i < L.length; i++) { var c = L[i].slice(0, 2).toLowerCase(); if (c === 'fr' || T[c]) { l = c; break; } }
  var M = { en: 'Hello KMS Digitals, I would like a free quote', nl: 'Hallo KMS Digitals, ik wil graag een gratis offerte', es: 'Hola, KMS Digitals: quisiera un presupuesto gratis', ar: 'مرحبًا KMS Digitals، أرغب في عرض سعر مجاني' }, w = document.querySelector('.wa');
  if (M[l]) w.href = 'https://wa.me/32476172455?text=' + encodeURIComponent(M[l]);
  if (T[l]) { for (i = 0; i < E.length; i++) E[i].textContent = T[l][+E[i].getAttribute('data-t')]; document.title = T[l][0]; document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'; }
  var A = [].slice.call(document.querySelectorAll('main a')), rtl = l === 'ar';
  if (document.activeElement === document.body) A[0].focus();
  // la télécommande : gauche et droite passent d'une application à l'autre, même dans un navigateur qui ne sait pas le faire
  document.addEventListener('keydown', function (e) {
    var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key], k = A.indexOf(document.activeElement); if (!d) return;
    if (rtl) d = -d; k = k < 0 ? 0 : k + d; if (A[k]) { e.preventDefault(); A[k].focus(); }
  });
})();
