/* =====================================================================
   Chez Natacha — réglages de l'appli (tout est déjà rempli)
   ===================================================================== */
window.CONFIG = {
  prenom: "Manon",        // prénom de l'élève, utilisé par Natacha
  prof: "Natacha",        // nom de la prof particulière

  // Clé de sauvegarde de la progression (dans le navigateur de l'iPad)
  cleStockage: "natacha-manon-v1",

  // Points d'expérience (XP)
  xp: {
    ficheLue: 10,         // une fois par fiche, quand elle a été lue jusqu'au bout
    bonneReponse: 5,      // par bonne réponse à l'évaluation
    etoile: 10            // bonus par étoile gagnée
  },

  // Part de bonnes réponses nécessaire pour chaque étoile
  etoiles: { une: 0.5, deux: 0.75, trois: 0.9 },

  // Niveaux = oiseaux à débloquer (oiseau : oisillon, moineau, hirondelle, sterne, chouette, aigle)
  niveaux: [
    { nom: "Oisillon",   xp: 0,    oiseau: "oisillon" },
    { nom: "Moineau",    xp: 80,   oiseau: "moineau" },
    { nom: "Hirondelle", xp: 250,  oiseau: "hirondelle" },
    { nom: "Sterne",     xp: 500,  oiseau: "sterne" },
    { nom: "Chouette",   xp: 850,  oiseau: "chouette" },
    { nom: "Aigle",      xp: 1300, oiseau: "aigle" }
  ],

  // « Le saviez-vous ? » affiché à la fin d'une évaluation
  faits: [
    "La sterne arctique parcourt environ 70 000 km par an entre l'Arctique et l'Antarctique : c'est la championne des voyages !",
    "La chouette hulotte peut tourner la tête d'environ 270 degrés pour regarder derrière elle.",
    "L'hirondelle rustique passe l'hiver en Afrique et revient nicher chez nous au printemps.",
    "Le martinet noir peut rester en vol pendant plusieurs mois sans se poser : il dort même en volant !",
    "Le colibri sait faire du surplace et même voler en arrière.",
    "Le macareux moine bat des ailes environ 400 fois par minute.",
    "Le faucon pèlerin plonge à plus de 300 km/h : c'est l'animal le plus rapide du monde.",
    "Le rouge-gorge chante même en hiver pour défendre son territoire.",
    "Les oies cendrées volent en formation en V pour économiser leur énergie.",
    "Le manchot empereur ne vole pas, mais c'est un nageur formidable."
  ]
};
