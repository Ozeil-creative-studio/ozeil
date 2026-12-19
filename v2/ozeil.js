/* ===========================================================
   Ozeil — script commun de /v2/
   Le sigle n'existe qu'ici : aucune page ne recopie ses traces.
   Genere depuis ozeil-logo.svg et ozeil-sigle.svg — ne pas editer a la main.
   =========================================================== */
(function () {
  'use strict';

  // ---------- 1. le sigle, injecte une seule fois ----------
  var SPRITE =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
      '<symbol id="oz-lock" viewBox="0 0 17055.53 2989.22" fill="currentColor" style="fill-rule:evenodd">' +
        "<g transform=\"translate(-400.96 -1458.14)\">\n<g transform=\"matrix(1.095207,-0,0,1.113619,-868.475429,-344.440076)\"><path d=\"M1923.64,3353.986L1159.079,3353.986C1159.079,3353.986 2244.513,2269.367 2660.273,1853.919C2762.246,1752.024 2901.536,1694.642 3046.908,1694.642L5371.182,1694.642L4883.571,2182.253L3252.836,2182.253C3146.02,2182.253 3043.726,2224.659 2969.14,2299.86C2674.512,2596.919 1923.64,3353.986 1923.64,3353.986Z\"/></g>\n  <g transform=\"matrix(-1.095207,0,0,-1.113619,6690.855475,6249.951887)\"><path d=\"M1923.64,3353.986L1159.079,3353.986C1159.079,3353.986 2244.513,2269.367 2660.273,1853.919C2762.246,1752.024 2901.536,1694.642 3046.908,1694.642L5371.182,1694.642L4883.571,2182.253L3252.836,2182.253C3146.02,2182.253 3043.726,2224.659 2969.14,2299.86C2674.512,2596.919 1923.64,3353.986 1923.64,3353.986Z\"/></g>\n  <g transform=\"matrix(1.313223,-0,0,0.932973,-2892.95917,-8.003053)\"><path d=\"M5339.415,2639.833C5339.415,2639.833 4868.66,3325.152 4681.608,3597.459C4633.474,3667.531 4567.194,3707.098 4497.948,3707.098C4219.282,3707.098 3499.403,3707.098 3499.403,3707.098C3499.403,3707.098 3971.378,3020.003 4157.935,2748.416C4205.605,2679.019 4271.246,2639.833 4339.826,2639.833L5339.415,2639.833Z\"/></g>\n</g>\n<g transform=\"translate(5358.87 0) scale(8.441293)\">\n<g transform=\"matrix(1,0,0,1,-995.908376,-543.058085)\">\n        <g transform=\"matrix(1,0,0,1,34.603079,-0.138737)\">\n            <path d=\"M1033.384,573.718C1037.356,555.883 1053.179,543.197 1071.451,543.197L1321.514,543.197C1321.514,543.197 1269.841,780.543 1251.102,866.612C1247.2,884.535 1231.337,897.316 1212.994,897.316C1139.256,897.316 961.305,897.316 961.305,897.316C961.305,897.316 1014.247,659.634 1033.384,573.718ZM1094.477,639.73C1096.58,629.461 1105.615,622.088 1116.097,622.088C1151.056,622.088 1224.716,622.088 1224.716,622.088C1224.716,622.088 1196.392,752.187 1185.978,800.019C1183.77,810.16 1174.794,817.392 1164.415,817.392C1130.102,817.392 1058.103,817.392 1058.103,817.392C1058.103,817.392 1084.64,687.778 1094.477,639.73Z\"/>\n        </g>\n        <g transform=\"matrix(1.233315,0,0,1.233315,65.114017,-362.91114)\">\n            <path d=\"M1018.017,1020.872L1026.464,979.084L1189.614,798.596L1071.808,798.596C1071.808,798.596 1076.167,777.675 1079.9,759.754C1082.955,745.09 1095.879,734.581 1110.858,734.581L1312.755,734.581L1303.864,778.147L1142.492,956.856L1268.3,956.856C1268.3,956.856 1263.941,977.777 1260.208,995.699C1257.153,1010.363 1244.229,1020.872 1229.25,1020.872L1018.017,1020.872Z\" style=\"fill-rule:nonzero;\"/>\n        </g>\n        <g transform=\"matrix(1.233315,0,0,1.233315,65.114017,-362.91114)\">\n            <path d=\"M1284.304,1020.872C1284.304,1020.872 1324.723,829.474 1339.464,759.669C1342.553,745.045 1355.458,734.581 1370.404,734.581L1561.704,734.581L1548.367,798.596L1415.002,798.596L1404.777,845.274L1521.694,845.274L1507.913,910.178L1390.996,910.178L1381.216,956.856L1514.581,956.856C1514.581,956.856 1510.223,977.777 1506.489,995.699C1503.434,1010.363 1490.51,1020.872 1475.531,1020.872C1418.079,1020.872 1284.304,1020.872 1284.304,1020.872Z\" style=\"fill-rule:nonzero;\"/>\n        </g>\n        <g transform=\"matrix(1.233315,0,0,1.233315,65.114017,-362.91114)\">\n            <path d=\"M1528.362,1020.872C1528.362,1020.872 1568.782,829.474 1583.523,759.669C1586.611,745.045 1599.517,734.581 1614.463,734.581L1672.397,734.581C1672.397,734.581 1631.978,925.978 1617.236,995.783C1614.148,1010.407 1601.242,1020.872 1586.296,1020.872L1528.362,1020.872Z\" style=\"fill-rule:nonzero;\"/>\n        </g>\n        <g transform=\"matrix(1.233315,0,0,1.233315,65.114017,-362.91114)\">\n            <path d=\"M1652.392,1020.872C1652.392,1020.872 1692.811,829.474 1707.553,759.669C1710.641,745.045 1723.546,734.581 1738.493,734.581L1796.427,734.581L1749.304,956.856L1878.224,956.856C1878.224,956.856 1873.866,977.777 1870.132,995.699C1867.077,1010.363 1854.153,1020.872 1839.174,1020.872C1782.613,1020.872 1652.392,1020.872 1652.392,1020.872Z\" style=\"fill-rule:nonzero;\"/>\n        </g>\n    </g>\n</g>" +
      '</symbol>' +
      '<symbol id="oz-sigle" viewBox="0 0 5020.47 2820.02" fill="currentColor" style="fill-rule:evenodd">' +
        "<g transform=\"translate(-400.96 -1542.75)\">\n<g transform=\"matrix(1.095207,-0,0,1.113619,-868.475429,-344.440076)\"><path d=\"M1923.64,3353.986L1159.079,3353.986C1159.079,3353.986 2244.513,2269.367 2660.273,1853.919C2762.246,1752.024 2901.536,1694.642 3046.908,1694.642L5371.182,1694.642L4883.571,2182.253L3252.836,2182.253C3146.02,2182.253 3043.726,2224.659 2969.14,2299.86C2674.512,2596.919 1923.64,3353.986 1923.64,3353.986Z\"/></g>\n  <g transform=\"matrix(-1.095207,0,0,-1.113619,6690.855475,6249.951887)\"><path d=\"M1923.64,3353.986L1159.079,3353.986C1159.079,3353.986 2244.513,2269.367 2660.273,1853.919C2762.246,1752.024 2901.536,1694.642 3046.908,1694.642L5371.182,1694.642L4883.571,2182.253L3252.836,2182.253C3146.02,2182.253 3043.726,2224.659 2969.14,2299.86C2674.512,2596.919 1923.64,3353.986 1923.64,3353.986Z\"/></g>\n  <g transform=\"matrix(1.313223,-0,0,0.932973,-2892.95917,-8.003053)\"><path d=\"M5339.415,2639.833C5339.415,2639.833 4868.66,3325.152 4681.608,3597.459C4633.474,3667.531 4567.194,3707.098 4497.948,3707.098C4219.282,3707.098 3499.403,3707.098 3499.403,3707.098C3499.403,3707.098 3971.378,3020.003 4157.935,2748.416C4205.605,2679.019 4271.246,2639.833 4339.826,2639.833L5339.415,2639.833Z\"/></g>\n</g>" +
      '</symbol>' +
    '</defs></svg>';

  function poseSprite() {
    if (document.getElementById('oz-lock')) return;
    var d = document.createElement('div');
    d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = SPRITE;
    document.body.insertBefore(d, document.body.firstChild);
  }

  // ---------- 2. navigation et pied de page ----------
  // Deux entrees, pas plus. The Switch, Projet Laura et la marque vivent dans le pied de page.
  var LIENS = [
    { t: 'Accueil', h: '/v2/' },
    { t: 'Boutique', h: '/v2/boutique' }
  ];
  function lien(l) { return '<a href="' + l.h + '">' + l.t + '</a>'; }

  function poseNav() {
    var n = document.querySelector('[data-oz-nav]');
    if (!n) return;
    n.className = 'nav';
    n.innerHTML =
      '<div class="in">' +
        '<ul>' + LIENS.map(function (l) { return '<li>' + lien(l) + '</li>'; }).join('') +
           '<span class="glisseur" aria-hidden="true"></span></ul>' +
        '<a class="marque" href="/v2/" aria-label="Ozeil, accueil">' +
          '<svg class="lock"><use href="#oz-lock"/></svg>' +
          '<svg class="sigle"><use href="#oz-sigle"/></svg>' +
        '</a>' +
        '<div class="fin">' +
          '<span>Panier (0)</span>' +
          '<button class="burger" type="button" aria-expanded="false" aria-controls="oz-volet" ' +
            'aria-label="Menu"><span></span></button>' +
        '</div>' +
      '</div>';

    // ---- le reperage glissant ----
    // Un parallelogramme penche a 12 degres suit le lien survole et revient
    // se poser sur la page courante. C'est la barre qui reagit, pas un clic cache.
    var ul = n.querySelector('ul');
    var glisseur = ul.querySelector('.glisseur');
    var ici = ul.querySelector('a[href="' + location.pathname.replace(/index\.html$/, '') + '"]')
           || ul.querySelector('a[href="' + location.pathname + '"]');
    if (ici) ici.classList.add('ici');

    function pose(a, doux) {
      [].forEach.call(ul.querySelectorAll('a'), function (x) { x.classList.toggle('vise', x === a); });
      if (!a) { glisseur.style.opacity = '0'; return; }
      var r = a.getBoundingClientRect(), ru = ul.getBoundingClientRect();
      glisseur.style.transition = doux ? '' : 'none';
      glisseur.style.opacity = '1';
      glisseur.style.width = r.width + 'px';
      glisseur.style.transform = 'translateX(' + (r.left - ru.left) + 'px) skewX(-12deg)';
      if (!doux) requestAnimationFrame(function () { glisseur.style.transition = ''; });
    }
    pose(ici, false);
    ul.addEventListener('pointerover', function (e) {
      var a = e.target.closest('a'); if (a) pose(a, true);
    });
    ul.addEventListener('pointerleave', function () { pose(ici, true); });
    window.addEventListener('resize', function () { pose(ici, false); });

    // ---- la barre se retracte dans le sigle au defilement ----
    var reduite = false;
    function auDefilement() {
      var doit = window.scrollY > 40;
      if (doit === reduite) return;
      reduite = doit;
      n.classList.toggle('reduite', doit);
    }
    window.addEventListener('scroll', auDefilement, { passive: true });
    auDefilement();

    // La largeur de la barre s'anime : tant qu'elle bouge, les liens n'ont pas
    // leur place definitive. On repose le repere a chaque trame de la transition,
    // sinon il atterrit a cote.
    var suivi = null;
    function suisLaLargeur() {
      cancelAnimationFrame(suivi);
      var fin = performance.now() + 700;
      (function trame() {
        pose(ul.querySelector('a.vise') || ici, false);
        if (performance.now() < fin) suivi = requestAnimationFrame(trame);
      })();
    }
    // ---- halo d'ouverture et fermeture retardee ----
    // La zone sensible deborde la barre, pour ne pas la refermer des que le
    // curseur frole le bord. Et on attend avant de refermer, pour qu'un
    // passage rapide de la souris ne la fasse pas disparaitre.
    var MARGE = 26;      // debordement de la zone sensible, en pixels
    var DELAI = 500;     // attente avant refermeture, en millisecondes
    var fermeture = null, enAttente = false;

    function dansLeHalo(x, y) {
      var r = n.getBoundingClientRect();
      return x >= r.left - MARGE && x <= r.right + MARGE &&
             y >= r.top - MARGE && y <= r.bottom + MARGE;
    }
    function ouvre() {
      clearTimeout(fermeture);
      if (n.classList.contains('ouverte')) return;
      n.classList.add('ouverte');
      suisLaLargeur();
    }
    function fermePlusTard() {
      if (!n.classList.contains('ouverte')) return;
      clearTimeout(fermeture);
      fermeture = setTimeout(function () {
        n.classList.remove('ouverte');
        suisLaLargeur();
      }, DELAI);
    }
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;          // pas de survol au doigt
      if (enAttente) return;
      enAttente = true;
      var x = e.clientX, y = e.clientY;
      requestAnimationFrame(function () {             // une mesure par trame, pas par pixel
        enAttente = false;
        if (!n.classList.contains('reduite')) return;
        if (dansLeHalo(x, y)) ouvre(); else fermePlusTard();
      });
    }, { passive: true });
    // au clavier : la barre reste ouverte tant qu'un lien a le focus
    n.addEventListener('focusin', ouvre);
    n.addEventListener('focusout', fermePlusTard);
    window.addEventListener('scroll', function () {
      if (Math.abs(window.scrollY - 40) < 120) suisLaLargeur();
    }, { passive: true });

    // le volet du telephone, construit a partir des memes liens
    var volet = document.createElement('div');
    volet.className = 'volet';
    volet.id = 'oz-volet';
    volet.innerHTML =
      LIENS.map(function (l) { return lien(l); }).join('') +
      '<div class="pied-volet">' +
        '<a href="https://www.instagram.com/ozeil_officiel/" target="_blank" rel="noopener">Instagram</a>' +
        '<a href="https://www.tiktok.com/@ozeil_officiel" target="_blank" rel="noopener">TikTok</a>' +
        '<a href="mailto:ozeil.proff@gmail.com">ozeil.proff@gmail.com</a>' +
      '</div>';
    n.insertAdjacentElement('afterend', volet);

    var bouton = n.querySelector('.burger');
    function bascule(ouvrir) {
      bouton.setAttribute('aria-expanded', String(ouvrir));
      volet.classList.toggle('ouvert', ouvrir);
      document.body.classList.toggle('volet-ouvert', ouvrir);
    }
    bouton.addEventListener('click', function () {
      bascule(bouton.getAttribute('aria-expanded') !== 'true');
    });
    volet.addEventListener('click', function (e) { if (e.target.closest('a')) bascule(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') bascule(false);
    });
    // on repasse en grand ecran : le volet ne doit pas rester bloque
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) bascule(false);
    });
  }

  function posePied() {
    var p = document.querySelector('[data-oz-pied]');
    if (!p) return;
    p.className = 'pied';
    p.innerHTML =
      '<div class="wrap">' +
        '<svg class="lock"><use href="#oz-lock"/></svg>' +
        '<div class="cols">' +
          '<div><p class="corps">Imprimé à la demande à Montréal.<br>Chaque design est dessiné en interne, ' +
            'puis produit seulement lorsqu\'il est commandé.</p></div>' +
          '<div><h4>Naviguer</h4><ul>' +
            '<li><a href="/v2/boutique">Boutique</a></li>' +
            '<li><a href="/the-switch">The Switch</a></li>' +
            '<li><a href="/projet-laura">Projet Laura</a></li>' +
            '<li><a href="/v2/#la-marque">À propos</a></li>' +
          '</ul></div>' +
          '<div><h4>Suivre</h4><ul>' +
            '<li><a href="https://www.instagram.com/ozeil_officiel/" target="_blank" rel="noopener">Instagram</a></li>' +
            '<li><a href="https://www.tiktok.com/@ozeil_officiel" target="_blank" rel="noopener">TikTok</a></li>' +
            '<li><a href="mailto:ozeil.proff@gmail.com">ozeil.proff@gmail.com</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="bas"><span>© ' + new Date().getFullYear() + ' Ozeil — Montréal, Québec</span>' +
          '<span><a href="/politique-de-confidentialite">Confidentialité</a></span></div>' +
      '</div>';
  }

  // ---------- 3. apparition au defilement ----------
  function poseMontee() {
    var cibles = document.querySelectorAll('.monte');
    if (!cibles.length) return;
    if (!('IntersectionObserver' in window)) {
      cibles.forEach(function (e) { e.classList.add('vu'); });
      return;
    }
    var io = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: .08 });
    cibles.forEach(function (e) { io.observe(e); });
  }

  // ---------- 4. aides ----------
  var oz = window.ozeil = window.ozeil || {};

  oz.prix = function (n) {
    return Number(n).toFixed(2).replace('.', ',') + ' $';
  };

  oz.CATEGORIES = {
    hoodie: 'Hoodie', tshirt: 'T-shirt', manche_longue: 'Manche longue',
    camisole: 'Camisole', maillot: 'Maillot', accessoire: 'Accessoire'
  };

  // Les produits a 0 $ ne sont pas en vente (ex. le hoodie de The Switch).
  oz.enVente = function (p) { return Number(p.price) > 0; };

  oz.produits = async function () {
    var sb = window.ozeilSupabase;
    if (!sb) return { erreur: 'Supabase non configuré', liste: [] };
    var r = await sb.from('products').select('*').order('created_at', { ascending: false });
    if (r.error) return { erreur: r.error.message, liste: [] };
    return { erreur: null, liste: r.data || [] };
  };

  // ---------- demarrage ----------
  function demarre() { poseSprite(); poseNav(); posePied(); poseMontee(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre);
  else demarre();
  oz.poseMontee = poseMontee;
})();
