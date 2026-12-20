// Ozeil — passage d'une page à l'autre, et écran de chargement.
//
// La forme centrale du sigle grossit jusqu'à couvrir l'écran, la page change
// derrière, puis la même forme s'ouvre en fenêtre sur la nouvelle page.
//
// À charger dans le <head> de chaque page de /v2/ : en arrivant, le voile doit
// être posé avant que la page ne s'affiche. Sert aussi à l'arrivée depuis
// l'ancien site (transition.js laisse le même drapeau).
//
// Chargement : le sigle en relief. Tour à tour, les deux barres échangent leurs
// places, puis c’est le point central qui tourne.
// Montré à l'ouverture du site, et entre deux pages seulement si la suivante
// tarde. ?chargement=apercu le garde à l'écran (un clic pour sortir).
(function () {
  if (window.top !== window) return;

  var DRAPEAU = 'ozeil-arrivee';
  var FERME = 480, OUVRE = 620;
  var BOUCLE = 2.8;          // secondes pour deux échanges
  var UN_ECHANGE = BOUCLE * 0.44 * 1000;
  var FORME = 'M5339.415,2639.833C5339.415,2639.833 4868.66,3325.152 4681.608,3597.459C4633.474,3667.531 ' +
    '4567.194,3707.098 4497.948,3707.098C4219.282,3707.098 3499.403,3707.098 3499.403,3707.098C3499.403,3707.098 ' +
    '3971.378,3020.003 4157.935,2748.416C4205.605,2679.019 4271.246,2639.833 4339.826,2639.833L5339.415,2639.833Z';

  var calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var voile = null, enRoute = false;

  function poser() {
    var toile = document.createElement('canvas');
    toile.setAttribute('aria-hidden', 'true');
    toile.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:2147483000;';
    var L = window.innerWidth, H = window.innerHeight;
    var densite = Math.min(window.devicePixelRatio || 1, 2);
    toile.width = L * densite;
    toile.height = H * densite;
    var c = toile.getContext('2d');
    c.scale(densite, densite);
    document.documentElement.appendChild(toile);
    var forme = new Path2D(FORME);

    // assez large pour que la forme avale les quatre coins de l'écran
    var maxi = 2.1 * (L + H);

    function tracer(large, angle, action) {
      var k = large / 2416.35;
      c.save();
      c.translate(L / 2, H / 2);
      c.rotate(angle);
      c.scale(k, k);
      c.translate(-2509.76, -1410.01);
      c.translate(-400.96, -1542.75);
      c.transform(1.313223, 0, 0, 0.932973, -2892.95917, -8.003053);
      action(k);
      c.restore();
    }
    function bord(large, angle) {
      tracer(large, angle, function (k) {
        c.strokeStyle = '#EDEDEA';
        c.lineWidth = 3 / k;
        c.stroke(forme);
      });
    }

    return {
      plein: function () {
        c.fillStyle = '#0A0A0B';
        c.fillRect(0, 0, L, H);
      },
      // p de 0 à 1 : la forme noire grossit par-dessus la page
      fermer: function (p) {
        var large = 24 + p * p * p * maxi;
        var angle = (1 - p) * -0.45;
        c.clearRect(0, 0, L, H);
        tracer(large, angle, function () { c.fillStyle = '#0A0A0B'; c.fill(forme); });
        bord(large, angle);
      },
      // p de 0 à 1 : un trou de la même forme s'ouvre dans le noir
      ouvrir: function (p) {
        var large = 24 + Math.pow(p, 2.6) * maxi;
        var angle = (1 - p) * -0.45;
        c.globalCompositeOperation = 'source-over';
        c.fillStyle = '#0A0A0B';
        c.fillRect(0, 0, L, H);
        c.globalCompositeOperation = 'destination-out';
        tracer(large, angle, function () { c.fillStyle = '#000'; c.fill(forme); });
        c.globalCompositeOperation = 'source-over';
        bord(large, angle);
      },
      oter: function () { toile.remove(); }
    };
  }

  function animer(duree, image, fin) {
    var debut = null, fini = false;
    function terminer() {
      if (fini) return;
      fini = true;
      fin();
    }
    function pas(t) {
      if (fini) return;
      if (debut === null) debut = t;
      var p = Math.min(1, (t - debut) / duree);
      image(p);
      if (p < 1) requestAnimationFrame(pas);
      else terminer();
    }
    requestAnimationFrame(pas);
    // un onglet caché met l'animation en pause : personne ne doit rester bloqué
    setTimeout(terminer, duree + 700);
  }

  // ---------- arrivée : le voile d'abord, on l'ouvre quand la page est prête ----------
  function ouvrir() {
    var v = voile;
    if (!v) return;
    window.ozeilVoile = false;
    document.dispatchEvent(new Event('ozeil:ouvert'));
    animer(OUVRE, v.ouvrir, function () {
      v.oter();
      if (voile === v) voile = null;
    });
  }

  // ---------- le sigle qui échange ses barres ----------
  var BARRE = 'M1923.64,3353.986L1159.079,3353.986C1159.079,3353.986 2244.513,2269.367 2660.273,1853.919' +
    'C2762.246,1752.024 2901.536,1694.642 3046.908,1694.642L5371.182,1694.642L4883.571,2182.253L3252.836,2182.253' +
    'C3146.02,2182.253 3043.726,2224.659 2969.14,2299.86C2674.512,2596.919 1923.64,3353.986 1923.64,3353.986Z';

  function relief(trace, matrice) {
    var couches = '';
    // des copies empilées en profondeur : les côtés d'abord, la face ensuite
    for (var k = 13; k >= 0; k--) {
      var teinte = k === 0 ? '#EDEDEA' : 'hsl(240 3% ' + (58 - k * 2.6) + '%)';
      couches += '<svg viewBox="0 0 5020.47 2820.02" style="transform:translateZ(' + (-k * 1.7) + 'px)">' +
        '<g transform="translate(-400.96 -1542.75)"><path transform="' + matrice + '" d="' + trace +
        '" fill="' + teinte + '"/></g></svg>';
    }
    return couches;
  }

  function chargeur(fige) {
    var style = document.createElement('style');
    style.textContent =
      '.ozl{position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;background:#0A0A0B;' +
        'perspective:900px;transition:opacity .25s;}' +
      '.ozl.sort{opacity:0;}' +
      '.ozl-incline{position:relative;width:min(56vw,300px);aspect-ratio:5020.47/2820.02;transform-style:preserve-3d;' +
        'animation:ozlBalance 4.4s ease-in-out infinite alternate;}' +
      '.ozl-piece,.ozl-ecart{position:absolute;inset:0;transform-style:preserve-3d;}' +
      '.ozl-piece svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;}' +
      '.ozl-haut,.ozl-bas{animation:ozlTour ' + BOUCLE + 's infinite;}' +
      '.ozl-point{animation:ozlPoint ' + BOUCLE + 's infinite,ozlAvance ' + BOUCLE + 's infinite;}' +
      '.ozl-haut .ozl-ecart{animation:ozlEcartHaut ' + BOUCLE + 's infinite;}' +
      '.ozl-bas .ozl-ecart{animation:ozlEcartBas ' + BOUCLE + 's infinite;}' +
      '@keyframes ozlBalance{from{transform:rotateX(20deg) rotateY(-28deg)}to{transform:rotateX(12deg) rotateY(-12deg)}}' +
      tour() + ecart('ozlEcartHaut', -12, -52, 75) + ecart('ozlEcartBas', 12, 52, -75);
    document.documentElement.appendChild(style);

    var el = document.createElement('div');
    el.className = 'ozl';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-label', /^en/.test(document.documentElement.lang) ? 'Loading' : 'Chargement');
    var rang = 0;
    try {
      rang = Number(localStorage.getItem('ozeil-chargement')) || 0;
      localStorage.setItem('ozeil-chargement', (rang + 1) % 2);
    } catch (e) {}
    if (rang) style.textContent += '.ozl div{animation-delay:-' + (BOUCLE / 2) + 's!important;}';

    el.innerHTML = '<div class="ozl-incline">' +
      '<div class="ozl-piece ozl-point">' + relief(FORME, 'matrix(1.313223,0,0,.932973,-2892.95917,-8.003053)') + '</div>' +
      '<div class="ozl-piece ozl-haut"><div class="ozl-ecart">' + relief(BARRE, 'matrix(1.095207,0,0,1.113619,-868.475429,-344.440076)') + '</div></div>' +
      '<div class="ozl-piece ozl-bas"><div class="ozl-ecart">' + relief(BARRE, 'matrix(-1.095207,0,0,-1.113619,6690.855475,6249.951887)') + '</div></div>' +
      '</div>';
    document.documentElement.appendChild(el);
    return {
      el: el,
      oter: function (fin) {
        el.classList.add('sort');
        setTimeout(function () { el.remove(); style.remove(); fin(); }, 260);
      }
    };
  }

  // Une boucle en deux temps. D’abord les barres font un demi-tour autour du
  // centre, en s’écartant du reste, et se posent à la place l’une de l’autre.
  // Ensuite elles ne bougent plus et c’est le point central qui tourne.
  // Le sigle est le même après un demi-tour : la boucle reprend sans saut.
  function tour() {
    return '@keyframes ozlTour{' +
      '0%,8%{transform:rotateZ(0deg);animation-timing-function:cubic-bezier(.5,0,.5,1)}' +
      '42%,100%{transform:rotateZ(180deg)}}' +
      // Le point tourne d’un seul trait : une seule étape pour la rotation. Il
      // s’avance en même temps pour passer devant les barres, avec sa propre
      // animation pour ne pas couper le mouvement en deux.
      '@keyframes ozlPoint{' +
      '0%,56%{rotate:0deg;animation-timing-function:cubic-bezier(.45,0,.55,1)}' +
      '94%,100%{rotate:180deg}}' +
      '@keyframes ozlAvance{' +
      '0%,56%{translate:0 0 0px;animation-timing-function:ease-in-out}' +
      '75%{translate:0 0 55px;animation-timing-function:ease-in-out}' +
      '94%,100%{translate:0 0 0px}}';
  }
  // x, y en % du sigle, dans le repère de la barre : toujours vers l’extérieur
  function ecart(nom, x, y, z) {
    var loin = '{transform:translate3d(' + x + '%,' + y + '%,' + z + 'px);animation-timing-function:ease-in-out}';
    var pose = '{transform:translate3d(0,0,0);animation-timing-function:ease-in-out}';
    return '@keyframes ' + nom + '{0%,6%' + pose + '19%,31%' + loin + '44%,100%' + pose + '}';
  }

  // prête = page chargée, produits affichés, images visibles arrivées
  function pretes() {
    if (document.readyState !== 'complete') return false;
    if (document.getElementById('grille') && !document.querySelector('#grille [data-id]')) return false;
    return [].every.call(document.images, function (img) {
      var r = img.getBoundingClientRect();
      return img.complete || !r.width || r.top > window.innerHeight || r.bottom < 0;
    });
  }

  var arrive = false;
  try {
    arrive = sessionStorage.getItem(DRAPEAU) === '1';
    sessionStorage.removeItem(DRAPEAU);
  } catch (e) {}

  var apercu = /[?&]chargement=apercu/.test(location.search);

  // <html data-intro> : la page a sa propre intro (The Switch). On ne met pas un
  // chargement devant ; a l'arrivee, la forme s'ouvre tout de suite dessus.
  var intro = document.documentElement.hasAttribute('data-intro');

  if (!calme && (!intro || arrive || apercu)) {
    voile = poser();
    voile.plein();
    window.ozeilVoile = true;
    var debut = Date.now(), montre = null, depuis = 0;
    var montrer = function () {
      montre = chargeur();
      depuis = Date.now();
    };
    // à l'ouverture du site : tout de suite. Entre deux pages : seulement si ça tarde.
    if (!arrive || apercu) montrer();
    var decouvrir = function () {
      if (montre) montre.oter(ouvrir);
      else ouvrir();
    };
    if (apercu) {
      montre.el.addEventListener('click', decouvrir);
    } else {
      (function attendre() {
        var trop = Date.now() - debut > 7000;          // jamais plus de 7 s
        var assez = !montre || Date.now() - depuis > UN_ECHANGE;  // au moins un échange
        var prete = intro ? document.readyState !== 'loading' : pretes();
        if ((prete || trop) && assez) return decouvrir();
        if (!montre && !intro && Date.now() - debut > 350) montrer();
        setTimeout(attendre, 80);
      })();
    }
  }

  // ---------- départ : on couvre, puis on change de page ----------
  document.addEventListener('click', function (e) {
    if (calme || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    // un saut vers une section de la même page reste un simple défilement
    if (url.pathname === location.pathname && url.search === location.search) return;

    e.preventDefault();
    if (enRoute) return;
    enRoute = true;
    if (voile) voile.oter();
    voile = poser();
    animer(FERME, voile.fermer, function () {
      voile.plein();
      // les anciennes pages ne savent pas rouvrir le voile : pas de drapeau
      if (url.pathname.indexOf('/v2') === 0) {
        try { sessionStorage.setItem(DRAPEAU, '1'); } catch (err) {}
      }
      location.assign(url.href);
    });
  });

  // retour arrière : la page est ressortie du cache avec son voile, on l'ouvre
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    enRoute = false;
    if (voile) ouvrir();
  });
})();
