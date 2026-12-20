// Fabrique les pages anglaises (v2/en/) a partir des pages francaises (v2/).
//
//   node outils/anglais.cjs
//
// A relancer apres CHAQUE modification d'une page de /v2/, et les fichiers
// produits se commitent avec elle. Ne pas editer v2/en/ a la main.
//
// Le script s'arrete si une phrase francaise a change sans que sa traduction
// ait suivi : rien ne peut rester en francais sans qu'on le voie.
const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));

// Les traductions, page par page : [francais, anglais]. Les retours a la ligne
// et les espaces multiples du francais sont sans importance.
// Apostrophes : toujours ’ (l'apostrophe droite casserait les chaines JS).
const COMMUN = [];

const PAGES = {
  'index.html': [
    ['<title>Ozeil — vêtements imprimés à la demande, Québec</title>', '<title>Ozeil — print-on-demand clothing, Québec</title>'],
    ['Marque de vêtements québécoise indépendante. Hoodies, t-shirts et accessoires dessinés en interne, imprimés à la demande — rien n\'est stocké, rien n\'est gaspillé.', 'Independent clothing brand from Québec. Hoodies, t-shirts and accessories designed in-house and printed on demand — nothing stored, nothing wasted.'],
    ['content="Ozeil — vêtements imprimés à la demande"', 'content="Ozeil — print-on-demand clothing"'],
    ['Marque de vêtements québécoise indépendante. Designs dessinés en interne, imprimés à la demande.', 'Independent clothing brand from Québec. Designed in-house, printed on demand.'],
    ['content="fr_CA"', 'content="en_CA"'],
    ['aria-roledescription="carrousel" aria-label="Produits Ozeil"', 'aria-roledescription="carousel" aria-label="Ozeil products"'],
    ['Chargement du catalogue…', 'Loading the catalogue…'],
    ['aria-label="Produit précédent"', 'aria-label="Previous product"'],
    ['aria-label="Produit suivant"', 'aria-label="Next product"'],
    ['aria-label="Catégories"', 'aria-label="Categories"'],
    ['>Une sélection</h2>', '>A selection</h2>'],
    ['>Voir toute la boutique</a>', '>View the whole shop</a>'],
    ['>Les projets</h2>', '>The projects</h2>'],
    ['>Bientôt</span>', '>Coming soon</span>'],
    ['Un hoodie offert à un inconnu, qui se prend en photo puis le passe à quelqu\'un d\'autre. Le mur du voyage grandit à chaque main.', 'A hoodie given to a stranger, who takes a photo with it and then passes it on. The journey wall grows with every pair of hands.'],
    ['Un design unique, offert à une personne choisie pour représenter la marque. Pas de commande, pas de contrepartie.', 'A one-of-a-kind design, given to someone chosen to represent the brand. Nothing to order, nothing expected in return.'],
    ['>La marque</h2>', '>The brand</h2>'],
    ['>Depuis le début</p>', '>Since the beginning</p>'],
    ['Ozeil, c\'est une histoire de persévérance depuis 2022.', 'Ozeil is a story of perseverance since 2022.'],
    ['Née à une époque où tout le monde lançait sa marque de vêtements, Ozeil a fait le choix de rester debout quand la tendance s\'est essoufflée. Là où beaucoup ont abandonné, nous avons continué d\'apprendre, de créer et de repousser nos limites — toujours à deux, toujours animés par la même passion.', 'Born at a time when everyone was launching a clothing brand, Ozeil chose to stay standing when the trend ran out of steam. Where many gave up, we kept learning, creating and pushing our limits — always the two of us, always driven by the same passion.'],
    ['Aujourd\'hui, avec notre nouvelle identité Italiques, Ozeil entre dans une nouvelle ère&nbsp;: plus mature, plus soignée et plus haut de gamme. Ce n\'est que le début.', 'Today, with our new Italiques identity, Ozeil enters a new era: more mature, more refined and more premium. This is only the beginning.'],
    ['>pièces en vente</span>', '>pieces on sale</span>'],
    ['>personnes derrière</span>', '>people behind it</span>'],
    ['>stock, imprimé à la demande</span>', '>stock, printed on demand</span>'],
    ['>Nous écrire</h2>', '>Write to us</h2>'],
    ['Une question sur une taille, une commande, une collaboration&nbsp;? Écris-nous directement, c\'est nous qui lisons.', 'A question about a size, an order, a collaboration? Write to us directly, we are the ones reading.'],
    ['<span>Prénom</span>', '<span>First name</span>'],
    ['<span>Courriel</span>', '<span>Email</span>'],
    ['<label>Ne pas remplir', '<label>Leave empty'],
    ['>Envoyer</button>', '>Send</button>'],
    ['aria-label="Fermer"', 'aria-label="Close"'],
    ['>Frais de livraison en sus</p>', '>Shipping not included</p>'],
    ['>Lire plus</button>', '>Read more</button>'],
    ['>Commander</a> <a class="btn vide"', '>Order now</a> <a class="btn vide"'],
    ['>Voir la boutique</a> </div> </div> </div>', '>View the shop</a> </div> </div> </div>'],
    // le script de la page
    ['"Le catalogue n\'a pas pu être chargé."', '"The catalogue couldn’t be loaded."'],
    ['"Aucun produit pour le moment."', '"No products yet."'],
    ['\'diapositive\'', '\'slide\''],
    ['\' sur \'', '\' of \''],
    ['\'Meilleur vendeur\'', '\'Bestseller\''],
    ['target="_blank" rel="noopener">Commander</a>\' : \'\')', 'target="_blank" rel="noopener">Order now</a>\' : \'\')'],
    ['\'<a class="btn vide" href="/v2/boutique">Voir la boutique</a>\'', '\'<a class="btn vide" href="/v2/boutique">View the shop</a>\''],
    ['(n > 1 ? \' pièces\' : \' pièce\') : \'Bientôt\'', '(n > 1 ? \' pieces\' : \' piece\') : \'Coming soon\''],
    ['\'Merci, message envoyé.\'', '\'Thank you, message sent.\''],
    ['\'Il manque une adresse courriel valide.\'', '\'A valid email address is missing.\''],
    ['\'Écris-nous un mot de plus, on veut comprendre.\'', '\'Tell us a little more, we want to understand.\''],
    ['\'Envoi indisponible pour le moment. Écris-nous par courriel.\'', '\'Sending is unavailable right now. Please email us.\''],
    ['\'Envoi…\'', '\'Sending…\''],
    ['\'L\\\'envoi a échoué. Écris-nous à ozeil.proff@gmail.com.\'', '\'Sending failed. Write to us at ozeil.proff@gmail.com.\''],
    ['\'Merci, message envoyé. On répond nous-mêmes, ça peut prendre un jour ou deux.\'', '\'Thank you, message sent. We answer ourselves, it can take a day or two.\'']
  ],

  'boutique.html': [
    ['<title>Boutique — Ozeil</title>', '<title>Shop — Ozeil</title>'],
    ['>Boutique</h1>', '>Shop</h1>'],
    ['<span>Trier</span>', '<span>Sort</span>'],
    ['Rien dans cette catégorie pour l&rsquo;instant — elle se remplira.', 'Nothing in this category yet — it will fill up.'],
    ['aria-label="Fermer"', 'aria-label="Close"'],
    ['>Frais de livraison en sus</p>', '>Shipping not included</p>'],
    ['>Lire plus</button>', '>Read more</button>'],
    ['>Commander</a>', '>Order now</a>'],
    ['"Le catalogue n\'a pas pu être chargé."', '"The catalogue couldn’t be loaded."'],
    [': \'Tout\')', ': \'All\')'],
    ['t: \'Nouveautés\'', 't: \'Newest\''],
    ['t: \'Prix ↑\'', 't: \'Price ↑\''],
    ['t: \'Prix ↓\'', 't: \'Price ↓\''],
    ['aria-label="Retirer le filtre de collection"', 'aria-label="Remove the collection filter"'],
    ['\' formats\'', '\' options\'']
  ],

  'the-switch.html': [
    ['Un hoodie Ozeil offert à un inconnu, qui se prend en photo avec puis le passe à quelqu\'un d\'autre. Suis son parcours et ajoute ta photo au mur du voyage.', 'An Ozeil hoodie given to a stranger, who takes a photo with it and then passes it on. Follow its journey and add your photo to the wall.'],
    ['>Passer</button>', '>Skip</button>'],
    ['>Un projet Ozeil</p>', '>An Ozeil project</p>'],
    ['aria-label="Défiler vers le contenu"', 'aria-label="Scroll to content"'],
    ['aria-label="Réseaux sociaux Ozeil"', 'aria-label="Ozeil social media"'],
    ['>Suis l\'aventure</span>', '>Follow the adventure</span>'],
    ['>Le but est simple.</h2>', '>The goal is simple.</h2>'],
    ['>Tu reçois le hoodie.</h3>', '>You receive the hoodie.</h3>'],
    ['Une personne au hasard ou de ton entourage t\'a offert le hoodie The Switch.', 'Someone at random, or someone close to you, gave you The Switch hoodie.'],
    ['>Tu prends une photo.</h3>', '>You take a photo.</h3>'],
    ['Tu peux prendre une photo de toi avec le hoodie, ou seulement du hoodie, que tu peux ensuite nous envoyer', 'You can take a photo of yourself with the hoodie, or just of the hoodie, then send it to us'],
    ['>en cliquant ici</a>, et même faire une petite story Instagram en nous mentionnant :', '>by clicking here</a>, and even post a little Instagram story mentioning us:'],
    ['>Tu redonnes le hoodie.</h3>', '>You pass the hoodie on.</h3>'],
    ['Une fois que tu as terminé avec le hoodie, tu peux de préférence le laver 😉 et le redonner à une nouvelle personne au hasard.', 'Once you’re done with the hoodie, you can preferably wash it 😉 and give it to a new random person.'],
    ['>Le Voyage</a>', '>The Journey</a>'],
    ['>J\'ai le hoodie</a>', '>I have the hoodie</a>']
  ],

  'the-switch-hoodie.html': [
    ['<title>J\'ai le hoodie · The Switch — Ozeil</title>', '<title>I have the hoodie · The Switch — Ozeil</title>'],
    ['Tu as le hoodie The Switch ? Prends ta photo, envoie-la pour le mur du voyage, puis passe le hoodie à quelqu\'un d\'autre.', 'Got The Switch hoodie? Take your photo, send it for the journey wall, then pass the hoodie on.'],
    ['<h1>J\'ai le hoodie</h1>', '<h1>I have the hoodie</h1>'],
    ['Bravo, le hoodie est entre tes mains ! Voici quoi faire.', 'Nice, the hoodie is in your hands! Here’s what to do.'],
    ['>Prends ta photo</h3>', '>Take your photo</h3>'],
    ['Toi avec le hoodie, ou seulement le hoodie : c\'est toi qui choisis.', 'You with the hoodie, or just the hoodie: your call.'],
    ['>Envoie-la ici</h3>', '>Send it here</h3>'],
    ['Remplis le formulaire plus bas. Ta photo apparaîtra sur le mur du voyage après vérification.', 'Fill in the form below. Your photo will appear on the journey wall after review.'],
    ['>Partage-la</h3>', '>Share it</h3>'],
    ['Fais une petite story Instagram en nous mentionnant :', 'Post a little Instagram story mentioning us:'],
    ['>Redonne le hoodie</h3>', '>Pass the hoodie on</h3>'],
    ['Lave-le de préférence 😉 et offre-le à une nouvelle personne au hasard.', 'Preferably wash it 😉 and give it to a new random person.'],
    ['>Envoie ta photo</h2>', '>Send your photo</h2>'],
    ['Tu n\'es pas obligé d\'apparaître sur la photo. Elle sera vérifiée avant d\'être publiée sur le mur.', 'You don’t have to appear in the photo. It will be reviewed before being published on the wall.'],
    ['Le nom de la photo sert à la retrouver : garde-le si tu veux nous demander de la retirer plus tard. L\'adresse sert à placer le hoodie sur la carte du voyage.', 'The photo name is how we find it: keep it if you ever want to ask us to remove the photo. The address is used to place the hoodie on the journey map.'],
    ['>Nom de la photo</label>', '>Photo name</label>'],
    ['placeholder="ex. Le hoodie au parc"', 'placeholder="e.g. The hoodie at the park"'],
    ['>Adresse ou lieu</label>', '>Address or place</label>'],
    ['placeholder="ex. 12 rue Principale, Laval"', 'placeholder="e.g. 12 Main St, Laval"'],
    ['placeholder="courriel ou @pseudo Instagram / TikTok"', 'placeholder="email or @handle on Instagram / TikTok"'],
    ['Jamais publié. Sert seulement si on doit te recontacter.', 'Never published. Only used if we need to reach you.'],
    ['>Un petit mot (optionnel)</label>', '>A short note (optional)</label>'],
    ['J\'accepte que ma photo et le nom que je lui donne soient publiés sur ozeil.net. Aucune personne de moins de 14 ans ne doit apparaître sur la photo sans l\'accord d\'un parent.', 'I agree to have my photo and the name I give it published on ozeil.net. Nobody under 14 should appear in the photo without a parent’s consent.'],
    ['>Envoyer ma photo</button>', '>Send my photo</button>'],
    ['>Le Voyage</a>', '>The Journey</a>'],
    ['>Retour à The Switch</a>', '>Back to The Switch</a>'],
    [/var T = \{.*?\};/, 'var T = {"locale":"en-CA","ok":"Thank you! Your photo was sent. It will appear on the wall after review.","errPhoto":"Please add a photo (JPG, PNG or WebP).","errName":"Please give your photo a name.","errConsent":"Please tick the box to agree to publication.","errGeneric":"Oops, sending failed. Please try again in a moment.","sending":"Sending…","holder":"Holder","from":"in"};']
  ],

  'the-switch-voyage.html': [
    ['<title>Le Voyage · The Switch — Ozeil</title>', '<title>The Journey · The Switch — Ozeil</title>'],
    ['Le parcours du hoodie The Switch, de main en main : la carte des lieux et le mur des photos.', 'The Switch hoodie’s trip, hand to hand: the map of places and the photo wall.'],
    ['<h1>Le Voyage</h1>', '<h1>The Journey</h1>'],
    ['Chaque photo est un nouveau chapitre du parcours du hoodie, de main en main.', 'Every photo is a new chapter of the hoodie’s trip, hand to hand.'],
    ['>La carte du voyage</h2>', '>The journey map</h2>'],
    ['Chaque pin est un endroit où le hoodie est passé.', 'Every pin is a place the hoodie has been.'],
    ['Les premiers lieux apparaîtront ici.', 'The first places will show up here.'],
    ['Le voyage commence bientôt — la première photo arrive.', 'The journey starts soon — the first photo is on its way.'],
    ['>J\'ai le hoodie</a>', '>I have the hoodie</a>'],
    ['>Retour à The Switch</a>', '>Back to The Switch</a>'],
    [/var T = \{.*?\};/, 'var T = {"locale":"en-CA","holder":"Holder","from":"in"};']
  ],

  'projet-laura.html': [
    ['Des designs Ozeil créés sur mesure et offerts à des personnes qui représentent bien la marque.', 'Custom Ozeil designs, given to people who represent the brand well.'],
    ['>Tu as reçu un design rien que pour toi.</p>', '>You received a design made just for you.</p>'],
    ['>Un projet Ozeil</p>', '>An Ozeil project</p>'],
    ['>Bonjour</h2>', '>Hello</h2>'],
    ['Si tu es arrivé(e) sur cette page, c\'est que tu as reçu un design rien que pour toi. Espèce de chanceux / chanceuse ! 😄✨', 'If you landed on this page, it means you received a design made just for you. Lucky you! 😄✨'],
    ['On veut diversifier nos designs le plus possible, et ça passe par la communication, surtout la communication marketing 📣', 'We want to diversify our designs as much as possible, and that goes through communication — marketing communication above all 📣'],
    ['On offre régulièrement des designs personnalisés comme celui-ci à des personnes qui, selon nous, représentent bien la marque : une belle personnalité 🌟, un comportement audacieux 💥, et surtout plein de confiance en soi (ce que je n\'ai littéralement pas 😅).', 'We regularly give away custom designs like this one to people who, in our eyes, represent the brand well: a great personality 🌟, a bold attitude 💥, and above all plenty of self-confidence (which I literally don’t have 😅).'],
    ['Si tu n\'as pas confiance en toi… eh bien, je ne sais pas quoi te dire de plus : on t\'a quand même choisi(e) 💛', 'If you’re not confident… well, I don’t know what else to tell you: we still picked you 💛'],
    ['On choisit ces personnes presque comme si on choisissait nos futur(e)s mannequins… alors imagine 👀', 'We choose these people almost the way we’d choose our future models… so imagine 👀'],
    ['>Au sujet du design</h2>', '>About the design</h2>'],
    ['On t\'a probablement offert ce design sans connaître ta grandeur, tes couleurs préférées, ni ton style habituel 🎨👕', 'We probably gave you this design without knowing your size, your favourite colours or your usual style 🎨👕'],
    ['Si tu n\'aimes pas les couleurs, ou si le design ne te plaît pas, écris-nous sur Instagram ou TikTok. On se fera un plaisir de t\'en créer un que tu aimeras, ou de trouver des couleurs plus harmonieuses avec ton style 💛✨', 'If you don’t like the colours, or the design itself, write to us on Instagram or TikTok. We’ll gladly create one you love, or find colours that suit your style better 💛✨'],
    ['Ça peut être complètement autre chose : un simple changement de couleur 🎨, un design différent avec ton nom ✍️, une phrase, un mot, un dessin, une photo, une illustration… bref, ce que tu veux 📸🖌️', 'It can be something completely different: a simple colour change 🎨, another design with your name ✍️, a sentence, a word, a drawing, a photo, an illustration… whatever you want 📸🖌️'],
    ['Si la taille ne fait pas, plus grande ou plus petite, aucun souci : écris-nous et on te le modifie 👌😊', 'If the size doesn’t fit, bigger or smaller, no problem: write to us and we’ll change it 👌😊'],
    ['Tu peux garder le design d\'origine si on t\'en envoie un autre, ou nous le redonner : on s\'occupera de lui trouver un nouveau propriétaire 😉♻️', 'You can keep the original design if we send you another one, or give it back to us: we’ll find it a new owner 😉♻️'],
    ['Si c\'est pour une autre raison, écris-nous aussi. On évaluera ça ensemble 💬✨', 'If it’s for any other reason, write to us as well. We’ll figure it out together 💬✨'],
    ['aria-label="Écris-nous"', 'aria-label="Write to us"'],
    ['>Écris-nous</span>', '>Write to us</span>'],
    ['>Explorer le site</a>', '>Explore the site</a>']
  ]
};

