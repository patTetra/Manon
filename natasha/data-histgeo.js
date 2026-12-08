/* Histoire-Géographie — 6e */
(window.MATIERES = window.MATIERES || []).push({
  id: "histgeo", nom: "Histoire-Géographie", court: "Hist-Géo", couleur: "#9A6610", icone: "histgeo",
  natacha: "L'histoire et la géo, c'est voyager dans le temps et dans l'espace, {prenom}. Garde en tête les dates clés et les mots importants !",
  chapitres: [
    {
      id: "hg-prehistoire", titre: "Les débuts de l'humanité", resume: "Préhistoire, nomades et sédentaires, révolution néolithique, écriture.",
      intro: "Remontons très loin dans le temps, {prenom} : avant l'écriture, avant les villes, quand les humains vivaient de chasse et de cueillette.",
      fiche: [
        { t: "La Préhistoire", p: [
            "La <b>Préhistoire</b> est la très longue période qui précède l'invention de l'<b>écriture</b>.",
            "Les premiers humains fabriquent des outils en pierre, puis apprennent à maîtriser le <b>feu</b>.",
            "<b>Homo sapiens</b>, notre espèce, apparaît en Afrique il y a environ 300 000 ans."
          ], vocab: [["Préhistoire", "période avant l'écriture"], ["Homo sapiens", "l'espèce humaine actuelle"]] },
        { t: "Les chasseurs-cueilleurs (Paléolithique)", p: [
            "Les humains vivent de <b>chasse</b>, de <b>pêche</b> et de <b>cueillette</b>.",
            "Ils sont <b>nomades</b> : ils se déplacent pour suivre le gibier et les saisons.",
            "Ils vivent dans des abris, des grottes ou des huttes, et laissent des peintures dans les grottes (Lascaux, Chauvet)."
          ], vocab: [["Nomade", "qui se déplace régulièrement"]] },
        { t: "La révolution néolithique", p: [
            "Il y a environ 10 000 ans, au Proche-Orient, des humains inventent l'<b>agriculture</b> et l'<b>élevage</b>.",
            "Ils deviennent <b>sédentaires</b> : ils s'installent dans des villages et fabriquent de la poterie et des outils en pierre polie.",
            "En Bretagne, les alignements de menhirs de Carnac datent du Néolithique."
          ], vocab: [["Sédentaire", "qui reste installé au même endroit"], ["Néolithique", "âge de la pierre polie"]],
          astuce: "Retiens l'enchaînement : agriculture → réserves de nourriture → villages." },
        { t: "L'invention de l'écriture", p: [
            "Vers 3 300 avant J.-C., en <b>Mésopotamie</b>, apparaît l'écriture <b>cunéiforme</b>, gravée sur des tablettes d'argile.",
            "L'écriture marque le début de l'<b>Histoire</b> : on a désormais des textes pour connaître le passé."
          ] }
      ],
      retenir: [
        ["Qu'est-ce que la Préhistoire ?", "La période avant l'invention de l'écriture."],
        ["Différence entre nomade et sédentaire ?", "Le nomade se déplace ; le sédentaire reste installé au même endroit."],
        ["Qu'est-ce que la révolution néolithique ?", "L'invention de l'agriculture et de l'élevage."],
        ["Qu'est-ce qui marque la fin de la Préhistoire ?", "L'invention de l'écriture."]
      ],
      questions: [
        { t: "qcm", q: "La Préhistoire se termine avec…", c: ["l'invention du feu", "l'invention de l'écriture", "la construction des pyramides", "la naissance de Rome"], a: 1, e: "Après l'écriture, on est dans l'Histoire." },
        { t: "vf", q: "Au Paléolithique, les humains sont nomades.", a: true, e: "Ils se déplacent pour chasser, pêcher et cueillir." },
        { t: "qcm", q: "Qu'est-ce qui permet aux humains de devenir sédentaires ?", c: ["L'invention de la roue", "L'agriculture et l'élevage", "La chasse au mammouth", "L'écriture"], a: 1, e: "Cultiver et élever permet de rester au même endroit." },
        { t: "saisie", q: "Comment appelle-t-on les humains qui vivent de chasse, de pêche et de cueillette ? (deux mots avec un tiret)", a: ["chasseurs-cueilleurs", "chasseurs cueilleurs"], e: "Ce sont les chasseurs-cueilleurs." },
        { t: "ordre", q: "Remets ces étapes dans l'ordre chronologique.", o: ["Les premiers outils en pierre taillée", "La maîtrise du feu", "Les peintures dans les grottes (Lascaux)", "L'agriculture et les premiers villages"], e: "Outils → feu → art des grottes → agriculture (il y a environ 10 000 ans)." },
        { t: "assoc", q: "Associe chaque mot à sa définition.", p: [["Paléolithique", "âge de la pierre taillée"], ["Néolithique", "âge de la pierre polie"], ["Cunéiforme", "écriture de Mésopotamie"], ["Carnac", "menhirs en Bretagne"]], e: "Les menhirs de Carnac datent du Néolithique." },
        { t: "qcm", q: "Où trouve-t-on les premières traces d'agriculture, il y a environ 10 000 ans ?", c: ["Au Proche-Orient", "En Amérique du Sud", "En Australie", "Au Groenland"], a: 0, e: "Dans la région du Proche-Orient, qu'on appelle le Croissant fertile." },
        { t: "saisie", q: "Comment s'appelle l'espèce humaine actuelle ? (Homo …)", a: ["sapiens", "homo sapiens"], e: "Nous sommes des Homo sapiens." }
      ]
    },
    {
      id: "hg-athenes", titre: "Athènes, cité grecque et démocratie", resume: "Le monde grec, la cité d'Athènes, la démocratie, les dieux.",
      intro: "Cap sur la Grèce antique, {prenom} ! Là-bas est née une idée qui compte encore aujourd'hui : la démocratie.",
      fiche: [
        { t: "Le monde grec", p: [
            "La Grèce antique n'est pas un seul pays, mais un ensemble de <b>cités</b> indépendantes : Athènes, Sparte, Corinthe…",
            "Les Grecs parlent la même langue, honorent les mêmes dieux et se retrouvent tous les 4 ans aux <b>Jeux olympiques</b> d'Olympie."
          ], vocab: [["Cité", "ville indépendante avec ses lois et son territoire"]] },
        { t: "Athènes au Ve siècle avant J.-C.", p: [
            "Athènes est une cité riche, ouverte sur la mer et son port, le Pirée.",
            "Sur la colline de l'<b>Acropole</b> se dresse le <b>Parthénon</b>, temple de la déesse Athéna.",
            "L'<b>agora</b> est la place publique où l'on discute, commerce et se retrouve."
          ], vocab: [["Agora", "place publique d'une cité grecque"]] },
        { t: "La démocratie athénienne", p: [
            "<b>Démocratie</b> signifie « pouvoir du peuple ».",
            "Les <b>citoyens</b> votent les lois à l'<b>Assemblée</b>, et certains responsables sont tirés au sort.",
            "Mais seuls les <b>hommes adultes</b> nés de parents athéniens sont citoyens : les femmes, les étrangers et les esclaves en sont exclus."
          ], vocab: [["Citoyen", "habitant qui a le droit de participer aux décisions"], ["Démocratie", "régime où le peuple détient le pouvoir"]],
          astuce: "Attention : la démocratie d'Athènes ne concernait qu'une petite partie des habitants !" },
        { t: "Dieux, théâtre et savoirs", p: [
            "Les Grecs croient en plusieurs dieux : <b>Zeus</b> (roi des dieux), <b>Athéna</b> (protectrice d'Athènes), <b>Poséidon</b> (dieu de la mer).",
            "Ils inventent le <b>théâtre</b> (tragédies et comédies) et des philosophes comme Socrate cherchent à comprendre le monde."
          ] }
      ],
      retenir: [
        ["Que veut dire démocratie ?", "Le pouvoir du peuple (des citoyens)."],
        ["Qui est citoyen à Athènes ?", "Les hommes adultes nés de parents athéniens."],
        ["Comment s'appelle le temple d'Athéna sur l'Acropole ?", "Le Parthénon."],
        ["Qu'est-ce que l'agora ?", "La place publique de la cité."]
      ],
      questions: [
        { t: "qcm", q: "Que signifie le mot « démocratie » ?", c: ["le pouvoir d'un roi", "le pouvoir du peuple", "le pouvoir des riches", "le pouvoir des dieux"], a: 1, e: "Du grec : demos (peuple) et kratos (pouvoir)." },
        { t: "vf", q: "À Athènes, les femmes avaient le droit de vote.", a: false, e: "Seuls les hommes adultes citoyens votaient." },
        { t: "qcm", q: "Quel est le nom du temple d'Athéna, sur l'Acropole ?", c: ["Le Colisée", "Le Parthénon", "Le Panthéon", "Le Louvre"], a: 1, e: "Le Parthénon domine toujours Athènes aujourd'hui." },
        { t: "saisie", q: "Comment s'appelle la place publique d'une cité grecque ? (un mot)", a: ["agora", "l'agora"], e: "L'agora est le cœur de la vie de la cité." },
        { t: "assoc", q: "Associe chaque nom à son rôle.", p: [["Zeus", "roi des dieux"], ["Athéna", "protectrice d'Athènes"], ["Poséidon", "dieu de la mer"], ["Olympie", "lieu des Jeux olympiques"]], e: "Les Grecs croyaient en de nombreux dieux." },
        { t: "qcm", q: "Quelle cité grecque est célèbre pour sa démocratie ?", c: ["Sparte", "Athènes", "Troie", "Corinthe"], a: 1, e: "Athènes, au Ve siècle avant J.-C." },
        { t: "vf", q: "Les esclaves étaient citoyens à Athènes.", a: false, e: "Les esclaves, comme les femmes et les étrangers, n'étaient pas citoyens." },
        { t: "qcm", q: "Les Jeux olympiques de l'Antiquité avaient lieu tous les…", c: ["an", "2 ans", "4 ans", "10 ans"], a: 2, e: "Tous les 4 ans, à Olympie." }
      ]
    },
    {
      id: "hg-rome", titre: "Rome : de la légende à l'Empire", resume: "Fondation légendaire, République, César, Auguste, Gaule romaine.",
      intro: "Direction l'Italie, {prenom} ! Une louve, deux jumeaux… et une ville qui va conquérir tout le monde méditerranéen.",
      fiche: [
        { t: "La légende de la fondation", p: [
            "Selon la légende, <b>Romulus</b> et <b>Rémus</b>, jumeaux abandonnés au bord du Tibre, sont allaités par une louve.",
            "Romulus fonde <b>Rome</b> en <b>753 avant J.-C.</b> : c'est une légende, pas un fait prouvé."
          ] },
        { t: "De la royauté à la République", p: [
            "Rome est d'abord dirigée par des rois. En <b>509 avant J.-C.</b>, elle devient une <b>République</b>.",
            "Les <b>magistrats</b> (comme les consuls) sont élus pour un an et le <b>Sénat</b> les conseille.",
            "Rome conquiert peu à peu l'Italie puis tout le tour de la Méditerranée."
          ], vocab: [["République", "régime où les dirigeants sont élus pour un temps limité"], ["Sénat", "assemblée de notables romains"]] },
        { t: "César, Auguste et l'Empire", p: [
            "<b>Jules César</b> conquiert la Gaule. Le chef gaulois <b>Vercingétorix</b> est vaincu à <b>Alésia</b> en <b>52 avant J.-C.</b>",
            "En <b>27 avant J.-C.</b>, <b>Auguste</b> devient le premier <b>empereur</b> : c'est le début de l'Empire romain.",
            "L'Empire s'étend autour de la Méditerranée, que les Romains appellent « notre mer »."
          ], vocab: [["Empereur", "chef unique de l'Empire romain"]] },
        { t: "La Gaule romaine", p: [
            "Les Gaulois adoptent peu à peu le mode de vie romain : c'est la <b>romanisation</b>.",
            "Les Romains construisent des <b>routes</b>, des <b>villes</b>, des <b>aqueducs</b> (comme le pont du Gard), des <b>thermes</b> (bains publics) et des <b>amphithéâtres</b>.",
            "On parle <b>latin</b>, qui donnera naissance au français."
          ], vocab: [["Romanisation", "adoption du mode de vie romain par les peuples conquis"]] }
      ],
      retenir: [
        ["Qui sont les fondateurs légendaires de Rome ?", "Romulus et Rémus."],
        ["Qui est le premier empereur romain ?", "Auguste (27 avant J.-C.)."],
        ["Qui a vaincu Vercingétorix à Alésia ?", "Jules César, en 52 avant J.-C."],
        ["Qu'est-ce que la romanisation ?", "Les Gaulois adoptent le mode de vie romain : langue, routes, villes, bains…"]
      ],
      questions: [
        { t: "qcm", q: "Selon la légende, qui fonde Rome ?", c: ["Jules César", "Romulus", "Auguste", "Vercingétorix"], a: 1, e: "Romulus, qui donne son nom à la ville." },
        { t: "qcm", q: "Qui est le premier empereur romain ?", c: ["Auguste", "Jules César", "Néron", "Romulus"], a: 0, e: "Auguste, en 27 avant J.-C." },
        { t: "vf", q: "Vercingétorix est un chef gaulois.", a: true, e: "Il est vaincu par César à Alésia." },
        { t: "saisie", q: "Comment s'appelle l'assemblée de notables qui conseille les magistrats de la République romaine ? (un mot)", a: ["sénat", "le sénat"], e: "C'est le Sénat." },
        { t: "ordre", q: "Remets ces événements dans l'ordre chronologique.", o: ["Fondation légendaire de Rome (753 av. J.-C.)", "Début de la République (509 av. J.-C.)", "Défaite de Vercingétorix à Alésia (52 av. J.-C.)", "Auguste devient empereur (27 av. J.-C.)"], e: "753, 509, 52, 27 : pour les dates avant J.-C., on compte à rebours." },
        { t: "assoc", q: "Associe chaque construction romaine à son usage.", p: [["Aqueduc", "amène l'eau dans la ville"], ["Thermes", "bains publics"], ["Amphithéâtre", "spectacles de gladiateurs"], ["Voie romaine", "route pavée"]], e: "Les Romains étaient de grands bâtisseurs." },
        { t: "qcm", q: "Quelle langue parlent les Romains ?", c: ["le grec", "le latin", "le gaulois", "le français"], a: 1, e: "Le latin. Le français en est issu." },
        { t: "vf", q: "Rome est située au bord du Tibre.", a: true, e: "Le Tibre est le fleuve qui traverse Rome, en Italie." }
      ]
    },
    {
      id: "hg-metropole", titre: "Habiter une métropole", resume: "Centre, périphérie, transports, défis des grandes villes.",
      intro: "Grandes villes, métros, immeubles, embouteillages… Voyons comment on habite une métropole, {prenom} !",
      fiche: [
        { t: "Qu'est-ce qu'une métropole ?", p: [
            "Une <b>métropole</b> est une très grande ville qui concentre beaucoup d'habitants, d'emplois, de services (hôpitaux, universités…) et de pouvoirs.",
            "Elle a une influence sur un très large territoire autour d'elle.",
            "Exemples : Paris, Lyon, Marseille, Rennes en France ; Tokyo (plus de 30 millions d'habitants dans l'agglomération) ou New York dans le monde."
          ], vocab: [["Métropole", "très grande ville qui rayonne sur un vaste territoire"]] },
        { t: "Où habitent les gens ?", p: [
            "Le <b>centre</b> : immeubles anciens, commerces, monuments, beaucoup d'activités.",
            "La <b>périphérie</b> (banlieues) : grands ensembles, maisons, zones commerciales.",
            "La ville s'étend sur la campagne : c'est l'<b>étalement urbain</b>."
          ], vocab: [["Étalement urbain", "extension de la ville sur les terres agricoles"]] },
        { t: "Se déplacer", p: [
            "On circule en <b>transports en commun</b> (métro, tramway, bus, RER), en voiture, à vélo ou à pied.",
            "Trop de voitures causent des <b>embouteillages</b> et de la <b>pollution</b>.",
            "Les pistes cyclables, le covoiturage et les transports en commun sont des <b>mobilités douces</b> ou durables."
          ], vocab: [["Mobilité", "ensemble des déplacements des habitants"]] },
        { t: "Les défis de la ville durable", p: [
            "Pollution de l'air, bruit, logements chers, inégalités entre quartiers.",
            "Solutions : plus d'espaces verts, des bâtiments économes en énergie, moins de voitures, plus de vélos et de transports collectifs."
          ], astuce: "Pour l'examen : retiens deux problèmes et deux solutions d'une métropole !" }
      ],
      retenir: [
        ["Qu'est-ce qu'une métropole ?", "Une très grande ville qui concentre habitants, emplois, services et pouvoirs."],
        ["Qu'est-ce que la périphérie d'une ville ?", "Les quartiers autour du centre (banlieues)."],
        ["Donne un exemple de mobilité douce.", "Le vélo ou la marche."],
        ["Quels problèmes cause la voiture en ville ?", "Des embouteillages et de la pollution."]
      ],
      questions: [
        { t: "qcm", q: "Laquelle de ces villes est une métropole ?", c: ["Lyon", "Perros-Louannec", "Ploumanac'h", "Trégastel"], a: 0, e: "Lyon est l'une des grandes métropoles françaises." },
        { t: "vf", q: "Une métropole concentre beaucoup d'emplois et de services.", a: true, e: "C'est ce qui la définit." },
        { t: "qcm", q: "Comment appelle-t-on les quartiers autour du centre-ville ?", c: ["la périphérie", "le littoral", "la campagne", "le désert"], a: 0, e: "La périphérie, ou banlieue." },
        { t: "saisie", q: "L'extension des villes sur les campagnes s'appelle l'étalement … (un mot)", a: ["urbain"], e: "L'étalement urbain." },
        { t: "assoc", q: "Associe chaque mot à sa catégorie.", p: [["Métro", "transport en commun"], ["Vélo", "mobilité douce"], ["Embouteillage", "problème de circulation"], ["Parc", "espace vert"]], e: "Pour une ville durable, on développe les trois premières solutions." },
        { t: "qcm", q: "Quel moyen de transport pollue le moins en ville ?", c: ["La voiture seule", "Le vélo", "Le camion", "Le scooter thermique"], a: 1, e: "Le vélo n'émet aucun gaz polluant." },
        { t: "vf", q: "Tous les habitants d'une métropole vivent dans le centre-ville.", a: false, e: "Beaucoup habitent en périphérie." },
        { t: "qcm", q: "Laquelle de ces solutions réduit la pollution en ville ?", c: ["Plus de parkings", "Plus de pistes cyclables et de transports en commun", "Plus d'autoroutes", "Plus de camions"], a: 1, e: "Moins de voitures = moins de pollution." }
      ]
    }
  ]
});
