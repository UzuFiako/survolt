// Survolt : mise en cache pour jouer hors ligne. Le jeu se met à jour tout seul quand il y a du réseau.
// v254 (MAJ 130) : parade de l'épée : renvoi seulement avec la Méga-bulle, tirs renvoyés tout droit (sauf fantômes)
// v253 (MAJ 129) : cinématique de transformation, soin de combat plafonné à 4 %/s, satellites vampires réduits, ennemis plus malins
// v252 (MAJ 128) : Académie refaite (34 étapes, contenu du jeu compté en direct), roue des boss 3 % de cosmétiques, roulette maudite 11 %
// v251 (MAJ 127) : vol de vie à l'élimination, synergies en Oméga seulement, invincibilité 0,55 s, nerf Dracula, roues, contour et mise en avant dans Ma base
// v250 (MAJ 126) : Backrooms au Monde 4, Ma base au Monde 2, 4 nouvelles horreurs + Directeur et Chose du bassin refaits
// v249 (MAJ 125) : Ricochet dégressif, perk suprême Ricochet parfait
// v248 (MAJ 124) : PV chiffrés sous tous les ennemis (sauf mode économie)
// v247 (MAJ 124) : vol de vie dans les stats en partie
// v246 (MAJ 124) : balles du joueur plus lentes (BSPK)
// v245 (MAJ 123) : les pages sont toujours redemandées au serveur (cache: 'no-store'), sans passer par le cache du navigateur : un correctif arrive tout de suite, même dans l'app installée
// v244 (MAJ 123) : correctif : une ligne mal placée cassait le chargement du jeu
// v243 (MAJ 123) : coffres des récompenses au dessin de la boutique
// v242 (MAJ 123) : village : un doigt « collé » bloquait les touchers et faisait zoomer au lieu de déplacer
// v241 (MAJ 122) : synergies de toutes les combinaisons d’éléments (247, de duo à octogramme) avec onglet Synergies dans l’almanach, évolutions Elagabal (8 météorites, Impact primordial) et Hermès (6 dashs, Messager des dieux), cinématique d’évolution
// v240 (MAJ 121) : menus de récompenses refaits (connexion, quotidien, hebdo, passe), châssis du jour 30 seulement le 1er mois, compte à rebours et badges du tournoi, raids toutes les 5 à 15 min, monstres redessinés, 2 bâtiments de chaque dans les villages de prestige, style par village, cartes refaites, routes aimantées, sifflement réparé, plus aucun emoji
// v239 (MAJ 120) : satellites et drones de lumière, des ténèbres et fantomatiques (+ suprêmes, comptent pour Apollon/Hadès/Shinigami), invincibilité 1 s ; musiques des Backrooms : alternance Dernière sauvegarde / Signal perdu, un seul morceau en mémoire, décodage 24 kHz, erreurs par morceau, cache des musiques vidé (music-v3)
// v238 (MAJ 119) : évolutions retravaillées (traînées, auras, Survolts), synergies d’éléments, drones évolués, barrières améliorables, pause sur l’écran des cartes, musiques des Backrooms aléatoires et en boucle
// v237 (MAJ 118) : raids sur Ma base (horde toutes les 25 min, Tour d’archers, Caserne, familiers, barrières, bâtiments cassés et réparations, cagnotte, interrupteur) ; bâtiments qui évoluent dès le niveau 1 (cabane, trou de mine…) ; décos redessinées en relief (+12 %) ; carte élargie à 3000 × 1400.
// v236 (MAJ 117) : skin de balle sur toutes les armes (rail, laser, Tesla, flammes, roquettes, disque, épée) + aura de rareté de l’épée ; effets des éléments lisibles (flammes, poison, givre, glace, icônes) ; rubrique Animations et effets (gemmes, éléments, décor des mondes, armes, aura) coupée par l’économie d’énergie ; Ma base : zoom qui ne glisse plus, vue d’ensemble ; bulle d’équipement au Garage en portrait ; classement sur ton monde ; Phaseurs singuliers réparés.
// v235 (MAJ 116) : boss des Backrooms −10 % de dégâts (rien d’autre ne change).
// v234 (MAJ 115) : voix des boss synthétisées (aucun fichier) : les 5 boss des Backrooms (hurlements, ricanements, gémissements étouffés, voix robotique, gargouillis) et les 3 Seigneurs (gorges multiples, chœur, rire grave, chuchotements, respiration, dernier cri), avec panoramique et réverbe ; réglage Voix des boss.
// v233 (MAJ 114) : musique des boss des Backrooms et de la roulette réparée (décodage de secours si le premier ne répond pas, nouvel essai après un échec, la musique habituelle continue si le MP3 ne peut pas jouer) ; une page HTML renvoyée à la place d’un MP3 n’est plus gardée en cache (cache musiques v2).
// v232 (MAJ 113) : Ma base réparée avec une petite interface (plus rien ne sort de l’écran, volets visibles en portrait et paysage, barre d’aménagement compacte) ; ton vrai tank partout (skin, teinte Chroma, accessoire) dans les cartes d’atouts, la photo de profil, le Garage, l’almanach, le tuto et la base ; l’évolution du châssis coupée disparaît aussi des aperçus.
// v231 (MAJ 112) : Ma base en plein écran (carte qu’on fait glisser, icônes sur les côtés, actions du bâtiment en bas, volet de détails), bâtiments redessinés, jour/nuit, notifications de la base ; évolution de niveau 2 Singularité (Saturnus + Seigneur des androïdes), Saturnus à 70 %, transformations plus claires (cartes, skin gardé, HUD, fiches dans la pause) ; le Hurleur refait en horreur ; économie d’énergie et interface MINI ; garage plein écran avec petite interface, chance sur la Coque, garage animé.
// v230 (MAJ 111) : musiques des boss des Backrooms et de la roulette (Signal perdu, Dernière sauvegarde) et des 3 Seigneurs (Cartouche maudite), en boucle normal/reverse ; salles secrètes (5 salles) ouvertes par les explosions ; roulette et trésor toujours en cul-de-sac ; la mine du dash casse les murs de déco. Les musiques ont leur propre cache, gardé d’une version à l’autre.
// v229 (MAJ 110) : boss Reine astrale et Basilic, mini-boss Faucheuse, Méduse et Fournaise, horreurs des Backrooms (le Souriant, l’Innommable) avec jumpscares, attaques venin/feu et 12 nouveaux patterns, boss +25 % de PV.
// v228 (MAJ 109) : butin limité en cas de défaite, flaques bonus plus grandes, monde de déblocage sur les cartes de perks, perks de l’Almanach rangés par monde/type/élément, Tout récupérer par onglet, bandeau Nouveau du profil réparé.
// v227 (MAJ 108) : chaque perk d’un élément/transformation augmente la chance d’en voir un autre du même groupe (+2 %, +3 %, +4 %…).
// v226 (MAJ 107) : tous les compteurs de transformation en bas (plus de limite à 4, Seigneur des androïdes visible).
// v225 (MAJ 107) : niveaux des emplacements en bas de la colonne de gauche en paysage, équipement plein écran (colonnes qui défilent seules), chance des emplacements déplacée de l’Amulette aux Chenilles.
// v224 (MAJ 106) : compteurs de transformation en bas avec nouveaux emblèmes, pastille Almanach sur les perks, Tout récupérer dans l’Almanach, invincibilité 0,55 s, Guts avec Berserker/Dernier souffle, bandeau Nouveau cliquable, Chroma réparés, barre d’Adrénaline, emplacements au-dessus de l’inventaire, trait jaune de la pause retiré.
// v223 (MAJ 105) : transformations Seigneur des androïdes (6 drones, PROTOCOLE OMÉGA) et Guts (épée Mythique + 6 groupes de perks, FURIE DU BERSERKER).
// v222 (MAJ 104) : Almanach interactif sur tous les onglets (fiche sous la case, précédent/suivant, glisser), musiques sans clics, retour du chrono de la v220.
// v220 (MAJ 103) : toutes les améliorations rapportent de la puissance (atelier, talents, runes, base, défense, vol de vie, critiques, chance), menu Puissance en volets, transformations dans la pause et pastille Dieu suprême en jeu, chrono figé pendant le choix des perks, diams gagnés ×0,6, décors de tous les mondes refaits.
// v219 (MAJ 102) : Almanach > Éléments (fiches animées), 8 stuffs élémentaires (Orage, Brasier, Givre, Venin, Carmin, Nécromant, Aurore, Néant), vol de vie du Prédateur, Furtif qui booste le Survolt, skins Chroma, coffres : passer / ouverture rapide / tout ouvrir, tuto de l’arbre de talents, récap des nouveautés, décors des Mondes 2 et 5.
// v218 (MAJ 101) : tempêtes élémentaires (Blizzard à 5 niveaux + 7 nouvelles tempêtes légendaires et leurs suprêmes), chances affichées avec la chance, suprêmes au look noir/rouge/violet, réglages « Apparence du tank », roue de fin attendue, lune orbitale derrière le tank, emojis retirés du jeu.
// v217 (MAJ 100) : trois améliorations du Survolt à l’atelier (Décharge lourde : dégâts pendant le Survolt, Amplificateur d’onde : rayon de l’onde, Surrégime : cadence pendant le Survolt), 100 niveaux chacune.
// v216 (MAJ 99) : satellites suprêmes noirs à éclairs rouges et violets, défense sur Coque/Chenilles, chance sur l’Amulette et Trèfle à l’atelier, 0,9 s d’invincibilité (clignotement) après un coup, tirs colorés en option, ⓘ d’explication sur chaque réglage, obus plus discrets, pastille Dieu suprême déplacée dans la pause.
// v215 (MAJ 98) : vrai arbre de talents radial et interactif, tirs aux couleurs des éléments (calques superposés), perks d’élément en couleur, épée plus lente et plus lourde (parade 50 %), réglages son mieux rangés.
// v214 (MAJ 97) : planètes redessinées (vraies sphères texturées qui tournent, jour/nuit, nuages, anneaux, trou noir, galaxie, portail) + carte et voyage sans emojis (pictos au trait).
// v213 (MAJ 96) : carte spatiale pilotable (vaisseau à inertie, autopilote, orbites, boucliers, vue d’ensemble, frise du système, pastilles hors champ, son moteur) + éléments par monde : sang 3, lumière 4, ténèbres 5, incantation 6.
// v212 (MAJ 95) : boss résistants aux altérations, HUD allégé, infos de niveau réelles, éléments par monde, chance partout, détail nuggets/éliminations, prestige qui garde familiers et châssis, épée 30 % de parade, musiques M4/M5 échangées, pacte/roue sauvés à la reprise.
// v211 (MAJ 94) : perks les plus forts déplacés vers les mondes 5 à 7, voyage Space Invaders plus long (75 à 150 s).
// v210 (MAJ 93) : éléments Sang, Lumière, Ténèbres (Dracula, Apollon, Hadès), Dieu suprême à 2 × 8, stat Chance, toutes les musiques au choix.
// v209 (MAJ 92) : transformation ultime Dieu suprême des éléments (3 perks de chaque élément), APOTHÉOSE.
// v208 (MAJ 91) : mode HARDCORE, prestige plus exigeant dès le prestige 5, Académie complétée, explication des bonus sous les bonus actifs.
// v207 (MAJ 90) : SURVOLT (ex-Surcharge), butin des roues gardé si victoire, icônes stables.
// v206 (MAJ 89) : reprise des Backrooms à la dernière salle terminée.
// v205 (MAJ 88) : satellites redessinés, coffre des Backrooms = perk + relique.
// v204 (MAJ 87) : satellites sur 6 niveaux et mélangés, 13 suprêmes, saignement visible, gardien obligatoire, rangs d’emplacement remis à zéro au prestige.
// v203 (MAJ 86) : carte spatiale, voyages entre les mondes (mini-jeu), Invasion infinie, achat des nuggets manquants.
// v202 (MAJ 85) : transformation Saturnus (6 satellites), BIG BANG.
// v201 : Backrooms et murmures plus effrayants dans l’Académie, mondes un peu plus faciles, ennemis +2 % PV par prestige.
// v200 : Académie lisible en paysage.
// v199 (MAJ 84) : Académie (tuto jouable en 5 chapitres), entraînement guidé, ATH et menus soignés.
// v133 (MAJ 25) : corrections et confort.
// v132 (MAJ 24) : battle royale, trouver quelqu’un, forge et équipement premium, relevé des monnaies, défi premium.
// v95 (MAJ 8) : cosmétiques animés, atelier et garage premium, reprise de partie, zoom, perks Super rare, paliers d’emplacement.
const CACHE = 'survolt-v254';
const MUS = 'survolt-music-v3';   // v230 : les MP3 ont leur propre cache, gardé d’une version à l’autre ; changer ce nom si un morceau change (v233 : v2, pour effacer une page HTML gardée à la place d'un MP3)
const FILES = ['./', './index.html', './comptes.html', './manifest.webmanifest', './sv-icon-192.png', './sv-icon-512.png', './sv-icon-maskable.png', './sv-apple-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, { cache: 'no-store' }).then(r => r.ok ? c.put(f, r) : 0).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE && n !== MUS).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);   // le classement en ligne n'est jamais mis en cache
  if (u.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  if (/\.mp3$/.test(u.pathname)) {   // v230 : musiques (dossier musiques/ ou à côté du jeu) : d'abord leur cache (elles ne changent pas), sinon le réseau puis on les garde
    e.respondWith(caches.open(MUS).then(c => c.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => { if (r.status === 200 && !/text\/html/i.test(r.headers.get('content-type') || '')) c.put(req, r.clone()); return r; }))));
    return;
  }
  const page = req.mode === 'navigate' || /\.html$/.test(u.pathname);
  if (page) {   // les pages : d'abord le réseau (pour avoir la dernière version), sinon le cache — chaque page garde sa propre copie
    const key = /comptes\.html$/.test(u.pathname) ? './comptes.html' : './index.html';
    e.respondWith(fetch(req.url, { cache: 'no-store' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; }).catch(() => caches.match(key).then(h => h || caches.match('./index.html'))));
    return;
  }
  // le reste (icônes, polices) : d'abord le cache
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return r; })));
});
// MAJ 22 : toucher une notification ouvre (ou ramène) le jeu
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(L => { for (const c of L) if ('focus' in c) return c.focus(); return self.clients.openWindow('./'); })); });