// une phrase francaise -> un motif qui ignore la mise en forme
const motif = t => new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+'), 'g');

fs.mkdirSync('v2/en', { recursive: true });
let erreurs = 0;
for (const [page, paires] of Object.entries(PAGES)) {
  let s = fs.readFileSync('v2/' + page, 'utf8').replace(/\r\n/g, '\n');
  for (const [fr, en] of COMMUN.concat(paires)) {
    const re = fr instanceof RegExp ? fr : motif(fr);
    if (!s.match(re)) { console.error('  ' + page + ' : introuvable -> ' + String(fr).slice(0, 90)); erreurs++; continue; }
    s = s.replace(re, () => en);
  }
  // les liens internes restent en anglais (les fichiers .css, .js, .svg ne bougent pas)
  s = s.replace(/(["'])\/v2\/(?=["'#?]|boutique|the-switch|projet-laura)/g, '$1/v2/en/');
  s = s.replace(/<html lang="fr"/, '<html lang="en"');
  s = s.replace('<head>', '<head>\n<!-- Page produite par outils/anglais.cjs a partir de v2/' + page + ' : ne pas editer a la main. -->');
  fs.writeFileSync('v2/en/' + page, s);
}
if (erreurs) { console.error(erreurs + ' traduction(s) a mettre a jour.'); process.exit(1); }
console.log(Object.keys(PAGES).length + ' pages anglaises a jour.');
