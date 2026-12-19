// Ozeil — passage d'une page à l'autre.
//
// La forme centrale du sigle grossit jusqu'à couvrir l'écran, la page change
// derrière, puis la même forme s'ouvre en fenêtre sur la nouvelle page.
//
// À charger dans le <head> de chaque page de /v2/ : en arrivant, le voile doit
// être posé avant que la page ne s'affiche. Sert aussi à l'arrivée depuis
// l'ancien site (transition.js laisse le même drapeau).
(function () {
  var DRAPEAU = 'ozeil-arrivee';
  var FERME = 480, OUVRE = 620;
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
    animer(OUVRE, v.ouvrir, function () {
      v.oter();
      if (voile === v) voile = null;
    });
  }

  var arrive = false;
  try {
    arrive = sessionStorage.getItem(DRAPEAU) === '1';
    sessionStorage.removeItem(DRAPEAU);
  } catch (e) {}

  if (arrive && !calme) {
    voile = poser();
    voile.plein();
    // le temps que la page se mette en place derrière
    var go = function () { setTimeout(ouvrir, 160); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go);
    else go();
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
