/* =====================================================================
   Chez Natasha — réglages de l'appli (tout est déjà rempli)
   ===================================================================== */
window.CONFIG = {
  prenom: "Manon",        // prénom de l'élève, utilisé par Natasha
  prof: "Natasha",        // nom de la prof particulière

  // Clé de sauvegarde de la progression (dans le navigateur de l'iPad)
  cleStockage: "natacha-manon-v1",

  // Points d'expérience (XP)
  xp: {
    ficheLue: 10,         // une fois par fiche, quand elle a été lue jusqu'au bout
    bonneReponse: 5,      // par bonne réponse à l'évaluation
    etoile: 10            // bonus par étoile gagnée
  },

  // Après une évaluation, on ne peut changer les étoiles et les XP d'un chapitre qu'au bout de ce délai (en heures).
  // Entre-temps, refaire l'évaluation reste possible mais c'est de l'entraînement. 0 = pas de délai.
  delaiRefaire: 24,

  // Part de bonnes réponses nécessaire pour chaque étoile
  etoiles: { une: 0.5, deux: 0.75, trois: 0.9 },

  // Argent de poche : affiché sur les badges (mets false pour le cacher à Manon)
  afficherMontants: true,
  devise: "€",

  // Badges à gagner, dans l'ordre. xp = points nécessaires, montant = argent de poche offert.
  // icone : etoilefilante, lune, comete, planete, etoile, nebuleuse, galaxie, astronaute
  badges: [
    { nom: "Étoile filante", xp: 40,   montant: 1,  icone: "etoilefilante", couleur: "#D98E04", desc: "Ton premier badge : tu files déjà vers les étoiles !" },
    { nom: "Lune",           xp: 100,  montant: 2,  icone: "lune",          couleur: "#6E7FB0", desc: "Tu éclaires tes révisions comme la Lune éclaire la nuit." },
    { nom: "Comète",         xp: 200,  montant: 3,  icone: "comete",        couleur: "#2E8FC9", desc: "Rien ne t'arrête : tu traverses les chapitres à toute vitesse." },
    { nom: "Planète",        xp: 350,  montant: 4,  icone: "planete",       couleur: "#D4582F", desc: "Tu as ton propre monde de connaissances." },
    { nom: "Étoile",         xp: 550,  montant: 5,  icone: "etoile",        couleur: "#E58A12", desc: "Tu brilles par toi-même !" },
    { nom: "Nébuleuse",      xp: 800,  montant: 6,  icone: "nebuleuse",     couleur: "#A252C7", desc: "Là où naissent les étoiles : tes idées naissent ici." },
    { nom: "Galaxie",        xp: 1050, montant: 8,  icone: "galaxie",       couleur: "#4A4EC2", desc: "Des milliards d'étoiles… et presque autant de bonnes réponses." },
    { nom: "Astronaute",     xp: 1300, montant: 10, icone: "astronaute",    couleur: "#1E9A68", desc: "Mission accomplie : tu as exploré toute la 6e !" }
  ],

  // « Le saviez-vous ? » affiché à la fin d'une évaluation
  faits: [
    "La lumière du Soleil met environ 8 minutes à nous parvenir : tu vois toujours le Soleil tel qu'il était il y a 8 minutes !",
    "Sur Vénus, un jour dure plus longtemps qu'une année : elle tourne très lentement sur elle-même.",
    "Jupiter est si grosse que toutes les autres planètes du système solaire tiendraient dedans.",
    "La Lune s'éloigne de la Terre d'environ 3,8 centimètres par an.",
    "Les anneaux de Saturne sont faits de morceaux de glace, du grain de poussière jusqu'à la taille d'une maison.",
    "Notre galaxie, la Voie lactée, compte des centaines de milliards d'étoiles.",
    "Mars est rouge parce que son sol contient de la rouille (de l'oxyde de fer).",
    "Une étoile filante est en fait un minuscule grain de poussière qui brûle en entrant dans l'atmosphère.",
    "Le Soleil représente environ 99,8 % de la masse de tout le système solaire.",
    "Une année sur Neptune dure environ 165 ans terrestres : elle n'a fait qu'un seul tour depuis sa découverte !"
  ]
};
