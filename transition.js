// Ozeil — passage vers le nouveau site.
//
//   avant le 2 janvier      : compte à rebours sur l'accueil, et la page se
//                             corrompt de plus en plus
//   du 2 au 23 janvier      : à la première visite, l'ancien accueil est
//                             aspiré vers le nouveau ; ensuite, direct
//   à partir du 23 janvier  : direct, sans animation
//
// Pour retirer le tout : enlever la ligne <script src="/transition.js"> de
// index.html et en/index.html.
//
// Adresses d'essai :
//   ?transition=apercu   joue l'animation tout de suite, sans la mémoriser
//   ?transition=non      montre l'ancien accueil sans être redirigé
//   ?corruption=0.5      force le niveau de corruption (0 à 1)
//   &effet=logo          répète un accident : glitch, lettres, logo,
//                        couleurs, poussee, section
(function () {
  // Heure du Québec (UTC-5 en janvier). C'est la seule ligne à changer pour
  // repousser la bascule.
  var BASCULE = Date.parse('2027-01-02T00:00:00-05:00');
  var FIN_ANIMATION = BASCULE + 21 * 86400000;

  // La corruption part de ce jour-là et atteint son maximum à la bascule.
  var DEBUT = Date.parse('2026-12-19T00:00:00-05:00');

  var NOUVEAU = '/v2/';
  var VU = 'ozeil-transition-vue';
  var DUREE = 3600;

  var reglages = new URLSearchParams(location.search);
  var mode = reglages.get('transition');
  var force = parseFloat(reglages.get('corruption'));
  var essai = reglages.get('effet');
  var lent = parseFloat(reglages.get('ralenti')) || 1;
  if (mode === 'non') return;

  var anglais = document.documentElement.lang.indexOf('en') === 0;
  if (anglais) NOUVEAU = '/v2/en/';

  function dejaVu() {
    try { return localStorage.getItem(VU) === '1'; } catch (e) { return false; }
  }
  function noteVu() {
    try { localStorage.setItem(VU, '1'); } catch (e) {}
  }
  function partir() {
    location.replace(NOUVEAU);
  }

  // Ce script est chargé dans le <head> : un visiteur qui a déjà vu
  // l'animation part avant même que l'ancienne page s'affiche.
  var maintenant = Date.now();
  if (mode !== 'apercu' && maintenant >= BASCULE && (maintenant >= FIN_ANIMATION || dejaVu())) {
    partir();
    return;
  }

  function quandPret(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  // Attend que l'écran de chargement soit parti, pour qu'on voie bien
  // l'ancienne page avant qu'elle se fasse avaler.
  function apresChargement(fn) {
    var fait = false;
    function go() {
      if (fait) return;
      fait = true;
      setTimeout(fn, 600);
    }
    if (document.readyState === 'complete') go();
    else {
      window.addEventListener('load', go);
      setTimeout(go, 6500);
    }
  }

  quandPret(function () {
    if (mode === 'apercu' || Date.now() >= BASCULE) {
      // la page arrive au bout de sa corruption, puis elle est avalée
      apresChargement(function () {
        corrompre(function () { return 1; });
        setTimeout(aspirer, 1800);
      });
    } else {
      rebours();
      apresChargement(function () { if (!enCours) corrompre(niveau); });
    }
  });

  // ---------------------------------------------------------------- rebours
  function rebours() {
    var police = document.createElement('link');
    police.rel = 'stylesheet';
    police.href = 'https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600&display=swap';
    document.head.appendChild(police);

    var style = document.createElement('style');
    style.textContent =
      // L accueil actuel deborde de quelques pixels sur les petits ecrans, ce qui
      // repoussait la barre sous le bas de l ecran.
      'html,body{overflow-x:clip;}' +
      '.ozr{position:fixed;left:0;right:0;bottom:0;z-index:230;display:flex;align-items:stretch;' +
        'justify-content:space-between;gap:16px;background:#0A0A0B;color:#EDEDEA;' +
        'border-top:1px solid rgba(255,255,255,.16);padding:0 clamp(14px,3vw,34px) env(safe-area-inset-bottom) 0;' +
        'font-family:Anton,Impact,sans-serif;text-transform:uppercase;line-height:1;}' +
      '.ozr-date{display:flex;align-items:center;background:#EDEDEA;color:#0A0A0B;' +
        'padding:0 44px 0 clamp(14px,3vw,34px);font-size:clamp(17px,2vw,24px);white-space:nowrap;' +
        'clip-path:polygon(0 0,100% 0,calc(100% - 26px) 100%,0 100%);}' +
      '.ozr-titre{flex:1;display:flex;align-items:center;font-size:clamp(15px,1.8vw,22px);letter-spacing:.04em;}' +
      '.ozr-temps{display:flex;gap:clamp(12px,2.2vw,28px);padding:14px 0;}' +
      '.ozr-temps div{text-align:center;min-width:2.1em;font-size:clamp(24px,3.2vw,38px);' +
        'font-variant-numeric:tabular-nums;}' +
      '.ozr-temps small{display:block;margin-top:5px;font:500 10px/1 system-ui,sans-serif;' +
        'letter-spacing:.18em;color:#8b8b90;}' +
      '@media(max-width:640px){' +
        '.ozr{flex-wrap:wrap;justify-content:center;gap:0;padding-right:0;}' +
        '.ozr-date{clip-path:polygon(0 0,100% 0,calc(100% - 14px) 100%,0 100%);padding:8px 26px 8px 14px;font-size:14px;}' +
        '.ozr-titre{justify-content:center;font-size:13px;}' +
        '.ozr-temps{width:100%;justify-content:center;gap:22px;padding:10px 0 12px;' +
          'border-top:1px solid rgba(255,255,255,.12);}' +
        '.ozr-temps div{font-size:24px;}}';
    document.head.appendChild(style);

    var noms = anglais ? ['days', 'hrs', 'min', 'sec'] : ['jours', 'h', 'min', 's'];
    var barre = document.createElement('div');
    barre.className = 'ozr';
    barre.setAttribute('role', 'timer');
    barre.setAttribute('aria-label', anglais ? 'Countdown to January 2' : 'Compte à rebours jusqu’au 2 janvier');
    barre.innerHTML =
      '<span class="ozr-date">' + (anglais ? 'January 2' : '2 janvier') + '</span>' +
      '<span class="ozr-titre">' + (anglais ? 'Something is coming' : 'Quelque chose arrive') + '</span>' +
      '<span class="ozr-temps">' +
        noms.map(function (n) { return '<div><b>00</b><small>' + n + '</small></div>'; }).join('') +
      '</span>';
    // hors du <body> : quand la page penche, la barre reste en place
    document.documentElement.appendChild(barre);

    // le bas de page reste atteignable sous la barre
    function reserver() { document.body.style.paddingBottom = barre.offsetHeight + 'px'; }
    reserver();
    window.addEventListener('resize', reserver);

    var cases = barre.querySelectorAll('b');
    function deux(n) { return (n < 10 ? '0' : '') + n; }
    var minuterie = null;
    function tic() {
      var reste = Math.max(0, BASCULE - Date.now());
      var s = Math.ceil(reste / 1000);
      [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
        .forEach(function (v, i) { cases[i].textContent = deux(v); });
      // minuit avec la page ouverte : on est aspiré en direct
      if (reste === 0) {
        clearInterval(minuterie);
        window.removeEventListener('resize', reserver);
        barre.remove();
        document.body.style.paddingBottom = '';
        aspirer();
      }
    }
    tic();
    minuterie = setInterval(tic, 250);
  }

  // ------------------------------------------------------------- corruption
  // Le nouveau site pousse l'ancien pour prendre sa place. Des accidents
  // brefs et espacés, pour que la page reste lisible : rien ne bloque un clic,
  // et on ne touche ni aux prix, ni aux boutons, ni aux formulaires.
  function niveau() {
    if (!isNaN(force)) return Math.max(0, Math.min(1, force));
    var p = Math.max(0, Math.min(1, (Date.now() - DEBUT) / (BASCULE - DEBUT)));
    return 0.07 + 0.93 * Math.pow(p, 1.7);
  }

  var arreterCorruption = null;

  function corrompre(mesure) {
    if (arreterCorruption) arreterCorruption();

    var racine = document.documentElement;
    var calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SIGNES = '/\\<>_|#%01▮▯◢◤';
    var actif = true;

    // Tout ce qui est posé est aussi noté pour pouvoir être défait d'un coup.
    var minuteries = [], defaire = [];
    function apres(ms, fn) {
      minuteries.push(setTimeout(function () { if (actif) fn(); }, ms));
    }
    function pendant(ms, annuler) {
      function fin() {
        var k = defaire.indexOf(fin);
        if (k < 0) return;
        defaire.splice(k, 1);
        annuler();
      }
      defaire.push(fin);
      minuteries.push(setTimeout(fin, ms * lent));
    }
    // allume / éteint en saccade : au plus deux éclairs, jamais un stroboscope
    function saccade(allumer, eteindre, tenue) {
      allumer();
      var allume = true;
      function remettre() { if (allume) { allume = false; eteindre(); } }
      defaire.push(remettre);
      apres(90 * lent, remettre);
      apres(170 * lent, function () { allume = true; allumer(); });
      apres((170 + tenue) * lent, remettre);
    }

    var style = document.createElement('style');
    style.textContent =
      '.ozc{position:fixed;pointer-events:none;z-index:220;}' +
      '.ozc-voile{inset:0;background:#808080;mix-blend-mode:saturation;}' +
      '.ozc-trame{inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.55) 0 1px,transparent 1px 4px);}' +
      '.ozc-bloc{clip-path:polygon(38% 0,100% 0,62% 100%,0 100%);}' +
      '.ozc-tranche{left:0;right:0;}' +
      'html.ozc-rvb :is(h1,h2,h3,h4,a,p,.label,.ozr-titre,.ozr-temps b){' +
        'text-shadow:-4px 0 rgba(255,30,200,.85),4px 0 rgba(0,255,210,.85)!important;}' +
      // les couleurs et la typo d'aujourd'hui qui percent les anciennes
      'html.ozc-neuf{--bg:#0A0A0B;--bg-elevated:#141416;--bg-elevated-2:#1c1c1f;--surface:#141416;' +
        '--line:rgba(255,255,255,.16);--text:#EDEDEA;--text-soft:#b9b9b5;--text-faint:#7E7E82;' +
        '--gold:#EDEDEA;--gold-soft:rgba(237,237,234,.3);--radius:5px;--radius-sm:5px;--font:Inter,sans-serif;}' +
      'html.ozc-neuf header{background:#0A0A0B!important;}' +
      'html.ozc-neuf .section-bg-video{opacity:0!important;}' +
      'html.ozc-neuf .section-bg-overlay{background:#0A0A0B!important;}' +
      'html.ozc-neuf .section.alt{--bg-elevated:#F4F2ED;--surface:#fff;--text:#0E0E0F;--text-soft:#55524b;' +
        '--text-faint:#8A857C;--gold:#0E0E0F;color:#0E0E0F;background:#F4F2ED!important;}' +
      'html.ozc-neuf :is(h1,h2,h3,h4,.nav-link){font-family:Anton,Impact,sans-serif!important;' +
        'text-transform:uppercase;letter-spacing:.01em!important;}' +
      // le nouveau site, caché hors champ tant qu'il ne pousse pas
      '.ozc-neuf-site{position:fixed;border:0;pointer-events:none;left:-300vw;top:0;width:100vw;height:100vh;' +
        'visibility:hidden;background:#0A0A0B;}' +
      '.ozc-bord{left:-10px;right:-10px;top:-3px;height:3px;background:#EDEDEA;z-index:219;' +
        'box-shadow:0 -14px 34px rgba(0,0,0,.75);}' +
      '.ozc-logo{display:grid;place-items:center;color:#EDEDEA;}' +
      '.ozc-logo svg{width:112%;height:auto;}';
    document.head.appendChild(style);

    function couche(classe) {
      var d = document.createElement('div');
      d.className = 'ozc ' + classe;
      d.setAttribute('aria-hidden', 'true');
      racine.appendChild(d);
      return d;
    }
    var voile = couche('ozc-voile');
    var trame = couche('ozc-trame');

    // ---- le nouveau logo, lu dans ses fichiers ----
    var porteur = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    porteur.setAttribute('width', '0');
    porteur.setAttribute('height', '0');
    porteur.style.position = 'absolute';
    racine.appendChild(porteur);
    var logoComplet = '';
    function lire(fichier) {
      return fetch(fichier).then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) { return t && new DOMParser().parseFromString(t, 'image/svg+xml').documentElement; })
        .catch(function () { return null; });
    }
    lire('/v2/ozeil-sigle.svg').then(function (svg) {
      if (!svg || !actif) return;
      porteur.innerHTML = '<symbol id="ozc-sigle" viewBox="' + svg.getAttribute('viewBox') +
        '" fill="currentColor" style="fill-rule:evenodd">' + svg.innerHTML + '</symbol>';
    });
    lire('/v2/ozeil-logo.svg').then(function (svg) {
      if (svg) logoComplet = svg.outerHTML;
    });

    // ---- le nouveau site, pour le voir derrière et à la place des sections ----
    var neuf = null, neufPret = false, neufPris = 0;
    function chargerNeuf() {
      if (neuf || calme || (navigator.connection && navigator.connection.saveData)) return;
      neuf = document.createElement('iframe');
      neuf.className = 'ozc-neuf-site';
      neuf.setAttribute('aria-hidden', 'true');
      neuf.setAttribute('tabindex', '-1');
      neuf.addEventListener('load', function () {
        try {
          var s = neuf.contentDocument.createElement('style');
          s.textContent = 'html{scroll-behavior:auto!important;scrollbar-width:none}' +
            '.monte{opacity:1!important;transform:none!important}.apercu,.rail{display:none!important}';
          neuf.contentDocument.head.appendChild(s);
          // le temps que les produits arrivent
          setTimeout(function () { neufPret = true; }, 1500);
        } catch (e) {}
      });
      neuf.src = NOUVEAU;
      racine.appendChild(neuf);
    }
    function montrerNeuf(css, quelle) {
      var doc = neuf.contentDocument;
      neuf.style.cssText = css;
      var parties = doc.querySelectorAll('section');
      if (parties.length) {
        neuf.contentWindow.scrollTo(0, parties[quelle % parties.length].offsetTop);
      }
    }
    function cacherNeuf() { if (neuf) neuf.style.cssText = ''; }

    // ---- quelques éclats seulement, toujours aux mêmes endroits ----
    var plan = [[-3, 22, 150, 0], [88, 61, 190, 1], [1, 72, 90, 1], [91, 17, 80, 0],
                [-4, 47, 110, 1], [83, 38, 60, 0], [7, 88, 130, 0]];
    var blocs = [];
    function doser() {
      var i = mesure();
      voile.style.opacity = Math.max(0, i - 0.3) * 0.4;
      trame.style.opacity = i * 0.22;
      var combien = Math.floor(Math.max(0, i - 0.25) / 0.75 * plan.length);
      var echelle = Math.max(0.45, Math.min(1, window.innerWidth / 1100));
      while (blocs.length < combien) {
        var p = plan[blocs.length];
        var b = couche('ozc-bloc');
        b.style.cssText = 'left:' + p[0] + 'vw;top:' + p[1] + 'vh;width:' + (p[2] * echelle) + 'px;height:' +
          (p[2] * echelle * 0.41) + 'px;background:' + (p[3] ? '#EDEDEA' : '#0A0A0B');
        blocs.push(b);
      }
      while (blocs.length > combien) blocs.pop().remove();
      if (i >= 0.4) chargerNeuf();
    }

    function visibles(selecteur) {
      return [].filter.call(document.querySelectorAll(selecteur), function (e) {
        if (e.closest('.modal-backdrop, form, .price, .btn, .ozr')) return false;
        var r = e.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
      });
    }
    function auSort(liste, combien) {
      var copie = [].slice.call(liste), choisis = [];
      while (copie.length && choisis.length < combien) {
        choisis.push(copie.splice(Math.floor(Math.random() * copie.length), 1)[0]);
      }
      return choisis;
    }

    // ================================================== les accidents

    // bandes déréglées et morceaux de page qui glissent
    function glitch(i) {
      var effets = ['invert(1)', 'hue-rotate(140deg) saturate(4)', 'grayscale(1) contrast(2.4)', 'blur(6px)'];
      for (var n = 0; n < 1 + Math.round(i * 3); n++) {
        var tr = couche('ozc-tranche');
        tr.style.top = (Math.random() * 100) + 'vh';
        tr.style.height = (3 + Math.random() * (8 + i * 40)) + 'px';
        tr.style.backdropFilter = tr.style.webkitBackdropFilter = effets[Math.floor(Math.random() * effets.length)];
        pendant(160 + i * 160, tr.remove.bind(tr));
      }
      auSort(visibles('header, section'), 1).forEach(function (e) {
        var avant = e.style.transform;
        e.style.transform = 'translateX(' + ((Math.random() - 0.5) * (14 + i * 50)) + 'px)';
        pendant(180, function () { e.style.transform = avant; });
      });
      racine.classList.add('ozc-rvb');
      pendant(220, function () { racine.classList.remove('ozc-rvb'); });
    }

    // l'ancienne palette saute vers la nouvelle
    function couleurs(i) {
      saccade(function () { racine.classList.add('ozc-neuf'); },
              function () { racine.classList.remove('ozc-neuf'); }, 90 + i * 260);
    }

    // des lettres, ou un bout de phrase, qui se défont puis reviennent
    function lettres(i) {
      var titres = auSort(visibles('h1, h2, h3, h4, .nav-link, .nav-pill .label'), 1 + Math.round(i * 2));
      var phrases = auSort(visibles('p'), i > 0.3 ? 1 : 0);
      titres.concat(phrases).forEach(function (el) {
        var marche = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), noeud;
        while ((noeud = marche.nextNode())) {
          abimer(noeud, el.tagName === 'P' ? 0 : 0.25 + i * 0.35);
        }
      });
    }
    function abimer(t, part) {
      var avant = t.nodeValue, dernier = avant;
      if (!avant.trim()) return;
      // pour une phrase : un passage entier ; pour un titre : des lettres
      var debut = Math.floor(Math.random() * Math.max(1, avant.length - 20));
      var fin = debut + 12 + Math.floor(Math.random() * 16);
      function variante() {
        return avant.replace(/\S/g, function (car, k) {
          var touche = part ? Math.random() < part : k >= debut && k < fin;
          return touche ? SIGNES.charAt(Math.floor(Math.random() * SIGNES.length)) : car;
        });
      }
      function poser(v) {
        // si un autre script a réécrit le texte entre-temps, on n'y touche pas
        if (t.nodeValue === dernier) { t.nodeValue = v; dernier = v; }
      }
      poser(variante());
      for (var n = 1; n < 4; n++) apres(n * 75 * lent, function () { poser(variante()); });
      pendant(320, function () { poser(avant); });
    }

    // l'ancien sigle tremble et laisse passer le nouveau une fraction de seconde
    function logo() {
      var sigles = porteur.firstChild ? auSort(visibles('.mark'), 2) : [];
      sigles.forEach(function (svg) {
        var u = svg.querySelector('use[href="#ozeil-mark"]');
        if (!u) return;
        saccade(function () { u.setAttribute('href', '#ozc-sigle'); },
                function () { u.setAttribute('href', '#ozeil-mark'); }, 260);
      });
      // le mot du haut de page devient le nouveau logo
      var mot = visibles('.hero-wordmark h1')[0];
      if (mot && logoComplet && (Math.random() < 0.7 || !sigles.length)) {
        var r = mot.getBoundingClientRect();
        var d = couche('ozc-logo');
        d.innerHTML = logoComplet;
        d.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height +
          'px;display:none';
        saccade(function () { d.style.display = ''; mot.style.visibility = 'hidden'; },
                function () { d.style.display = 'none'; mot.style.visibility = ''; }, 280);
        pendant(700, function () { d.remove(); mot.style.visibility = ''; });
      }
    }

    // le nouveau pousse l'ancien vers le bas ; l'ancien force pour remonter
    var dernierDefilement = 0, finPoussee = null;
    function noterDefilement() {
      dernierDefilement = Date.now();
      if (finPoussee) finPoussee();             // on ne gêne jamais le défilement
    }
    window.addEventListener('scroll', noterDefilement, { passive: true });

    function poussee() {
      if (finPoussee || !neuf || !neufPret || Date.now() < neufPris || Date.now() - dernierDefilement < 700) return false;
      var duree = 3600 * lent;
      neufPris = Date.now() + duree + 200;

      // derrière : « Une sélection » du nouveau site, calée en haut de l'écran
      montrerNeuf('left:0;top:0;width:100vw;height:100vh;visibility:visible;z-index:-1', 2);
      var titre = neuf.contentDocument.querySelectorAll('section')[2];
      titre = titre && titre.querySelector('.entete');
      if (titre) neuf.contentWindow.scrollBy(0, titre.getBoundingClientRect().top - 26);

      var page = document.body;
      var fond = racine.style.background, avantFond = page.style.background;
      // le <html> doit garder un fond : sinon celui du <body> ne le couvre plus
      // et le nouveau site transparaît partout
      racine.style.background = '#0A0A0B';
      page.style.background = 'var(--bg)';
      // rien de ce qui est au-dessus de l'écran ne doit redescendre avec la page
      page.style.clipPath = 'inset(' + window.scrollY + 'px 0 0 0)';

      var bordure = couche('ozc-bord');          // l'arête de l'ancienne page

      var bas = window.innerHeight / 3;
      var etapes = [
        { offset: 0, x: 0, y: 0, easing: 'cubic-bezier(.55,0,.75,.6)' },
        { offset: 0.17, x: 0, y: bas * 1.04, easing: 'ease-out' },
        { offset: 0.22, x: 0, y: bas }
      ];
      // la remontée : lente, tremblante, avec des moments où elle reperd du terrain
      // Une vibration : de petits sauts rapprochés (environ 20 par seconde)
      // plutôt que de grands bonds.
      var pas = 54;
      for (var n = 1; n <= pas; n++) {
        var u = n / (pas + 1);
        var monte = u * u * (3 - 2 * u);
        var force = 1 - u * 0.5;
        var sens = n % 2 ? 1 : -1;
        // elle reperd un peu de terrain par moments, petit à petit
        var recul = bas * 0.06 * Math.max(0, Math.sin(u * Math.PI * 7)) * force;
        etapes.push({
          offset: 0.22 + u * 0.76,
          x: sens * (2 + Math.random() * 2.5) * force,
          y: bas * (1 - monte) + recul - sens * (1.5 + Math.random() * 2) * force,
          easing: 'steps(1, end)'           // aucun fondu entre deux positions
        });
      }
      etapes.push({ offset: 1, x: 0, y: 0 });
      var images = etapes.map(function (e) {
        var k = { offset: e.offset, transform: 'translate(' + e.x + 'px,' + e.y + 'px)' };
        if (e.easing) k.easing = e.easing;
        return k;
      });

      var mouvement = page.animate(images, { duration: duree });
      var arete = bordure.animate(images, { duration: duree });

      var fini = false;
      function ranger() {
        if (fini) return;
        fini = true;
        finPoussee = null;
        neufPris = 0;
        mouvement.cancel();
        arete.cancel();
        bordure.remove();
        cacherNeuf();
        racine.style.background = fond;
        page.style.background = avantFond;
        page.style.clipPath = '';
      }
      finPoussee = ranger;
      pendant(3600, ranger);
      return true;
    }

    // au dernier stade : une section de l'ancien est remplacée par une du nouveau
    function remplacement() {
      if (!neuf || !neufPret || Date.now() < neufPris) return false;
      neufPris = Date.now() + 2000 * lent;
      var haut = (document.querySelector('header') || { offsetHeight: 0 }).offsetHeight;
      var zones = [].map.call(document.querySelectorAll('section'), function (s) {
        var r = s.getBoundingClientRect();
        var t = Math.max(r.top, haut), b = Math.min(r.bottom, window.innerHeight);
        return { t: t, h: b - t };
      }).filter(function (z) { return z.h > 220; });
      var choisies = auSort(zones, Math.random() < 0.5 ? 2 : 1);
      choisies.forEach(function (z, k) {
        apres(k * 1000 * lent, function () {
          var css = 'left:0;top:' + z.t + 'px;width:100vw;height:' + z.h + 'px;visibility:visible;z-index:219';
          var quelle = Math.floor(Math.random() * 6);
          saccade(function () { montrerNeuf(css, quelle); }, cacherNeuf, 620);
        });
      });
      return choisies.length > 0;
    }

    // ================================================== le rythme
    var ACCIDENTS = [
      { nom: 'glitch', des: 0, fn: glitch },
      { nom: 'lettres', des: 0, fn: lettres },
      { nom: 'logo', des: 0.12, fn: logo },
      { nom: 'couleurs', des: 0.2, fn: couleurs },
      { nom: 'poussee', des: 0.4, fn: poussee, apart: true },
      { nom: 'section', des: 0.85, fn: remplacement, apart: true }
    ];
    var dernier = '';
    function accident() {
      if (document.hidden || document.querySelector('.modal-backdrop.open')) return;
      var i = mesure();
      var permis = ACCIDENTS.filter(function (a) { return !a.apart && i >= a.des && a.nom !== dernier; });
      // les gros effets reviennent moins souvent que les petits
      var a = permis[Math.floor(Math.random() * permis.length)];
      if (finPoussee) return;                  // la page force déjà : on la laisse finir
      dernier = a.nom;
      a.fn(i);
    }
    // La poussée est le grand moment : elle reste rare. Environ une fois par
    // minute quand elle apparaît, un peu plus souvent vers la fin.
    function pousser(attente) {
      apres(attente, function () {
        var i = mesure(), jouee = false;
        if (i >= 0.4 && !document.hidden && !document.querySelector('.modal-backdrop.open')) jouee = poussee();
        // pas prête (ou la personne fait défiler) : on réessaie bientôt
        pousser(jouee ? (85 - 40 * i) * 1000 * (0.8 + Math.random() * 0.4) : 6000);
      });
    }
    // les sections remplacées ont leur propre horloge : rares, mais certaines
    function relever(attente) {
      apres(attente, function () {
        var ouverte = document.querySelector('.modal-backdrop.open');
        if (mesure() >= 0.85 && !document.hidden && !ouverte) remplacement();
        relever(13000 + Math.random() * 9000);
      });
    }
    function planifier(attente) {
      apres(attente, function () {
        accident();
        var i = mesure();
        planifier((8500 - 5600 * i) * (0.75 + Math.random() * 0.6));
      });
    }

    var surveille = setInterval(doser, 5000);
    doser();
    if (essai) {
      // ?effet=logo (etc.) répète un seul accident, pour le juger
      var seul = ACCIDENTS.filter(function (a) { return a.nom === essai; })[0];
      if (seul) (function repeter(ms) {
        apres(ms, function () { seul.fn(mesure()); repeter((seul.nom === 'poussee' ? 5000 : 3000) * lent); });
      })(seul.nom === 'poussee' || seul.nom === 'section' ? 4000 : 1200);
    } else if (!calme) {
      planifier(1200);
      relever(8000);
      pousser(12000);
    }

    arreterCorruption = function () {
      actif = false;
      window.removeEventListener('scroll', noterDefilement);
      minuteries.forEach(clearTimeout);
      clearInterval(surveille);
      defaire.splice(0).reverse().forEach(function (f) { f(); });
      [voile, trame, porteur].concat(blocs.splice(0)).forEach(function (e) { e.remove(); });
      if (neuf) neuf.remove();
      style.remove();
      arreterCorruption = null;
    };
  }

  // ------------------------------------------------------------- aspiration
  // La forme centrale du nouveau sigle, reprise de v2/ozeil-element.svg.
  var FORME = 'M5339.415,2639.833C5339.415,2639.833 4868.66,3325.152 4681.608,3597.459C4633.474,3667.531 ' +
    '4567.194,3707.098 4497.948,3707.098C4219.282,3707.098 3499.403,3707.098 3499.403,3707.098C3499.403,3707.098 ' +
    '3971.378,3020.003 4157.935,2748.416C4205.605,2679.019 4271.246,2639.833 4339.826,2639.833L5339.415,2639.833Z';

  var enCours = false;
  function aspirer() {
    if (enCours) return;
    enCours = true;
    if (arreterCorruption) arreterCorruption();
    if (mode !== 'apercu') noteVu();

    var prefetch = document.createElement('link');
    prefetch.rel = 'prefetch';
    prefetch.href = NOUVEAU;
    document.head.appendChild(prefetch);

    var parti = false;
    function arriver() {
      if (parti) return;
      parti = true;
      try { sessionStorage.setItem('ozeil-arrivee', '1'); } catch (e) {}
      partir();
    }
    // Un onglet caché met l'animation en pause : personne ne doit rester coincé.
    setTimeout(arriver, DUREE + 1500);

    var toile = document.createElement('canvas');
    toile.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483000;cursor:pointer;';
    toile.setAttribute('aria-hidden', 'true');
    document.documentElement.appendChild(toile);
    toile.addEventListener('click', arriver);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') arriver(); });

    // Mouvement réduit demandé par le visiteur : un simple fondu au noir.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toile.style.background = '#0A0A0B';
      toile.style.opacity = '0';
      toile.style.transition = 'opacity .5s';
      requestAnimationFrame(function () { toile.style.opacity = '1'; });
      setTimeout(arriver, 600);
      return;
    }

    var L = window.innerWidth, H = window.innerHeight;
    var densite = Math.min(window.devicePixelRatio || 1, 2);
    toile.width = L * densite;
    toile.height = H * densite;
    var c = toile.getContext('2d');
    c.scale(densite, densite);

    var cx = L / 2, cy = H / 2;
    var rayon = Math.sqrt(cx * cx + cy * cy);
    var forme = new Path2D(FORME);

    // dessine la forme centrée, "large" pixels de large
    function poser(large, angle, remplir, trait, epaisseur) {
      var k = large / 2416.35;
      c.save();
      c.translate(cx, cy);
      c.rotate(angle);
      c.scale(k, k);
      c.translate(-2509.76, -1410.01);
      c.translate(-400.96, -1542.75);
      c.transform(1.313223, 0, 0, 0.932973, -2892.95917, -8.003053);
      if (remplir) { c.fillStyle = remplir; c.fill(forme); }
      if (trait) { c.strokeStyle = trait; c.lineWidth = epaisseur / k; c.stroke(forme); }
      c.restore();
    }

    var traits = [];
    for (var i = 0; i < 240; i++) {
      traits.push({
        a: Math.random() * Math.PI * 2,
        d: Math.random(),
        v: 0.35 + Math.random() * 0.9,
        e: 0.6 + Math.random() * 2.4
      });
    }

    var page = document.body;
    var ox = window.scrollX + cx, oy = window.scrollY + cy;
    document.documentElement.style.background = '#0A0A0B';
    document.documentElement.style.overflow = 'hidden';
    page.style.transformOrigin = ox + 'px ' + oy + 'px';
    page.style.willChange = 'transform';

    function borne(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

    var debut = null, avant = null;
    function image(t) {
      if (parti) return;
      if (debut === null) debut = avant = t;
      var p = borne((t - debut) / DUREE);
      var pas = Math.min(t - avant, 50) / 1000;
      avant = t;

      // 1. la page tremble, puis part en vrille au centre
      var tremble = p < 0.2 ? p / 0.2 : 0;
      var q = borne((p - 0.16) / 0.6);
      var chute = q * q * q;
      var dx = (Math.random() - 0.5) * 16 * tremble;
      var dy = (Math.random() - 0.5) * 16 * tremble;
      page.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (chute * 540) + 'deg) ' +
        'scale(' + Math.max(0.001, 1 - chute) + ')';
      if (q > 0) {
        page.style.clipPath = 'circle(' + (rayon * 1.15 * (1 - q * 0.45)) + 'px at ' + ox + 'px ' + oy + 'px)';
        page.style.filter = 'blur(' + (chute * 9) + 'px) contrast(' + (1 + q * 0.5) + ') saturate(' + (1 - q) + ')';
      }
      if (p > 0.76) page.style.visibility = 'hidden';

      c.clearRect(0, 0, L, H);

      // 2. des filets de lumière happés vers le centre, de plus en plus vite
      var force = borne(p / 0.3);
      var vitesse = 0.25 + p * p * 3.4;
      c.lineCap = 'round';
      for (var i = 0; i < traits.length; i++) {
        var s = traits[i];
        s.d -= pas * s.v * vitesse;
        if (s.d <= 0.02) { s.d += 1; s.a = Math.random() * Math.PI * 2; }
        s.a += pas * (0.5 + p * 2.2) * (1.1 - s.d);
        var r1 = s.d * rayon * 1.1;
        var r2 = r1 + 8 + vitesse * 46 * s.v;
        c.strokeStyle = 'rgba(237,237,234,' + (force * borne(1.15 - s.d) * 0.85) + ')';
        c.lineWidth = s.e;
        c.beginPath();
        c.moveTo(cx + Math.cos(s.a) * r1, cy + Math.sin(s.a) * r1);
        c.lineTo(cx + Math.cos(s.a - 0.07 * vitesse) * r2, cy + Math.sin(s.a - 0.07 * vitesse) * r2);
        c.stroke();
      }

      // 3. un tunnel de formes du nouveau sigle
      var tunnel = borne((p - 0.2) / 0.25);
      if (tunnel > 0) {
        for (var n = 0; n < 9; n++) {
          var phase = 1 - ((n / 9 + (t - debut) / 1000 * (0.35 + p * 0.55)) % 1);
          poser(rayon * 5 * phase * phase + 4, (1 - phase) * 1.1 * p, null,
                'rgba(237,237,234,' + (tunnel * Math.sin(phase * Math.PI) * 0.55) + ')', 1 + phase * 3);
        }
      }

      // 4. la forme s'ouvre et avale tout : on arrive dans le noir
      var f = borne((p - 0.76) / 0.22);
      if (f > 0) {
        var large = 30 + Math.pow(f, 3) * rayon * 14;
        poser(large, (1 - f) * -0.5, '#0A0A0B', '#EDEDEA', 3);
      }
      if (p > 0.97) { c.fillStyle = '#0A0A0B'; c.fillRect(0, 0, L, H); }

      if (p < 1) requestAnimationFrame(image);
      else arriver();
    }
    requestAnimationFrame(image);
  }

  // Retour arrière depuis le nouveau site : on ne doit pas retrouver une page
  // figée au milieu de l'animation.
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && enCours) location.reload();
  });
})();
