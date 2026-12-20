/* ===========================================================
   Ozeil — script commun de /v2/
   Le sigle n'existe qu'ici : aucune page ne recopie ses traces.
   Genere depuis ozeil-logo.svg et ozeil-sigle.svg — ne pas editer a la main.
   =========================================================== */
(function () {
  'use strict';

  // la langue vient de <html lang> : /v2/ en francais, /v2/en/ en anglais
  var EN = /^en/i.test(document.documentElement.lang);
  var RACINE = EN ? '/v2/en/' : '/v2/';
  function dit(fr, en) { return EN ? en : fr; }
  // la meme page dans l'autre langue
  function autreLangue() {
    var p = location.pathname;
    p = EN ? p.replace(/^\/v2\/en(\/|$)/, '/v2/') : p.replace(/^\/v2(\/|$)/, '/v2/en/');
    return p + location.search + location.hash;
  }
  function lienLangue() {
    return '<a href="' + autreLangue() + '" hreflang="' + dit('en', 'fr') + '" lang="' + dit('en', 'fr') + '">' +
      dit('English', 'Français') + '</a>';
  }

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

  // le choix de la langue dans le menu : les deux visibles, l'actuelle remplie
  function selecteurLangue() {
    function choix(code, nom, actif) {
      return actif
        ? '<span class="actif" lang="' + code + '" aria-current="true"><b>' + nom + '</b></span>'
        : '<a href="' + autreLangue() + '" lang="' + code + '" hreflang="' + code + '"><b>' + nom + '</b></a>';
    }
    return '<div class="menu-langue" role="group" aria-label="' + dit('Langue', 'Language') + '">' +
      '<p>' + dit('Langue', 'Language') + '</p>' +
      '<div>' + choix('fr', 'Français', !EN) + choix('en', 'English', EN) + '</div>' +
    '</div>';
  }

  // ---------- 2. l'onglet lateral et son menu ----------
  var LIENS = [
    { t: dit('Accueil', 'Home'), h: RACINE },
    { t: dit('Boutique', 'Shop'), h: RACINE + 'boutique' }
  ];

  function poseNav() {
    var hote = document.querySelector('[data-oz-nav]');
    if (!hote) return;

    hote.className = 'rail';
    hote.innerHTML =
      '<button class="onglet" type="button" aria-expanded="false" aria-controls="oz-menu" aria-label="' + dit('Ouvrir le menu', 'Open menu') + '">' +
        '<span class="onglet-fond"></span>' +
        '<svg class="onglet-sigle"><use href="#oz-sigle"/></svg>' +
        '<span class="onglet-croix"><i></i><i></i></span>' +
      '</button>';

    var menu = document.createElement('div');
    menu.className = 'menu';
    menu.id = 'oz-menu';
    menu.innerHTML =
      '<div class="menu-voile"></div>' +
      '<div class="menu-panneau">' +
        '<div class="menu-trait"></div>' +
        '<nav class="menu-liens">' +
          LIENS.map(function (l, i) {
            return '<a href="' + l.h + '" style="--i:' + i + '">' +
                     '<i>' + String(i + 1).padStart(2, '0') + '</i>' +
                     '<span>' + l.t + '</span>' +
                   '</a>';
          }).join('') +
        '</nav>' +
        '<div class="menu-bas">' +
          selecteurLangue() +
          '<a href="https://www.instagram.com/ozeil_officiel/" target="_blank" rel="noopener">Instagram</a>' +
          '<a href="https://www.tiktok.com/@ozeil_officiel" target="_blank" rel="noopener">TikTok</a>' +
          '<a href="mailto:ozeil.proff@gmail.com">ozeil.proff@gmail.com</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(menu);

    var bouton = hote.querySelector('.onglet');
    var ouvert = false;

    function bascule(v) {
      ouvert = v;
      bouton.setAttribute('aria-expanded', String(v));
      bouton.setAttribute('aria-label', v ? dit('Fermer le menu', 'Close menu') : dit('Ouvrir le menu', 'Open menu'));
      document.body.classList.toggle('menu-ouvert', v);
      menu.classList.toggle('ouvert', v);
      if (v) {
        var premier = menu.querySelector('.menu-liens a');
        if (premier) setTimeout(function () { premier.focus(); }, 380);
      } else {
        bouton.focus();
      }
    }

    bouton.addEventListener('click', function () { bascule(!ouvert); });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a') || e.target.closest('.menu-voile')) bascule(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ouvert) bascule(false);
    });

    // la page courante est marquee
    var ici = menu.querySelector('a[href="' + location.pathname.replace(/index\.html$/, '') + '"]')
           || menu.querySelector('a[href="' + location.pathname + '"]');
    if (ici) ici.classList.add('ici');
  }

  // ---------- 3. pied de page ----------
  function posePied() {
    var p = document.querySelector('[data-oz-pied]');
    if (!p) return;
    p.className = 'pied';
    var x = ' target="_blank" rel="noopener"';
    p.innerHTML =
      '<div class="wrap">' +
        '<svg class="lock"><use href="#oz-lock"/></svg>' +
        '<div class="cols">' +
          '<div><p class="corps">' + dit(
            'Imprimé à la demande.<br>Chaque design est dessiné en interne, puis produit seulement lorsqu\'il est commandé.',
            'Printed on demand.<br>Every design is drawn in-house, then made only when someone orders it.') + '</p></div>' +
          '<div><h4>' + dit('Naviguer', 'Explore') + '</h4><ul>' +
            '<li><a href="' + RACINE + '">' + dit('Accueil', 'Home') + '</a></li>' +
            '<li><a href="' + RACINE + 'boutique">' + dit('Boutique', 'Shop') + '</a></li>' +
            '<li><a href="' + RACINE + 'the-switch">The Switch</a></li>' +
            '<li><a href="' + RACINE + 'projet-laura">Projet Laura</a></li>' +
            '<li><a href="' + RACINE + '#la-marque">' + dit('À propos', 'About') + '</a></li>' +
          '</ul></div>' +
          '<div><h4>' + dit('Suivre', 'Follow') + '</h4><ul>' +
            '<li><a href="https://www.instagram.com/ozeil_officiel/"' + x + '>Instagram</a></li>' +
            '<li><a href="https://www.tiktok.com/@ozeil_officiel"' + x + '>TikTok</a></li>' +
            '<li><a href="mailto:ozeil.proff@gmail.com">ozeil.proff@gmail.com</a></li>' +
          '</ul></div>' +
        '</div>' +
        '<div class="bas"><span>© ' + new Date().getFullYear() + ' Ozeil — Québec, Canada</span>' +
          '<span>' + lienLangue() + ' · <a href="' + dit('/politique-de-confidentialite', '/en/privacy-policy') + '">' +
          dit('Confidentialité', 'Privacy') + '</a></span></div>' +
      '</div>';
  }

  // ---------- 4. apparition au defilement ----------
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

  // ---------- 5. aides ----------
  var oz = window.ozeil = window.ozeil || {};

  oz.prix = function (n) {
    return EN ? '$' + Number(n).toFixed(2) : Number(n).toFixed(2).replace('.', ',') + ' $';
  };

  // Les textes de la base : en anglais, la version _en quand elle est remplie.
  oz.local = function (objet) {
    if (!EN || !objet) return objet;
    var o = Object.assign({}, objet);
    if (o.title_en) o.title = o.title_en;
    if (o.description_en) o.description = o.description_en;
    if (o.variants) o.variants = o.variants.map(function (v) {
      return v.label_en ? Object.assign({}, v, { label: v.label_en }) : v;
    });
    return o;
  };

  // ---------- rotation mensuelle ----------
  // Le site se renouvelle tout seul : une graine tiree du mois courant fait
  // tourner les listes. Elle est la meme pour tout le monde, change le 1er du
  // mois, et ne demande ni reglage ni stockage.
  oz.graineDuMois = function () {
    var d = new Date();
    return d.getFullYear() * 12 + d.getMonth();
  };

  // Melange une liste au hasard, mais toujours le meme hasard pendant un mois :
  // la page ne se reorganise pas a chaque rechargement, et tout le monde voit
  // la meme chose. Le tirage repart de zero le 1er du mois suivant.
  oz.melange = function (liste, decalage) {
    var graine = (oz.graineDuMois() + (decalage || 0) * 7919) >>> 0;
    function suivant() {                       // generateur mulberry32
      graine = graine + 0x6D2B79F5 >>> 0;
      var t = Math.imul(graine ^ graine >>> 15, 1 | graine);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    var a = liste.slice();
    for (var i = a.length - 1; i > 0; i--) {   // battage de Fisher-Yates
      var k = Math.floor(suivant() * (i + 1));
      var tmp = a[i]; a[i] = a[k]; a[k] = tmp;
    }
    return a;
  };

  // Decale une liste d'un cran par mois, sans toucher a l'originale.
  oz.tourne = function (liste, decalage) {
    if (!liste.length) return liste.slice();
    var n = ((oz.graineDuMois() + (decalage || 0)) % liste.length + liste.length) % liste.length;
    return liste.slice(n).concat(liste.slice(0, n));
  };

  // Replie un texte sur n lignes et n'affiche le bouton que s'il deborde
  // vraiment. A rappeler a chaque changement de texte.
  // -webkit-line-clamp exige display:-webkit-box, et un enfant de conteneur
  // flex se fait "blockifier" : le decoupage tombait et le texte disparaissait.
  // On borne donc la hauteur, mesuree depuis l'interligne reel de l'element.
  oz.replier = function (texte, bouton, lignes) {
    var n = lignes || 6;
    texte.style.maxHeight = '';
    texte.classList.remove('replie');
    bouton.textContent = dit('Lire plus', 'Read more');
    bouton.hidden = true;

    requestAnimationFrame(function () {
      var interligne = parseFloat(getComputedStyle(texte).lineHeight);
      if (!interligne) interligne = parseFloat(getComputedStyle(texte).fontSize) * 1.6;
      var borne = Math.round(interligne * n);
      if (texte.scrollHeight <= borne + 2) { delete texte.dataset.borne; return; }  // assez court
      texte.dataset.borne = borne + 'px';
      texte.style.maxHeight = texte.dataset.borne;
      texte.classList.add('replie');
      bouton.hidden = false;
    });

    bouton.onclick = function () {
      if (!texte.dataset.borne) return;        // rien a replier : on ne touche a rien
      var replie = texte.classList.toggle('replie');
      texte.style.maxHeight = replie ? texte.dataset.borne : '';
      bouton.textContent = replie ? dit('Lire plus', 'Read more') : dit('Lire moins', 'Read less');
    };
  };

  oz.CATEGORIES = {
    hoodie: 'Hoodie', tshirt: 'T-shirt', manche_longue: dit('Manche longue', 'Long sleeve'),
    camisole: dit('Camisole', 'Tank top'), maillot: dit('Maillot', 'Jersey'), accessoire: dit('Accessoire', 'Accessory')
  };

  // Les produits a 0 $ ne sont pas en vente (ex. le hoodie de The Switch).
  oz.enVente = function (p) { return Number(p.price) > 0; };

  oz.produits = async function () {
    var sb = window.ozeilSupabase;
    if (!sb) return { erreur: 'Supabase non configuré', liste: [] };
    var r = await sb.from('products').select('*').order('created_at', { ascending: false });
    if (r.error) return { erreur: r.error.message, liste: [] };
    return { erreur: null, liste: (r.data || []).map(oz.local) };
  };

  // ---------- 6. le chargement en petit ----------
  // Le meme ballet que l'ecran de chargement (passage.js), a plat : les barres
  // echangent leurs places, puis c'est le point qui tourne. Il prend la couleur
  // du texte autour de lui.
  var BARRE = 'M1923.64,3353.986L1159.079,3353.986C1159.079,3353.986 2244.513,2269.367 2660.273,1853.919C2762.246,1752.024 2901.536,1694.642 3046.908,1694.642L5371.182,1694.642L4883.571,2182.253L3252.836,2182.253C3146.02,2182.253 3043.726,2224.659 2969.14,2299.86C2674.512,2596.919 1923.64,3353.986 1923.64,3353.986Z';
  var POINT = 'M5339.415,2639.833C5339.415,2639.833 4868.66,3325.152 4681.608,3597.459C4633.474,3667.531 4567.194,3707.098 4497.948,3707.098C4219.282,3707.098 3499.403,3707.098 3499.403,3707.098C3499.403,3707.098 3971.378,3020.003 4157.935,2748.416C4205.605,2679.019 4271.246,2639.833 4339.826,2639.833L5339.415,2639.833Z';

  function calque(classe, matrice, trace) {
    return '<svg class="' + classe + '" viewBox="0 0 5020.47 2820.02" aria-hidden="true">' +
      '<g transform="translate(-400.96 -1542.75)"><path transform="matrix(' + matrice + ')" d="' +
      trace + '"/></g></svg>';
  }

  // HTML du petit sigle, a glisser ou l'on veut. Sa largeur se regle en CSS.
  oz.attente = function () {
    return '<span class="oz-attente" role="status" aria-label="' + dit('Chargement', 'Loading') + '">' +
      calque('oza-haut', '1.095207,0,0,1.113619,-868.475429,-344.440076', BARRE) +
      calque('oza-bas', '-1.095207,0,0,-1.113619,6690.855475,6249.951887', BARRE) +
      calque('oza-point', '1.313223,0,0,.932973,-2892.95917,-8.003053', POINT) +
      '</span>';
  };

  function fabrique() {
    var d = document.createElement('div');
    d.innerHTML = oz.attente();
    return d.firstChild;
  }

  // Un bouton qui travaille : son texte laisse la place au petit sigle, sans
  // que le bouton change de taille. oz.occuper(bouton, false) le rend.
  oz.occuper = function (bouton, oui) {
    var deja = bouton.querySelector(':scope > .oz-attente');
    if (!oui) {
      if (deja) deja.remove();
      bouton.classList.remove('occupe');
      bouton.removeAttribute('aria-busy');
      return;
    }
    if (deja) return;
    var sigle = fabrique();
    sigle.style.color = getComputedStyle(bouton).color;
    bouton.classList.add('occupe');
    bouton.setAttribute('aria-busy', 'true');
    bouton.appendChild(sigle);
  };

  // Les photos produit : le petit sigle tient la place tant que l'image n'est
  // pas arrivee. Rien a faire dans les pages, il suffit d'etre dans une de ces
  // zones.
  var ZONES = '.carte .ph, .vue-grande, .cadre, .diapo .visuel, .photo-attente';

  function libere(img) {
    var zone = img.parentElement;
    if (!zone || !zone.classList.contains('attend')) return;
    zone.classList.remove('attend');
    var sigle = zone.querySelector(':scope > .oz-attente');
    if (sigle) sigle.remove();
  }

  function guette(img) {
    var zone = img.parentElement;
    if (!zone || !zone.matches(ZONES)) return;
    if (!img.getAttribute('src') || img.complete) return libere(img);
    if (zone.classList.contains('attend')) return;
    if (getComputedStyle(zone).position === 'static') zone.style.position = 'relative';
    zone.classList.add('attend');
    zone.appendChild(fabrique());
  }

  function guetteTout(racine) {
    if (racine.tagName === 'IMG') guette(racine);
    else if (racine.querySelectorAll) racine.querySelectorAll('img').forEach(guette);
  }

  function poseAttentes() {
    var fin = function (e) { if (e.target.tagName === 'IMG') libere(e.target); };
    document.addEventListener('load', fin, true);
    document.addEventListener('error', fin, true);
    new MutationObserver(function (liste) {
      liste.forEach(function (m) {
        if (m.type === 'attributes') guetteTout(m.target);
        else m.addedNodes.forEach(guetteTout);
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
    guetteTout(document.body);
  }

  // ---------- demarrage ----------
  function demarre() { poseSprite(); poseNav(); posePied(); poseMontee(); poseAttentes(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre);
  else demarre();
  oz.poseMontee = poseMontee;
})();
