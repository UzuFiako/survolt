# Survolt

Roguelike d’arène pour mobile : survis aux vagues, booste ton tank carte après carte, fais sauter les boss.

## Jouer

Ouvre le lien du jeu dans Safari (iPhone) ou Chrome (Android), puis ajoute-le à l’écran d’accueil :

- **iPhone** : bouton Partager, puis « Sur l’écran d’accueil ».
- **Android** : menu ⋮, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».

Lancé depuis l’écran d’accueil, le jeu s’ouvre en plein écran et marche hors ligne.
La progression est enregistrée sur le téléphone, et en ligne si tu es connecté à ton compte.

Après chaque mise à jour, un écran « Quoi de neuf ? » s’affiche au lancement. On peut le rouvrir dans Réglages > Nouveautés.

## Le jeu en bref

- **8 mondes** de 20 à 50 vagues, de plus en plus durs, avec mini-boss, boss et boss final. Le mode **Infini**, les **parties rapides** (3 à 15 min) et le **multi** (défi de la semaine, co-op, course 1v1, fantôme, duels).
- **Nightmare** après le Monde 8, **Backrooms** (3 mondes de 3 étages, ampoules 💡) et **Ma base**, un village médiéval à aménager (bâtiments déplaçables, décorations, expéditions de familiers, production même hors ligne).
- **Prestige** (50 niveaux) après le Monde 8, avec un **arbre de talents** jusqu'à l'Évolution Oméga.
- **Garage** : équipements et sets légendaires, fusion, runes, châssis à niveaux, étoiles et maîtrises, familiers (avec maîtrises), look (skins, dont 3 skins divins, couleurs, balles, accessoires), ULT.
- **Atelier** (100 niveaux par amélioration), **coffres** et **clés**, **Boutique** (offres du jour, packs exclusifs).
- **Profil** : niveau joueur, prestige, titres, succès, statistiques, et une photo de profil animée (30 bordures, 23 fonds, 25 animations). **Social** : amis, messages, chat global.
- **Aide** : Académie (tuto jouable en 5 chapitres), entraînement guidé dans la première partie, visite guidée du menu avec un doigt qui montre l'essentiel, bulles d'info sur chaque monnaie et chaque stat.
- **Almanach** : monstres, objets, perks, familiers… avec des bonus de collection.

## Mises à jour

### v254 · MAJ 130 · Parade de l'épée corrigée
- Parade de l'épée : 100 % et renvoi (`swReflect`) seulement avec `s.supBub` (Méga-bulle). Sinon `swParry()` = 50 % + 15 points par ×1 de chance, 80 % au plus (avant : 50 % × `lkM()`, donc 100 % dès 100 de chance) ; le tir paré est détruit.
- `swReflect` : un tir normal repart tout droit dans le sens inverse ; seul un tir fantôme (`b.hom`) vise l'ennemi le plus proche et garde un guidage (`hm: 1`). Les tirs renvoyés normaux ignorent aussi Têtes chercheuses (`b.rfl && !b.hm`).
- Textes de Balle sous ballon / Méga-bulle mis à jour.

### v253 · MAJ 129 · Transformations spectaculaires
- Soin de combat : `healS(v)` = une seule réserve de `SUSK` (4 %) des PV max par seconde (fenêtre `P.susW` / `P.susA` sur `G.t`). Y passent : `vampKill` (vol de vie + atelier), leech, supBlood, `bloodProc`, synergie sang, ticks de saignement, satellites vampires, invocations, drones sang/lumière, halo, chauves-souris et morsures de Dracula, pacte, critHeal, comètes sang/lumière. Hors réserve : bonus au sol, fin de vague, salles, escaliers, autels, spéciaux de transformation, bénédiction, `regen`.
- Satellite vampire : `healS(0,5 × lv + (sup ? 1 : 0))` au lieu de `heal(lv + (sup ? 2 : 0))` ; textes de `satL` / `_ssatL` et tableau des niveaux mis à jour.
- IA : `enemyIQ()` (0 au Monde 1 → 1 au Monde 7 ; 1 en Nightmare, Oméga, Backrooms, Hardcore ; Infini selon la vague ; parties rapides 0,5). `leadA(e, tx, ty, vitesse, iq)` vise la position future (85 % au max). Chasseurs : interception + angle d'approche perso `e.fl` (encerclement, pas dans les Backrooms où `dgSteer` gère). Tireurs : tir anticipé, cadence ×(1 − 0,15 iq), changent de sens. Sniper : la ligne rouge suit la visée anticipée. Kamikaze et ruée des morts-vivants anticipées (hors Backrooms).
- Cinématique de transformation (`tcStart` / `tcTick` / `tcReveal` / `tcUnder` / `tcWorld` / `tcScreen`, `G.tcin`) : 3,5 s en temps réel. Charge 1,05 s (ralenti 0,32 → 0,1, zoom ×1,5 via `tcZoom` dans `frame()`, assombrissement, lignes de vitesse, bandes de cinéma, énergie en spirale, orbes des perks, cercle magique), implosion 0,2 s, révélation (flash, colonne de lumière, 3 ondes de choc, rayons, fissures, gerbe par style `TCSTY` : bolt, fire, tox, ice, soul, blood, sun, dark, sat, drone, slash, wind, meteor, void, god). L'onde souffle et étourdit les ennemis à 470 px (dégâts 2 à 7 × dégâts du tank), efface les tirs ennemis à 600 px ; Elagabal fait tomber 5 météores. Pas de ralenti ni de zoom en multi.
- Titre (`trCine`) refait : rayons, onde, emblème qui s'écrase puis flotte, trait de lumière, nom lettre par lettre (taille calculée pour tenir), reflet, pastille du Survolt. Le HUD (`body.tcOn`), les sticks et l'aide sont cachés pendant la cinématique, le compte à rebours après les cartes est sauté.

### v252 · MAJ 128 · L'Académie refaite
- Roue de boss (`wheelPrize`) : cosmétique 3 % (seuils décalés : coffre < 7,5 %, équipement < 13,5 %, clé < 18,5 %, diams < 38 %, parchemins < 63 %). Roulette maudite (`dgPrize0`) : cosmétique 11 % (coffre < 20 %, équipement < 29 %, rune < 36 %, diams < 49 %, ampoules < 63 %, parchemins < 80 %).
- Académie : 34 étapes en 6 chapitres (`ONBC` gagne « Tout le jeu »). Nouvelles étapes et scènes `ONBX` : `trans` (les 15 transformations en médaillons autour du tank, `oTank(…, { sk })` dessine le skin de la transformation, `trReqTxt(k)` = ce qu'il faut), `surv` (vol de vie à l'élimination, saignement qui soigne, invincibilité 0,55 s), `quest` (quêtes, passe, almanach), `horror` (les 9 horreurs des Backrooms dessinées avec `horrorDraw` + `HLUM`/`smileFace` dans le noir, à la lampe), `syn` (synergies d'éléments, du duo à la Fusion primordiale, avec `synName`/`synCol`), `all` (tout le contenu, 4 pages, on touche l'image pour changer de page : `ONB.tapAll`).
- `gameCounts()` compte tout dans les tableaux du jeu (TRANS, SYALL, UP, BOSS, GSETS, RUNES, PETS, CLS, COSM(), ALM, ACH, TITLES, BASEB, BDECO, VTH…) ; `gameContent()` en fait les pages. Une étape peut avoir `t`/`d` en fonction : `onbGo` l'appelle, les nombres restent justes tout seuls.
- `max` refait avec `oTiles()` (10 cases : niveau joueur, prestige, talents `onbTalMax()`, rangs, emplacements `onbSlotMax()`, perks en %, satellites, familiers, objets, QG). `oFit()` réduit la police pour que le texte tienne.
- Étapes mises à jour : `worlds` (pastilles de ce que débloque chaque monde terminé + légende), `base` (le bas devient un raid : palissade, monstres, tour d'archers), `back`, `nm`, `omega`, `elem`, `garage`, `boss`.
- Guide complet : section « 📦 Tout le contenu du jeu » remplie à l'ouverture par `gAllFill()` (même liste que l'Académie).

### v251 · MAJ 127 · Équilibrage et Ma base
- Vol de vie : plus rien au toucher (`dmgEnemy` et l'atelier dans `onHit`). `vampKill(e)` dans `kill()` : `e.max × s.vamp`, plafonné à 5 % des PV max par seconde, + `0,01 × m_vamp` PV par élimination. Set Prédateur : 5 % (2 pièces), 10 % (4 pièces).
- Synergies d'éléments (`elemSyn`) seulement si `G.om` (dimension Oméga) ; texte de l'almanach mis à jour.
- `INVHIT` = 0,55 s.
- Dracula : dégâts ×1,25, PV ×1,2, saignement ×1,3, soin du saignement plafonné à 1, chauves-souris toutes les 0,75 s (×1,2, soin 0,3), Nuit de sang : morsures toutes les 0,12 s (×1,6, soin 0,35), 2 saignements et 6 % de soin au départ.
- Roue de boss : `WSEG` avec coffre, équipement et clé ; cosmétique 1,2 % (3 % avant). Roulette maudite : `WSEGT` (coffre, ampoules, équipement, rune), cosmétique 6 % (22 % avant), plus de bonus `more`. Roulette de fin de monde : `PRIZEW` cosmétique 5 (12), rune et clé en plus.
- Ma base : `bHiDraw()` redessine par-dessus les bâtiments la barrière touchée (`bWallSel`, contour jaune), la déco sélectionnée et la dernière achetée (`bNewD`, contour vert + flèche « NOUVEAU » 7 s). `decoPlace()` vise le centre de la vue, évite les cases cachées derrière un bâtiment, et `bcShow()` recentre la caméra si besoin.

### v250 · MAJ 126 · Horreurs des Bureaux et des Poolrooms
- Verrous : `baseUnl()` (Monde 1 fini, ou `ow1`, ou prestige) pour Ma base, `dgUnl()` (Monde 3 fini, ou `ow3`, ou prestige) pour les Backrooms. Cartes `#bBase` / `#bDg` grisées (`.lk`), cadenas, toast + secousse (`lockNudge`) au clic ; `dgOpen()`, `startDg()`, `openDgMenu()`, `baseEvents()` et le minuteur des toasts de la base respectent le verrou. Les deux entrent dans `unlList()` (popup de déblocage) ; `merge()` les marque déjà vus si le joueur y avait déjà accès.
- Boss par étage : Niveau 0 = Hurleur puis Souriant / Innommable ; Bureaux vides = Sans-Visage (18) / Voleuse de peau (19) puis le Directeur (11) ; Poolrooms = Noyée (20) / Maître-nageur (21) puis la Chose du bassin (12). Ordre tiré au hasard par monde (`G.dgHB[z]`).
- Nouveaux `horror` 4 à 9 : dessins (`HDRAW`), lueurs dans le noir (`HLUM`), jumpscares (`HJS`, `hJsFrame`, `HJSS`, `JSBG`), voix `face`, `skin`, `drown`, `guard` (+ `choir` pour la Chose, `lunge` pour le Directeur), `vxMel` (le Sans-Visage fredonne « Au clair de la lune »).
- Nouvelles attaques : `still` (mannequins qui n'avancent que si tu ne les vises pas), `files`, `scream` (la musique se coupe, `hSilence`), `drag` (bras qui te traînent), `mimic` (3 copies, une seule vraie), `peel` (flaques de sang), `memo`, `call` (téléphone qui t'attire), `redact` (bandes de censure), `dive` (la Noyée sous l'eau, intouchable : `e.uw`), `hair`, `flood` (flaques d'eau), `whistle`, `lanes`, `buoy`, `hook` (perche), `tide`, `faces`, `drain`.
- Effets : `hfx()` (mannequins, bras, copies, bandes), dangers dessinés (`h.dr`) et à effet (`h.fn`, `h.own`), flaques `blood` / `water` qui ralentissent (`P.slogT`), messages qui s'écrivent à l'écran (`hMsg`) et glitch VHS (`hGlitch`, `hOverlay`), lumière plus basse pendant ces boss, plus de flèche vers un boss caché (`stealth` / `uw`). Aperçus des attaques dans l'almanach.

### v249 · MAJ 125 · Ricochet retravaillé
- `ricK()` : dégâts gardés à chaque rebond (0,5 au niv. 1, +0,08 par niveau, 1 avec `s.ricSup`). Appliqué aux balles (`b.dmg *= ricK()` au rebond, sur ennemis et cristaux), au laser (`ricK()^k`) et à l'épée. Les altérations ne dépendent pas de ces dégâts.
- Perk suprême `_sbounce` (Ricochet parfait) : +3 rebonds, `s.ricSup` (pas de perte), et `e.ricT` : +25 % de dégâts reçus pendant 3 s pour une cible touchée par un rebond (`b.ric`).

### v248 · MAJ 124 · Balles plus lentes et vol de vie
- v248 : PV chiffrés sous tous les ennemis (`enemyNum` pour les morts-vivants) ; avec `ECO()`, on garde l'ancienne règle (élites, mini-boss, ennemis d'au moins 1 000 PV × n° du monde).
- v247 : ligne « Vol de vie » toujours affichée dans `#lstat` (`s.vamp` en %, 0 % de base, plus le soin de l'atelier `m_vamp` en PV/s), icône `LSI.vamp`.
- `BSPK = 0.72` : au tir, la vitesse des balles est multipliée par `BSPK` et leur durée de vie divisée d'autant (même portée). Appliqué aussi aux tirs du partenaire en duo. Les stats affichées, la visée auto et les perks de vitesse ne changent pas.

### v245 · MAJ 123 · Village réparé
- v245 : `sw.js` demande les pages avec `cache: 'no-store'` (et l'installation aussi) : plus d'ancienne page gardée jusqu'à 10 min par le cache HTTP, surtout dans l'app installée.
- v244 : la ligne de nouveautés « Coffres des défis » s'était insérée dans la liste des perks (erreur de syntaxe, jeu bloqué au chargement) ; remise à sa place.
- `rqChest(r, z)` (menus de récompenses) dessine le même coffre que la boutique (`chestIcon`), en SVG, à la couleur de la rareté.
- `baseEditInit` : un pointeur resté dans `bPan.ptr` (relâché hors du canvas, app en arrière-plan sans `pointercancel`) faisait passer chaque geste en pincement : zoom au lieu de déplacer, et `bPan.moved` bloquait les clics (bâtiments, monstres). Le premier doigt (`isPrimary`) vide la liste, `pointerup`/`pointercancel` sont aussi écoutés sur la fenêtre, et la liste est vidée à l'ouverture de Ma base et au retour dans l'app.

### v241 · MAJ 122 · Synergies totales, Elagabal et Hermès
- **Synergies** (`elemSyn`) : l'altération de chaque élément est un bit (feu 1, glace 2, poison 4, foudre 8, sang 16, lumière 32, ténèbres 64, incantation 128 via `hntT`, mis par les dégâts `#c58bff`/`#d6ccff`) ; le masque complet d'un ennemi est sa synergie (`e.synM`, `e.syn = SYLEG[m] || 'y' + m`). Les 8 duos d'origine gardent leur effet ; les 239 autres passent par `synProc` (un effet par élément, combos de paires `SYTW`, onde de fusion dès 4 éléments, puissance `synPow(n)`, recharge `synCd(n)`) et `synMul` (bonus brûlure, poison, saignement).
- **Noms** : `SYD` (28 duos), `SYT` (56 trios), `SYEPI` (tétrades = trio + élément le plus haut), pentacles = trio × duo, hexagrammes = trio × trio, `SY7` (septagrammes, par élément manquant), octogramme Fusion primordiale ; `synName(m)`, `SYTIER`, `SYALL` (247, triées).
- **Visuels** : `synDraw` (orbes des éléments, sceau, anneau runique dès 4), effet `G.fx2` `syn` au déclenchement, texte et bannière à la première découverte (`synSeen` : `meta.alm['y:' + m]`, +1 diam dans l'almanach).
- **Almanach** : onglet `syn` (`renderAlmSyn`, `synSvg`, `synDet`, `synDesc`), filtres par taille et par élément, compté dans le total.
- **Elagabal** (`TRANS.elaga`, `need: 8`, `lv2`, `div`) : les 8 météorites (`meteor`, `cmF`…`cmD`), même déjà transformé (`trHad` évite de reprendre une évolution). Bonus `s.metK`/`s.metCd`, fragments qui tournent (`evoTick2`, `elaRock`). Survolt `evoSpecial2`/`evoUlt2`/`evoTop2`/`elaFloor` : météorite géante de rayon `hypot(W, H) / 2 / (SC0 × 0,5)`, impact, cratère où les 8 éléments tournent en fusion, pluie de météores en cloche.
- **Hermès** (`TRANS.hermes`) : 6 perks de dash parmi 11 ; `hermesDash()` dans `dash()`, ailes et échos (`hermWings`, `P.hHist`), Survolt avec 3 échos d'or et traînées qui explosent.
- `trNeed(k)` remplace `TRN` partout où une évolution affiche sa progression.
- **Cinématique d'évolution** `trCine(k)` (DOM `#trCine` : rayons, onde, emblème, nom) pour toutes les évolutions.
- Planche des 411 icônes du jeu publiée à part (artifact « Icônes de Survolt »).

### v240 · MAJ 121 · Villages, raids et récompenses
- **Menus de récompenses refaits** : `renderQuests()` → `renderLogin`, `renderQList(body, w)`, `renderPass(body)` ; héros animés (`rqhero`, flamme de série `rqFlame`, anneau `rqRing`), coffres dessinés par rareté (`rqChest`), récompenses en pastilles (`rwTiles`) ou en grand (`rqOne`), confettis (`rqConfetti`), comptes à rebours en direct (`[data-end]`, `rqTick`, `rqTimer`). Carte du jour qui se retourne quand on réclame, paliers d'étoiles alignés sur la piste (coffre qui s'agite quand il est prêt, détail au toucher s'il est verrouillé), passe en piste défilante gratuit/premium avec « tout récupérer ». CSS préfixé `rq`.
- **Connexion** : `loginRw(i)` : le jour 30 donne le châssis seulement le premier mois (`meta.login.c` compte les mois finis), ensuite un coffre Légendaire + 46 diams + 2 800 nuggets.
- **Tournoi de la semaine** : `wkCdBox()` (compte à rebours en direct `#wkCd`), badges `tierBadge(k, z)` (médailles 1/2/3, insignes `br`, `fe`, `pa`) dans les lots et le classement.
- **Ma base** :
  - raids toutes les 5 à 15 min (`rdiNext()`), monstres redessinés (`drawMonster` : gobelin, brute, porteur de bombe, chef), +30 % de monstres et +15 % de butin par village de prestige (`vtTier()`) ;
  - 2e exemplaire de chaque bâtiment sauf le QG dans les villages de prestige (`BDUPK`, `BASEB[k+'2'].dup`, `bK(id)`, `bIds()`, `dupOn()`), production additionnée, 2e tour d'archers et 2e caserne dans les raids ;
  - style par village (`VSTY`, `vsOn`/`vsOff` : couleurs des bâtiments et décos transformées, accents de toit `vsRoofTop`) ;
  - cartes refaites (`terrPre`, `terrSynth`), barricades (`drawWall`) et routes pavées (`baseRoads`, `roadPat`) ;
  - routes aimantées à la route la plus proche (`baseRoadNet()`, cache `BROADP`) ;
  - pendant un glisser, le panneau d'aménagement se cache (`#base.bdrag`) et la carte défile au bord.
- **Saturnus** : les suprêmes de tous les satellites (`_ssatF` … `_ssatGh`) sont dans ses `ids`.
- **Son** : `audioSleep()` coupe tout (master, musique, `BKM.g`, réverb) et suspend l'audio dès que l'app passe en arrière-plan (`visibilitychange`, `pagehide`, `freeze`, `blur`) ; `audioWake()` repart sur un contexte neuf.
- **Cartes en portrait** : avec l'ATH mini, `#lstat` est masqué pendant le choix et les stats passent en pastilles (`#cStat`, `cStatFill()`).
- **Icônes** : plus aucun emoji (`emojiFix` retire ceux qui n'ont pas d'icône, aussi sur le canvas), icônes refaites (Saturne `orbit`, trèfle, galaxie…), glyphe `ghost`, icônes des satellites `satLum`/`satDk`/`satGh` (`SATIC`) et drones `drLum`/`drDk`/`drGh` (`PIC2`).

### v239 · MAJ 120 · Musiques des Backrooms, nouveaux satellites et drones
- Satellites élémentaires `lum`, `dark`, `ghost` (perks `satLum`, `satDk`, `satGh` ; suprêmes `_ssatLum` Couronne solaire, `_ssatDk` Éclipse orbitale, `_ssatGh` Procession spectrale) : effets dans `satTick` (dazzle, curseAdd + darkProc, vulnT + âme qui saute), dessin `drawESat3`, suprêmes dans `drawSupSat2`.
- Drones `lum`, `dark`, `ghost` (`drLum`, `drDk`, `drGh`, max 10) : effets `dazzle`, `curse`, `phase` dans les tirs de drones.
- Ajoutés aux `ids` d'Apollon, Hadès, Shinigami, Saturnus et du Seigneur des androïdes.
- `INVHIT` = 1 s.
- `bkmPick()` alterne strictement les morceaux de `BKM_DG` (Dernière sauvegarde en premier) ; `bkmEnc()` prend `BKM.pre`, puis prépare l'autre. Un morceau n'est sauté que s'il a échoué 3 fois (`bkmBad`).
- `bkmLoad` : un seul morceau en mémoire (plus de préchargement en double), erreurs et attente par morceau (`BKM.errK`, `BKM.retK`) au lieu d'un compteur global, toast qui nomme le morceau et le fichier après 3 échecs (`BKM_NM`).
- `bkmTick` : le morceau ne démarre que quand la normale ET l'inversée sont chargées (sauf si l'inversée a échoué 3 fois), donc l'inversée passe toujours juste après la normale.
- `bkmDecode` : décodage hors ligne en 24 kHz (au lieu de 32 kHz).
- `sw.js` : cache des musiques `survolt-music-v3` (les MP3 gardés sont retéléchargés une fois).

### v238 · MAJ 119 · Évolutions retravaillées et synergies
- **Évolutions** (`TRV`, `trvTick`, `trvAuraTick`, `trvUlt`, `trvFloor`, `trvAura`, `trvTop`) : Lucifer, Zeus, Roi des rats, Thrym et Shinigami laissent une traînée (`G.trl` : lave, foudre, venin, givre, âmes ; sprites pré-rendus `trvSpr`, 4 variantes chacun), ont une aura qui frappe toute seule, et des Survolts plus longs (Lucifer 7 s : anneau de feu + comètes visibles qui laissent des flaques de lave ; Zeus 6 s : cage de 6 piliers ; Rat 6 s : cyclone toxique ; Thrym 6 s : blizzard et pics de glace ; Shinigami 4,5 s : faux + nuée d'âmes). Stats revues (`TRANS[k].f`). `TR_HP` = ×1,4 PV max à la première évolution de la partie (une seule fois, aussi à la reprise d'une partie).
- **Synergies d'éléments** (`elemSyn`, appelé dans `debuffs`) : `e.syn` = tox (feu+poison, flammes vertes ×1,7, propage le poison), plas (feu+électrique, flammes jaunes qui sautent d'ennemi en ennemi), steam, supra, acid (vulnérable), boil, ecl, gtox. Électrisé = `e.zpT` posé par `dmgEnemy` quand la couleur est `C.volt` (pas pour les balles : `NOZAP`) et par l'arc électrique. `stFlame(lava, syn)` a des flammes vertes et jaunes.
- **Drones évolués** : les 6 drones de combat passent à `max: 10` (le bombardier était à 4) ; niveau 10 → `c.evo` (dégâts ×1,4, cadence ×1,2, +1 balle), dessin `drawDroneEvo`.
- **Satellites suprêmes** : `drawSupSat2(g, x, y, kind, …)` remplace `drawSupSat` dans `drawSats` : un dessin par type (`SUPSC` : drone, frost, fire, tox, volt, vamp).
- **Barrières** : bouton Améliorer dans le panneau de la barrière (`WNEXT`, `wUpCost` = 80 % du prix du palier suivant, `wUpgrade(i, all)`).
- **Pause sur l'écran des cartes** : `#bCPause` ; `pause()` cache les cartes (`G.cardPause`), `resume()` les réaffiche.
- **Musiques des Backrooms** : `bkmEnc()` tire un morceau à chaque salle de boss et à chaque roulette lancée (`w.st === 'spin'` ou salle verrouillée) ; `BKM.pre` précharge le suivant ; `BKM.bad` évite un morceau qui ne se charge pas ; si la version inversée manque, la normale est rejouée (plus de silence).
- **Divers** : `tankSkin()` garde le skin en éco ; fissures des salles secrètes plus fines (`dgCrack`) ; almanach : filtre « BOSS BACKROOMS » (`BOSS[i].dg`).

### v237 · MAJ 118 · Raids sur Ma base
- **Carte élargie** : `BGW` 40 → 60 (3000 × 1400). Migration `B.v = 3` : positions et décos décalées de +10 cases (`baseInit`, villages d'amis via `vil.v`). `terrPre` : fond et forêt sur toute la largeur, le village d'origine translaté de +500, 2e étang à gauche, arbres en relief ; extras des villages étirés ×1,5 ; `terrSynth` adapté. `bcZmin()` = la carte pile à l'écran en paysage (en portrait, assez loin pour tout le village).
- **Bâtiments qui évoluent** (`BART` surchargé, ancien dessin dans `BART0`) : niveau 1-2 primitifs (QG cabane → maison en bois → maison de pierre + tour de guet → petit donjon, puis le château ; mine : trou + pioche → treuil ; condensateur : cristal sur un rocher ; batterie : bocaux ; labo : table d'alchimiste → cabane ; forge : feu de camp + enclume → appentis ; serre : potager → châssis vitré ; hangar : tente → grange), détails en plus aux niveaux 5-8. Sol : terre battue (1-2), planches (3-4), dalle de pierre (5+) (`bPlat(..., L)`). Helpers `bLogWall`, `bStraw`, `bCabin`, `bFire`, `bFenceRow`, `bTent`, `bArcher`.
- **Décos en relief** (`DECOART`, `dSph`, `dCyl`, `dShadow`, `dBlock`) : toutes redessinées (ombres douces, volumes dégradés, reflets) ; contour à 40 % et sans l'ombre (`DNOSH`). Prix ×1,12.
- **Raids** : `raidTick` (dans `baseLoop`), `raidStart`, `raidEnd`, `raidAbort` (fermer la base reporte de 2 min). Toutes les 25 min (`RDI`), 4 s d'alerte (`RDW`), horde de `3 + lv/4` monstres (`RDT` : gobelin, brute, kamikaze dès le niveau 10, chef tous les 5 raids), PV selon `baseLvl()` et le nombre de raids (les 3 premiers à 60 %). Les monstres visent le bâtiment debout le plus proche, cassent les barrières sur leur chemin (`raidWallAt`), se battent avec les soldats au contact. Défense : Tour d'archers (`arc`, portée `430 + 30 × niv`, flèches), Caserne (`cas`, soldats qui reviennent après 10 s, +12 % de butin par niveau), jusqu'à 3 familiers (pas en expédition), et le doigt (`raidTap`). Butin par monstre `(2 + 0,0077 × niv^1,5) × type × raidLoot()` → **cagnotte** `B.rd.pot` (coffre près de la Caserne, `drawRaidPot`, aussi pris par « Récolter »). Interrupteur `B.rd.on`. Appeler le raid en avance : une fois toutes les 10 min.
- **Cassé / réparation** : `B.brk[id]` (sauvegardé) → `baseRate` à 0, labo et batterie sans effet, QG cassé = pas de construction ; `bRepair` (30 % du coût du niveau), `raidRepairAll`. Barrières = décos `w_bois`, `w_pierre`, `w_acier` (`WALLK`, solidité `d.hp`, cassée `d.br`, `drawWall` relie les voisines) ; reconstruction pour 50 % (`wRebuild`), en Aménager une barrière choisie se pose en touchant les cases vides. Barre d'actions : barrière touchée (`bWallSel`), bâtiment cassé (Réparer). Volet « Raids » (`renderRaidPanel`) et bouton du rail avec le compte à rebours (`raidLabel`).
- Sauvegarde : `arc`, `cas`, `brk`, `rd`, `hp` / `br` des décos gardés au chargement.

### v236 · MAJ 117 · Skins de balle sur toutes les armes
- **Skin de balle sur les armes** (`wSkin()`, `wRgb()`, `wLt()`, réglage `aBul`) : le skin équipé (sauf Thème, et pas quand des éléments colorent les tirs `SHT`) colore le fusil à rail (halo 2 couches en `LIT` autour du trait + balle premium au bout), les roquettes (corps + balle premium en réacteur), le disque, le laser (`fx2 lzr` : couches de la couleur, balles premium qui coulent dans le rayon), la Tesla (`bolt()` : `rgb` + balle premium au bout de l'éclair quand `BOLTZ`), le lance-flammes (`fsprRgb`, `wFlame`, sauf Lave et Comète déjà orange) et la lame de l'épée (`drawSword(..., bc)` : dégradé + lueur, traînée de la couleur). Skins animés (`WANIM` : bulle, psyché, kaléidoscope, nova, big bang) : teinte qui défile (par pas de 15° pour garder les sprites en cache). Toxique : gouttelettes qui tombent. `shotKey()` : avec `aBul`, un skin de balle choisi passe avant les tirs d'un skin légendaire.
- **Aura de l'épée** (`swAura`, réglage `aSword`) : lueur allongée (`swGlow`) de la couleur de la rareté (`RARS[swR]`), taille `0.55 + 0.32 × rareté`, étincelles qui courent sur la lame dès Mythique.
- **Effets des éléments** (`stFx`, `stList`, `stIco`, `stFlame`, réglage `aElem`) : brûlure = langues de flamme + liseré ; poison = voile vert, anneau pointillé qui tourne, gouttes ; givre = éclats de glace ; gelé = bloc de glace ; infestation = vers ; + une icône par effet (feu, poison, sang, givre, glace, malédiction, infestation, lumière, bulle) au-dessus de l'ennemi (l'œil de la malédiction est devenu l'icône). Coupé : pas de particules d'effet (`AELM()`) et l'ennemi clignote de la couleur de l'effet (plusieurs effets : chacun son tour).
- **Rubrique Animations et effets** (`ANIK` = `aGem`, `aElem`, `aWorld`, `aBul`, `aSword`, OUI par défaut, dans `ECOK` donc coupés et grisés par l'économie d'énergie) dans Affichage, sous-titre `.optsub` (`§anim`). Les tirs colorés (`tint`) passent de En partie à Affichage, sous l'économie d'énergie. `aGem` : grosses gemmes sans rotation ni pulsation. `aWorld` : `drawWorldDeco` sur un temps figé (`Tw`), bord de l'arène et fissures de lave immobiles.
- **Cartes de perk** : en économie d'énergie, `html.eco` arrêtait toutes les animations en boucle, dont le segment du niveau qui va arriver ; `.card .pips i.nx` et `.tcpips i.nx` clignotent de nouveau.
- **Ma base** : `bcZoom` corrigeait le zoom APRÈS avoir placé la vue (`bcClamp` remontait `BC.z`), d'où le saut vers la gauche ; maintenant `bcZmin()` borne le zoom avant. `bcBox()` / `bcFitZ()` : vue d'ensemble de tous les bâtiments (`bcHome`, utilisée à chaque ouverture : `BC.init = false`), dézoom jusqu'à 72 % de cette vue ; au-delà de la carte, la prairie continue en miroir, assombrie.
- **Garage en portrait** : toucher un équipement sur le tank (`eqBub`) ouvre `#eqDetail` en bulle (`.eqbub`, flèche vers l'emplacement `--bx`) avec sa ligne de niveau d'emplacement (`slotRow(k)`, extrait de `renderSlots`) ; emplacement vide : bulle avec la ligne de niveau. Le détail n'est plus dupliqué dans l'inventaire. Paysage inchangé.
- **Classement** : `openLb` ouvre sur `focusW` / `meta.world` (Monde 1 sinon), plus sur Infini.
- **Phaseur singulier** (`blink`) : point d'arrivée recalculé au moment du saut à au moins 120 px de ton tank (10 essais autour), et sa ruée s'arrête au contact avec un rebond (il restait coincé dans ton tank et enchaînait les dégâts de contact).

### v235 · MAJ 116 · Boss des Backrooms un peu moins brutaux
- `mkBoss` : `if (G.dg && !mini) e.dmg *= 0.9` après les multiplicateurs de boss. Les boss d'étage des Backrooms (Hurleur, Directeur, Chose du Bassin, Souriant, Innommable, dans les 3 mondes) font 10 % de dégâts en moins sur tout ce qui découle de `e.dmg` (contact, balles, mains, ruées…). PV, patterns, vitesse et mini-boss de la roulette inchangés.

### v234 · MAJ 115 · Les boss ont une voix
- **Moteur de voix** (`vxVoice(o)`, juste après `howlSfx`) : synthèse WebAudio, aucun fichier. Une « gorge » = scies (2e et 3e gorges désaccordées `det`, octave dessous `sub`, octave dessus `oct`, triton `tri`, quarte dessous `low`) avec vibrato (`vib`/`vr`) et tremblement (`jit`), souffle (`rasp`, ou `mute` pour le souffle seul), raclement de gorge (`fry`/`fryD`/`fryEnd`, modulation d'amplitude), voix robotique (`ring`/`ringM`), hauteur qui saute (`glitch`), puis 3 formants (`VXV` : a, aa, e, i, o, u, m ; `form` = taille de la gorge), distorsion (`dist`, courbes en cache), filtre (`lp`/`lpEnd`), enveloppe (`env`), panoramique (`pan`/`panEnd`) et réverbe sombre partagée (`VX.rev`, 2,6 s, coupée en économie d'énergie). Sortie `VX.out` (×0,42) → `master` : les voix suivent le volume des bruitages et le mode muet. 13 voix en même temps au plus (6 en économie d'énergie). `vxAt(s, fn)` décale tout ce que `fn` joue. Pas de `disconnect` (débrancher la réverbe en cours de route faisait un clic) : comme `tone()`, le navigateur libère tout quand les sources s'arrêtent.
- **Gestes** (`VXG`) : inspiration, respiration, chuchotement (syllabes de souffle, `vxSyl`), bulles, grondement. **Voix par boss** (`VXB`, clé `VXK` par nom) : `hurl` (hurlement à deux gorges, cri aigu, râle), `smile` (ricanement aigu + écho grave, chuchotements, cri strident), `name` (gémissement bouche fermée, déchirure + cri, chœur de plaintes), `dir` (parole inconnue robotique, aboiement, rire grave), `pool` (rugissement mouillé sous l'eau, gargouillis, bulles), `mini` (mini-boss des Backrooms : grognement). **Seigneurs** (`VXLD`, réglages `VXL` par Seigneur) : rugissement avec inspiration, gorge à l'octave, cris de damnés (Apocalypse), chœur cosmique (Mondes), voix qui saute et robotique (Dimensions), grondement ; rire grave, chuchotements tout autour, respiration, dernier cri de 4,5 s ; `vxWarn` pendant l'alerte.
- **Quand** (`vxEv(e, ev, force, at)`, pause de 2,1 s entre deux cris, 2,6 s pour les Seigneurs, sauf événements forcés) : arrivée (`mkBoss` +0,7 s, `eggSpawn`), début d'attaque (`vxPat`, 55 % / 70 %, sauf les attaques qui ont leur cri au bon moment : hurlement, échos (chaque tête crie à sa place), ruée à quatre pattes, ruée + jumpscare, traque (chuchotements puis cri dans ton dos), rictus (rire), mains (plainte)), bruits de fond toutes les 5-9 s (4-7 s pour les Seigneurs, `vxTick`), rage à 50 % puis 20 % de vie, mort (`bossDown`, `miniDown`). Volume, côté et réverbe selon où est le boss (`vxPos`). Les anciens sons synthétiques du Hurleur restent si les voix sont coupées.
- **Réglage** `bvox` (Réglages > Musique et son > Voix des boss, OUI par défaut, enregistré) ; en le remettant sur OUI, on entend un petit ricanement.

### v233 · MAJ 114 · Musique des boss des Backrooms
- **Décodage de secours** (`bkmDecode`) : si le décodage « hors ligne » (`OfflineAudioContext` 32 kHz) ne répond pas en 8 s (ni réussite ni erreur, possible sur certains iPhone), on décode avec le contexte audio normal ; 20 s de plus sans réponse = échec. Avant, le morceau restait « en chargement » pour toujours (`BKM.ld[u]` jamais vidé) et le boss n'avait pas de musique.
- **Nouvel essai** (`bkmLoad`) : après un échec, on attend `BKM.retry` (3 s × nombre d'échecs, 30 s au plus) au lieu de réessayer 10 fois par seconde puis plus jamais (`BKM.err > 6`). Les erreurs repartent de zéro à chaque étage. `console.warn('[musique] …')` dit ce qui a raté.
- **Fichier manquant** : `bkmOk(r)` refuse une réponse HTML (certains hébergeurs renvoient la page du jeu avec un code 200 quand un fichier manque). Si les deux chemins (`musiques/…` et à côté de `index.html`) manquent, un message le dit une fois pendant le combat. Le service worker ne garde plus une page HTML à la place d'un MP3, et son cache des musiques passe en `survolt-music-v2` (efface une éventuelle mauvaise copie).
- **Jamais de silence** : la musique habituelle n'est coupée que si le MP3 joue vraiment (`BKM.srcs.length`) ; si la lecture plante, le morceau est retiré, `bkmStop()`, et il sera rechargé.

### v232 · MAJ 113 · Ma base réparée et ton vrai tank partout
- **Ma base** : la couche `.bui` n'utilise plus `zoom` (avec `--uiz` < 1, la largeur en % était divisée sans être réduite : monnaies, colonne de droite et volet hors de l'écran, `#base` qui défilait de côté). Elle est réduite avec `transform:scale(var(--uiz))` depuis le coin haut gauche, et les marges d'encoche passent par `--bt/--bl/--br/--bb` (= `--it…/--uiz`). `#base.coc` en `overflow:clip`, `scrollLeft` remis à 0 à l'ouverture. Badge du village : `max-width:330px` (plus de % circulaire qui le tronquait en paysage).
- **Aménagement** : barre compacte façon boutique (`#base.coc #baseEditBar`) : titre en police du jeu, une ligne d'aide courte `.bedh2` à la place du long paragraphe, décos sur une rangée, prix courts (« ◆ 3 000 ») et badge `2×2` en coin (`.bdz`). L'aide « glisse pour te déplacer » se cache quand les actions d'un bâtiment, le volet ou l'aménagement sont ouverts ; les boutons de zoom se cachent sous le volet.
- **Ton vrai tank partout** : `myTank(g, x, y, ang, s, r, o)` dessine ton tank avec ton skin (`mySk()`), sa teinte Chroma (`legTintH`), ton accessoire et les réglages d'apparence (`tkhMe()`). Utilisé par les cartes d'atouts (`cannonPreview`, avec `tankSkin()` comme en partie), la photo de profil (`avatarCv`, ton propre avatar), l'almanach, le tuto et le tank qui patrouille dans la base. Le Garage (`drawEqTank`) prend aussi la teinte Chroma. L'aperçu d'une couleur montre ton skin quand il est Chroma (sinon l'hexagone, la couleur ne changeant pas un skin légendaire normal).
- **Apparence du tank dans les aperçus** : `preview()`, `tryAnim` et `drawEqTank` appliquent `TKH` (évolution du châssis, décor, arme coupés). Seule la vitrine « prochaine étoile » du châssis (`preview(..., st)`) montre toujours l'évolution, c'est son but.

### v231 · MAJ 112 · Ma base, Singularité et Hurleur
- **Garage** : les hauteurs plein écran (`.land #garage .panel`, volet Équipement, colonnes des Runes) sont divisées par `--uiz` (la feuille est zoomée : avec une petite interface, le volet s'arrêtait aux 3/4 de l'écran). Même correction pour la liste du chat. Chance des emplacements : `SLVFX.coque` (au lieu des Chenilles).
- **Garage animé** : `gTween` (stats et puissance qui défilent, flash vert/rouge), `eqTankLoop` (le tank respire, saute quand on équipe `eqHop`, tourne quand on le touche `eqSpin`), onglets `.gin` / `.gbump`, objets qui réagissent au toucher, emplacement qui s'illumine (`.gflash`). Rien de tout ça en économie d'énergie.
- **Transformations** : `trsOf(id)` (toutes les transformations d'un perk) → plusieurs puces sur les cartes (`.trchips`), plus les évolutions de niveau 2 (Singularité, Dieu suprême une fois transformé). `tankSkin()` ne prend plus le skin de la transformation : le décor `drawTrans` s'ajoute par-dessus le skin du joueur. HUD (`updTrProg`) : pastille de l'évolution active (`.tract`) + Singularité (`.lv2`) + Dieu suprême. Pause : chaque transformation, le Dieu suprême et la Singularité ouvrent `trInfo(k)` (comment l'obtenir, ce qu'elle donne, Survolt, perks qui comptent, cochés). `trUltBtn()` remet le bouton Survolt à la reprise.
- **Singularité dimensionnelle galactique portative** (`TRANS.sing`, `lv2`) : Saturnus + Seigneur des androïdes (`SINGK`, `singOk`, `singCount` sur 12), même déjà transformé (le Dieu suprême reste au-dessus). `transform('sing')` applique les évolutions manquantes ; `P.trL` garde la liste (sauvegardée dans la reprise). `singTick` : trou noir `SING_R` = 205 qui arrête 100 % des tirs ennemis et en renvoie la moitié (`swReflect`). Survolt `HORIZON DES ÉVÉNEMENTS` (aspiration, dégâts, tous les tirs de l'écran avalés, 12 drones via `trDrones`, supernova). Saturnus : 70 % des tirs (un tirage par tir, `b.satR`).
- **Le Hurleur** (`BOSS[10]`, `horror: 3`) : `howlerDraw` / `howlerHead` / `howlerEyes` (corps décharné, bras griffus, mâchoire qui descend jusqu'à la poitrine), patterns `howl` (3 ondes `fx: 'sonic'` avec une brèche, terreur `P.fearT` = vitesse ×0,6), `echo` (têtes-échos fx2 `hghost`, une seule est la vraie), `crawl` (zigzag à quatre pattes), plus `stalk` et `lunge` (jumpscare `howl`). Hurlements au loin sur l'étage, `howlSfx`.
- **Ma base** : écran plein, carte en fond (`#base.coc`), interface `#bUI` (badge, monnaies, icônes `bRail`, barre d'actions `renderBaseCtx`, volet `bDrawerShow` qui reprend les anciens panneaux). Bâtiments redessinés (`BART`, `bHouse`, `bTower`, `bBox`, `bScaffold`, `bBadge`), dessinés du fond vers l'avant, rebond au toucher (`bTap`), chiffres et pièces qui volent (`bFloats`, `bCoins`), heure réelle (`bNight` + lumières `bLights`), nuages et oiseaux (`bAmbient`), élan quand on lâche la carte (`bPan.fl`), zoom par défaut plus grand en portrait.
- **Notifications de la base** : `baseEvents()` (stock plein, chantier fini, familier de retour) ajoutés à `notifPlan()` ; dans le menu, une carte prévient aussi (toutes les 20 s) et le point rouge compte les familiers de retour.
- **Économie d'énergie** (`meta.opt.eco`, `ECO()`) : coupe à la lecture `ECOK` (évolution/décor du châssis, accessoire, tirs colorés, stats en direct) sans toucher aux réglages (grisés dans les options), skins animés → skin de base, `DPR` ≤ 1,25, particules ≤ 140, fond du menu figé (1 image/s, aussi quand Ma base est ouverte), Ma base à 30 images/s sans nuages, `html.eco` : boucles CSS jouées une seule fois, plus de flou. Taille d'interface `MINI` (0,66).

### v230 · MAJ 111 · Musiques et salles secrètes
- **Musiques en fichiers** (dossier `musiques/`, MP3 128 kb/s, à mettre en ligne avec le jeu ; si un fichier n'y est pas, il est cherché à côté de `index.html`) : `BKM_T` = paires normale/inversée `cartouche` (les 3 Seigneurs), `signal` et `sauvegarde` (boss des Backrooms et roulette maudite, `BKM_DG`). `bkmWant()` choisit le morceau (combat des Seigneurs `G.eggFight` → `cartouche` ; salle du boss verrouillée avec un boss vivant ou en train d'apparaître → `r.bkm` ; joueur dans la salle de la roulette, avec 160 px de marge pour sortir → `r.bkm`). `dgFloor` tire un morceau par étage (le même pour le boss et la roulette, jamais deux fois de suite) et le précharge ; `dgRestore` reprend celui préchargé.
- **Lecteur** : `bkmLoad` (fetch → `bkmDecode` en 32 kHz via `OfflineAudioContext`, sinon `AC.decodeAudioData` → `bkmTrim` coupe les silences du début et de la fin), au plus 2 morceaux en mémoire, rien n'est téléchargé si la musique est coupée. `bkmTick` (appelé par `musTick`) enchaîne normale → inversée → normale… sans trou (sources programmées 1,5 s à l'avance), volume = `musVol()` (×0,6 en pause), fondu de 0,9 s à l'arrêt ; la musique procédurale est coupée pendant ce temps (`musApply`). Les buffers sont libérés après 20 s hors Backrooms/Seigneurs.
- **Service worker** : cache à part `survolt-music-v1` pour les `.mp3` (cache d'abord), gardé d'une version à l'autre (changer `MUS` si un morceau change).
- **Salles secrètes** (pas en multijoueur) : `dgGen` ajoute une salle `secret` sur une case vide collée à des salles (poids `n³` selon le nombre de voisins), jamais collée à la salle du boss. `dgGeo` ne crée pas la porte tant que `S.so[d]` n'est pas ouvert (`S.hid` côté salle secrète, `r.hn` côté voisin) ; `dgDirs` garde ces passages libres d'obstacles (`dgDoorZone`, `dgConn`). Fissures `dgCrack` sur le mur une fois le voisin visité. `dgBlast(x, y, R, deco)` ouvre le passage (`dgSecretOpen` : recalcule `dgGeo` en gardant `lock`/`cur`) : roquettes (`rocketBoom`), mine du dash (fx2 `mine`), bonus `bomb`.
- **5 salles** (`DG_SEC`, `r.sp`, obstacles `dgSecObs`, contenu `dgSecFill` à la première entrée) : La Réserve (ampoules + soin), Le Coffre oublié (`r.chest` → `dgChestGive`), Le Sanctuaire (soin complet + égide 8 s), La Salle aux bonus (4 bonus `pkPool`), La Cache (diams + coffre `sr`/`ur`/`mt`). Butin `r.loot` (`dgLootGive`, `dgLootDraw`), `r.got` quand tout est pris. Mini-carte : `question`.
- **Sauvegarde** : `dgPack` ajoute `[sp, so, found, got]` (index 6) pour la salle secrète (`dgSecUnpack` dans `dgLoad` et `dgRestore`) ; une salle secrète pas encore vidée redonne son contenu à la reprise.
- **Culs-de-sac** : `dgGen` exige assez de culs-de-sac (3, ou 4 à partir de l'étage 2) ; boss, roulette, trésor (et repos) en sont toujours.
- **Murs de déco** : seule la mine du dash les casse (`dgBlast(..., true)` dans les Backrooms, `wallBlast` dans les mondes).

### v229 · MAJ 110 · Nouveaux boss et horreurs
- **Boss** (`BOSS[14..17]`) : `LA REINE ASTRALE` (Monde 4, `BHOME`), `LE BASILIC` (Monde 6), et deux horreurs des Backrooms `LE SOURIANT` (`horror: 1`) et `L’INNOMMABLE` (`horror: 2`). Ces deux-là gardent les étages 2 et 3 de chaque zone des Backrooms (`G.dgHB`, ordre au hasard). La Singularité reste le boss final du Monde 8. Mode Infini : les deux nouveaux boss entrent dans la liste.
- **Mini-boss** (`MINIB[14..16]`) : `FAUCHEUSE`, `MÉDUSE`, `FOURNAISE`.
- **Dessins** : `BLOOK` (dégradés, lueurs, animations) ; horreurs dessinées par `horrorDraw` (`smilerDraw`, `namelessDraw`, `smileFace`, `namelessHead`), visibles dans le noir via `horrorLum` (dans `dgDark`), sans la silhouette `dgCreep`.
- **Nouveaux patterns** dans `bossAI` : `petals`, `helix`, `starfall`, `scythe`, `cage`, `pulse`, `venom` (globes en cloche → `toxBoom` → flaque `epool` de type `tox`), `fireballs` (`e.fbs` en orbite puis tirs guidés → `fireBoom` → flaque de feu), et pour les horreurs `stalk` (disparition + réapparition derrière toi), `hands` (hazards `hand` avec `boneHand`), `grin`, `lunge` (lumières coupées, ruée, `jumpscare()`). File d'effets différés `e.q`. Variantes ajoutées aux anciens boss et mini-boss.
- **Tirs** : `eb2()` (options `turn`, `acc`, `wait`, `air`, `boom`, `fx`) ; `fxBullet()` dessine `fire`, `tox`, `drop`, `star`. Flaques des boss = zones `ep` (dégâts toutes les 0,55 s, `epDraw`).
- **Jumpscare** : canvas `#jsCv` au-dessus du HUD, 0,95 s, cri + secousse ; option `meta.opt.js` (Réglages > Jumpscares, gardée par `merge`).
- **PV** : boss ×1,25, mini-boss ×1,15 (dégâts inchangés).

### v228 · MAJ 109 · Butin et Almanach
- **Défaite** (fin de partie sans victoire ni abandon, hors démo/Backrooms/multi) : `G.drops`, `G.runes`, `G.chDrops` réduits au meilleur de chaque (`G.lossCut` = nombre perdu, affiché dans `#oLoot`).
- **Flaques bonus** : `toxp` 150 → 270, `lavap` 140 → 260, `icep` 175 → 300.
- **Cartes de perks** : `.almwd` « MONDE n » (`perkW(u)` > 1) ; « Apparaît à partir du Monde 6 » retiré du texte d'Onde de recul.
- **Almanach** : `almF.psort` ('' = monde, 'typ', 'el') regroupe les perks (`t_atk/def/mob/spe/dr/sat/sup`, `e_<transfo>`, `e_none`) ; `almClaimAll` et `almAllUi` filtrent avec `almInTab(k, almTab)`.
- **Bandeau NOUVEAU** : placé après `.phead` ; `newGo` sur le profil ouvre « Personnalisation » et le sous-volet (`bd`, `bg`, `fx`, `tt`, `av`) avant de chercher la case.

### v227 · MAJ 108 · Perks qui s'attirent
- `rollCards` : avant les perks déjà pris, pour chaque transformation (hors Dieu suprême, hors celle déjà active, hors défis) avec `nh = transCount(k)` entre 1 et 5, tirage à `(nh + 1) %` ; en cas de succès, une carte du groupe (`ids`, ou groupes encore vides de `grp` pour Guts) est ajoutée, en priorité un perk pas encore pris. N'importe quelle rareté, dans la limite de `cap`.

### v226 · MAJ 107 (suite)
- Pause (`pTrans`) : deux grilles, « Éléments » (+ Dieu suprême) puis « Autres transformations » (`.ptrsub`).
- `updTrProg` : plus de `L.splice(4)`, toutes les transformations commencées s'affichent. Classe `.few` (≤ 4) pour garder les noms ; au-delà, nom caché (sauf 5/6 et Dieu suprême), et le dock passe sur 2 lignes (`wrap-reverse`), en paysage limité à 40 % de large entre le stick et le DASH.

### v225 · MAJ 107 · Garage en paysage
- `#eqSlotsW` (titre + `#eqSlots`) est déplacé par `eqSlotsPlace()` : fin de `.eqwrap` en paysage, début de `.invwrap` en portrait (appelé dans `renderGarage` et au changement d'orientation).
- Paysage, onglet Équipement : le panneau fait exactement `--sh - --it` de haut (`:has(#gEq:not([hidden]))`), `#gEq` prend le reste, les deux colonnes défilent seules (plus de `sticky`, plus de défilement global qui laissait un vide en bas).
- `SLVFX` : la chance (`slLk`) passe de l'Amulette aux Chenilles.

### v224 · MAJ 106 · Emblèmes et confort
- **Invincibilité** : `INVHIT` 0,9 → 0,55 s. Dans `hurt`, `G.combo = 0; shake; vib; sfx.hurt()` étaient passés dans le commentaire en v216 : ils sont rétablis.
- **Compteurs de transformation** : `#trProg` sort de `.hudl` et devient `.trdock` (bas de l'écran, centré). Nouveaux emblèmes SVG `trEmb(k)` (`TR_GLY` : médaillon dégradé + motif par transformation), aussi dans la pause (`pTrans`).
- **Guts** : le groupe `['regen']` devient `['mt_berserk', 'mt_rage']`.
- **Pause** : `.screen.dim .phead::after` (ligne de 1 px) se plaçait au milieu de l'écran car l'en-tête de la pause est en `position:static` → masqué dans `#pause`.
- **Cartes de perks** : `.almbd` (livre gris + NEW si `meta.alm['p:'+id]` absent, coche verte sinon).
- **Bandeau NOUVEAU** : bouton, `newGo` ouvre le volet (`lookOpen`, `focusSk/Ac/Bul`) et fait défiler jusqu'à la case (`.nflash`).
- **Chroma** : `tintCtx` expose `__raw`/`__H` ; `TK_FR` garde le contexte teinté (l'avant de l'anneau/disque était jeté car `F.g !== g`) ; `divWings` et `pfxDot/pfxSD/pfxRayAt` teintent leurs sprites.
- **Adrénaline** : `#hud .bchip` (4 colonnes) écrasait `.bchip.pchip` (3 colonnes) → la barre avait 0 px. Durée max calculée selon le niveau.
- **Almanach** : `#almAll` / `almClaimAll` (tout marquer vu + tous les diams).
- **Garage** : « Niveaux des emplacements » au début de `.invwrap` ; en paysage, hauteur basée sur `--sh` (hauteur réelle du stage) au lieu de `100dvh`.

### v223 · MAJ 105 · Androïdes et Guts
- **Seigneur des androïdes** (`TRANS.andro`, `bt` = libellé court du bouton Survolt) : `ids` = les 6 drones (`drEsc`, `drFire`, `drIce`, `drTox`, `drVolt`, `drBomb`). Bonus : drones +2 niveaux (`s.cmp`), `sumK` ×1,8, `s.andro` (dans `compList` : 2 androïdes d'élite `axesc`/`axvolt` et tous les drones 35 % plus rapides), +20 % PV, +10 % vitesse. Survolt : PROTOCOLE OMÉGA (`G.trFx.ds`, 12 drones qui orbitent et tirent, puis plongent et explosent à la fin). Aura : anneau hexagonal holographique et visière.
- **Guts** (`TRANS.guts`) : `ids` vide (pour ne pas colorer les perks communs), `grp` = 6 groupes « l'un ou l'autre » (Calibre · Plaques d'acier ou Bouclier · Réparation · Propulseurs · Coup critique, Exécuteur, Point faible ou Bourreau · Blindage) et `cond` = `gutsSword()` (épée Mythique ou mieux équipée). `transCount` gère `grp`/`cond`. Bonus : dégâts ×1,6, lame ×1,6 (`bsize`, `range`, `swR` 6), +35 % PV, −20 % dégâts reçus, 6 % de vol de vie, critiques +0,6, cadence +20 %, `berserk`. Survolt : FURIE DU BERSERKER (5 s intouchable, lame géante qui tourne, coup final avec fissures). Aura : flammes rouges, plaques à pointes, lame dans le dos.
- `perkEl` ignore `andro` et `guts` (pas de couleur d'élément) ; `TRIC` / `TR_IC` ont leurs icônes ; la pause (`pTrans`) et l'Almanach les listent.

### v222 · MAJ 104 · Almanach interactif
- **Fiche sous la case** (tous les onglets sauf Éléments, qui a déjà la sienne) : `renderAlm` remet `.almtop` à sa place avant de redessiner, puis `almPlace` l'insère après la dernière case de la ligne de la case choisie (`button.sel` / `button.foc`), avec la flèche (`--ax`) et la couleur de la case (`--ac`). `almNav` (flèches `.almnb`, ou glisser à gauche / à droite) clique la case voisine ; `.almpos` affiche la position. Sans sélection, `.almtop` est caché (`.idle`). Les règles génériques `.almgrid button / canvas / .it / .cls` ont `:not(:where(.almtop *))` pour ne pas toucher l'intérieur de la fiche (même spécificité qu'avant).
- **Perks** : pastilles Monde / Niveaux / Élément / Suprême sous la description.
- **Musique** : `musTick` ne programme plus jamais une note dans le passé (avant, avec un retard de moins de 0,1 s, l'attaque sautait d'un coup : les « clics »), avance de 0,4 s ; attaque minimale de 6 ms (`mNote`, `mGtr`) ; montée de 1,5 à 2 ms sur les percussions de bruit ; basse du Monde 2 adoucie (0,072, coupure 650 Hz).
- **Chrono** : la v221 (reprise après un perk hors chrono) est annulée, on revient au comportement de la v220.

### v220 · MAJ 103 · Toute la puissance
- **Puissance** (`totalPowRaw`) = stats (`powerRaw`) + familier (`petPow`) + châssis (`clsPow`) + améliorations (`upgPow`).
  - `powerRaw` compte maintenant aussi la défense (`armor` × 900, plafond 60 %), le vol de vie (`vamp` × 2 500), les dégâts critiques (`(critMul − 2)` × 160) et la chance (`lk` × 1,5).
  - `upgPow` : chaque niveau d'atelier (`shopLvPow` : `(1,5 + 0,04 × base)` × `(L + L(L+1)/80)`, donc un peu plus à chaque niveau), chaque rune portée (`runeFlat` : 8 × (rareté + 1)), chaque point de talent (× 5) et chaque niveau de bâtiment de la base (× 4). Toutes les cartes de l'atelier affichent donc un ⚡.
  - Recalcul chez les joueurs : rien n'est stocké, la puissance se recalcule à l'ouverture. `powMig` renvoie une fois le profil en ligne (`save_profile`, `st.pw`) pour que classements et amis voient la nouvelle valeur (`meta.powV = 2`, gardé par `merge`). La sauvegarde de jeu n'est pas modifiée.
- **Menu Puissance** (`openPow`) : total, barre segmentée par source, puis une ligne par source (`POWSRC`) qui s'ouvre en volet (`powDetail`) : objets portés (vrais visuels) et bonus de set, châssis (rareté, niveau, étoiles, bonus), paliers par emplacement, familier, atelier par catégorie (`SHCAT`, icônes `SHOPIC`), talents par branche, niveau joueur, runes, bâtiments, tank de base, et « Comment c'est calculé ». Les parts viennent de `powCut` (on retire une source à la fois) ramenées au total ; « Tank de base » = le tank sans aucune amélioration.
- **Transformations** : `pTrans` dans la pause (8 éléments + Saturnus avec leur compteur sur 6, point allumé à 2 perks, et la carte Dieu suprême avec ses 8 pastilles). La pastille Dieu suprême revient en jeu (`updTrProg`, dès que 2 éléments sont commencés) ; en portrait, les pastilles passent à la ligne (`max-width` 46vw).
- **Chrono** (`G.rt`) : ne tourne plus pendant le choix des perks (`state === 'cards'`), sauf en multi où le monde continue ; il tourne toujours en pause.
- **Diams** : `JETK = 0.6`. Fin de partie (`G.jet` × `JETK`, victoire +2), boss 1 (final 2), mini-boss 30 % de +1, boss secret +6, Backrooms, coffres, succès (`ACHR`), connexion (`LOGIN`), paliers de quêtes (`QMD`, `QMW`), piste gratuite du passe, roue de fin de monde, tournoi (`WK_TIERS` et classement), quêtes multi, maîtrise, voyages, niveaux de base (`BLVR`), condensateur de diams (`raf`), expéditions, Seigneurs, bonus de bienvenue (60), almanach vidé au prestige. Inchangés : packs, piste premium, vidéos récompensées, échange nuggets → diams, tuto.
- **Décors** (`drawWorldDeco`, sprites en cache `wdSpr`) : M1 pistes à pastilles percées, puce (`chip`) et impulsion avec traînée (`wdAlong`) ; M3 grille `wdVent` + hélice `wdFan` qui tourne + chaleur ; M4 fissure fixe par case (`wdCrack`) avec branche, éclair blanc et étincelles ; M6 étoiles plus fines, croix de lumière sur la plus brillante ; M7 trou noir `wdHole` (disque derrière/devant, anneau de photons, point chaud qui tourne) ; Infini rune `wdRune` (4 glyphes) et anneau en pointillés.

### v219 · MAJ 102 · Éléments, Chroma et nouveaux stuffs
- **Almanach > Éléments** (onglet `elem` dans `ALM_TABS`, `renderAlmElem`, `elemSheet`, `almEl`) : 8 cartes (`ELK`) avec un emblème animé (`elemCv` / `elcvAnim` : la tempête de l'élément en miniature via `stGroundImg` + `stSpr`, et le glyphe `TRIC`), compteur de perks découverts, tag « Monde X » si l'élément n'est pas encore atteint (`EL_W`). Fiche : effet sur un ennemi et sur les tirs (`ELFX`), perks (`perkIcon0`, fiche au toucher), stuff élémentaire, tempête et suprême (`ELST`), transformation (`TRN` = 6) et Dieu suprême (`GODN` = 2). La fiche monstre (`.almtop`) est cachée sur cet onglet (`.elhide`), la grille passe en bloc (`.elgridw`).
- **Clignotement de l'Almanach** : `sheetKick` (transform sur la feuille à la fin du défilement, contre les volets vides sur iPhone) « accrochait » les panneaux fixes à la feuille. `kickBlock` saute le kick quand un panneau fixe est ouvert (`.almtop.pop`, `.stdet`, `.cselov`, `.qres`, `.drag`, `.basecv`).
- **Stuffs** (`GSETS`) :
  - Prédateur : +2 % de vol de vie à 2 pièces, +3 % de plus à 4 (`s.vamp`, plafonné à 5 % des PV max par seconde comme la rune vampire).
  - Furtif : Survolt chargé 15 % plus vite à 2 pièces ; à 4 pièces encore ×1,2, +1 s et +15 % de dégâts pendant le Survolt (`ultRate`, `ultDur`, `ultDmg`).
  - 8 stuffs élémentaires (champ `el` = clé de `TRANS`) : `orage` (chain +1 / elem +2, cadence ×1,1), `brasier` (burn / burnLvl +1, elemF +2), `givre` (frost +1 / cryoDash, elemI +2), `venin` (poison +1 / poison +1, miasma +1), `carmin` (bleedCh +0,1 / +0,1, hemo +1, vamp +0,02), `necro` (sum +1 / sum +1, soul +2), `aurore` (regen +1, halo +1 / elemL +2, bless +1), `neant` (curse +1 / shade +1, elemD +2). Ils tombent comme les autres sets non légendaires.
  - Dessins : `gElemSet(motif, couleur claire)` dans `GART` (coque bouclier, chenilles, amulette losange, anneau à pierre ronde) avec l'emblème `gMotif` (bolt, flame, snow, skull, blood, ghost, sun, moon).
- **Coffres** : `#bChSkip` (PASSER, ou toucher le coffre : `chSkip`), réglage `meta.opt.chFast` (`#bChFast`, ouverture sans roulette), `#bChAll` (`openAllChests` : ouvre tout, `mergeLoot` additionne les monnaies et trie les objets par rareté avec `lootRi`). Le tirage se fait toujours à l'ouverture, seule l'animation change.
- **Arbre de talents** : la ligne « En plus » devient « Bonus des points » (3 % de dégâts et de PV par point, sans condition, avec ce que le talent donne déjà). Tuto `TTS` (8 étapes) : `talTuto(i)`, `talTutoEnd`, projecteur `ttSpot` mis à jour à chaque image (`ttRel` passe par `getBoundingClientRect` + `px`/`py`, donc marche en mode de côté). Lancé une fois (`localStorage survolt.talT`), à revoir via ? > REVOIR LE TUTO ou Profil > Tout savoir sur le prestige > TUTO DE L'ARBRE.
- **Skins Chroma** : `meta.chroma[id]` (achat), `meta.chrOff[id]` (coupé), `chromaOK` (skins légendaires de `SKINS` avec `line`/`anim`/`deco`), `chromaCost` (prix du skin ×3, divins 2,5 × leurs diams, pack 6 000 ✦), `chromaBox` dans Couleurs (aperçu dont la teinte défile, `tryOn({ hue: 'cycle' })`). `legTintH` ne teinte que si le Chroma est acheté et actif. `TINTC` est vidé au-delà de 20 000 entrées.
- **Récap des nouveautés** : `unlShow` (fin de partie `#oNews` et `unlSheet(..., fresh)` au menu) : puces, cartes à ouvrir (emplacement, planète, gemme d'XP `gemCv`, musique), grille des vrais perks avec fiche au toucher.
- **Décors** : Monde 2 `wdTesla` (bobine en cache : socle, colonne, spires, tore ; sphère qui pulse et arc net `wdArc` en direct), Monde 5 `wdCloud` (3 silhouettes en cache, dessous plat à liseré acide, reflets), pluie en biais, ronds d'éclaboussure et flaque au sol.
- **Sauvegarde** : `merge` garde maintenant `opt.tint`, `vEvo`, `vDeco`, `vWpn`, `vAcc`, `chFast`, `vib` (avant, les réglages d'apparence revenaient à OUI au redémarrage), et `chroma` / `chrOff`.

### v218 · MAJ 101 · Tempêtes élémentaires
- **Tempêtes** (module `STORMS` juste avant `updInc`) : 8 légendaires à 5 niveaux, une par élément. Ids et monde d'apparition (celui de leur élément) :
  - `blizzard` (glace, `WM` = 2), `stVolt` « Cyclone électrique » (w 2), `stFire` « Tornade de feu » (w 2), `stTox` « Ouragan toxique » (w 2) ;
  - `stBlood` « Tourbillon de sang » (w 3), `stLight` « Tempête solaire » (w 3), `stDark` « Vortex d'ombre » (w 4), `stSoul` « Tempête d'âmes » (`wu` 6, comme l'incantation).
  - Niveau dans `s[id]`. Règles communes : zone `stR` = 180 + 24 × niv. ; tous les `stCd` = 7 − 0,4 × (niv. − 1) s ; dure `stDur` = 2,2 + 0,3 × (niv. − 1) s ; coup toutes les 0,25 s de `stDmg` = 0,2 + 0,05 × niv. × dégâts (`stormHit`). Attention : `stormTick` existait déjà (zone tonnerre du bonus), d'où le nom `stormHit`.
  - Effet propre : glace = ralentit et gèle (8 + 2 × niv. %, avec la chance) ; foudre = la foudre tombe sur 1 à 3 ennemis ; feu = brûlure ; poison = poison ; incantation = les ennemis tués reviennent en sbire (10 + 4 × niv. %) ; sang = saignement (20 + 5 × niv. %) et soin ; lumière = éblouit et soigne ; ténèbres = maudit et attire.
- **Suprêmes des tempêtes** (`_sbliz`, `_sstV`, `_sstF`, `_sstT`, `_sstS`, `_sstB`, `_sstL`, `_sstD`, `s.stS[id]`) : zone ×1,6, dégâts ×1,5, +1 s, effet renforcé, et `stormStrike` lance toutes les 0,32 s des éclairs rouges et violets sur 3 ennemis (`colBolt` : éclair coloré, `b.rgb`/`b.core` dans le dessin des éclairs). Icône : vortex + nouveau sceau `supx`, avec le badge de l'élément.
- **Visuel des tempêtes** :
  - couche sol `drawStorms(0)` sous les ennemis : une image en cache par élément, nombre de bras et suprême (`stGroundImg` : brouillard, bras larges, lueurs), qu'on fait tourner, plus les fils lumineux, l'anneau et les arcs du suprême ;
  - couche air `drawStorms(1)` avant le tank : ornements par élément (`stOrn` : pics de glace, arcs électriques, langues de feu, bulles, runes et âmes, épines et gouttes, rayons, tentacules et yeux), traînées de vent, particules en spirale (`stSpr`), éclairs du suprême (`stSupBolts`) ;
  - qualité auto `STQ` : moins de particules si les images ralentissent ou si plusieurs tempêtes tournent ensemble.
- **Chances avec la chance** : table `PLUCK` (libellé, chance de base, montrée sur la carte ou non), `lkRows`, `lkLine`. Bloc « Avec ta chance » dans la bulle du perk, ligne verte sur la carte de la pause et sur la carte au choix. La critique de la bulle compte `lkCrit`. Fureur suprême (`supCrush`), Écho temporel (`omDelay`) et le ×5 de Fortune (`lkCrit5`) sont maintenant multipliés par la chance.
- **Suprêmes** : `--rk-s` passe au magenta (`#ff4fd8`) ; cartes noires avec rouge et violet (`.card.sup`, `.pk.sup` avec barre animée et pastille « SUPRÊME », `.pkpop.sup`, `.unlrow.sup`) ; sceau `supx` (étoile à 8 branches et éclair) à la place de la couronne ; plus de couleur d'élément sur les suprêmes.
- **Apparence du tank** (réglages `vEvo`, `vDeco`, `vWpn`, `vAcc`, OUI par défaut, `visOn`) : `TKH` cache l'évolution du châssis (`cst`), le décor des châssis exclusifs (sauf l'arc du Gardien), l'arme du canon, l'accessoire et ses particules, seulement sur ton tank en partie.
- **Roue de fin** : après le boss final, `spawnWheel(true)` la pose à 210-300 de distance, et `G.winT` reste bloqué tant qu'une roue est à prendre, tourne ou vient de donner son gain (bannière « Dernière roue ! »).
- **Lune orbitale** : légendaire (1 400 diams) ; dessinée en deux passes (`drawAccB` avant le tank pour la moitié haute de l'orbite, `ACCP`) partout où un tank est dessiné. Aperçu « Ton tank » du Look animé (`tryOn({ idle: 1 })`).
- Emojis : plus d'emoji dans les textes du jeu (chance ×5, parchemins, ampoules, clé, roue…) ; les emojis restants du menu reçoivent un picto (`EMOJI`). Atelier : `m_lk` s'appelle « Talisman » (le perk « Trèfle à quatre feuilles » garde son nom). Portrait : les en-têtes des écrans descendent sous la bande floutée par iOS.

### v217 · MAJ 100 · Le Survolt à l'atelier
- **Trois améliorations dans la rubrique SURVOLT de l'atelier** (`SHOP`, `SHCAT` `pow`, pictos dans `SHOPIC`). Chacune a 100 niveaux et les prix de `shopCost` :
  - `m_ultD` « Décharge lourde » (base 120) : `s.ultDmg += 0.01` par niveau. Pendant le Survolt (`P.over > 0`), `dmgEnemy` multiplie tous les dégâts par `ultDmgK(s)`, onde de choc du déclenchement comprise (elle part après `P.over = ultDur`). Jusqu'à +100 % ;
  - `m_ultZ` « Amplificateur d'onde » (base 100) : `s.ultRad += 0.005` par niveau. `ulti()` multiplie par `ultRadK(s)` le rayon de `shock` (300), l'anneau (420), la zone qui efface les tirs ennemis (360), les éclairs et l'anneau du skin. L'explosion dessinée (`G.ufx.z`) grandit pareil. Jusqu'à +50 % ;
  - `m_ultF` « Surrégime » (base 120) : `s.ultFire += 0.01` par niveau. La cadence pendant le Survolt passe de ×2,2 à `ultFireK(s)`, jusqu'à ×3,2 (dans le tir et dans les stats en direct).
- Coût : environ 235 à 280 nuggets le premier niveau, 5 à 6 millions le dernier, 124 à 149 millions pour tout monter. C'est 1,6 à 2 fois Munitions lourdes : l'objectif à très long terme de l'atelier.
- Stats en direct : le multiplicateur de dégâts tient compte de la Décharge lourde pendant le Survolt.

### v216 · MAJ 99 · Satellites suprêmes et défense
- **Satellites suprêmes** (`drawSupSat`, appelé par `drawSats`) : quand `s.sSat[k]` est vrai (drone, frost, fire, tox, volt, vamp), le satellite devient une sphère noire à liseré violet, avec traînée sombre sur l'orbite, halo rouge et violet qui pulse, arcs rouges qui tournent et 3 éclairs zigzag rouges et violets (parfois un 4e plus long) retirés environ 15 fois par seconde. Le cœur garde une petite lueur de la couleur de l'élément.
- **Équipement** (`SLVFX`) :
  - Coque : `−x %` de dégâts reçus, jusqu'à 10 % (`slArm(E, 0.1)`, courbe `1 − e^(−E/900)`) ;
  - Chenilles : jusqu'à 5 % (`slArm(E, 0.05)`) ;
  - Amulette : jusqu'à +10 de chance (`slLk`, ajouté à `s.lk`).
- **Atelier** : nouvelle amélioration `m_lk` « Trèfle à quatre feuilles » (catégorie de la partie, 60 niveaux, +0,25 de chance par niveau, picto trèfle dans `SHOPIC`). À ne pas confondre avec `m_luck` (« Bonne étoile », rareté des cartes).
- **Invincibilité après un coup** : `INVHIT = 0.9` (avant 0,5 s). `hurt()` pose `P.inv` et `P.hitT`. Pendant `P.hitT`, le tank clignote pour de vrai : une image sur deux environ, il n'est pas dessiné et un cercle pointillé blanc marque sa place. En battle royale et en duel, `P.hitT` est ramené à 0,12 s comme l'invincibilité.
- **Réglages** :
  - nouvelle option `tint` « Tirs aux couleurs des éléments » (rubrique En partie, OUI par défaut). Sur NON, `shotTints()` ne renvoie rien ;
  - chaque réglage qui a une explication reçoit un bouton ⓘ (`.optinfo`, cercle et i en SVG). L'explication est cachée jusqu'au toucher, reste ouverte d'un rendu à l'autre (`optInfo`) et s'ouvre toute seule quand le jeu y écrit (`optObs`).
- **Son** : `sfx.shell` deux fois moins fréquent (110 ms entre deux) et nettement moins fort.
- **HUD** : plus de pastille « Dieu suprême » en haut de l'écran (`updTrProg`). Sa progression (éléments à 2 perks sur 8) s'affiche dans les pastilles de la pause dès que 3 éléments sont entamés.

### v215 · MAJ 98 · Un vrai arbre de talents
- **Arbre de talents radial** (bloc « v215 : Arbre de talents radial et interactif », remplace l'ancienne feuille à grilles ; `openTal` ouvre maintenant `talOpenS`) :
  - écran plein (`#talS`, créé au premier passage par `talBuild`) avec un canvas, la barre du haut (points libres, aide), les 4 puces de branches et la fiche du talent ;
  - le cœur (Évolution Oméga) au centre ; 4 branches partent de côté et s'enroulent vers le haut et le bas en portrait, vers la gauche et la droite en paysage (`talLay`) ;
  - les anneaux concentriques sont les paliers `TALREQ` (0, 3, 6, 10, 15, 22 points dans la branche), avec leur seuil écrit dessus ;
  - chaque branche s'allume jusqu'à son avancée (`talU` : rang atteint plus la fraction vers le suivant), de l'énergie y circule, et de petites pousses décorent le bois ;
  - talents : cercle (hexagone pour les ultimes), un segment par niveau, icône (`TALIC`), cadenas s'il est fermé, pulsation s'il est achetable ; le cœur a 4 prises qui s'allument avec les ultimes ;
  - noms affichés à partir d'un certain zoom (toujours pour les ultimes et le talent choisi), placés sans chevauchement (`talLabels` essaie plusieurs places et passe celles qui se gênent) ;
  - commandes : glisser, pincer, molette, double tape pour zoomer, toucher un talent pour sa fiche ; la caméra suit (`TS.to`), `talFitTo` cadre tout l'arbre ou une branche (puce) avec la place des noms ;
  - fiche : effet actuel, niveau suivant, coût (et coût jusqu'au max), bonus de +3 % par point, condition d'ouverture avec barre de progression (ou la liste des 4 ultimes pour l'Oméga), boutons APPRENDRE / AMÉLIORER et « +N NIVEAUX » ;
  - apprendre : anneau lumineux, éclats, impulsion le long de la branche, bandeau « ANNEAU N OUVERT » ou « LE CŒUR S'ÉVEILLE », son et vibration ;
  - bouton ? (ouvert tout seul la première fois) : tout le fonctionnement en 6 points, et la redistribution (300 diams) ;
  - animation d'ouverture : les branches poussent depuis le cœur, les talents apparaissent rang par rang.
- **Tirs aux couleurs des éléments** (bloc « v215 : les tirs prennent la couleur des éléments qui les modifient », près de `shotCol`) :
  - `shotTints()` lit les stats une fois par image : feu (brûlure, fléau de feu, obus explosifs), glace (Cryo, fléau de glace), foudre (arc électrique, fléau de foudre), poison, sang (saignement, fléau de sang, aura, pacte), lumière, ténèbres (malédiction, fléau, tirs fantômes), incantation (infestation), plus les transformations ;
  - balles : halo à un anneau par élément (`shGlow`, mis en cache par combinaison), traînée à bandes (`shTrail`), cœur teinté par le 1er élément (liserés des autres sur les thèmes clairs) ;
  - flammes teintées par élément (`fsprOf`, une couleur par bouffée), aiguilles à liserés, bandes sur les roquettes, disques, rayon laser en couches, éclairs de la Bobine Tesla (`BOLTZ`), croissant et toupie de l'épée.
- **Perks d'élément en couleur** : `perkEl` / `elPaint` / `elChip`. L'icône, le fond et le contour prennent la couleur de l'élément, avec une étiquette (sauf si la catégorie dit déjà l'élément), dans les cartes, « Mes perks et artefacts », la pause et la fiche d'une perk.
- **Épée** :
  - `s.rate ×0,34` et `s.dmg ×4,2` (avant ×0,4 / ×3,6 : même DPS de base) ;
  - `swRate` : au-delà de 1,4 coup/s, chaque bonus de cadence accélère de moins en moins (2,6 coups/s au plus), et ce qui dépasse multiplie les dégâts (`P.swDm`, `swD()`) ;
  - le panneau des stats montre la vraie cadence et les vrais dégâts par coup ;
  - parade : 50 % de chances (avant 30 %).
- **Réglages** :
  - « Musique » et « Bruitages » ont leur volume juste en dessous, dans la même carte, grisé quand le son est coupé ;
  - les barres de volume se touchent et se glissent ;
  - nouvelle rubrique « En partie » (zoom, canons en alternance, stats en direct) ; « Notifications et autres » ; le zoom tient sur une ligne.

### v214 · MAJ 97 · Des planètes incroyables
- **Nouveau rendu des planètes** (bloc « v214 », juste avant la carte spatiale) : les mondes 1 à 6 sont de vraies sphères texturées qui tournent.
  - Textures équirectangulaires 512 × 256 tirées d'un bruit 3D pris sur la sphère (donc sans couture). Chaque monde a sa fonction dans `PLS` : albédo, masque de reflet, lumières de nuit, et nuages pour le Monde 5.
  - Calcul en tâche de fond par tranches de 6 ms (`plGenStep`), jamais pendant une partie : environ 0,35 s de calcul en tout sur ordinateur, les 6 planètes sont prêtes quelques secondes après le lancement. En attendant, l'ancien rendu (`drawPlanetV1`) s'affiche, puis un fondu de 450 ms passe au nouveau.
  - Table par taille (`plLut`) : pour chaque pixel du disque, où lire la texture et comment l'éclairer (lumière en haut à gauche, côté nuit, bord d'atmosphère, reflet). L'inclinaison est la même que l'ancien rendu.
  - `plSphere` compose albédo, reflet, lumières de nuit (villes, lave, veines), pluie de code du Monde 4, nuages qui tournent à leur propre vitesse et atmosphère. Cache `sig` : l'image n'est recalculée que si la rotation a bougé.
  - Réglages par monde dans `PLD` : atmosphère, vitesse de rotation, anneaux, lune, éclairs.
- **Par monde** :
  - M1 : circuits et villes ;
  - M2 : géante à bandes avec grande tempête et anneaux texturés (`plRingTex`, `plRing2`) ;
  - M3 : lave pulsée et braises ;
  - M4 : hologramme (grille, pluie de caractères, balayage, parasites) ;
  - M5 : océan, nuages en domain warping, cyclone, aurores et éclairs ;
  - M6 : planète noire à veines roses, anneau et scintillements.
  - Lunes (`plMoon`) et effets animés (`plFx`).
- **Trou noir** (`drawBH2`) : disque d'accrétion texturé (`plDiskTex`) avec effet Doppler (`plDop`, 7 bandes), arcs lentillés dessus et dessous, anneau de photons.
- **Galaxie** (`drawGal2`, `plGalTex`) : bras spiraux de 9 000 étoiles, poussière et bulbe lumineux.
- **Portail** (`drawGate2`) : tunnel d'anneaux, cadre fin et ∞.
- **Planètes verrouillées** : cadenas dessiné (`plLock`) partout, aussi dans l'ancien rendu.
- **Petites tailles** : `spPlanet` utilise le vrai rendu dès 3,5 px de rayon, vue d'ensemble comprise.
- **Carte et voyage sans emojis** :
  - pictos au trait, de la couleur du texte : `SPIC` / `spG` (HTML) et `spGl` (canvas), pour lecture, coche, cadenas, chevron, infini et vaisseau ;
  - carte : fiche (statut, stats, boutons), bouton INVASION, bulle des boucliers, pastille VOYAGE, noms des planètes, entrée du menu (plus de 🪐 ni de 🚀) ;
  - voyage :
    - bonus dessinés (`tvPkIco` : tir triple, cadence, bouclier, vie, nova) ;
    - vaisseau dessiné sur la barre de progression et coche quand le gardien est battu ;
    - fiche de fin et pause sans emojis, avec une case dorée « RECORD ! » pour un record ;
    - bouton pause en SVG.
- **Finitions** :
  - `spChipAt` : la pastille VOYAGE glisse sur la route pour rester dans la zone libre (jamais sous la frise, la fiche ou le vaisseau). Elle est cachée si la route est trop courte à l'écran ou si la fiche de la planète est déjà ouverte.
  - Les noms des planètes ne débordent plus sous la fiche, et la bulle des boucliers ne passe plus sous la frise.
  - Couleurs des nuggets (jaune) et des diamants (bleu) corrigées dans la carte et le voyage.
  - `achPopNext` attend aussi la fin d'un voyage avant d'afficher un succès.
  - Aide : « bouton 🪐 au menu » devient « le bandeau « Carte spatiale » du menu ».

### v213 · MAJ 96 · La carte spatiale se pilote
- **Nouvelle carte** (bloc « v213 : Carte spatiale pilotable », remplace l'ancienne bande à faire défiler) :
  - le système est en 2D, en unités monde (`SPU` = 470 par UA) : `spLay` fait serpenter les 8 mondes vers le haut, et le portail ∞ est à côté du Monde 2 ;
  - en paysage, la vue tourne d'un quart de tour (`SP.rot`, `spW2S` / `spS2W`), mais les planètes restent droites.
- **Vaisseau** (`SP.ship`), 5 modes :
  - `orbit` : ellipse inclinée définie à l'écran, le vaisseau passe derrière la planète sur la moitié haute ;
  - `hold` : stationne devant le bouclier d'une planète pas encore atteinte ;
  - `free` : inertie, dérapage amorti, plafond 960 (turbo ×1,75) ;
  - `auto` : autopilote avec freinage d'arrivée, qui contourne les autres planètes ;
  - `launch` : se tourne, charge, plonge dans la planète puis flash → `trvStart`.
- **Commandes** :
  - maintien (> 170 ms ou glisser) = piloter vers le doigt ; loin = plein gaz, sur le vaisseau = frein ;
  - double touche maintenue = turbo ;
  - toucher = autopilote : planète, point de la frise, pastille hors champ, puce VOYAGE ou point vide ;
  - pincer / molette = zoom, et tout au bout la vue d'ensemble (`#spOv`) ;
  - clavier : flèches / ZQSD / WASD, Maj = turbo, O = vue d'ensemble, Entrée = bouton principal de la fiche.
- **Capture** : lâché lentement près d'une planète, le vaisseau passe en `orbit` (ou en `hold` si elle a un bouclier). Docker choisit le monde (`meta.world`) : l'ancien bouton « CHOISIR » est supprimé.
- **Boucliers** : rebond, ondulation, bulle « VOYAGE REQUIS / VERROUILLÉ ». `spShatter` les fait éclater au retour d'un voyage réussi (`tvToMap(id, true)`).
- **Rendu** :
  - nébuleuses en parallaxe, 3 plans d'étoiles et traînées en vitesse lumière ;
  - poussière au premier plan ;
  - traînée en ruban cyan → rose, flamme du moteur, roulis dans les virages ;
  - sphère d'influence, orbite en pointillés, réticule de cible.
- **Interface** :
  - `spDrawRail` : la frise du système et la position du vaisseau ;
  - `spDrawInd` : pastilles au bord pour la cible, les voyages possibles et les planètes voisines, écartées pour ne pas se chevaucher ;
  - `spDrawNav` : pilule de l'autopilote ;
  - son moteur continu (`spEng`, souffle filtré), coupé au voyage, à la fermeture et en arrière-plan.
- **Éléments par monde** : `EL_W` donne sang 3, lumière 4, ténèbres 5, incantation 6.

### v212 · MAJ 95 · Boss coriaces, HUD plus clair, prestige plus doux
- **Boss** : `debRes(e)` use les timers d'altération plus vite (boss ×2,2, mini-boss ×1,8, élites ×1,4) et `dk` réduit de 20 % les dégâts d'altération sur les boss (dans `debuffs`).
- **HUD** : bloc CSS v212 (bonus, puces de transformation et `#pkInfo` plus petits, transformations en ligne). Pendant `#cards`, tout `#hud` est masqué via `:has()`, sauf `#lstat`. La Chance est toujours affichée dans `#lstat`, avec ×lkM.
- **Cartes (PAFT)** : vraies valeurs pour les nouveaux perks (Sang, Lumière, Ténèbres, Chance, Hémorragie, comètes, Halo, Lances…), taille du cercle de l'Aura démoniaque, durées d'Incendiaire et de Poison (+0,5 s/niveau, appliqué en jeu), Obus explosifs `explK` (45 % + 12 %/niveau). `lkP` affiche les chances × chance.
- **Éléments par monde** : `EL_W` (après `GODK`) monte le `w` des perks de chaque transformation. Monde 1 : feu, glace, foudre · 2 : poison · 3 : lumière · 4 : ténèbres · 5 : sang · 6 : incantation.
- **Chance** : roue de boss (`wheelPrize`), Balle sous ballon, Écho, Inferno, parade de l'épée.
- **XP** : plafond de gemmes au sol 220 → 660.
- **Fin de partie** : `shAdd` range les ◆ par source (`G.shB`), `G.kB` compte les éliminations par type. `showGoldDetail` / `showKillDetail` s'ouvrent en touchant Nuggets / Éliminations.
- **Prestige** : familiers et châssis gardés, −1 éveil / −1 étoile, niveau 1. `prExplain` liste tout (avertissement + nouveau bouton « Tout savoir sur le prestige »).
- **Divers** : épée 30 % de parade (×chance, 100 % avec Balle sous ballon, renommée depuis Balle sous bulle). Musiques M4/M5 échangées (`SONGS.w4` ↔ `SONGS.w5`, mélodies comprises). Pacte (perk) : soin 0,5 % des PV max par tir. `runSnap` garde relique, pacte et roue en attente.

### v211 · MAJ 94 · Perks cheatés plus tard
- **Répartition** : le reste est comme avant (répartition d'origine rétablie). Seuls les perks les plus forts reculent d'un bloc après `UPID` (`w`) : Monde 5 (Tempête, Blizzard, Anneau de lames, Dernier souffle), Monde 6 (Trou noir, Météores, Titan, Survolteur), Monde 7 (Vampirisme, Écho, Éclipse, Dash miroir).
- **Suprêmes** : inchangés, Monde 4.
- **Transformations** : toujours atteignables (Hadès dès le Monde 5).
- **Voyage** : `trvDur` passe de 60-120 s à 75-150 s, textes et traductions à jour.

### v210 · MAJ 93 · Sang, lumière, ténèbres et chance
- **Musiques** (`MUSX`, `songOk`, `SONGN`) : Réglages > Son et Almanach proposent toutes les musiques : mondes, Infini, Ma base (base ouverte), Backrooms (1 partie jouée), Gare du Nord (1 duel gagné) et Les Seigneurs (un Seigneur battu). Les verrouillées sont grisées (`.mlock`) ; celle des Seigneurs s'affiche « ??? » sans style ni indice tant qu'elle n'est pas débloquée.
- **Sang → Dracula** (`TRANS.dracula`) : Siphon, Vampirisme, Satellite vampire, Aura démoniaque, Pacte, Dash tranchant (fait maintenant saigner), Calice de sang + nouveaux Fléau de sang (`elemB`, M3), Hémorragie (`hemo`, M3), Comète de sang (`cmB`, M4), suprêmes Seigneur vampire et Soif de sang (`_sblood`). Transformation : cape de chauve-souris, chauves-souris en orbite, tirs qui font saigner, NUIT DE SANG.
- **Lumière → Apollon** (`TRANS.apollon`) : Nova, Bouclier + Fléau de lumière (`elemL`, M3), Bénédiction (`bless`, M3), Halo sacré (`halo`, M4), Lances solaires (`lance`, M4), Comète solaire (`cmL`, M5), Soleil invaincu (`_slight`). Nouvel état **ébloui** (`dazzle`, `e.lumT` : ralenti, auréole). Transformation : soleil qui tourne, laurier, CHAR DU SOLEIL.
- **Ténèbres → Hadès** (`TRANS.hades`) : Trou noir, Tirs fantômes + Fléau des ténèbres (`elemD`, M4), Malédiction (`curse`, M4), Double d'ombre (`shade`, M5), Éclipse (`eclipse`, M5, mythique), Comète du néant (`cmD`, M5), Seigneur des ombres (`_sdark`). Nouvel état **maudit** (`curseAdd`, `e.crsT`, `curseK` : +20 à +85 % de dégâts reçus, voile sombre et œil, explosion d'ombre à la mort). Transformation : flammes violettes, cornes, âmes, ENFERS (l'arène s'assombrit).
- Lucifer reste l'évolution du feu. Les comètes et les suprêmes comptent maintenant pour leur élément. Badges d'élément (`TRIC` : fang, sun, moon) et compteurs du HUD (4 éléments max + 👑).
- **Dieu suprême** : `GODK` passe à 8 éléments, `GODN = 2` (16 perks). Il fait aussi saigner, maudire et éblouir ; 8 orbes ; `godTick` et l'APOTHÉOSE utilisent les 3 nouveaux éléments.
- **Chance** (`s.lk`, `lkV`, `lkM`, `lkCrit`) : +0,2 % de critique par point ; ×(1 + chance/100) sur les effets « chance de… » (fléaux, saignement, infestation, glitch, Siphon, Moisson d'âmes), le butin (parchemins, bonus, coffres de mini-boss) ; cartes/perks plus rares (`luck + chance/25`). Perks : Trèfle à quatre feuilles (rare, +10), Pièce porte-bonheur, Fer à cheval (×5), Dé pipé (+2 relances), Jackpot (mythique), suprême Fortune (`lkx = 2`). Équipement : anneaux (+1,5 × rareté), Rempart (2 p. +8, 4 p. +12), Furtif (4 p. +10). Affichée dans le garage (🍀 CHANCE), le profil et les stats en direct.

### v209 · MAJ 92 · Dieu suprême
- **Dieu suprême des éléments** (`TRANS.dieu`, `GODK`, `GODN`, `godCount`) : la transformation ultime. Il faut **3 perks différents de chacun des 5 éléments** (foudre, feu, poison, glace, incantation : les listes `ids` de Zeus, Lucifer, Roi des rats, Thrym et Shinigami) dans la même partie. `transCheck` la teste en premier, même si le joueur est déjà transformé : elle s'ajoute par-dessus (les bonus de l'ancienne transformation restent). Pas en démo, défi ni multi, et il faut les transformations débloquées.
- **Bonus** : dégâts ×2, cadence ×1,4, vitesse ×1,15, PV max ×1,6, armure +25 % (max 70 %), +5 PV/s, +15 % de critique, +0,5 de multiplicateur critique, +2 rebonds, brûlure +2 niveaux, poison +3, givre +3, sbires ×1,5 et +6 sbires max (`minCap`).
- **Passif** (`godTick`, toutes les 0,9 s) : un élément au hasard frappe un ennemi proche (éclair en chaîne, explosion de feu, nova de glace qui gèle, nuage de poison, coup du faucheur qui achève sous 20 % de PV et peut invoquer un sbire).
- **APOTHÉOSE** (Survolt) : gel, poison, brûlure et gros dégâts sur tout l'écran, 6 sbires/rats, puis 6 s de foudre et pluie de feu en continu et une faux géante qui tourne (achève sous 25 %).
- **Look** (`drawTrans`) : halo arc-en-ciel, anneaux, ailes de lumière aux 5 couleurs, 5 orbes d'éléments en orbite, couronne dorée à 5 joyaux.
- **HUD** (`updTrProg`) : un compteur arc-en-ciel « 👑 x/5 · Dieu suprême » apparaît dès qu'on a des perks dans 3 éléments. Almanach (description `req`), guide, Académie et transformations du profil à jour.

### v208 · MAJ 91 · HARDCORE
- **Mode HARDCORE** (`HC`, `hcOpen`, `hcOn`, `#hcTog`, `renderHc`) : se débloque avec le Nightmare du Monde 8 fini au moins une fois (`meta.nm8`, gardé après un prestige, rempli aussi depuis `wdone.nw8` des anciennes sauvegardes) et le prestige 5. Une fois activé (`meta.hc` → `G.hc`), il vaut pour tous les modes solo (mondes, Infini, rapides, Backrooms) ; pas pour le multi, les duels, la battle royale ni le tournoi. Ennemis ×3 PV, ×2 dégâts, ×1,4 vitesse (boss ×1,2). Récompenses ×5 : multiplicateur de butin (nuggets, diams, parchemins), diams de boss, ampoules, roues.
- **Apocalypse** : en jeu (`hcTick`, `drawHc`), le sol brûle un peu partout, les ennemis flambent, des braises montent, l'écran rougit sur les bords et l'horizon brûle (aussi dans le décor du menu, `hcVis`). Dans tout le jeu (`html.hc`) : braises qui montent sur tout l'écran, bords qui rougeoient, titres et bouton JOUER aux couleurs du feu.
- **Prestige** (`prNeedLv`, `prNeedNm`, `prReqs`) : niveau 300 jusqu'au prestige 4 ; ensuite 305 + 9,5 par prestige (≈ 400 au prestige 15, plafonné à 750). En plus, à partir du prestige 5, un monde à finir en Nightmare : le Monde 2 aux prestiges 5-6, un de plus tous les 2 prestiges, puis le Monde 8 dès le prestige 17. Le profil affiche la liste « Pour passer au prestige N » avec ✓/✗, et le bouton dit ce qui manque.
- **Académie** : 4 nouvelles étapes avec leur scène animée (28 en tout) : Satellites et suprêmes, Carte spatiale et voyages, Le mode HARDCORE, Les limites du jeu (niveau 750, prestige 50, 155 talents, 7 rangs × 100 niveaux, 19 emplacements, familiers niv. 20…). Le guide a deux nouvelles rubriques (HARDCORE, limites du jeu) et le texte du prestige est à jour.
- **Plus de chevauchement** (`hudLay`) : l'explication d'un bonus (`#pkInfo`) se cale sous les bonus actifs, la carte des Backrooms et la mini-carte, et suit quand ils apparaissent ou disparaissent (glissement doux).

### v207 · MAJ 90 · SURVOLT
- **Renommage** : la Surcharge devient le **SURVOLT** partout (bouton « SUR/VOLT », pastille de bonus, guide, Académie, atelier, textes, EN compris). Accords revus (« ton Survolt », « le Survolt », « du Survolt », « Survolt chargé »…).
- **Butin des roues** (`updWheels`) : il va dans `G.wLoot`/`G.wTxt` au lieu d'être appliqué tout de suite. Il compte dans les compteurs ◆ et ✦ du HUD (`wlSum`), apparaît dans la pause (encadré « Roues : gardé si tu gagnes »), suit la reprise de partie (`runSnap`), et n'est appliqué qu'en cas de victoire (`showOver`). Une carte « Butin des roues » (ou « … perdu », grisée) s'affiche dans le butin de fin. La pause montre aussi runes, ampoules et clés. Inchangé : en coop, l'invité reçoit le butin tout de suite.
- **Icônes qui clignotaient** : les stats en direct (`.lstat`) ne refont plus leur HTML à chaque image (la structure est faite une fois, seuls les chiffres changent) ; le chrono de l'Adrénaline est en secondes entières ; les SVG des icônes ont leur propre calque (`translateZ(0)`, `backface-visibility`) pour iPhone.

### v206 · MAJ 89 · reprise des Backrooms
- **Bug corrigé** : en reprenant une partie des Backrooms, l'étage était regénéré au début (toutes les salles à refaire) tout en gardant les perks, ce qui permettait de farmer les perks à l'infini en fermant le jeu.
- `runSnap` enregistre maintenant `resume.dgs` (`dgSnap`) : plan de l'étage (`dgPack`), salles vues, découvertes et vidées, coffres ouverts, trappe de l'escalier, difficulté (`D.diff`), nombre de salles et salle de reprise. La salle en plein combat (`D.lock`) et une roulette pas encore lancée comptent comme non vidées.
- `resumeRun` → `dgRestore` : même étage, mêmes salles vidées, et le tank repart au centre de la dernière salle terminée (`D.lastC`, mise à jour dans `dgClear`), ou de la salle vidée où il se trouvait. Sans données (ancienne sauvegarde), on garde l'ancien comportement. Plus d'encadré d'intro en reprenant.

### v205 · MAJ 88 · nouveaux satellites
- **Satellites élémentaires redessinés** (`drawESat(g, x, y, t, rot, oa)`) : orientés dans le sens de rotation (anneau inversé : cap = angle − 90°), avec une traînée qui suit l’orbite. Feu : boule de feu (cœur blanc → jaune → orange → rouge), langues de flammes vers l’arrière, traînée de 16 flammes. Poison : goutte (rondeur devant, pointe derrière) brillante, bulles qui remontent dedans, petite tête de mort, gouttelettes derrière. Givre : cristal à 6 branches à facettes qui tourne, éclats de givre. Foudre : orbe blanc-jaune avec arcs qui crépitent. Vampire : orbe de sang qui pulse, croissant sombre, gouttes de sang derrière.
- **Satellite simple** (`drawDrone2`) : petit satellite aux couleurs du tank, panneaux solaires, antenne qui clignote, traînée. Les aperçus du Garage gardent l’ancien dessin.
- **Coffre de la salle au trésor (Backrooms)** (`dgChestGive`) : une perk au hasard, puis une relique à choisir (`G.relicT`). Perks au max : la relique seule, comme avant.

### v204 · MAJ 87 · satellites et suprêmes
- **Satellites sur 6 niveaux** : `drone`, `satF`, `satB`, `satT`, `satV`, `satL` vont jusqu’au niveau 6. Nombre de satellites `esatN(l)` = 1, puis +1 aux niveaux 2, 4 et 6 (4 au max). Les satellites élémentaires gardent leur niveau dans `s.esL` (`esatAdd`, compatible avec les anciennes parties où 1 niveau = 1 satellite) ; la brûlure est plafonnée (niv. 4, 6 s).
- **Anneau mélangé** (`esatMix`) : les éléments alternent un par un sur l’anneau (givre, poison, vampire, givre…).
- **Icônes** : les perks de satellites ont un satellite jaune à l’intérieur avec l’élément en petit dans sa couleur (`SATIC`, `icoSat`) ; le badge en couleur de l’élément reste en haut à droite. Badge Saturnus (Satellite, vampire) jaune plein (`.elb.sat`). Le Satellite vampire affiche « · SATELLITES ».
- **13 suprêmes** : `_sdrone` Constellation, `_ssatF` Zéro absolu, `_ssatB` Soleil noir, `_ssatT` Peste orbitale, `_ssatV` Tempête orbitale, `_ssatL` Seigneur vampire (`s.sSat`, +60 % de dégâts et satellites 20 % plus rapides + effet propre), `_sexec` Bourreau, `_sfrag` Fragmentation, `_sstat` Surtension, `_smia` Nuée mortelle, `_sthun` Jugement, `_sadren` Frénésie, `_smine` Champ de mines.
- **Plus de niveaux** (3 → 5) : exec, adren, mine, miasma, cmF/cmI/cmP/cmV, dCut, dSumT, dSumA, sumBoom, soul, satDef, dAura (115 % puis 140 %/s).
- **Saignement** (`bleedFx`) : voile rouge qui pulse, anneau pointillé qui tourne, gouttes qui coulent, marques de sang au-dessus de l’ennemi, flash à chaque tic et gouttes qui tombent.
- **Voyage** : l’arrivée demande le temps écoulé ET le gardien vaincu (`gWait`, plus de nouvelles vagues pendant ce duel, « 0:00 · BATS LE GARDIEN ! »). Bonus du gardien toujours compris. Cœurs dessinés en vecteur : l’émoji ♥ restait rouge même vide sur iPhone, d’où l’impression que les vies ramassées ne s’ajoutaient pas.
- **Prestige** : `meta.slv` (rangs Bronze, Argent… des emplacements) remis à zéro ; l’équipement reste. Texte du prestige mis à jour.

### v203 · MAJ 86 · la carte spatiale
- **Carte spatiale** (`#space`, `openSpace`) : écran plein écran dans `#stage` (suit la rotation), dessiné sur `#spCv` à partir de la boucle principale (`SPACE_ON` → `spFrame`, le jeu du menu est mis en pause). Les 8 mondes sont des sphères « 3D » minimalistes (`drawPlanet`, projection `sProj` avec inclinaison) : M1 circuit imprimé et impulsions, M2 géante gazeuse à anneaux et éclairs, M3 croûte et fissures de lave, M4 sphère en fil de fer et pluie de caractères (matrice), M5 tempête avec œil de cyclone, M6 nébuleuse bordeaux/violette, M7 trou noir et disque d’accrétion, M8 galaxie spirale. Portail ∞ pour le mode Infini.
- Routes entre planètes (faite, voyage dispo en pointillés animés, verrouillée), fond étoilé en 3 couches avec parallaxe, nébuleuses aux couleurs des mondes, étoiles filantes, vaisseau néon qui orbite autour du monde choisi. Glisser pour se déplacer (inertie), toucher une planète pour sa fiche : CHOISIR, JOUER, VOYAGER, rejouer le voyage. Portrait : défilement vertical, fiche en bas ; paysage : défilement horizontal, fiche à droite.
- **Entrée au menu** (`#bSpace`, `spMenuCard`) : carte « 🪐 CARTE SPATIALE » au-dessus du volet des mondes (gardé), avec la planète du monde choisi qui tourne (`#spMini`), 8 pastilles de progression et une fusée quand un voyage est prêt. Dans le volet, un monde qui attend son voyage affiche 🚀 et ouvre la carte.
- **Voyage** (`trvStart`, `tvTick`, `tvDraw`) : mini-jeu façon Space Invaders. Le vaisseau suit le doigt (glisser relatif ×1,35, souris ou flèches/Q/D), tir automatique. Formations d’ennemis des deux mondes (formes et couleurs du monde, plus de monde d’arrivée au fil du trajet), plongeons, tirs visés, mortiers qui éclatent, toupies en V. Durée 60 s vers le Monde 2, +10 s par monde (120 s vers le Monde 8). 3 vies, balises à 33 % et 66 % (reprise possible), astéroïdes (bonus garanti), bonus tir triple, cadence ×2, bouclier, +1 vie, nova. Gardien (boss du monde d’arrivée) à 68 % du trajet. Arrivée en hyperespace avec la planète qui grossit.
- **Déblocage** : `wOpen` = `reqOk` + voyage fait pour les mondes 2 à 8 (`trvNeed`, `meta.trav`). 1er voyage : ◆ 200 + 150 × n° et ✦ 4 + 2 × n° (+ ◆ 80 × n° si le gardien est battu), une seule fois (`meta.travRw`). Rejouable, record par route (`meta.travBest`). Écran de fin : « 🚀 VOYAGER » remplace « MONDE SUIVANT » et lance le trajet depuis la carte.
- **Migration** (`merge`, `travMig`) : une ancienne sauvegarde garde ses mondes (voyage marqué fait pour tout monde dont le précédent est fini, ou tous si prestige). La récompense du 1er voyage reste à prendre. Les voyages ne repartent pas à zéro au prestige.
- **Invasion infinie** : dès que le voyage vers le Monde 8 est fait (`invOpen`). Vagues sans fin de tous les mondes, gardien toutes les 75 s, difficulté qui monte, record `meta.travInf`, ◆ score/50 (max 800).
- **Nuggets manquants** (`nugTopUp`) : 2e touche sur un bouton « IL MANQUE … NUGGETS » (`buyBtn`, `multiBuyBtn` quand seuls les nuggets manquent, boutons de l’Atelier qui ne sont plus grisés) → fenêtre pour acheter pile le manque en diams (0,15 ✦ par nugget, comme la boutique), puis l’achat se relance tout seul. Pas assez de diams → IL MANQUE, 2e touche = boutique.
- **Profil** : `seenB`/`seenN` (et `coachDone`/`coachRw`) sont maintenant gardés par `merge` : fini les « NOUVEAU » qui reviennent à chaque chargement. Le titre Créateur (donné par le compte) n’est jamais compté comme nouveau.
- **Fantôme** : coûte aussi ✦ 900 et 💡 95, niveau joueur 120 (entre Prisme et Marée).
- Guide (nouvelle rubrique), visite guidée, news et traductions mis à jour.

### v202 · MAJ 85 · Saturnus
- **Transformation Saturnus** (`TRANS.saturne`) : 6 perks de satellites différents parmi `drone`, `satDef`, `satF`, `satB`, `satT`, `satV`, `satL`, `mt_blades` (même compteur x/6 que les éléments, 🪐). Les satellites élémentaires comptent pour les deux : la première transformation complète l’emporte. Le badge d’élément d’une perk reste celui de son élément (`TRBY` ne réécrit plus).
- **Bonus** : +2 satellites, +1 lame, dégâts des satellites ×1,6 (`s.satK`), satellites, lames et satellites élémentaires 40 % plus rapides (`s.satSpd`), +20 % de PV max.
- **Anneau de Saturne** (`s.saturn`, dans `satTick`) : bande de 172 à 192 px autour du tank qui détruit les tirs ennemis et fait 60 % de tes dégâts (×satK) aux ennemis qui la traversent (une fois toutes les 0,5 s).
- **Look** : anneau incliné doré et violet, 3 lunes, couronne à 5 pointes, anneau pointillé et poussière dorée.
- **Surcharge BIG BANG** : 1 s d’effondrement (les ennemis sont aspirés, l’étoile grossit), supernova (470 px, 9× tes dégâts, flash, tremblement, vibration), puis galaxie de 3 bras spiraux pendant 6 s (540 px, 1,4× tes dégâts toutes les 0,25 s par ennemi, poussée en rotation, casse aussi les blocs).
- Guide, liste des déblocages, news et traductions mis à jour.

### v201 · Académie et équilibrage
- **Backrooms (Académie)** : papier peint jaune rayé, moquette tachée, néons qui grésillent et coupent, vraie lampe torche en cône (calque d’obscurité séparé `ONB.dk`), poussière dans le faisceau, mini-carte, et une silhouette au fond du couloir dont les yeux brillent dans le noir… elle disparaît quand la lampe la touche (« … tu l’as vu, toi aussi ? »).
- **Les murmures (Académie)** : une faille rouge déchire l’écran, l’œil s’ouvre d’un coup (flash, tremblement, vibration), regarde autour, cligne, te fixe pupille dilatée puis se referme lentement (« … il t’a vu. »). Sclère veinée, iris strié, paupières et cils, battement de cœur dans le cadre, trois ombres dont les yeux s’allument un par un, parasites, aberration chromatique, déchirures de l’image.
- **Équilibrage** : mondes 1 à 8 (hors Nightmare, Oméga, rapides et Backrooms) un peu plus faciles : −7 % de PV et −6 % de dégâts pour les ennemis et les boss (`easyW`). En échange, chaque prestige ajoute +2 % de PV aux ennemis (`prHp`), en plus des +18 % de dégâts déjà en place. Textes du prestige mis à jour.

### v200 · correctif
- Académie en paysage : la scène et le texte tiennent dans l’écran (grille `minmax(0,1fr)`, volet de texte qui défile, puces, titres et boutons plus compacts, marges de l’encoche).

### v199 · MAJ 84 · l’Académie
- **Académie** (`ONBS`, `ONBC`) : 24 étapes en 5 chapitres (Les bases, En partie, Progression, Modes de jeu, Fin de jeu), avec une puce par chapitre (`onbChips`) et une étiquette d’étape (`#onbKind`). Les anciennes scènes sont gardées dans `onbDemo(dt, i)` (`ONBD`), les nouvelles sont dans `ONBX` : raretés et emplacements, éléments et transformation, pacte du diable, élites et téléportation, Garage et Forge, runes/familier/ULT, base et quêtes, carte des 8 mondes, modes de jeu, Backrooms (lampe torche), Nightmare, prestige, arbre de talents, dimension Oméga, « Les murmures » (allusion aux Seigneurs sans rien montrer) et écran final.
- **Étapes jouables** (`play: { g, n }`) : déplacement (4 gemmes), tir (6 ennemis), DASH (3 esquives), SURCHARGE, choix de carte. Commandes au doigt sur `#onbCv` (`ONB.inp`, sticks fixes, boutons DASH/SURCHARGE, cartes au toucher), objectif dessiné en haut (`onbGoal`), réussite avec `onbOk` (SUIVANT en vert). Tant qu’on n’a pas touché l’écran, la démo avec le doigt fantôme continue. Le glissement pour changer d’étape est désactivé sur le canvas des étapes jouables.
- **Entraînement guidé** (`COACH`, `coachStart`, `coachTick`) : dans une vraie partie du Monde 1, une bulle (`#coach`, sous le HUD grâce à `HUDB`, en bas pendant les cartes) et un anneau sur la commande à utiliser : bouger (700 px), tirer (5 éliminations), 2 DASH, monter de niveau (XP offerte après 14 s), bonus TIR AUTO posé à côté, SURCHARGE remplie. Invincible pendant l’entraînement. Lancé tout seul à la toute première partie (`coachAuto`, jamais pour un joueur qui a déjà joué), ou par le bouton « S’ENTRAÎNER » de l’Académie et « ENTRAÎNEMENT GUIDÉ » des Réglages (`coachLaunch`, coûte l’énergie normale). Une seule récompense (`meta.coachRw`) : 500 nuggets, 10 diams, 1 clé.
- **Guide complet** : rubriques Artefacts et pacte, Nightmare, Prestige, Arbre de talents, Dimension Oméga, Multi et tournoi, Les murmures.
- **ATH** : liseré lumineux en haut des panneaux vie et infos, reflet, barre de vie graduée tous les 10 %, reflet animé sur l’XP, puce de niveau en dégradé, reflet sur les boutons DASH/SURCHARGE (pas de reflet en Croquis).
- **Menus** : retour au toucher sur les gros boutons et les icônes, ligne dégradée après les titres de section et sous l’en-tête des écrans.
- Traductions anglaises ajoutées.

### v198 · MAJ 83 · Mondes 7 et 8
- Classement : les regex de chargement (`lbRun`, `lbSent`, `lbTime`, `lbTSent`) et le tri par temps acceptent w7/w8 (avant, les records M7/M8 étaient effacés au rechargement).
- Almanach : `ALMW78`, fiches `type@w7` / `type@w8` découvertes en tuant les monstres de ces mondes.

### v197 · correctif
- Laser et Tesla en alternance (option « Canons en alternance ») ; nouveau cache du service worker pour forcer la mise à jour sur les téléphones.

### v196 · MAJ 82 · perks adaptés à toutes les armes
- Laser : Ricochet (rebonds depuis le dernier ennemi touché, ×0,75 par rebond, 8 max), Perforant +10 %/niveau.
- Tesla : portée selon Lunette/Vélocité (220–520), Gros calibre renforce la boule, canons latéraux/arrière via `lay`.
- Rail : perte par ennemi traversé ×0,88 (au lieu de ×0,85), +0,03 par niveau de Perforant (aucune perte au niveau 4).
- Option « Canons en alternance » : s'applique aussi au laser et à la Tesla.
- Épée : Têtes chercheuses (visée auto), Vélocité allonge la lame (jusqu'à +30 %).

### v195 · MAJ 81 · laser multiple
- `laserAim()` + `laserShot(ang, dm, ox, quiet)` : un rayon par canon (multi, disposition `lay` des canons latéraux/arrière, scatter), jusqu'à 7.

### v194 · MAJ 80 · Bobine Tesla renforcée
- Tesla : dégâts ×0,55 → ×0,72, sauts 0,35 → 0,5 × dégâts, portée 270 → 300.

### v193 · MAJ 79 · barres de vie et récompenses
- `enemyBar()` : barre de vie sous tous les ennemis (y compris morts-vivants), couleur selon le %, traînée blanche ; pas dans l'almanach (`alm: 1`).
- Murs : côté de glissement mémorisé (`e.wsd`, `e.wfT`), détection de blocage (`e.stkT`), recalage sur une case libre du flow field dans les Backrooms.
- Auras (statique, miasme, blizzard) : `hurtCrystal` sur les blocs.
- QMD/QMW augmentés, nuggets au dernier palier.
- Passe : `BP_T` 60, `BP_XP` 350 (21 000 XP), récompenses `bpRw` sur 60 paliers.

### v192 · MAJ 78 · anneaux par-dessus
- `drawTankA` + `tkFlush` : pour `ringp` et `deco: 'hole'`, l'avant de l'anneau/du disque est dessiné après l'accessoire (`drawAcc` → `drawAcc0` puis `tkFlush`).

### v191 · MAJ 77 · nouvelles musiques
- `SONGS` : w3 lo-fi (78 BPM), w4 synthwave (106), w5 house (ex-w4), w6 tek acide (ex-w3), w8 métal hardcore (176), inf épique (152).
- Nouveaux styles dans `musStyled2` (lofi, synth, metal, epic) ; saturation partagée `mDistBus` pour la guitare ; `mCrack`, `mTom`, `mCrash`.
- Seigneurs (egg) : nouveau style « divine » (`mChoir`, `mOrgan`, `musDivine`), 132 BPM, réverb 0,55.
- Menu « dream », w1/w2 « chip » (w2 variante nerveuse), w7 « trance » ; `rv`/`dl` par morceau (réverb et écho appliqués par `revApply`).
- Almanach > Musiques : le style s'affiche à côté du BPM.

### v190 · MAJ 76 · détail du score et satellites
- `scAdd(k, v)` remplace tous les `G.score +=` et range les points dans `G.scB` ; `showScoreDetail()` (touche le score en fin de partie).
- Satellites : +15 %/niveau (simple : niveau de la perk Satellite ; élémentaires : nombre du même type), vampire +1 PV/niveau, givre/feu/toxique/foudre/défense renforcés.
- Gemmes : `orbTier()` = max(tier du monde, tiers dont le monde est fini) ; drop rare 7 % (avant 3,5 %), tier max favorisé ; halo plus gros pour dorée/prisme.
- `worldPerkOk` : hors de son monde, il faut monde fini ET perk découverte dans l'almanach.

### v189 · MAJ 75 · Points ×2 et Mort instantanée
- Points d'ULT : surcharge (`ulti`) et ULT d'équipement/arme (`gearUlt`) incrémentent `G.ultId` ; chaque ennemi touché pendant la fenêtre donne +30 (élite 60, boss 150) une fois ; total affiché à la fin.
- Élites : `eliteBack` (aura, 6 lames d'armure) + coque dorée brillante + `eliteFx` (gemme, arcs, étincelles, couronne), stats inchangées.
- Almanach : `ALMEL`, une fiche élite par monstre (clé `el:<type>`, découverte en tuant un élite), filtre ÉLITES.
- Nouveau bonus au sol « Mort instantanée » (dès le Monde 1) : 3 s, ne se cumule pas (reprend à 3 s), tout dégât tue net sauf élites, mini-boss, boss, Seigneurs et boss finaux.
- Nouveau bonus au sol « Points ×2 » (dès le Monde 1, aussi dans les Backrooms) : 10 s, cumulable jusqu'à 30 s, chip dans la barre des bonus. Tout gain de score pendant la durée est doublé.

### v188 · MAJ 74 · lance-roquettes rééquilibré
- « Mes perks et artefacts » : un seul défilement (la fenêtre), dernière perk visible en entier ; badge d'élément masqué dans la liste.
- Dégâts directs ×0,95 → ×0,93 ; zone 0,3 + 0,035/rareté (max 58 % au lieu de 66 %) ; rayon 46 + 2,75/rareté (max 68 au lieu de 70) ; explosion en bout de course 0,3 + zone (au lieu de 0,4 + zone).

### v187 · MAJ 73 · roulette réparée
- Roulette de fin de partie : la position se calcule sur la vraie case gagnante (offsetLeft), donc la flèche tombe toujours dessus, quelle que soit la taille de l'interface. Recalage automatique si l'écran change pendant le tirage.

### v186 · MAJ 72 · collection cosmique
- Nouveaux skins : Nébuleuse (MT), Phénix (LG, ✦ 2 200), Géante aux anneaux (LG, ✦ 2 000), Cosmos (UPL divin, niveau 250, ✦ 6 000).
- Nouveaux accessoires : Lune orbitale (MT, ◆ 55 000), Anneaux planétaires (LG, ✦ 1 400), Couronne de constellations (LG, ✦ 1 600), Halo galactique (UPL, ✦ 4 500).
- Nouvelles balles : Croissant de lune (MT), Trou noir (LG), Nova (LG), Big Bang (UPL, ✦ 3 000).
- Skins et accessoires Légendaires/UPL payés en diams (skins LG ✦ 1 800 par défaut, accessoires LG ✦ 1 300, UPL ✦ 3 200 ; Couronne astrale 1 500, Crinière de braise 1 600, Crinière prismatique 3 500, Esprit de la tempête 3 000).
- Pastilles rouges « nouveau » : Garage, onglets Look/Châssis/Familier, carte du châssis, profil (titres et thèmes), avec bandeau « NOUVEAU » dans l'onglet.
- Passer un niveau en partie : +80 × niveau points, affiché au-dessus du tank.

### MAJ 71 · perks plus clairs (v184)

- **Perks en chiffres** : `perkNow(u, n)` (pause, fiche du perk, « Mes perks ») utilise d'abord `PAFT`, puis les drones, `PNOW` (plaques, lunette, grand saut), puis `PTOT`. `PAFT` complété (statique, incendiaire, recul, arc, mines, comètes, Oméga, lien, exécuteur, tempête, bouclier, résurrection, satellites, canons, écho, lames) ; les `PTOT` « niveau X » (siphon, pointes, explosion, poison, éclats) sont devenus des valeurs. Les lignes `PDIF` à niveaux bruts (`burnLvl`, `mine`, `chain`, comètes…) sont retirées.
- **Auras** : `drawAuras()` (appelé depuis `drawFx2`) dessine un disque dégradé + un bord animé pour le champ statique (bleu, bord électrique) et le Miasme (vert, bord ondulé). Dégâts dégressifs : statique ×1,5 au centre → ×0,6 au bord ; Miasme inflige maintenant des dégâts directs chaque seconde (×1,6 → ×0,6), avec un éclat sur chaque cible.
- **Shrapnel** : nouvelle description ; effet `fx2 'shr'` avec 10 éclats qui partent en étoile + un éclat vers chaque ennemi touché.
- **Perks des mondes** : `worldPerkOk` — en dehors de son monde, un perk à `w` n'apparaît que si `meta.alm['p:'+id]` (déjà pris une fois), au lieu de « monde terminé ».
- **Nouveautés** : `checkUnl` détaille chaque perk (icône, rareté, effet) par section ; `meta.unlHist` (300 max) garde l'historique, visible avec `showUnlHist()` (bouton dans la fenêtre et dans « Quoi de neuf »).
- **Choix de carte** : bouton `#bMyB` → `showMyBuild()` (perks + artefacts avec leurs valeurs et leur élément).
- **Aimant** : `pkPool` ajoute `magnet` dès le Monde 2 (et en Backrooms).
- **Score** : gemme ramassée = XP × 2 × (1 / 1,5 / 2,5 / 4 / 6 selon la gemme), bonus ramassé +250 (soin +75), montée de niveau +40 × niveau.
- **Classement** : onglets M7 et M8 (`LB_W`), `lbModeOk` accepte `w7`/`w8`.
- **Cubes d'XP** : `cubeDz()` renvoie toujours 0 (look d'origine partout).

### MAJ 70 · salle au trésor (v183)

- **Salle au trésor** (`type: 'tres'`, une par étage, en cul-de-sac si possible) : coffre au centre (`r.chest`), dessiné dans le rendu des Backrooms, icône 🎁 sur la mini-carte. `dgChestGive()` applique tout de suite une perk tirée par `rollCards` ; si aucune n'est possible (emplacements pleins et perks au max), `G.relicT` ouvre le choix d'artefact. Pas en 1 pour 2 (artefact à la place).
- **Roulette maudite** : `dgPrize()` = lot principal (`dgPrize0`, ×1,5) + 3 bonus (`more`) : ampoules, nuggets, diams, donnés avec `applyLoot`.
- **Vagues** : salles de combat et élites = `étage + 1` vagues (1, 2, 3). Salles spéciales inchangées.
- **Succès** : pastille rouge chiffrée (`.andot`) sur le bouton Profil et sur le titre « Succès » du profil quand `achReady()` n'est pas vide.
- **Coffres** : `openChest` sauvegarde après l'ouverture de l'écran et `curFx` ne montre rien tant que la roulette tourne ; la bulle de gain arrive avec la liste du butin. Coffre mystère : carte en lave animée (`.chmys`, `chestMysSvg`) et coffre couleur lave avec trois « ? » violets pendant la secousse.

### MAJ 69 · bonus qui durent (v182)

- **Bonus au sol** : 10 s de base pour Furie, Hâte, Égide, Gel, Tonnerre, Arrêt du temps (Oméga) et les flaques (toxique, lave, verglas, nuage irradié). `pkAdd(v, +10, 30)` : reprendre le même bonus ajoute sa durée, plafonnée à 30 s (prisme : +12 s, 36 s max). Le tir auto ne change pas (+15 s, 30 s max). Jauges `BUFS` sur 30 s.
- **Adrénaline** : durée `2 + niveau` (3, 4, puis 5 s) au lieu de 3 s fixes. Textes, panneau de stats et « Après ce choix » mis à jour.

### MAJ 68 · Backrooms plus malins (v181)

- **IA des Backrooms** : `dgFlow()` construit une grille de 32 (cases praticables via `dgIn`, recalculée toutes les 4 s ou quand une salle se verrouille) et une carte de distances depuis ta case (parcours en largeur, 8 directions, sans couper les coins), mise à jour quand tu changes de case. `dgSteer()` : sans ligne de vue (vérifiée toutes les 0,2 à 0,3 s), le monstre suit la pente de cette carte ; avec ligne de vue, 2 monstres sur 3 arrivent de biais (jusqu'à ±0,45 rad) pour t'encercler. Pas pour les fantômes, les alliés, ni le boss en pleine charge. Test : 14 monstres sans ligne de vue, 13 te rejoignent en 14 s (6 avant).
- **Familiers en Backrooms** : `nearestLos()` (ils ne visent que ce qu'ils voient) et leurs tirs (`b.wall`) s'arrêtent sur les murs. Les drones ne sont pas concernés.
- **Nouveau familier Fantôme** (`ghost`, 45 000 nuggets) : `fx: 'phase'`, tirs qui traversent les murs et 1 ennemi (2 au niveau 10), corps de petit drap spectral. Ajouté à la liste de chargement des familiers (avec `drake`, qui manquait pour garder son niveau).
- **Icônes** : `frost`, `ignite`, `poison`, `chain` = balle + élément.
- **PV** : l'affichage est plafonné à `Math.round(maxHp)` et `P.hp` ne dépasse plus `maxHp`.

### MAJ 67 · mini-boss repérables dans les Backrooms (v180)

- `dgBossVeil()` : pour tout ennemi `type === 'boss'` (mini-boss et boss) dans `dgCreep`, un voile animé par-dessus la silhouette noire : dégradé qui passe du violet au rouge, 9 flammes alternées violet / rouge qui tournent, anneau en pointillés qui pulse. Dans `dgDark`, un halo violet / rouge reste visible dans l'obscurité.

### MAJ 66 · almanach qui rapporte (v179)

- **Almanach** : `almSync()` (à l'ouverture de l'almanach et au menu) liste toutes les entrées possédées avec `almKeys()` et les compare à `meta.almGot`. Chaque nouvelle entrée passe dans `meta.almNew` avec la valeur 2 (« +1 ✦ », récupéré au toucher par `almClaim`). Clés : `p:`/`tr:` (perks), `k:`/`o:` (bonus), `A:<onglet>|<id>` pour les autres onglets. La 1re synchro (`meta.almBase`) enregistre ce qu'on a déjà sans rien donner. Les succès sont exclus (ils ont leur récompense). `almK`, `almNewIn` gèrent tous les onglets ; badges et récupération ajoutés dans `renderAlmX`, `renderAlmEq` et `renderAlmCos`.
- **Têtes chercheuses** : nouveau glyphe `NEWG.homing` (trajectoire qui serpente + flèche + ennemi), `PIC2.homing = ['homing']`. `laserShot` : avec `s.homing`, le laser vise l'ennemi le plus proche de la visée (cône de ±0,5 rad, à portée, ligne de vue en Backrooms).
- **Disque** : `s.dmg *= 1.15` (au lieu de 0,95).
- **« Après ce choix »** : table `PAFT` (valeurs avant → après en %, s ou nombre) pour toutes les perks qui affichaient « Niveau x / y » ou « Nouveau pouvoir » ; sinon on prend le texte `u.dl` du niveau suivant. Drones : dégâts en % de tes dégâts, plus de ligne « Niveau ». Panneau de stats : l'explosion affiche ses % au lieu du niveau.

### MAJ 65 · achats inutiles bloqués (v178)

- **Recharge d'énergie** : le bouton est grisé (« ÉNERGIE DÉJÀ PLEINE ») et le clic est refusé quand l'énergie est au max. `fixNrgRefund()` (5 s après le lancement) repère dans le relevé les −30 diams « Recharge » sans gain d'énergie juste après, les rembourse et les marque (`x[5] = 'rf'`) pour ne pas rembourser deux fois.
- **Ma base** : « FINIR » sur un chantier ou une expédition déjà terminé ne coûte plus rien (avant, ça coûtait toujours au moins 1 ou 2 diams).
- Vérifié ailleurs : l'atelier au niveau max, la boutique (nuggets, clés), le passe et l'offre de bienvenue étaient déjà protégés.

### MAJ 64 · vidéos récompensées, bientôt (v177)

- **Énergie** : `NRG_MS` = 10 min (au lieu de 6). Textes mis à jour, avec le coût des Backrooms. Dans la fenêtre d'énergie, le bouton « Backrooms » devient « Partie rapide (gratuite) ».
- **Vidéos récompensées** : module `ADS` (`on: false` pour l'instant, donc tous les boutons sont grisés « À VENIR »). `adBtn(k, label, onReward)` crée le bouton ; `showAd` passe par l'API Google H5 Games Ads (`adBreak` de type `reward`) une fois `ADS.on = true` et `ADS.client = 'ca-pub-…'`. Limites par jour dans `ADLIM`, comptées dans `meta.ads`. Les boutons :
  - fenêtre d'énergie : +10 ⚡ (5 par jour) ;
  - Boutique, section « Vidéos récompensées » : +100 nuggets (5 par jour) et +2 diams (3 par jour) ;
  - revivre une fois par partie en solo : `revOk` / `revAsk` à la mort, 50 % des PV, ennemis repoussés, tirs effacés. Tant que les vidéos sont coupées, un bouton grisé s'affiche sur l'écran de défaite.
- **Mondes 1 à 8** : le multiplicateur de la v174 passe de 0,9 à 0,945 (difficulté +5 %).

### MAJ 63 · 5 runes (v175)

- `RUNEN = 5` emplacements (`RUNEI`). `runeOpen(i)` : le 0 est toujours ouvert, puis Monde 2, 4, 6 terminés, et le 5e quand le Monde 8 est terminé (pour le mode Nightmare, v176). `meta.rsl` a 5 cases (les anciennes sauvegardes sont complétées au chargement).
- Le compteur « x/y équipées » et le détail de puissance ne comptent plus les runes rangées dans un emplacement fermé (après un prestige, on voyait « 2/0 »).

### MAJ 62 · mondes plus faciles (v174)

- `PSPLIT` : nouveau max = min(15, arrondi supérieur de 1,5 × l'ancien) au lieu de ×2 / 20 ; k = 1,2 × ancien / nouveau, donc le max reste +20 %.
- Dans `mkEnemy` et `mkBoss` : PV et dégâts × 0,9 pour les mondes 1 à 8 (pas Nightmare, Oméga, Backrooms, parties rapides ni Infini), en multi aussi.

### MAJ 61 · option des canons (v173)

- `meta.opt.stag` (`true` par défaut, sauvegardé) : option « Canons en alternance » dans les Réglages. Sur NON, la boucle de tir lance tous les canons en même temps, comme avant la v164.

### MAJ 60 · tous les perks (v172)

- **Niveaux** : `PSPLIT` (dmg, rate, hp, spd, mag, vel, regen, big, crit, critd, turbo, xp, range, plate, dashl, oc) : `max` × 2 (20 au plus). `u.f` est enveloppé : on applique l'effet d'origine sur une copie, puis seulement une fraction k = 1,2 × ancien max / nouveau max (puissance k pour les stats multiplicatives listées dans `PSMUL`, × k pour les additives). Au niveau max, le bonus total est 20 % plus fort qu'avant. Le texte du perk est recalculé (« +12 % » → « +7 % »). `u._omax` garde l'ancien max : `supOk` et les textes « débloque le SUPRÊME » l'utilisent, donc les suprêmes arrivent au même niveau qu'avant.
- **Icônes** : `PIC2` donne à chaque perk un symbole principal + une pastille (`icoMix`), avec de nouveaux symboles `NEWG` (épée, flèche haut, flèche, drone). Plus aucune icône en double (vérifié sur les 122 perks). Le badge d'élément (v171) reste par-dessus.

### MAJ 59 · perks plus clairs (v171)

- **Drones** : `max` 3 → 6 (escorte, feu, glace, toxique, électro), 2 → 4 (bombardier). `drnPct` +7 % par niveau (niv. 6 = ×1,35 ; l'ancien niv. 3 faisait ×1,2), `drnRate` +1 % de cadence par niveau.
- **Après ce choix** : `perkAfterX` calcule des lignes avant → après pour les perks dont les stats ne sont pas dans `P.s` : Cryo (ralentissement 14 + 7 × niveau %), drones (dégâts par tir comme en jeu : `dmg / wDK × drnPct × 0,8`, tirs/s, niveau).
- **Icônes des dash** : `DASHSUB` + `dashIco()` : les flèches du dash plus une pastille avec l'effet (dTox tête de mort, dFire flamme, cryodash flocon, dCut lame, dBump explosion, dMirror bouclier, dSumT aura, dSumA portail).
- **Badges d'élément** : `perkIcon` ajoute `elemBadge(id)` : une pastille ronde de la couleur de la transformation (`TRANS[...].ids`), avec son icône (`TRIC`). Visible partout où l'icône du perk apparaît (cartes, almanach, liste des perks).

### MAJ 58 · énergie des Backrooms (v170)

- `nrgPay(cost, why)` accepte un coût (par défaut `NRG_COST` = 5). `startDg` paie `DG_NRG[dgSel]` : 10 (Backrooms), 15 (Bureaux vides), 20 (Poolrooms). Le bouton ENTRER affiche le coût. La fenêtre « pas assez d'énergie » calcule l'attente avec le bon coût (`nrgAsk`). Abandonner une partie des Backrooms indique les énergies non rendues (`nrgLast`). `resumeRun` ne passe pas par `startDg`, donc une reprise est gratuite.

### MAJ 57 · Backrooms (v169)

- `drawDgMap` place la carte avec `dgMapXY` : en paysage à gauche du panneau `.info` (en haut), en portrait sous ce panneau, à droite. En paysage, le nom de l'étage est aligné à droite. `hudLay` réserve sa place (largeur des bonus, barre du boss).
- `worldPerkOk` : la perk `map` ne sort pas quand `G.dg` est actif.
- Reprise de partie : déjà possible dans les Backrooms (`runSnap` / `resumeRun`, reprise au début de l'étage en cours) ; vérifié.

### MAJ 56 · atelier revu (v168)

- **Relance** : `max: 20`, prix « normal » (base 70, plus de `mul`). `rerollsOf(l) = 1 + floor(l / 5)` donne les relances par partie : 1 de base, puis 2 au niv. 5, 3 au 10, 4 au 15, 5 au 20. Utilisé au début de partie (`rerolls`) et dans le texte de l'effet, qui indique le niveau de la prochaine relance.
- **Prix** : Ressorts de dash, Supercondensateur et Servo-tourelles n'ont plus de `mul`. Avec ×1,22 par niveau après le 10e, le dernier niveau coûtait jusqu'à 6 milliards ; ils suivent maintenant la même courbe que les autres (≈ 0,5 à 1,5 M pour le dernier niveau).
- **Équilibrage** : `SHK.spd` 0,0056 → 0,0045 (vitesse max +31,5 % au lieu de +39 %), `SHK.rng` 0,0175 → 0,0125 (portée max +100 % au lieu de +140 %). Le reste est inchangé.

### MAJ 55 · Bonne étoile (v167)

- `SHK.luck` 0,105 → 0,04 par niveau d'atelier. Dans `rollCards`, les poids deviennent : Légendaire × (1 + 1 % par niveau), Mythique + 0,8 %, Épique + 0,48 %, Super rare + 0,4 %, Rare + 0,32 %. Au niveau 60 : Légendaires +60 % (avant +158 %). L'effet affiché garde une décimale.

### MAJ 54 · flèches plus visibles (v166)

- Flèches hors écran (`draw`, bloc « flèches vers le boss ») : le boss et les mini-boss passent en flèche « bonus » (cercle qui pulse, ×1,25 pour le boss et la roue), avec leur nom traduit (👑 pour le boss). Pour le boss, la roue et les bonus, le nom est écrit SOUS la flèche (au-dessus si on est en bas de l'écran), avec un contour sombre, et clignote entre sa couleur et le blanc (4 Hz).
- Les flèches ne remontent plus sous le HUD du haut : `hudLay` calcule `HUDB` (bas des panneaux PV / temps), qui sert de limite haute.

### MAJ 53 · mini-boss costauds (v165)

- `mkBoss` : base des mini-boss 300 → 560 PV (sans réduction) ; les boss ne changent pas. Mesuré au Monde 2 : mini-boss vague 5 ≈ 5 000 PV, boss vague 10 ≈ 12 500, mini-boss vague 15 ≈ 16 000, boss vague 20 ≈ 31 500.
- PV chiffrés au-dessus des ennemis : élites, mini-boss, et tout ennemi dont les PV max dépassent 1 000 × n° du monde.

### MAJ 52 · canons en alternance (v164)

- **Tirs en alternance** : dans la boucle de tir, quand `gunLayout(s)` a plusieurs canons (sauf Fracas/scatter, Tesla, laser, épée), chaque « tir » ne lance qu'un canon (`lay[P.barI % n]`) et le délai devient `1 / (cadence × n)`. Même DPS, mais les balles partent les unes après les autres. Les effets par salve (arrière, côtés, foudre, Oméga) ne partent qu'avec le 1er canon. L'Écho rejoue chaque canon avec le même décalage (`P.echQ`).
- **Pastel / Croquis** : textes accentués (Partie rapide, niveau du profil, énergie, offre, vague, combo) en orange foncé `#b4580c`.
- **Nettoyage (sans rien changer au jeu)** : 10 fonctions et constantes jamais appelées supprimées (`renderDecoShop`, `statPanelOld`, `gemIcon`, `pfxPunch`, `ghWave`, `bSpikes`, `swDir`, `openGChat`, `LB_MODES`, `ALMMINI_N`). 264 traductions anglaises dont le texte n'existe plus. 68 règles CSS dont les classes ne sont plus utilisées. Environ 34 Ko en moins.

### MAJ 51 · correctifs (v163)

- **JOUER en portrait** : `.playw` n'est plus déplacé ; `playwPlace()` met seulement la classe `pfix` (sticky en bas) en portrait. Il reste collé en bas tant qu'on ne l'a pas atteint, puis il défile avec la page, comme en paysage.
- **Forge en paysage** : le panneau du garage (`.land #garage .panel`) se faisait écraser à la hauteur de l'écran par la colonne flex (avec `overflow: clip`), donc la page ne défilait plus. Ajout de `flex: none`.
- **Pastel / Croquis** : icônes `.eico svg` plus foncées et saturées (filtre) ; bulles et cartes (notes de mise à jour, boîte de réception, relevé, maîtrise…) sur un fond violet sombre translucide avec un contour ; panneau Pastel un peu plus foncé ; voile plus sombre derrière les fenêtres ; titres orange plus foncés.

### MAJ 50 · confort (v162)

- **Maîtrises** : `mstAdd` ne donne plus directement nuggets et diams. Chaque palier va dans `meta.mstG` (`{k, id, r, sh, jet, at}`). `mstCards` affiche une carte par palier dans l'onglet CADEAUX ; RÉCUPÉRER appelle `mstClaim` (via `grantRw`, donc ça passe dans le relevé). « Tout récupérer » les prend aussi, et `inboxNew` les compte pour la pastille de la cloche.
- **JOUER en portrait** : `playwPlace()` (appelée par `measureMenu`) déplace `.playw` à la fin de `#menu` en portrait, avec la classe `pfix` (sticky en bas, fond en dégradé), et le remet à sa place en paysage.
- **Thèmes clairs** : gemmes d'XP plus grandes avec contour `#1d1838` ; tirs « needle » (fusil à rail) avec un trait sombre dessous et la couleur du tir dessus ; textes de `.lstat.v2` foncés sur Pastel et Croquis.
- **Nébuleuse noire** : `col: 'plasma'`, fond `#050207`, sol bordeaux ; décor en nuages bordeaux et violets, étoiles rose pâle et lilas ; couleurs claires adaptées (Pastel, Croquis).
- **Boss** : PV × 0,88 (boss) et × 0,8925 (mini-boss), soit +10 % et +5 % par rapport à la v159.

### MAJ 49 · succès (v160)

- `ACHR` (récompense par palier 1 → 7) : 300/2, 800/5, 2 000/13, 5 000/32 + 1 clé, 15 000/75 + 3, 45 000/180 + 8, 120 000/420 + 15 (v161 : plus de diams) (nuggets / diams + clés).
- `achCheck` appelle `achPop(a)` au lieu d'un toast. C'est une carte en haut de l'écran, couleur de la rareté du palier, avec icône animée, reflet, récompense, son et vibration. Elles passent une par une (3 max, puis une carte « +N autres succès »). Jamais pendant une partie : elles attendent la fin. Un appui ouvre le profil sur « Succès », filtre « À récupérer ».
- `achCheck` tourne aussi toutes les 6 s dans le menu et n'enregistre la sauvegarde que s'il y a du nouveau.

### MAJ 48 · boss plus lisibles (v158)

- `mkBoss` : PV × 0,8 pour les boss, × 0,85 pour les mini-boss (v159 ; en v158 c'était 0,72 et 0,8, trop fort).
- Barre du boss : `#bossH` affiche `PV / max` (via `fmtK`) dans la barre, qui fait maintenant 18 px de haut.
- Les PV chiffrés au-dessus des ennemis ne s'affichent que pour les élites et les mini-boss (avant : tout ennemi à 40 PV ou plus). Moins de texte dessiné à chaque image.
- Mini-carte (perk Carte) : en paysage, elle est collée en haut, à gauche du panneau `.info`. `hudLay` place la barre du boss entre le panneau des stats et la carte, sous la ligne des bonus, et réduit la largeur des bonus quand la carte est là.

### MAJ 47 · boss au hasard (v157)

- **Nouveau boss** : `L’HYDRE ROYALE` (`BOSS[13]`, ajouté à la fin pour ne pas décaler les index). Dessin `BLOOK` à cinq têtes, celle du milieu avec une couronne. Fiche dans l'almanach.
- **Tirage des boss** : `BHOME` donne le monde d'arrivée de chaque boss : Transfo, Dynamo et Hydre royale au Monde 1, Arc-Roi au 2, Alternateur au 3, Condensateur au 5, Singularité au 6. `wBossPool(W)` = tous les boss arrivés au plus tard dans ce monde. `pickBossW` tire au hasard dans ce groupe, jamais deux fois le même d'affilée. Le boss final est le plus récent du groupe (au hasard parmi les 3 au Monde 1). Infini, parties rapides et Nightmare gardent leurs listes.
- La carte du monde affiche le nombre de boss du groupe.

### MAJ 46 · épées multiples et parade (v154)

- **v156 · Stats en direct, calculs justes** : `lstatTick` utilise les bonus actifs. Cadence × Surcharge (2,2), Furie (1,6) et Adrénaline ; dégâts × Furie (1,5), Dernier souffle, Berserker, Prisme et dims légendaires ; vitesse × Surcharge et Hâte. Le DPS max se calcule sur une cible : dégâts × crit moyen × cadence × coups par salve (somme des `dm` de `gunLayout`, plombs du Fracas, épées + coup fantôme du +1 canon, Écho). Les valeurs boostées passent en jaune avec ▲ et les bonus actifs s'affichent en pastilles. Le DPS mesuré est maintenant compté après le ×1,5 de Furie. Les icônes sont des SVG (`LSI`, plus de diamant pour les dégâts). `hudLay()` : en paysage, l'icône de l'arme et les bonus actifs vont à droite des PV et les stats juste dessous ; en portrait, les bonus sont sous les PV et les stats en dessous.
- **v155 · Stats en direct** : `#lstat` passe dans la colonne `.hudl`, sous l'arme et les bonus (TIR AUTO…), donc il ne les chevauche plus. Police plus grosse (13,5 px, 12,5 px en paysage) et valeurs en blanc.

- **Plusieurs épées** : `swCount()` = `s.multi` (4 max), donc Hydre et les châssis à plusieurs tirs ajoutent des épées. Après le coup principal, `swordSwing(i)` est mis en file dans `G.swJ` toutes les 0,07 s. Chaque épée en plus a son état `P.swX[i] {T, A}` et se dessine avec `swExtra` (en miroir de la lame principale ; à partir de la 3ᵉ, un peu décalée). En duo, l'invité les reçoit par `vf.sn`.
- **Parade** : `swBlockZone()` / `swBlocks()` dans la boucle des tirs ennemis. Les tirs dans le cône d'un coup en cours, dans la Toupie ou autour du boomerang sont détruits. Avec Balle sous bulle (`s.bub`), `swReflect()` les renvoie vers l'ennemi le plus proche (60 % des dégâts).
- **Gros calibre** : `swBig()` = 1 + 0,35 × (bsize/5,5 − 1), 1,7 max. Il multiplie la portée (`swReach`) et l'épaisseur de la lame.
- **Coups fantômes** : 75 % sur les côtés et derrière. +1 canon : 50 % → 85 % selon le niveau.
- **Critiques** : les nombres de dégâts critiques ont `crit: 1` et se dessinent en rouge, avec un clignotement rouge / jaune (14 Hz), une lueur et une petite secousse au début.
- **Relevé** : `ldgChart()` dessine sur un canvas la courbe du solde (bézier lissée, dégradé et lueur de la couleur de la monnaie, point final qui pulse, apparition animée). Les entrées et sorties sont en barres par tranche. On choisit 24 h, 7 j ou 30 j, et un doigt posé affiche la valeur (`offsetX`, donc juste même quand l'écran est tourné).
- **Garage** : la règle `.eqcol .it.tiered` ne s'applique plus qu'aux emplacements vides, donc un emplacement équipé garde la couleur de rareté de l'objet. En paysage, le panneau fait toute la hauteur (`min-height: 100dvh`) et les colonnes vont jusqu'en bas.

### MAJ 45 · perks de l'épée (v153)

- **Ricochet** (`s.bounce`) : `swordSwing` garde la liste des ennemis touchés. Pour les 3 premiers, une chaîne part dans `G.swJ` : toutes les 0,07 s, `updSwJ` frappe l'ennemi le plus proche pas encore touché (230 px max, ligne de vue `dgLos` dans les Backrooms). 60 % des dégâts, ×0,85 à chaque saut, `s.bounce` sauts (8 max). Visuel : une traînée et une entaille en croissant (`drawSwFx`), pas d'éclair.
- **+1 canon** (`s.gun`) : un coup fantôme (`swordGhost`) 0,1 s après le coup, à 35 % des dégâts, +10 % par niveau.
- **Canons latéraux / arrière** : dans `volley`, sans `lay`, l'épée donne un coup fantôme dans cette direction à 50 %.
- **Perforant** : `swReach` × (1 + 0,05 × niveau), 6 niveaux max.
- **Multi** : les arcs et les sauts passent par `swFxPush` → `MPFX.sx` → `vf.sx`, et sont redessinés chez le partenaire.

### MAJ 44 · épée, familier et HUD (v152)

- **Compagnons** : le familier, les drones (`updComps`), les satellites (`satTick`) et le calcul de puissance n'utilisent plus le bonus de dégâts propre à l'arme (`s.dmg / s.wDK`). Avec l'épée (×3,6), ils faisaient 3,6 fois trop mal. Le familier et les drones font aussi 20 % de moins (`× 0.8`). Le popup des drones affiche le même calcul.
- **Épée** :
  - `swSee` vérifie la ligne de vue `dgLos` dans les Backrooms, pour le coup, la Percée et la Toupie ;
  - `swReach` suit la portée presque linéairement (`66 × (1 + 0,85 × (range/1,2 − 1))`) au lieu de la racine carrée ;
  - **boomerang** : avec le Canon suprême au niveau max (`s.railBoom`), `swThrow` lance la lame jusqu'à 3,2 × la portée (elle revient plus tôt si elle touche un mur ou le bord). Elle touche chaque ennemi une fois à l'aller et une fois au retour, à ×1,1 dégâts. Tant qu'elle vole, pas d'autre coup. Elle est envoyée au partenaire en multi (`vf.bm`).
- **HUD** : `#hud .vit`, `#hud .info` et `.lstat` n'utilisent plus `backdrop-filter`, qui se mettait à jour en saccades sur téléphone au-dessus du canvas. L'effet verre est fait avec un dégradé transparent, un liseré lumineux et une ombre de texte.

### MAJ 43 · perk Carte (v151)

- **Mini-carte** : elle était dessinée en bas au centre, sous les sticks et les boutons du téléphone, et trop transparente. Elle est maintenant en haut : au centre en paysage, sous le panneau `#hud .info` en portrait (position mesurée en `offsetTop`/`offsetLeft` jusqu'à `#stage`). Le fond est plus opaque, le contour plus net, le bord de l'arène est tracé et les points sont plus gros. Elle n'apparaît toujours pas dans les Backrooms, qui ont leur propre plan.

### MAJ 42 · icônes maison (v150)

- **Icônes** : 19 nouvelles icônes `EICO` (ticket, arbre, diable, loupe, balai, crayon, panier, sauvegarde, cœur brisé, comète, carte, maison, boussole, rafraîchir, chapeau, visage, monstre, goutte, lecture) et environ 70 emojis de plus branchés dans `EMOJI`. Le remplacement automatique `emojiFix` les transforme partout dans l'interface.
  - Le compteur d'éliminations du HUD (zone `data-raw`) utilise l'icône tête de mort.
  - Le butin de la pause passe aussi par `emojiFix`.
  - Sur le canvas, `cIco(g, clé, x, y, taille, couleur)` dessine la même icône à partir d'un SVG en cache. Ça couvre : la carte des Backrooms, le poison des ennemis, le nom du rival, « signal perdu », les fantômes, la main du tutoriel, le village (cadenas, familiers, parchemins, ampoules).
  - Les symboles typographiques (✦ ✓ ★ ✕ ➜) restent : ils font partie du style.
- **Forge** : le marteau pivote autour de (560, 110) avec un angle de 0,03 à 0,58 rad. Il se lève vers le haut et frappe vers le bas (avant, il montait depuis le bas).

### MAJ 41 · épée et titre (v149)

- **Son de l'épée** : `sfx.swish` lançait le bruit blanc à un décalage aléatoire jusqu'à 1 s, dans un tampon `NB` de 0,5 s : une fois sur deux, le son tombait en dehors et on n'entendait rien. Le décalage est maintenant de 0 à 0,15 s, avec une petite note grave en plus pour le « swoosh ». L'anti-répétition passe de 60 à 40 ms.
- **Frappes en retard** : la file `P.omQ` (écho Oméga) ne relance plus de coup d'épée quand on ne tire plus.
- **Titre en portrait** : il est placé 22 px sous la barre d'icônes, calculé depuis sa vraie position (on le met à `top:0`, on mesure, puis on corrige), quel que soit le parent positionné.

### MAJ 40 · épée (v148)

- **Épée** : elle ne frappe plus en continu. `firing` vaut vrai seulement si le stick de tir est touché (`aimJ.on`), si la manette tire (`PAD.fire`), si le clic est maintenu (`mouse.down`), ou si l'invité appuie sur tirer quand l'hôte pilote en 1 pour 2 (`duoGi.f`). Le bonus TIR AUTO ne déclenche plus l'épée.

### MAJ 39 · drones et multi (v147)

- **Drones** (`drnRate`, `drnPct`) : par niveau, +10 % de dégâts (multiplicatif sur `pct`) et seulement +0,5 % de cadence. L'atelier `m_drn` (« Drones renforcés ») donne +0,5 % de dégâts et +0,1 % de cadence par niveau (avant : +0,6 % de cadence par niveau, et −10 % d'intervalle par niveau de perk).
- **Visuel partagé en multi** : `mpVf()` est ajouté au paquet d'état de l'hôte (`s.vf`) et au paquet de l'invité en co-op (`g.vf`). Il contient :
  - le nombre de satellites, satellites élémentaires, satellites de défense et lames, avec leurs angles (le receveur les fait tourner à la même vitesse) ;
  - les compagnons (familier et drones) et leurs tirs ;
  - les nouveaux effets `G.fx2` (laser, mines, trous noirs, comètes, météores…), rejoués en mode « affichage seul » (`f.rm`, aucun dégât) ;
  - les éclairs (`bolt` enregistré dans `MPFX.bo`) ;
  - en 1 pour 2, l'état de l'épée.
- **Tirs** (`mpBulRows`) : chaque tir envoie sa taille, son type (aiguille, roquette, disque, flamme) et sa couleur (une couleur principale `hc` par paquet). `drawPeerBul` les dessine comme chez le tireur.
- En 1 pour 2, l'invité n'a plus de familier ni de drones à lui : ce sont ceux du tank commun, gérés chez l'hôte.

### MAJ 38 · succès et nouveaux mini-boss (v146)

- **Succès** : 139 succès générés en séries (`achS`, `achA`), répartis en 5 catégories (`ACHC` : combat, mondes, progression, collection, multi). La difficulté `t` va de 1 à 7 et fixe la récompense (`ACHR`) : 200 nuggets pour les plus faciles, 60 000 nuggets + 180 diams + 10 clés pour les ultimes.
  - Les anciens identifiants sont gardés (k1, k2, b1, …), donc ce qui était déjà récupéré reste récupéré.
  - Le profil a des filtres (catégories, à récupérer, obtenus) et un bouton « TOUT RÉCUPÉRER ». Un badge de rareté s'affiche sur chaque succès.
  - Deux succès secrets (Seigneurs) restent en « ??? ».
  - Ils sont aussi dans l'almanach, onglet `succ`, groupés par catégorie.
- **Compteurs** : le chargement ne relisait que `tot.k/r/b` ; maintenant `w`, `nmw`, `iw`, `sc` et le nouveau `ch` (coffres ouverts, compté dans `openChest`) sont gardés.
- **Mini-boss** : FOREUSE, PRISME, ARTILLEUR, HYDRE et COLOSSE (`MINIB` 9 à 13, pool normal `MINN`). Chacun a son design (`BLOOK`), sa fiche d'almanach et son aperçu animé.
  - 3 nouvelles attaques dans `bossAI` :
    - `cross` : croix de tirs qui tourne ;
    - `wall` : mur de balles avec un trou ;
    - `shot` : chevrotine.
  - `PATN` les nomme.

### MAJ 37 · almanach complet (v145)

- **Onglet Profil** (`prof`, `almProfL()`) : bordures (`PBORD`), fonds (`PBG`, fixes et animés), animations (`PFX`), titres (`TITLES`) et photos (`AVATARS`), groupés par type comme les perks par monde. On voit la rareté, si c'est animé et comment l'avoir. Possédé = `cosOk` / `t.ok()` / `a.ok()`. Les objets des Seigneurs restent en « ??? » tant qu'ils ne sont pas battus. Cet onglet ne compte pas dans la collection (bonus).
- **Familiers** : la rareté (`petTier`) s'affiche dans la fiche, avec une phrase sur le passage de rareté au niveau 20.
- **Épée** : description mise à jour (frappe vers la visée, même sans ennemi).
- Vérifié : les monstres et les 22 boss et mini-boss, les 122 perks, les bonus, les armes (Laser, Épée), les sets (avec les Seigneurs cachés), les skins, les accessoires, les couleurs, les balles, les châssis, les runes, les familiers, les thèmes et les musiques viennent tous des listes du jeu : ils sont donc à jour automatiquement.

### MAJ 36 · collection de l'almanach (v144)

- **Paliers de collection** (`ALMCOLD`) : 17 paliers au lieu de 8. Ils vont de 10 à 230 découvertes, plus un dernier palier pour l'almanach complet (`almTot()` = monstres + perks + bonus, environ 240). Les anciens paliers montaient jusqu'à 450, impossible à atteindre. Chaque palier donne un petit bonus : dégâts, PV, XP, critique ou gains de nuggets et diams. Au total, avec l'almanach complet : environ +23 % de dégâts, +22 % de PV, +6 % d’XP, +5 % de critique et +20 % de gains.
- **Fiche Collection** (`almColSheet`) : le bandeau est cliquable. La fiche montre :
  - la progression totale ;
  - le détail monstres / perks / bonus ;
  - le résumé des bonus actifs ;
  - la liste de tous les paliers (actif, prochain, encore X découvertes).
- **Titre du menu** : les mesures passent par `offsetTop` (`offY`) au lieu de `getBoundingClientRect`. Avec l'écran pivoté (mode de côté), les rectangles étaient tournés et le titre passait sous les icônes.
  - En portrait, le titre est en position absolue juste sous la barre d'icônes, et le `padding-top` de `#menu` laisse la place au tank entre le titre et l'énergie.

### MAJ 35 · multi plus stable (v143)

- **Coupure après ~5 min** : la taille des paquets d'état grossit avec les vagues (ennemis + tirs) et dépassait la limite de débit de Supabase Realtime, qui coupait la salle. Maintenant `mpSendSnap` règle sa cadence sur un budget d'environ 22 Ko/s (`m.tx = max(m.tx, taille / 22000)`, 4 envois/s minimum). Les paquets d'état (`s`, `g`, `r`) sont sautés quand `ws.bufferedAmount` dépasse 40 Ko. `rtSend` renvoie la taille envoyée. Tirs alliés envoyés en 1 pour 2 : 45 au lieu de 70.
- **Tirs ennemis chez l'invité** : chaque tir a un identifiant (`b.nid`) ; l'invité garde les tirs déjà affichés et ne les recale que s'ils dérivent de plus de 150 px ; les tirs détruits chez lui ne réapparaissent pas (`m.ebX`).
- **Menu** : le titre se place sous la barre d'icônes (mesuré depuis `.mhead`, recalculé avec un `ResizeObserver` sur `.mtop`). L'énergie redevient une petite puce compacte au-dessus des stats.

### MAJ 34 · relevé et 1 pour 2 (v142)

- **Relevé** : une seule fenêtre `ldgSheet(k)` avec un sélecteur de monnaie (`.ldgcur`) : nuggets `s`, diams `j`, ampoules `b`, clés `k`, énergie `e`. `ldgTrack` suit maintenant 5 soldes (`meta.ldgB` à 5 valeurs, compatible avec l'ancien format). Énergie : « Partie lancée · monde » (`nrgPay`), « Recharge d’énergie » (diams), « Backrooms terminées » (+5), et la recharge naturelle regroupée en une ligne par jour. Bouton « VOIR LE RELEVÉ » dans la fenêtre d'énergie et sur les clés.
- **Menu** : `#nrgBar` est déplacé dans `.mhead`, entre le titre et les stats (portrait et paysage). En paysage, `measureMenu` place le titre juste sous la barre d'icônes.
- **1 pour 2** :
  - realtime : un `phx_close`/`phx_error` d'un ancien abonnement (ref ≠ `jref`) est ignoré (avant, ça relançait une boucle de ré-abonnement qui faisait perdre des messages) ;
  - reconnexion : on ne ré-abonne que si le canal est tombé, et au 3e essai on repart sur une connexion neuve ;
  - tolérance avant « partenaire déconnecté » : 30 s en co-op et 1 pour 2 (15 s ailleurs) ;
  - envois moins fréquents (hôte 12/s, invité 14/s) ;
  - cartes : l'hôte renvoie les cartes (`m.dcMsg`) toutes les 1,2 s tant que l'invité n'a pas répondu, garde l'historique des verdicts (`m.drH`) et répond `dx` (annulation) à un choix qu'il n'attend plus ; l'invité ignore les cartes déjà reçues, et si l'hôte joue alors qu'il est encore sur les cartes, il redemande puis ferme les cartes (`duoAbort`).

### MAJ 33 · raretés des familiers (v141)

- **Familiers** : rareté par familier (`meta.petT`, 0 = Commun … 6 = UPL). Multiplicateur de dégâts par rareté `PETTK = [1, 1.6, 2.5, 3.9, 6, 9.2, 14]`. Au niveau 20, bouton « PASSER {rareté} » (diams + ampoules, `PETASC` : 60 ✦/8 💡 → 2 800 ✦/360 💡) : retour au niveau 1 avec la nouvelle rareté. XP et prix des niveaux ×(1 + 0,3 × rareté) et ×(1 + rareté). Badge de rareté sur les cartes.
- **Difficulté** : mondes normaux (hors Nightmare, Oméga, multi) : ennemis −6 % PV / −7 % dégâts, boss −5 % / −6 %.
- **Seigneurs** : stuffs cachés (`lordHid`) dans l'almanach (tuiles glitchées, noms « ??? », pas de filtre), la liste des ULT du garage et la liste des objets manquants tant que le Seigneur n'a pas été battu.

### MAJ 32 · stuffs des Seigneurs (v140)

- 3 nouveaux sets légendaires (`GSETS`, `lord: …`), jamais en coffre UPL, en boutique ni au duel ; donnés en entier (4 pièces LG) à la première victoire contre le Seigneur (`eggReward`), et rattrapés au menu pour ceux qui l'ont déjà battu (`meta.lordSet`).
- **Seigneur des mondes (invocateur)** : 2 pièces = invocations ×1,6 et +1 drone d'escorte ; 4 pièces = encore ×1,5, drones feu + électro, skin du Seigneur, ULT Armée des mondes (6 planètes en orbite qui foudroient, 8 s). Le bonus `s.sumK` multiplie les dégâts du familier et de tous les drones.
- **Seigneur de l'Apocalypse** : 2 pièces = +15 % dégâts, 20 % de saignement, tirs enflammés ; 4 pièces = critiques +0,5, impacts explosifs, +0,3 PV par tir qui touche, ULT Apocalypse (météores sur 520 px pendant 4,5 s).
- **Seigneur-Dieu Oméga** : 2 pièces = +20 % de tirs dédoublés (écho), +10 % de vitesse ; 4 pièces = +15 % d'écho, dash −30 %, invisibilité après dash, ULT Arrêt du temps (gel 5 s, dégâts ×1,5).
- Skins de set = skins des Seigneurs (`STUFFSK.l_*`), noms d'ULT centralisés (`ULTN`).

### MAJ 31 · Tournoi hebdomadaire (v139)

- **Tournoi hebdomadaire** (ex-Défi de la semaine) : mêmes règles (monde, châssis de base et 2 modificateurs tirés au sort par semaine), paliers de vagues conservés.
- **Récompenses de classement** : à la première ouverture de la semaine suivante, le jeu lit le classement de la semaine passée (`scores`, mode `wkAASS`, top 300) et dépose la récompense dans la boîte de réception (onglet Cadeaux, bouton Récupérer) : 1er (40 000 ◆, 150 ✦, 6 🔑, coffre LG), 2e (25 000, 100, 4, MT), 3e (16 000, 70, 3, UR), bronze 4e–5e (9 000, 35, 2, SR), fer 6e–10e (4 500, 15, 1, R), participation (900 ◆, 3 ✦). Une seule fois par semaine (`meta.wkPz`).
- **Tickets** : 1 ticket gratuit par jour (`meta.tkDay`), tickets supplémentaires à 5 💡 (`meta.tix`), boutons JOUER et +1 🎟 dans la carte du tournoi.
- **Reprise** : les parties de tournoi sont sauvegardées comme les autres (`meta.resume.chal`) et se reprennent sans ticket.
- **Croquis** : 17 dessins générés avec des traits tremblés, aussi en fond des pages Mondes / Multi / Classement / Almanach ; puce d'énergie, boutons du haut et MULTI lisibles.

### MAJ 30 · nouveaux visuels (v138)

- **Boss et mini-boss** : 22 designs dessinés (`BLOOK`, par nom) à la place des polygones : Transfo, Dynamo, Arc-Roi, Alternateur, Condensateur, Singularité, Omega, Réacteur fondu, Matriarche mutante, Noyau zéro, Hurleur, Directeur, Chose du bassin, et les 9 mini-boss (Sentinelle, Broyeur, Essaim-mère, Tisseuse, Viseur, Carapace, Goule irradiée, Spore-mère, Rad-sentinelle). Les yeux suivent le joueur ; couleur et attaques inchangées.
- **Couleurs** : Monde 1, tous les monstres en `hot` (hors types `keep`) ; les mondes suivants gardent leur couleur de variante sur tous les thèmes.
- **Fonds de profil** : fonds animés UR minimum, Nuit étoilée/Backrooms MT, Grille/Couchant/Ville néon LG, niveaux de déblocage revus ; 15 fonds fixes en CSS (Ciel, Pêche, Lilas, Jade, Ardoise, Rubis, Doré, Crépuscule, Lagon, Barbe à papa, Encre, Carbone, Royal, Prisme, Obsidienne). Migration `bgMig` : les fonds déjà débloqués restent acquis.
- **Thèmes** : halos (`makeGlows`) réglables par thème (`glow` : Croquis 0, Pastel 0,16, Métal 0,3). Croquis : papier par monde (jeu et menus, variable `--paper`), plus de détourage de texte, couleurs de texte foncées, dessins de fond plus discrets. Pastel/Croquis : « Après ce choix », puissance, clés et ampoules lisibles. Métal : bouton JOUER doré bien contrasté.

### MAJ 29 · épée et économie (v137)

- **Profil (écran gris / plantage)** : chaque ouverture du profil créait ~430 canvas (aperçus de toutes les bordures, fonds, photos, animations), jamais libérés à temps ; au 2e passage la mémoire des images de l'iPhone saturait (volets gris/vides, voire plantage). Les aperçus sont maintenant construits à l'ouverture de leur volet et libérés à la fermeture ou en quittant le profil (3 canvas par ouverture au lieu de 430).
- **1 pour 2** : un verdict de perk arrivé avant l'écran des cartes chez l'invité (deux montées de niveau d'affilée) était jeté → invité bloqué. Il est gardé et appliqué à l'ouverture ; l'hôte répète aussi son verdict pendant 12 s.
- **Épée** : frappe continue vers la visée (joystick de tir / visée auto), même sans ennemi ; cadence ×0,4, dégâts ×3,6 ; coup en arc de 165° avec traînée en croissant et lame qui balaye (0,28 s) ; plus de son ni de recul de tir, nouveau son de lame (bruit filtré en balayage). Percée vers la visée.
- **Perks par monde** : une perk du Monde N est jouable dans le Monde N et au-delà, et partout (infini, Backrooms, mondes plus bas) une fois le Monde N terminé. Comètes passées en `w: 3`.
- **Pacte avec le diable** : 10 % après un boss (hors final, en solo), sinon la roue.
- **Économie** : nuggets de fin de partie ×3 (1,15 → 3,4) ; cadeaux de connexion ×0,35 ; expéditions 220 → 70 nuggets/h ; extracteur du village 60×1,38ⁿ → 25×1,32ⁿ par heure ; prix des cosmétiques en nuggets ×3,3 à ×5 (LG 30 000 → 150 000), en diams ×1,6–1,8.

### MAJ 28 · atelier et stats en direct (v136)

- **Stats en direct** (Réglages > Stats en direct, OUI/NON, éteint par défaut) : panneau en partie avec DPS réel (moyenne glissante sur 4 s), DPS max théorique, dégâts par tir, cadence, critiques, soins par seconde réels, vitesse, portée, blindage.
- **Atelier** : nouveaux upgrades Gâchette rapide (+0,4 % de cadence/niv., max 80), Pointes perforantes (+0,01 au multiplicateur critique/niv., max 60), Blindage (−0,25 % de dégâts subis/niv., max 60, plafond 50 %). Coefficient global 0,85 → 0,78 ; bases en baisse : Munitions lourdes 80 → 62, Viseur 85 → 70, Supercondensateur 170 → 135, Bonne étoile 100 → 85, Relance 450 → 380, Ressorts de dash 90 → 75, Servo-tourelles 90 → 76, Départ lancé 2500 → 2000.
- **Blocs** : dégâts affichés (regroupés toutes les 0,3 s), comptés dans le DPS, bulle d'explication au premier coup.
- **Menu** : la photo de profil complète (bordure, fond, animation) remplace la petite icône du bouton profil.

### MAJ 27 · l'épée (v135)

- **Épée** (nouvelle arme, une épée en bois CO offerte à tout le monde) : frappe automatique au corps à corps dans la direction du déplacement (vers la cible à l'arrêt), coups gauche/droite avec recul. Visuel selon la rareté : bois, bronze, argent, or et argent, diamant/or/rubis, divine animée avec aura, démoniaque.
- **Percée** (SR+) : deuxième dash vers l'avant qui transperce (dégâts ×2,6, recharge 4 s). **Toupie** (MT+) : 3 s de rotation (dégâts ×0,9 toutes les 0,2 s, recharge 12 s). Deux boutons dédiés, grisés avec cadenas si la rareté n'est pas atteinte, placés dans l'éditeur de disposition.
- **Laser** (nouvelle arme) : rayon instantané qui traverse tout, dégâts ×3,1, cadence ×0,3.
- **ULT d'arme UPL** (bouton ULT, recharge 60 s, en plus de l'ULT de tenue) : Bombardement (canon), Salve orbitale (rail), Déluge (roquettes), Tempête (tesla), Disque géant (saignement max), Soleil vivant (lance-flammes), Rayon divin (laser), Lame démoniaque (épée).
- **Puissance** : le type d'arme ne fausse plus la puissance ; chaque arme ajoute 30 + 45 × rareté.
- **Disque** : cadence ×0,45 au lieu de ×0,6. **Drone d'escorte** : 1 tir / 0,85 s, 12 % des dégâts. Nouvel upgrade atelier **Drones rapides** (−0,6 % de délai par niveau, max 60), stats des drones dans la bulle de la pause.
- **Garage paysage** : la scène des emplacements ne s'écrase plus et passe sous la puissance ; « ÉQUIPÉ » devient une pastille ✓.
- **Almanach** : lot élémentaire retiré, section « Artefacts de boss », comètes au Monde 3.
- **Menu paysage** : position du titre recalculée à chaque affichage, au chargement des polices et à la rotation.

### MAJ 26 · le pacte du diable (v134)

- **Pacte avec le diable** : après un boss (sauf le final), la roue devient un pacte garanti. 3 perks épiques ou mieux (artefacts de boss compris) contre 15 % (épique), 25 % (mythique) ou 35 % (légendaire) des PV max, ou refuser. Compteur perks + artefacts.
- **Saignement** : dégâts dans la durée qui soignent. Marques améliorables à l'atelier (2 au niveau 40, 3 au niveau 75). Nouvelles sources : Aura démoniaque (mythique, 3 niveaux), Satellite vampire, Calice de sang.
- **Perks** : Nova (Monde 1, 3 niveaux, ralentit et affaiblit), Titan (+150 PV, dégâts ×2, tank plus gros), Canon suprême (ex-Canon à rail, balle-laser explosive au niveau max), Pacte avec le diable (épique, Monde 3), Carte (mini-carte), 4 artefacts réservés aux boss.
- **Atelier** : Saignement et Vol de vie (0,01 PV/s par niveau).
- **Comètes** : un visuel unique, icône commune avec le symbole de l'élément, à partir du Monde 3 dans tous les modes.
- **Réorganisation par monde** : tirs multiples, canons latéraux/arrière, tête chercheuse et dash au Monde 2, Écho au Monde 3, perks les plus fortes aux Mondes 4–5. Ricochet épique, Batterie super rare.
- **Bulles de la pause** : vraies infos (Fléaux, Nova, Aura…), tous les stades, suprême débloqué ; bulle plus compacte.
- **Pause automatique** : volet des notifications iPhone, appli quittée.
- **Corrections** : retour du Profil vers le Classement, volets du profil vides/gris sur iPhone, menu paysage (puce d'énergie qui chevauchait le titre, stats en bas à gauche, JOUER toujours visible).

### MAJ 25 · corrections et confort (v133)

- **Chrono de speedrun** : il ne s'arrête plus en pause ni pendant les cartes/perks ; reprise en 1,5 s après une pause.
- **Butin** : 2 diams par boss (4 pour le boss final, non réduits), 1 chance sur 2 pour les mini-boss ; nuggets +15 %, diams ×0,5 au lieu de ×0,4.
- **Boss** : les plus forts (rang 3+, boss finaux, Nightmare) se téléportent près du joueur, avec un cercle d'annonce et un anneau de tirs.
- **Cartes/perks** : lot élémentaire du niveau 5 retiré (comètes = épiques normales dès le Monde 3), épique garanti tous les 10 niveaux seulement s'il reste de la place, dernières perks à améliorer avant la vie et la prime, Réparation express = 20 PV.
- **Dash** : plus de recul de base (perk Dash bélier) ; recul fort au contact seulement pendant la Surcharge.
- **Corrections** : joystick bloqué, 1 pour 2 bloqué sur l'écran des cartes (renvoi du choix et du verdict), Monde 1 par défaut en multi, boucle Profil → Amis.
- **Navigation** : bouton Maison dans chaque menu, toucher à côté d'une fenêtre = retour.
- **ATH** : compteur d'éliminations, vie perdue qui reste visible, dégâts subis plus gros et plus longs, flèches vers les bonus bien plus visibles, boutons Dash et Surcharge plus bas en paysage, bruitages plus forts.
- **Cadeau du jour** : un seul son, propre.
- **Garage** : l'écran se cale sur le haut des châssis après un choix.
- **Emplacements et rareté** : le bonus d'un emplacement est multiplié par la rareté de l'objet posé (Commun ×1, Rare ×1,15, Super rare ×1,3, Épique ×1,5, Mythique ×1,75, Légendaire ×2 (+0,1 par LG 2/3/4), UPL ×2,4), expliqué sous chaque emplacement.
- **Runes** : emplacements aux Mondes 2, 4, 6 et 8.
- **Almanach** : nouveautés marquées, diam de découverte à récupérer en touchant l'entrée, point rouge jusqu'à ce que tout soit vu.

### MAJ 24 · Battle royale, forge et relevé (v132)

- **Battle royale** (2 à 12 joueurs) :
  - tous contre tous dans une arène géante, avec le tank de base (atelier + niveau joueur, sans équipement) ;
  - on casse des blocs pour monter de niveau et prendre des cartes/perks ;
  - la zone rétrécit au bout d'1 min ; le dernier debout gagne ;
  - nuggets selon la place et les éliminations, diams pour le top 3 ;
  - fil des éliminations, flèches vers les joueurs proches, dôme pendant le choix d'une carte.
- **Trouver quelqu'un** : bouton dans chaque mode multi (1 pour 2, co-op, course, duel). Le jeu trouve un autre joueur et lance la partie tout seul. En battle royale : partie publique, départ automatique 25 s après le 2e joueur.
- **Forge premium** : enclume animée (marteau, étincelles, braises), lingot à la couleur de la meilleure fusion, barre de progression sur chaque fusion, étincelles à la fusion, règles derrière le bouton « ? ».
- **Équipement premium** : vitrine éclairée avec grille, socle qui tourne sous le tank, emplacements encadrés à la couleur de leur palier, fiche d'objet à la couleur de sa rareté.
- **Relevé des monnaies** : dans la bulle des nuggets, diams et ampoules, « Voir le relevé » liste chaque entrée et sortie, jour par jour, avec sa raison, le solde après, et les totaux des 7 derniers jours.
- **Défi de la semaine premium** : 5 ampoules par essai, 3 paliers par semaine (vague 10 : 3 000 ◆ + 1 🔑 ; vague 20 : 8 000 ◆ + 2 🔑 + 10 ✦ ; vague 30 : 15 000 ◆ + 3 🔑 + 25 ✦).
- **Créateur** : nouvelle animation de profil « Dualité » (anneau mi-lumière mi-ténèbres, éclairs noirs, rouges et violets).
- **Almanach** : catégories en tuiles avec icône, compteur et barre ; phrase d'aide ; filtres des monstres jusqu'au dernier monde qui a des variantes.
- **Menu en paysage** : plus de vide en haut, logo et stats remontés, colonne des boutons plus large et collée à gauche.

### MAJ 23 · HUD, dégâts et comètes (v131)

- **HUD** :
  - temps, score, vague, vie et butin plus gros ; cadres plus discrets ;
  - barres des effets de perks, sets et évolutions à gauche (Adrénaline ×N, Invisible, Barrière, Bouclier en recharge), couleur de la rareté de la perk ;
  - bonus au sol à gauche (Furie, Hâte, Égide, Gel, Tir auto, Radiations, Tonnerre, Prisme), puis un trait, puis les effets de perks en dessous.
- **Dégâts** :
  - nombres plus gros, avec contour noir et effet « pop », visibles 1,25 s ;
  - critiques en jaune avec « ! » ;
  - PV restants / PV max sous la barre des ennemis costauds.
- **Pause** : toucher un perk ouvre une bulle avec ses vrais chiffres par rapport à ton tank (dégâts par tir, cadence, dégâts des satellites, sauts, poison, brûlure, comètes…).
- **Comètes** :
  - nouvelle Comète de poison : nuage toxique, goutte géante, flaque qui ralentit ;
  - comète de glace avec une tête en flocon et une traînée ;
  - le lot du niveau 5 tire 3 comètes parmi 4.
- **Puissance** :
  - châssis et familiers affichent la puissance avant → après, et le gain du niveau suivant ;
  - un niveau de châssis donne +0,6 % (au lieu de +0,35 %) de dégâts et PV et +8 de puissance ; une étoile donne +45.

### MAJ 22 · villages, favoris et confort (v130)

- **Villages** :
  - 4 nouveaux villages : Toundra (prestige 1, 600 ✦), Plage (prestige 2, 1 200 ✦), Montagne (prestige 3, 2 000 ✦), Néo-Tokyo synthwave (prestige 5, 4 000 ✦, le palier max avec animations) ;
  - décorations : agrandir ×2/×3, tourner, ranger dans un inventaire avec compteur (on les repose gratuitement) ;
  - contour noir autour des décorations ;
  - bouton plein écran ⛶.
- **Admin** :
  - menus maison à la place des menus natifs (recherche, volets par rareté, aperçus) ;
  - cadeau « cosmétique de profil » (bordure, fond, animation, photo) ;
  - contenu des packs affiché ;
  - section « Retirer un objet » (titre, skin, bordure, fond, animation, photo), appliquée chez le joueur à sa prochaine connexion, y compris sur ton compte.
- **Bonus de bienvenue** : 1 500 nuggets, 100 diams et un cosmétique au hasard (en dessous d'Épique) à la création du compte.
- **Notifications** (option, avec accord) : énergie pleine et récompense du jour quand le jeu est en arrière-plan ; le jeu complètement fermé demanderait un serveur de notifications.
- **Favoris** ⭐ (objets et runes) : impossible à vendre, en tête de l'inventaire.
- **Revente** : 50 / 120 / 300 / 750 / 1 800 / 4 500 / 10 000 nuggets selon la rareté (objets et runes).
- **Runes** :
  - on choisit la rune de l'autel à remplacer ;
  - re-toucher une rune la désélectionne ;
  - la fiche s'ouvre sous la rune ;
  - double-touche = équiper / retirer / remplacer ;
  - l'échelle d'évolution est corrigée.
- **Garage** : un seul détail ouvert à la fois (sous l'objet touché).
- **Cartes/perks** : « Après ce choix » montre les vraies stats qui changent.
- **Retour** : on revient à l'écran d'avant (Multi → Classement → retour = Multi, etc.).
- **Équilibrage** :
  - boss et mini-boss −15 % de dégâts ;
  - écran de fin moins rapide (roulette 7,5 s, butin 9 s avant passage auto, cartes qui arrivent plus lentement).
- Divers : 1 pour 2 « … ou des amitiés », réglages centrés.

### MAJ 21 · dimension Oméga (v129)

- **6 perks exclusifs à la dimension Oméga** :
  - Faille dimensionnelle (mythique) : un trou noir toutes les 6 s, dégâts ×6 ;
  - Écho temporel (épique, 3 niveaux) : la salve repart 0,15 s plus tard ;
  - Glitch (épique, 3 niveaux) : l'ennemi bugue 2 s et prend +60 % de dégâts ;
  - Kaléidoscope (mythique, 2 niveaux) : 6 rayons arc-en-ciel qui traversent tout, dégâts ×3 ;
  - Étoile Oméga (légendaire) : grande étoile Ω en orbite, dégâts ×3, casse les tirs ennemis et les blocs ;
  - Décalage (épique, 2 niveaux) : chaque dash laisse un double glitché qui explose.
- **4 bonus au sol Oméga** :
  - Arrêt du temps : 6 s, les tirs ennemis sont figés ;
  - Prisme : 12 s, dégâts +80 % et +2 perforations ;
  - Trou noir : dégâts ×12 ;
  - Chaos : deux bonus au hasard.
- **Ennemis Oméga glitchés** : décalages de couleurs et lignes de scan.
- **Almanach** :
  - perks rangés en lignes par monde (1 à 8), puis lot élémentaire, transformations et dimension Oméga, avec le compteur de chaque ligne ;
  - filtre par monde jusqu'au Monde 8, plus Oméga.
- **Thème Oméga** : toujours actif dans la dimension Oméga. Une fois la dimension Oméga, NightmAlpha (8 mondes) et les BetaRooms (3) terminés, il se choisit dans les réglages et reste actif partout.

### MAJ 20 · mondes, éléments et exclusifs (v128)

- **Mondes** :
  - Surtension passe au jaune ; Nébuleuse noire passe au noir avec des touches jaunes et orange (sur les thèmes sombres) ;
  - chaque monde a ses détails au sol : pistes de circuit (M1), bobines qui crépitent (M2), ventilations du réacteur (M3), fissures jaunes (M4), nuages d'ions (M5), poussière et étoiles (M6), petits trous noirs (M7), runes (Infini) ;
  - correctif : les mondes 7 et 8 n'avaient pas de couleur de fond sur certains thèmes.
- **Blocs** : un nouveau design tous les deux mondes (cristal, cube de cuivre, obsidienne à veines orange, géode prisme). Les satellites, satellites élémentaires et lames les cassent aussi.
- **Bonus au sol dessinés** (plus d'émojis), et 5 nouveaux bonus :
  - Monde 4+ : flaque toxique, qui empoisonne et ralentit ; tonnerre, avec la foudre qui tombe 6 s autour de toi ;
  - Monde 6+ : flaque de lave, qui brûle fort ; verglas, qui ralentit à 70 % et peut geler ;
  - Nightmare : nuage irradié géant de 9 s, qui ne touche pas le joueur.
- **Éléments** :
  - glace (Cryo) : ralentit de 21 % au niveau 1, +7 % par niveau ; le suprême ne change pas ;
  - feu : brûlure la plus forte (×0,38 par tick, +35 % par niveau) ;
  - poison : moins fort que le feu, mais ralentit de 10 % ;
  - foudre : arc électrique à 62 % (au lieu de 50 %) avec plus de portée, éclairs du ciel +25 %.
- **Lot élémentaire du niveau 5** : choix entre Comète de feu, Comète de glace et Boule de foudre (3 niveaux chacune).
- **Onde de recul** : perk épique à partir du Monde 6, 5 niveaux, +45 % de recul par niveau.
- **Rune vampire** : 9e rune, vol de vie de 0,4 à 4 % des dégâts infligés (maximum 5 % des PV par seconde).
- **« Après ce choix »** sur toutes les cartes/perks : total du perk et stats réelles avant → après (dégâts, cadence, PV, vitesse, critique…), dans un encadré vert.
- **Auras refaites en animation** : chaque titre mythique, légendaire et UPL a la sienne (éclairs, éclats, pièces d'or, néon des Backrooms, couronne de laurier, marée, flammes, infini, lampe torche, radiations, ailes, soleil, galaxie, étoiles filantes, tesla, Oméga, planètes, feu de l'enfer, glitch…). Les communs, rares, super rares et épiques ont aussi des styles différents.
- **Exclusifs EX (Créateur et Testeurs)** :
  - titres Créateur et Testeur passés en rareté Exclusif, avec un style de titre à eux ;
  - aura « dieu » (rayons, 3 anneaux célestes, couronne, glyphes) et aura « labo » ;
  - photo de profil, bordure, fond et animation dédiés ;
  - le set Créateur est réservé à l'admin, le set Testeur aux joueurs qui ont le titre Testeur.

### MAJ 19 · confort et 1 pour 2 fluide (v127)

- **1 pour 2 sans lag** :
  - le pilote invité bouge en local, sans attendre l'hôte (l'hôte suit sa position, recalage seulement en cas de grosse différence) ;
  - le dash part tout de suite ;
  - le tireur invité voit ses tirs partir instantanément (les dégâts restent calculés chez l'hôte) ;
  - l'invité envoie ses commandes 20 fois par seconde.
- **Châssis et tourelle séparés** (1 pour 2) : la coque, avec ses chenilles et son nez, roule dans le sens du déplacement, et la tourelle tourne vers là où on tire.
- **Abandon sécurisé** : fenêtre de confirmation qui liste ce qu'on perd (énergie, 90 % du butin, objets trouvés). Visite guidée, Comment jouer et Nouveautés ne sont plus dans les réglages du menu pause.
- **Puissance avec une décimale** partout (menu, garage, boutique, sets).
- **Runes** :
  - quand les emplacements sont pleins, la fiche montre le gain si la rune remplace la moins bonne ;
  - boutons VENDRE et FORGER (3 identiques) ;
  - point rouge sur l'onglet fusion et sur le garage quand quelque chose peut être forgé.
- **Tout marquer vu** : bouton dans le garage (équipements et runes) qui enlève les NEW et le point rouge. Ouvrir un message le marque comme lu. Point rouge sur l'almanach quand il y a de nouvelles entrées.
- **Garage** :
  - toucher un objet ne fait plus remonter l'écran (l'objet reste sous le doigt) ;
  - le retoucher le désélectionne, un double tap l'équipe.
- **Familiers** : prix affichés en nuggets, diams et ampoules ; les améliorations sont au-dessus de la liste.
- **Atelier** : évolutions 15 % moins chères.
- **Menu** :
  - sections « Modes de jeu » et « Sac à dos » ;
  - Châssis et Monde avec un sous-titre (« ton tank », « où tu vas jouer »).
- **Chat global** : photo de profil, bordure et fond des joueurs, aussi dans la fiche d'un joueur.
- **Fin de partie** : barres d'XP du familier et du châssis.
- **Admin** : temps de jeu dans la fiche d'un joueur.
- **Correctifs** :
  - bande violette en bas quand le jeu s'ouvre en paysage ;
  - boutons recentrés (Atelier, SUPER !, RÉCUPÉRER, VOIR LE PROFIL…) ;
  - icône d'aura centrée sur le profil ;
  - infos de pause en pastilles lisibles ;
  - profil en paysage (re-rendu forcé de l'écran).
- Traduction anglaise à jour.

### MAJ 18 · traduction anglaise et « cartes/perks » (v126)

- **« Cartes/perks »** partout dans le jeu (menus, aide, cartes en partie, mode 1 pour 2) pour que ce soit clair.
- **Traduction anglaise complète** : environ 1 550 textes ajoutés depuis les dernières mises à jour sont traduits (Oméga, Seigneurs, village, inbox, prestige, 1 pour 2, aide, nouveautés…).

### MAJ 18 · 1 pour 2, le mode amoureux (v125)

- **Nouveau mode multijoueur « 1 pour 2 »** : un seul tank pour deux. Un joueur pilote (déplacement + dash), l’autre tient le canon (visée, tir, surcharge, ultime d’équipement). Les rôles se choisissent dans la salle.
- **Le tank est celui de l’hôte** : ses stats, son canon, ses améliorations et son look.
- **Cartes/perks à l’aveugle** : 15 s, chacun choisit en secret. Même carte/perk = validée. Cartes/perks différentes = pile ou face 50/50 avec un écran de verdict. Un seul a choisi = il l’emporte. Personne = hasard.
- **Contrôles** : sur téléphone, tout l’écran sert à ton poste. Le bouton de l’autre poste est grisé.
- **Quêtes multi** : « Joue 3 parties en 1 pour 2 » et « Termine un monde en 1 pour 2 ».
- **Correctif** : le chrono des cartes en multi n’affiche plus un énorme sablier.

### Correctif créateur (v124)

- **Titre et aura « Créateur »** remis sur le compte du créateur (une seule fois), et toujours possédés même avant la vérification admin.

### MAJ 17 · retouche des Seigneurs (v123)
- Les 3 Seigneurs redessinés en créatures : le Dévoreur de mondes (planète éventrée en gueule à 3 rangées de dents, lèvres de chair, 9 yeux à pupille fendue, tentacules à serres, mondes aspirés en spirale), l'Apocalypse (crâne couronné de fer, cornes de bélier lisses, 4 ailes déchirées en feu, lave qui coule des orbites, cœur de lave dans la cage thoracique, sceau runique au sol), le Seigneur-Dieu Ω (séraphin biblique : 6 ailes couvertes d'yeux, 3 roues d'ophanim couvertes d'yeux, vide noir autour d'un œil unique aveuglant, faille entre les dimensions). Tous les yeux suivent le joueur et clignent.

## MAJ 17 · Dimension Oméga (v122)
- **Dimension Oméga** : s'ouvre avec l'Évolution Oméga (talent `om`). Bouton dans le menu (au-dessus du choix du monde). Thème « omega » forcé (psychédélique, teinte du jeu qui tourne, rayons kaléidoscopiques). Progression séparée (`meta.wdone` clés `o…`, gardées au prestige). Ennemis ×6 PV, ×3,5 dégâts, ×1,18 vitesse, butin ×4, XP ×2,5. **NightmAlpha** (Nightmare en Oméga, +×1,6 PV / ×1,4 dégâts) et **BetaRooms** (Backrooms en Oméga). Pas de classement pour les parties Oméga.
- **Prestige rééquilibré** : XP ×6 (`runXp`), +25 % d'XP par prestige (`prXpGain`). Estimation (6 h/jour) : 1er prestige ~10 jours, Évolution Oméga (prestige 44) ~9 mois. Niveau requis plafonné à 750.
- **3 Seigneurs (boss géants secrets)** : chance de surgir juste après la mort du boss final d'un monde 1 à 8 (`eggRoll`). Seigneur des mondes 0,1→1 % (Nightmare 0,2→2 %), Seigneur de l'Apocalypse en Nightmare 0,2→2 %, Seigneur-Dieu Oméga des dimensions 0,01→0,1 % (Nightmare 0,1→0,5 %), et 1→10 % chacun dans la dimension Oméga. Écran d'alerte « DANGER IMMINENT », musique cataclysme, écran qui tremble et glitche. Force : au moins le boss final du Monde 8 en Nightmare (×2 / ×5 / ×12 PV), renforts d'élites. Butin à chaque victoire (10k/50k/100k nuggets, 500/2 500/5 000 diams, parchemins, ampoules, clés, coffres LG/UPL) + objets uniques à la première victoire (titre, skin, photo, bordure, fond, animation, couleur), glitchés tant qu'on ne les a pas. Almanach : ligne « ??? » glitchée, le visuel se débloque à la rencontre. Test admin : `meta.eggForce = 'mondes' | 'apoc' | 'dims'` (compte admin) force le prochain.
- Carte d'un ami : boutons en haut, stats en volets par catégorie. Fenêtres : croix en haut à droite, plus de FERMER en bas.
- Bug corrigé : ouvrir les accessoires du garage gelait le jeu (`accPrice` s'appelait lui-même).
- Village en paysage : carte en bas et plus petite, le volet défile.

## MAJ 16 · partie 2 (v121)
- Village 2 fois plus grand (40 × 28 cases) : rivière, pont, étang, champs, forêt, clôture ; glisser pour se déplacer, pincer / molette / boutons pour zoomer. L'ancien village est recentré automatiquement.
- Bug corrigé : positions, décorations, expéditions et niveaux de Forge / Serre / Hangar n'étaient pas gardés au rechargement.
- 22 nouvelles décorations (sapin, chêne, cerisier, palmier, moulin, kiosque, tente, feu de camp, puits, ruche, arche néon…).
- Niveau du village expliqué clairement, avec barre jusqu'à la prochaine récompense.
- Visite des villages des amis (bouton dans Ma base + sur la carte d'un ami). Le village est partagé via le profil (stats.vil).
- Fenêtre de récompenses (connexion, quêtes, passe, cadeaux, achats) : chaque objet se touche pour l'expliquer.
- Boîte de réception : Messages (amis + jeu) / Cadeaux, lu / non lu, suppression.
- Prestige : niveau 300 requis (+10 par prestige) ; talents renforcés et +3 % dégâts / PV par point.
- Garage : onglets avec icône et couleur. Réglages : section « Autres » (sons de clic) retirée.
- Croquis : feuille froissée + dessins d'enfant espacés, textes détourés.
- Visite guidée : bulle toujours visible (paysage, rotation). Remesure après rotation (bande vide en bas), barres de défilement masquées, défilement en butée.
- Menu portrait : « Quêtes » et « Social » écrits à côté de l'icône.

## MAJ 16 · partie 1 (v120)
- Packs retirés automatiquement du compte demora.mathias@gmail.com au premier lancement (sets LG, skins, familiers, thèmes, châssis, balles, couleurs, coffres LG, entrées d'almanach des packs). Titre Créateur et titres gardés.
- Photo de profil : le tank bouge (animation du skin), il est plus petit et centré dans le rond.
- Menu : énergie sous le rouage en portrait ; Quêtes et Social en icône seule en paysage.
- Titres communs plus durs : 10 parties, 1 500 ennemis, 45 entrées d'almanach, Monde 2.
- Photos de profil : mêmes tuiles que les bordures, avec l'œil d'aperçu.
- Garage : le détail (stats, équiper, vendre, forge) s'ouvre aussi juste sous l'objet touché dans l'inventaire.
- Puissance : calculée sans arrondis intermédiaires, les « +1 » ne sautent plus d'un emplacement à l'autre ; petits gains affichés avec une décimale.
- Pièces de set légendaire : uniquement dans les coffres UPL ou en pack.
- Village : toucher un bâtiment sur la carte l'ouvre comme les icônes ; en paysage, deux volets qui défilent chacun ; la bulle de récolte reste collée au bâtiment déplacé.

## Correctif admin (v119)
- Panneau Admin → Modération → « 🧹 RETIRER MES PACKS ET CADEAUX » : retire de ton compte (demora.mathias@gmail.com uniquement) les packs Océanique, Volcanique, Céleste, Spacelord et Testeur : sets LG, skins, familiers, thèmes, châssis, balles, couleurs et titres. Les diams, nuggets et coffres ne sont pas touchés.

## MAJ 15 · Premium partout

**Photo de profil vraiment animée**
- Les fonds, bordures et animations sont maintenant dessinés en direct sur deux calques, un derrière et un devant la photo.
  - Ils bougent toujours, même quand l'iPhone a « Réduire les animations » activé : c'est ce réglage qui figeait tout avant.
  - Les petites vignettes tournent à 30 images/s, et seules les photos visibles à l'écran sont animées.
- Toutes les animations sont refaites :
  - ailes de phénix avec de vraies plumes qui battent, plus une queue et une crête de feu ;
  - galaxie de 500 étoiles en 3D qui passe devant et derrière la photo ;
  - hologramme projeté, tempête avec éclairs ramifiés, glitch RVB, prisme et Couronne Oméga.
- **30 bordures, 23 fonds et 25 animations**, avec des nouvelles à bas niveau (CO, R, SR), pour qu'il y ait une récompense presque à chaque palier.
- **Bordures « civilisations »** :
  - Olympe (270) et Soleil aztèque (320) ;
  - Sanctuaire japonais (420), Rosace de cathédrale (470) et Pharaon (560) ;
  - Mandala (640) ;
  - Temple impérial (730) : laque rouge et frise d'or, deux dragons dorés qui poursuivent la perle de feu, lanternes qui se balancent.
- Un 👁 sur chaque vignette ouvre l'aperçu en grand, avec la rareté et la description.

**Rangé par rareté**
- Titres, bordures, fonds, animations et photos de profil sont sur des lignes par rareté, comme dans le Garage.
- 12 nouveaux titres faciles (4 CO, 4 R, 4 SR) : Débutant, Premier sang, Curieux, Pilote, Tireur d'élite, Briseur de boss, Rescapé, Collectionneur, Explorateur, Plongeur des Backrooms, Fléau des boss, Marqueur.

**Skins**
- **3 skins divins** (Ultra Premium Légendaire), jamais dans les coffres. Il faut un niveau joueur minimum, puis payer en diams, nuggets et ampoules :
  - **Séraphin** (niveau 300) : six ailes de lumière, rayons divins, auréole. ✦ 3 000 + ◆ 1 500 000 + 💡 1 500.
  - **Solaris** (niveau 450) : soleil vivant, couronnes de rayons, protubérances de plasma. ✦ 4 500 + ◆ 2 500 000 + 💡 2 500.
  - **Olympien** (niveau 600) : nuées d'orage, foudre, laurier d'or, marbre gravé. ✦ 6 500 + ◆ 4 000 000 + 💡 4 000.
  - Chacun a ses tirs, sa traînée en partie et sa photo de profil.
- **12 nouvelles formes** :
  - CO : Pentagone, Triangle, Goutte, Octogone ;
  - R : Losange, Bouclier, Croissant de lune, Trèfle ;
  - SR animées : Turbine, Carapace, Radar, Fusée.
- Toutes les formes ont un reflet brillant.
- **12 nouvelles couleurs** :
  - CO : Brique, Olive, Bleu ciel, Prune ;
  - R : Saumon, Lagon, Lavande, Pistache ;
  - SR : Jade, Cobalt, Framboise, Ambre.
- Skins légendaires et de pack retravaillés :
  - Supernova : disque d'accrétion lisse avec effet Doppler et filaments ;
  - Léviathan : tourbillon d'eau, points bioluminescents ;
  - Titan : chaleur, roches en fusion en orbite, couronne de flammes ;
  - Dragon céleste : rubans de jade et d'or, nuages doux.

**ULT et attaques**
- SURCHARGE : explosion avec rayons de lumière et éclairs, puis une aura (anneaux qui tournent, étincelles, arcs électriques) tant qu'elle dure.
- Toutes les ondes de choc ont 3 couches : halo, anneau et liseré blanc.
- Tes tirs laissent une traînée, et les tirs ennemis ont un halo.
- Coulée de lave : du magma coule dans le rayon. Typhon : de l'écume tourbillonne autour de la boule d'eau.

**Corrections**
- Almanach : le texte « Collection : X découvertes » ne se superpose plus à la ligne du dessous.

### MAJ 14 · Niveau 750

**Niveau joueur**
- Le niveau max passe de 500 à **750**. Le bonus de niveau est réparti sur les 750 niveaux (au max : +105 % de PV, +75 % de dégâts) et la rareté des coffres de niveau suit la nouvelle échelle.
- Tout ce qui se débloque avec le niveau arrive environ 1,5× plus tard :
  - bordures, fonds et animations de profil ;
  - titres : Vétéran 75, Élite 150, Légende 300, Mythe 450, Immortel 600, Survolté 750 ;
  - familiers : Givrette 25, Braise 45, Venin 65, Mortier 85, Prisme 110, Supernova 150 (les familiers de pack n'ont pas de niveau requis).

**Animations de profil**
- 7 nouvelles animations premium : Aurore boréale (360), Tempête électrique (420), Hologramme (480), Galaxie spirale (540), Ailes de phénix (600), Prisme cosmique (680) et Couronne Oméga (750, le niveau max).
- Les anciennes ont été refaites pour bien se voir : rayon de scan, étincelles, anneau de flammes, glitch avec décalage de couleurs, orbite à 3 points, pulsation plus marquée.

**Skins de pack**
- Léviathan océanique : crête dorsale rouge qui ondule, ouïes, reflet nacré qui glisse et lumière des abysses.
- Titan volcanique : deux cornes de roche et des yeux de lave qui brillent.
- Dragon céleste : écailles de lumière qui gravitent et halo vert autour de la perle.

### MAJ 13 · Village, interface et confort

**Ma base devient un village**
- Ambiance à part, comme les Backrooms : écran en bois et or, titre façon parchemin, et une **musique médiévale** (luth, bourdon, flûte, tambourin) qui se lance quand on entre dans la base.
- Le village : prairie avec herbe, fleurs et cailloux, bâtiments posés sur des dalles de pierre, lucioles, et des **chemins pavés qui partent du QG et le suivent quand on le déplace**.
- En haut : les 4 productions (◆ ✦ 📜 💡) avec stock, production par heure et jauge. On touche une case pour récolter, ou pour voir le bâtiment s'il n'est pas construit.
- Sous le village : tous les bâtiments en raccourci (niveau, chantier en cours, stock plein, verrouillé). Juste dessous, la fiche du bâtiment choisi, puis les ouvriers.
- **🔨 AMÉNAGER** : un encadré explique quoi faire, la grille s'affiche, l'élément sélectionné a des flèches. On glisse un bâtiment ou une décoration (case verte = libre, rouge = occupée). On peut remettre un bâtiment à sa place d'origine, ranger une décoration contre la moitié du prix, et acheter les décorations dans une bande avec leur aperçu.

**Menu et profil**
- Le bandeau Ma base du menu montre un vrai village (coucher de soleil, château, maisons, collines) avec le titre « Ma base » façon parchemin.
- Quand on choisit un bâtiment, un familier, une rune ou un châssis, l'écran défile tout seul jusqu'au début de sa fiche.
- Correction : le menu en paysage était cassé (colonne de droite coupée, boutons du mauvais côté).
- Profil : titre principal, aura, photo, bordure, fond et animation sont rangés dans un seul volet « Personnalisation », avec chacun son sous-volet.
- Animations de profil refaites pour bien se voir : rayon de scan qui balaie la photo, étincelles qui clignotent, anneau de flammes qui tourne, glitch avec décalage de couleurs, orbite avec 3 points, pulsation plus marquée.
- Ma base : quand on choisit un bâtiment, sa fiche arrive tout en haut de l'écran. Les ouvriers sont rangés dans un volet replié, sous la fiche.
- Son : fondu d'entrée au lancement (plus de claquement), et le son est complètement coupé puis recréé quand on quitte et revient dans l'appli (plus de bip strident au retour).
- Boutons Atelier, Garage, Coffres, Almanach, Classement et Boutique plus gros (grande icône au-dessus du nom), à leur place habituelle sous Ma base.
- Le bouton du profil montre le pseudo, le niveau joueur et le prestige (qui brille quand le prestige suivant est prêt).
- **Visite guidée du menu** : au tout premier lancement d'un nouveau joueur (après le tutoriel), un doigt animé montre l'essentiel en 12 étapes (Jouer, mondes, parties rapides, châssis, Garage, Atelier, Coffres, énergie, quêtes, profil, réglages, Boutique). On peut la passer, et la relancer depuis Réglages > Visite guidée du menu. Les joueurs déjà avancés ne la voient pas automatiquement.
- **Bulles d'info** : touche une stat du menu (Record, Mondes, Clés, Nuggets, Diams, Ampoules) ou une monnaie en haut d'un écran pour savoir à quoi elle sert et comment en avoir, avec un bouton qui mène à la bonne section de la Boutique.
- **Profil** : tout est replié à l'ouverture sauf le volet « Niveau et prestige » (niveau joueur et prestige réunis). Le compte est tout en haut : un gros bouton « Se connecter ou créer un compte » si tu n'es pas connecté, sinon un volet Compte.

**Garage, atelier et réglages**
- **Runes** façon premium : autel des runes avec le résumé des bonus équipés et les fusions possibles, emplacements lumineux à la couleur de la rareté, échelle d'évolution de CO à UPL pour chaque rune (ta rareté en surbrillance, la suivante en pointillé), progression de fusion (x/3) avec un bouton pour fusionner directement, et collection rangée par type de rune.
- Atelier rangé en volets dépliables par catégorie (Attaque, Défense, Mobilité, Surcharge, Progression), avec le niveau total, une barre de progression et le nombre d'améliorations achetables.
- Réglages rangés en volets dépliables : Commandes et touches (avec l'aide manette), Affichage, Musique et son, Autres.

### MAJ 12 · Base, Backrooms et maîtrises

**Ma base façon Clash of Clans**
- Grille de 20 × 14 cases : avec **🔨 AMÉNAGER**, on glisse chaque bâtiment et chaque décoration où on veut (vert = libre, rouge = occupé).
- 3 nouveaux bâtiments : **Forge à parchemins** (📜, QG 2), **Serre à ampoules** (💡, QG 3), **Hangar d'expédition** (QG 2). « Tout récolter » ramasse les 4 productions.
- 9 **décorations** à acheter en nuggets (arbre néon, lampadaire, drapeau, cristal, banc, fontaine, statue de tank, héliport, tour Tesla), qu'on peut ranger contre la moitié du prix.
- **Niveau de base** (somme des niveaux des bâtiments) avec des paliers à 10, 20, 30, 40, 50 et 60 : diams et clés.

**Expéditions de familiers**
- Depuis le Hangar : 1 place, puis jusqu'à 4 selon son niveau. On envoie un familier (sauf celui équipé) pour 2, 8 ou 24 h.
- Au retour : nuggets, parchemins et XP du familier, plus des clés et des diams sur les longues expéditions. Plus le familier est haut niveau et maîtrisé, plus il rapporte. On peut finir une expédition avec des diams.

**Maîtrises**
- Chaque **châssis** et chaque **familier** gagne de la maîtrise avec les éliminations faites avec lui. 11 rangs, de Novice à Mythique (150 000 éliminations).
- Bonus permanents : +2 % de dégâts et de PV par rang pour le châssis, +4 % de dégâts par rang pour le familier. Chaque nouveau rang donne aussi des nuggets et des diams (dans la boîte de réception).
- Les maîtrises ne sont jamais remises à zéro, même au prestige. Elles s'affichent dans la fiche du châssis et du familier.

**Backrooms : 3 mondes × 3 étages**
- Les Backrooms, les Bureaux vides (après le Monde 8) et les Poolrooms (après les 8 Nightmare) sont maintenant 3 mondes de 3 étages chacun.
- Chaque étage est ×1,2 plus dur que celui du dessus, avec 2 salles de plus et plus d'élites. Les Bureaux sont plus durs que le 3e étage des Backrooms, les Poolrooms plus durs que le 3e étage des Bureaux.
- Chaque salle de boss donne un équipement, un coffre, des diams et +1 perk à choisir. Le boss du 3e étage termine le monde.
- Chaque monde des Backrooms terminé donne +1 emplacement de perk. Le titre Évadé des Backrooms demande les 3 mondes.

### MAJ 11 · Prestige

**Mondes**
- 2 mondes de plus. La Singularité devient le **Monde 8** (50 vagues, très dur, butin ×1,6 en plus). Nouveau **Monde 6 « Nébuleuse noire »** avec la difficulté de l'ancien Monde 6, et **Monde 7 « Horizon des événements »**, plus dur (45 vagues, butin ×1,3 en plus). Chacun a son arène et sa musique.
- Chaque monde terminé donne toujours +1 emplacement de perk (jusqu'à +8).
- **Nightmare** se débloque après le Monde 8 et devient plus dur selon le monde : +7 % de PV et de dégâts par monde (×1,49 au Monde 8). Les 8 mondes comptent pour le titre et pour les Backrooms.

**Prestige (50 niveaux)**
- Disponible après le Monde 8, depuis le profil (ou la case Prestige du menu).
- Avant de confirmer, un écran détaille ce qu'on perd, ce qu'on garde, ce qu'on gagne et le risque. Il faut appuyer deux fois.
- **Perdu** : mondes, Nightmare et Backrooms, atelier, niveau joueur (et ce qu'il débloque), familiers non exclusifs et leurs niveaux, almanach et ses bonus, records de score.
- **Gardé** : tout le Garage (équipements, runes, châssis, cosmétiques), la Boutique et les packs (avec leurs familiers), les monnaies, les titres, la base, le passe et les amis.
- **Gagné** : +3 points de talent (+1 bonus tous les 10 prestiges), gains ×(1 + 0,1 × prestige) sur les nuggets, diams et XP, et une compensation de l'almanach dans la boîte de réception (nuggets, diams, parchemins, clés selon le nombre de découvertes).
- **Risque** : les ennemis font +18 % de dégâts par prestige, dans tous les modes (×10 au prestige 50).
- 11 titres de prestige : Renaissant (P1), Revenant (P5), Phénix (P10), Survolté éternel (P15), Transcendant (P20), Avatar de l'orage (P25), Briseur de mondes (P30), Seigneur du voltage (P35), Immortel du prestige (P40), Légende vivante (P45), OMÉGA (P50).
- Le prestige et le niveau s'affichent dans le profil, sur les cartes de joueur, dans la liste d'amis et dans le chat global.

**Arbre de talents**
- 4 branches de 6 talents : Puissance, Blindage, Technologie, Vitesse. Chaque rang s'ouvre en mettant des points dans sa branche (0, 3, 6, 10, 15, 22).
- Talents exclusifs : canon de prestige (+1 canon), seconde vie, essaim de satellites, lames orbitales, orage, têtes chercheuses, canons de flanc…
- 4 ultimes : Annihilateur (tirs explosifs, éclairs en chaîne), Forteresse vivante (bouclier, vol de vie), Singularité portable (onde de choc, Surcharge plus forte), Vitesse lumière.
- **Évolution Oméga** une fois les 4 ultimes appris : halo Oméga autour du tank, +50 % de dégâts et de PV, onde Oméga dévastatrice toutes les 7 s.
- Les 150 points de l'arbre s'atteignent vers le prestige 48. Redistribution possible pour 300 diams.

**Almanach et succès**
- Bonus de collection permanents à 20, 50, 90, 140, 200, 270, 350 et 450 découvertes (dégâts, PV, XP, critique, nuggets et diams), avec une barre de progression en haut de l'almanach.
- 22 succès longs, comptés sur toute la vie du compte (le prestige ne les efface pas) : ennemis, boss, parties, mondes gagnés, Nightmare, vague 150 en Infini, score de 5 millions, prestiges 10/25/50, Évolution Oméga, 100 jours de connexion, 500 h de jeu, Backrooms, skins, châssis. Récompenses en diams, nuggets et clés, à récupérer dans le profil.

### MAJ 10 · Familiers et Boutique

**Familiers**
- Chaque familier a sa propre créature animée avec des yeux qui suivent la cible.
- Nouveau familier exclusif Dragonnet céleste (Pack Céleste) : éclair qui rebondit sur 2 ennemis, 4 au niveau 10.
- Néréide (Pack Océanique), Magmaton (Pack Volcanique), Dragonnet céleste et Supernova (Pack Spacelord) ne s'obtiennent qu'avec leur pack. Ceux qui ont déjà acheté un pack reçoivent son familier automatiquement.
- Fiche du familier refaite : grand aperçu, étiquettes (exclusif, possédé), cases dégâts / cadence / effet / niveau / bonus de set, paliers, et « comment l'avoir ».

**Boutique**
- Sections de couleur : packs (rose), offres du jour (orange), clés (bronze), coffres (violet), nuggets (jaune foncé), diams (bleu foncé).
- Contenu des packs en icônes sur la carte et dans la fenêtre d'achat (set, ULT, skin, familier, châssis, thème, balle, coffres, diams, nuggets). Le Pack Céleste mentionne maintenant son familier.
- Nuggets plus chers : 400 / 1 000 / 2 800 / 6 500, plus 2 nouveaux paliers 50 000 (5 500 diams) et 115 000 (12 000 diams).
- Diams : 2 nouveaux paliers 8 000 diams à 69,99 € et 12 000 diams à 99,99 €. Il faut créer leurs liens Stripe (`d9000`, `d14000` dans `PAY`), sinon ils s'affichent « À venir ».

**Garage**
- Onglet ULT : chaque ULT a une animation d'aperçu en boucle (jauge qui se remplit puis l'ULT en action) : Surcharge, Coulée de lave, Typhon, Souffle céleste.
- La case « Équipement » disparaît des Couleurs : porter 2 pièces d'un set ne change plus l'apparence du tank. Les skins Titan volcanique et Léviathan océanique se choisissent uniquement dans Cosmétiques, et les couleurs restent libres.

**Visuels**
- Dragon céleste et Pack Céleste en vert.
- Menu principal : chaque bouton a son icône dessinée et sa couleur (Atelier orange, Garage cyan, Coffres or, Almanach violet, Classement vert, Boutique rose).

### MAJ 9 · Skins exclusifs et diams

**Rareté Exclusif**
- Nouvelle rareté *Exclusif* (EX, rose), affichée juste sous Légendaire. Ces skins ne tombent jamais des coffres et ne s'achètent pas : il faut débloquer leur pack.
- Léviathan océanique (Pack Océanique, bleu avec des touches de rouge) et Titan volcanique (Pack Volcanique, rouge et noir avec deux grosses mains griffues) arrivent dans la liste des cosmétiques. Le Dragon céleste (Pack Céleste) passe en Exclusif.
- Mêmes noms et mêmes skins partout : Look, ULT, Boutique, avatars, sets et nouveautés. L'ULT Souffle céleste montre le Dragon céleste.

**Garage**
- Les skins légendaires et exclusifs ont maintenant leur aperçu et leur bouton d'essai.
- En ouvrant le Garage ou en changeant d'onglet, toutes les sections du Look sont repliées.

**Diams beaucoup plus rares**
- Diams gagnés en partie ×0,4 (tous les modes), mini-boss 35 % de chance d'1 diam, boss 1, victoire +3, boss secret 10.
- Coffres, roulette de fin de monde, passe gratuit, quêtes quotidiennes, hebdo et multi, niveaux joueur : environ 2 à 3 fois moins de diams.
- Connexion quotidienne ×0,55 seulement, et condensateur de la base divisé par 2 : revenir chaque jour et grinder reste la voie gratuite.
- Échange nuggets → diams : 4 500 nuggets pour 15 diams (avant 2 000).

### MAJ 8 · Cosmétiques, atelier et confort

**Skins**
- **Supernova** devient un **trou noir animé** : disque de matière qui tourne, jets d’énergie, matière aspirée en spirale.
- **Nouveau skin légendaire : Tesla** : bobine en cuivre, sphères reliées par des éclairs, cœur de plasma.
- **Skins animés** : le Scarabée marche et ouvre ses ailes, le Cristal scintille avec des éclats en orbite.
- Étoile passe Rare et Char d’assaut Super rare, pour avoir au moins 2 skins par rareté.

**Couleurs et balles**
- **Couleurs** : 2 nouvelles par rareté (Corail, Sable, Turquoise, Ardoise, Émeraude, Lilas, Bronze, Nacre), animées en Mythique (Aurore boréale, Toxine) et psychédéliques en Légendaire (Psyché, Kaléidoscope).
- **Balles** : 2 nouvelles par rareté (Orange, Menthe, Citron, Corail, Indigo, Framboise, Bulle de savon, Shuriken), animées en Mythique (Comète, Pulsar) et psychédéliques en Légendaire (Psyché, Kaléidoscope).
- Les cosmétiques de basse rareté coûtent un peu plus cher.

**Accessoires**
- Nouveaux : Casquette, Nœud, Monocle, Bonnet à pompon, Haut-de-forme, Lunettes d’aviateur, Chapeau de sorcier, Tricorne, Nuage d’orage, Couronne astrale.
- **Esprit de la tempête** en Ultra Premium Légendaire : coffres UPL, ou 350 000 nuggets.
- **Coiffures à paliers** : Mèches cuivre / chargées / surchargées (épiques), Crête néon et Crête plasma (mythiques, aura animée), Crinière de braise (légendaire, flammes d’énergie), Crinière prismatique (UPL, particules blanches et éclairs, coffres UPL ou 400 000 nuggets).
- Le chapeau de paille passe Mythique.
- Les **accessoires suivent la direction du canon**.

**Packs et skins de légende**
- **Pack Céleste** : nouveau skin exclusif **Dragon céleste**, un dragon nacré qui s’enroule autour de ton tank.
- **Pack Spacelord** (nouveau) : skin Supernova, familier Supernova, balle Kaléidoscope et couleur Psyché.
- Skins de set retravaillés : **Abysses** devient un léviathan des profondeurs, **Magma** un titan de roche et de lave.
- Les packs donnent 500 diams au lieu de 600.

**Perks et transformations**
- **Nouvelle rareté Super rare** (bleue, entre Rare et Épique) : Gros calibre, Perforant, Ricochet, Coup critique, Siphon, Toxine, Incendiaire, Exécuteur, Adrénaline, Shrapnel, Dash tranchant, Dash de feu, Dash toxique, Souffle glacé.
- **Transformations** : débloquées avec le Monde 6, avec un compteur 1/6 par élément en partie et sur les cartes.
- Niveaux en partie 12 % plus rapides.

**Atelier, garage et progression**
- **Atelier premium** : nouveau look par catégories, rangs Fer → Bronze → Argent → Or → Émeraude → Platine → Diamant → Master, plus de niveaux (dégâts, PV, soin et nuggets jusqu’au niveau 50).
- **Atelier rééquilibré** : bonus par niveau revus à la baisse (dégâts +2 %, Bonne étoile beaucoup moins forte, portée, Surcharge, nuggets…).
- **Garage plus lisible** : la fiche d’un objet prend toute la largeur, bonus en vert, malus en rouge, encadré du set (pièces actives cochées, ce que tu gagnes en l’équipant).
- **Bonus de set perdus** : la fiche d’un objet affiche en rouge les bonus de set que tu perds en l’équipant ou en le retirant.
- **Paliers des emplacements** : Bronze → Argent → Or → Émeraude → Platine → Diamant → Master (l’éveil fait passer au palier suivant).
- **Plus de puissance avec la rareté** : objets de haute rareté, paliers d’emplacement, runes et étoiles de châssis rapportent un peu plus.
- **Châssis** : +1 niveau tout de suite avec des nuggets.
- **Ma base** : les ouvriers sont expliqués dans un panneau dédié, jusqu’à 4 ouvriers (2e : 300 diams, 3e : 900, 4e : 2 500). Chaque ouvrier fait un chantier à la fois.

**Économie**
- **Puissance sur l’écran d’accueil**, avec le détail de ce qui donne quoi. Le familier et le châssis comptent dans la puissance.
- Les familiers se débloquent plus tard (niveau joueur 15 à 100).
- Moins de diams gagnés en jouant (boss, mondes, quêtes, connexion, passe, base) et un peu moins de diams par euro dans la boutique (ex. 5 500 au lieu de 6 500 pour l’offre à 49,99 €).
- Écran d’accueil : nuggets, diams, **ampoules** et **clés**. Les soldes se mettent à jour partout dès que tu achètes ou améliores.

**Équilibrage**
- 1 ⚡ toutes les **6 minutes**.
- Moins de butin en partie : coffres des mini-boss 2 fois plus rares, runes et objets des boss pas garantis, salles d’élite des Backrooms moins généreuses.
- **Atelier** : deux fois plus de niveaux (dégâts, PV, soin et nuggets jusqu’au niveau 100), chaque niveau un peu plus petit, et des prix bien plus élevés.

**Confort de jeu**
- **Reprendre sa partie** : si tu quittes le jeu en pleine partie (monde, Infini, Backrooms), un écran te propose de reprendre là où tu étais, avec tes perks et ton butin. Jamais en multi.
- **Nouveautés débloquées** : au retour au menu après un monde, la liste de ce que tu viens de débloquer s’affiche.
- **Zoom en partie** : de 50 % (tu vois plus loin) à 150 %, dans les Réglages ou le menu Pause.
- **Taille d’interface très petite**, pratique en paysage.
- **Son** : le jeu se mélange avec ta musique (Spotify…) au lieu de la couper, il repart normalement après un vocal ou un appel, et le clic des boutons fait partie des Bruitages.

**Interface**
- **3 sets d’équipement** sauvegardés dans le Garage (SET 1 / 2 / 3, avec leur puissance) : on passe de l’un à l’autre en un geste.
- **Boîte de réception refaite** : onglets À récupérer / Historique, la raison du cadeau mise en avant, et la liste exacte de ce que tu reçois (ou as reçu).
- **Amis en ligne** : le point vert et « vu il y a … » reviennent dans les amis, les profils et le multi.
- **Panel admin plus clair** : statut en ligne et niveau dans la liste, nombre de joueurs en ligne, fiche joueur avec chiffres clés (niveau, puissance, record, mondes, diams, nuggets, dépenses, amis) et sections repliables.
- **Look premium** : écran Multijoueur avec les modes en grille et le défi de la semaine en bandeau, ATH en verre (vie, XP, vague, boutons), menus plus soignés.
- **Paysage** : dans le Garage (Équipement et Runes), deux volets qui défilent chacun de leur côté ; ULT en cartes compactes ; nom de l’arme sous le panneau de vie ; barre d’XP jusqu’au bord ; rien sous l’encoche.
- **Almanach** : filtre des perks par monde (Monde 1 à 6).
- **Statistiques du profil** : nouvelle ligne Perks découverts ; touche une statistique pour voir le détail (Backrooms : meilleur étage, salles vidées, record de salles en une partie, boss battus…). Compteur d’étages des Backrooms réparé (il affichait 10/3).
- **Panel admin** : dernière activité réelle des joueurs et leur niveau joueur.

### MAJ 7 · Énergie

- Chaque partie dans un **monde** ou en **Infini** coûte **5 ⚡**.
- **50 ⚡** au niveau 1, puis **+1 ⚡ max tous les 5 niveaux** joueur.
- **1 ⚡ revient toutes les 6 minutes** (3 avant la MAJ 8), même jeu fermé.
- Les **Backrooms**, les parties rapides, le multi et les défis restent **gratuits**.
- **Terminer les Backrooms** rapporte **+5 ⚡** (même au-delà du max).
- Plus d’énergie ? Recharge à fond pour **30 diams**.
- **Jauge d’énergie** en haut du menu, avec le temps avant la prochaine ⚡ : collée en haut à droite en portrait, sous les réglages et le pseudo en paysage. Touche-la pour voir le détail et recharger.

**Interface**

- **Nouvelles icônes** partout (menu, Backrooms, Base, quêtes, cadeaux, boutique…) dans le même style que les statistiques du profil, à la place des emojis.
- **Équipement** : quand tu touches un objet, ses stats s’affichent dessous (ATQ, PV, VIT, CRIT) avec ce que tu gagnes ou perds en l’équipant.
- **Animation Pulsation** bien visible : la photo de profil bat comme un cœur et envoie des ondes. Chaque animation de profil a maintenant sa description.

### MAJ 6 · Ma base et morts-vivants

- **Nouveau mode : Ma base** (bouton sous les Backrooms). Une base façon Clash of Clans qui produit des **nuggets** et des **diams** en temps réel, même jeu fermé :
  - **QG** : limite le niveau des autres bâtiments et débloque les nouveaux.
  - **Extracteur de nuggets** et **Condensateur de diams** (QG 2) : la production.
  - **Batterie** : combien d’heures de production tu peux stocker.
  - **Laboratoire** (QG 3) : +6 % de production par niveau.
  - Améliorations en temps réel, à finir tout de suite avec des diams ; un 2e ouvrier pour 300 diams.
- **Infestation** (épique, 3 niveaux) : 1, 2 puis 3 sbires sortent des ennemis infestés (+5 % par niveau), et elle peut sauter sur 2 ennemis proches. Suprême **Fléau des morts** : 5 sbires +40 %.
- **Nécromancien** (légendaire) : sbires ×2, et 15 % des ennemis éliminés reviennent dans ton camp sous leur vraie forme (50 % de leur vie, 75 % de leurs dégâts).
- **Familiers** bien plus chers, payés aussi en ampoules 💡.
- **Almanach et Comment jouer** mis à jour (Backrooms, transformations, base, perks du Monde 6).

### MAJ 5 · Perks et transformations

- **Balle sous bulle** (mythique, Monde 5+) : une bulle peut entourer ta balle et arrêter un tir ennemi, puis ta balle continue. 4 niveaux, puis la Méga-bulle suprême.
- **Visée** (épique) : pointillés devant le canon et une croix à la portée max. 3 niveaux.
- **Nouvel élément Incantation** (dès que le Monde 6 est débloqué) : Sbires des ténèbres, Dash des ombres, Portail d’ombre, Éclair de sbires, Infestation, Pacte explosif, Moisson d’âmes, Nécromancien et Armée des morts (suprême).
- **Transformations** : 6 perks du même élément dans une partie et le tank se transforme jusqu’à la fin de la partie. Zeus (foudre), Lucifer (feu), Roi des rats (poison), Thrym (glace), Shinigami (incantation). Nouveau look, stats boostées, et la Surcharge lance une attaque spéciale. Rien n’est gardé après la partie, seule la fiche se débloque dans l’Almanach.
- **Nouveaux perks** poison et glace : Fléau toxique, Miasme, Blizzard.
- **Son de clic** réparé sur tous les boutons.
- **Écran Nouveautés** au lancement.

### MAJ 4 · Progression

- **Châssis** à niveaux et étoiles : ils gagnent de l’XP en partie et évoluent avec des ampoules 💡 (rareté, stats et look qui changent). Châssis plus chers, payés en diams et en ampoules.
- **Boutique** : cadeau et offres du jour, clés 🔑 pour ouvrir les coffres, tirage ×10 avec un coffre offert.
- **Familiers** plus chers, débloqués par niveau joueur, et 3 nouveaux : Néréide, Magmaton et Supernova.
- **Drones** : le drone d’escorte dès le Monde 1, puis un nouveau à chaque monde, dont le drone électro.

### MAJ 3 · Backrooms et contenu

- **Ambiances** : écho aux Bureaux, gouttes et résonance aux Poolrooms, menus décorés selon l’étage.
- **Chute à travers le sol** : le tank glitche dans le sol puis tombe du plafond de l’étage suivant.
- **Nouveaux ennemis** : mort-vivant (Monde 4), fantôme (Monde 5), incantateur (Monde 6), aussi dans les Backrooms.
- **Murs** dans les mondes, différents pour chaque monde ; les ennemis glissent dessus et les boss les cassent.
- **Almanach** : créatures des Backrooms, et les ennemis pas encore rencontrés restent cachés.
- **100 parties dans les Backrooms** : titre légendaire Captain Clark et thème Backrooms.
- **Ampoules 💡** : la monnaie des Backrooms.

### MAJ 2 · Profil et interface

- **Titres** avec raretés, condition de déblocage et progression affichées.
- **Auras animées** pour les raretés hautes, et aperçu de tous les cosmétiques et titres, même verrouillés.
- **Profil** : niveau joueur en haut, statistiques redessinées.
- **Écran de fin en étapes** : roue, puis butin, puis total.
- **Atelier** avec icônes, améliorations les plus fortes plus chères, dégâts des drones et familiers.
- **Équipement** : niveaux d’emplacement plus lisibles, vente contre des nuggets, notifications « NEW ».
- **Affichage** : taille réglable, mode paysage amélioré, textes lisibles dans le thème Croquis, petits sons de clic.

### MAJ 1 · Équilibrage et gameplay

- **XP** réduite, ennemis 2× plus résistants, boss et mini-boss beaucoup plus solides.
- **Perks** : raretés revues (55 % de communes), perks suprêmes à partir du Monde 4, textes plus clairs.
- **Dash** plus long à recharger ; le bump devient une perk, et nouvelles perks de dash (feu, toxique, tranchant, miroir).
- **Satellites** : ils ne bloquent plus les tirs, sauf les nouveaux satellites de défense (mythique).
- **Armes** moins fortes, canon Tesla et lance-roquettes revus, tête chercheuse en option.
- **Boss** : charge mieux annoncée avec des flèches, et ennemis qui glissent le long des murs.
