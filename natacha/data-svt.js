/* SVT (Sciences de la vie et de la Terre) — 6e */
(window.MATIERES = window.MATIERES || []).push({
  id: "svt", nom: "SVT", court: "SVT", couleur: "#2E8049", icone: "svt",
  natacha: "En SVT, on observe, on compare et on explique, {prenom}. Pense aux oiseaux que tu aimes : ils vont nous aider !",
  chapitres: [
    {
      id: "svt-classer", titre: "Classer les êtres vivants", resume: "Caractères communs, grands groupes d'animaux, clé de détermination.",
      intro: "Pour s'y retrouver dans la nature, les scientifiques classent les êtres vivants. Voyons comment, {prenom} !",
      fiche: [
        { t: "Qu'est-ce qu'un être vivant ?", p: [
            "Un être vivant naît, grandit, se nourrit, respire, se reproduit et meurt.",
            "Une <b>espèce</b> regroupe des individus qui se ressemblent et peuvent se reproduire entre eux pour avoir des petits qui, à leur tour, peuvent se reproduire."
          ], vocab: [["Espèce", "ensemble d'individus semblables qui se reproduisent entre eux"]] },
        { t: "Classer, c'est regrouper", p: [
            "On classe en regroupant les êtres vivants qui partagent des <b>caractères communs</b> (et non selon leur lieu de vie).",
            "Les groupes sont <b>emboîtés</b>, comme des poupées russes : un chat est un mammifère, qui est un vertébré, qui est un animal."
          ], astuce: "La baleine vit dans l'eau, mais c'est un mammifère : on classe d'après les caractères, pas d'après le milieu !" },
        { t: "Les grands groupes d'animaux", p: [
            "<b>Vertébrés</b> (ils ont une colonne vertébrale) : <b>mammifères</b> (poils, mamelles), <b>oiseaux</b> (plumes, bec, œufs), <b>reptiles</b> (peau à écailles), <b>amphibiens</b> (peau nue), <b>poissons</b> (nageoires, branchies).",
            "<b>Invertébrés</b> (sans colonne vertébrale) : <b>insectes</b> (6 pattes), <b>arachnides</b> (8 pattes), crustacés, mollusques…"
          ], vocab: [["Vertébré", "animal qui possède une colonne vertébrale"]] },
        { t: "La clé de détermination", p: [
            "Une <b>clé de détermination</b> est une suite de questions « oui / non » qui permet d'identifier un être vivant.",
            "Chaque réponse élimine des possibilités jusqu'à trouver le nom."
          ], ex: "A-t-il des plumes ? Oui → oiseau. A-t-il des ailes et six pattes ? Oui → insecte." }
      ],
      retenir: [
        ["Combien de pattes a un insecte ?", "Six."],
        ["Quels sont les caractères des oiseaux ?", "Des plumes, un bec, des ailes ; ils pondent des œufs."],
        ["À quoi sert une clé de détermination ?", "À identifier un être vivant grâce à des questions oui / non."],
        ["Pourquoi une baleine est-elle un mammifère ?", "Parce qu'elle allaite ses petits : elle a des mamelles."]
      ],
      questions: [
        { t: "qcm", q: "Quel animal est un vertébré ?", c: ["l'araignée", "la mouette", "le crabe", "la fourmi"], a: 1, e: "La mouette est un oiseau : elle a une colonne vertébrale." },
        { t: "qcm", q: "Combien de pattes a un insecte ?", c: ["4", "6", "8", "10"], a: 1, e: "Un insecte a six pattes. Une araignée en a huit." },
        { t: "vf", q: "On classe les animaux d'après leur lieu de vie.", a: false, e: "On les classe d'après leurs caractères communs." },
        { t: "qcm", q: "Quels caractères montrent qu'un animal est un oiseau ?", c: ["des écailles et des nageoires", "des plumes et un bec", "des poils et des mamelles", "une carapace et des pinces"], a: 1, e: "Plumes et bec : ce sont les caractères des oiseaux." },
        { t: "saisie", q: "Comment appelle-t-on les animaux qui ont une colonne vertébrale ? (un mot)", a: ["vertébrés", "vertébré"], e: "Ce sont les vertébrés." },
        { t: "assoc", q: "Associe chaque groupe à son caractère.", p: [["Mammifères", "poils et mamelles"], ["Oiseaux", "plumes et bec"], ["Poissons", "nageoires et branchies"], ["Insectes", "six pattes"]], e: "Ces caractères servent à classer." },
        { t: "qcm", q: "Une araignée n'est pas un insecte car elle a…", c: ["huit pattes", "six pattes", "des ailes", "des plumes"], a: 0, e: "Huit pattes : c'est un arachnide." },
        { t: "vf", q: "Le chat et le tigre sont dans des groupes emboîtés : tous deux sont des mammifères.", a: true, e: "Ils partagent les caractères des mammifères." }
      ]
    },
    {
      id: "svt-plantes", titre: "Les besoins des plantes vertes", resume: "Eau, lumière, sels minéraux, air ; organes et germination.",
      intro: "Une plante verte ne mange pas comme nous : elle fabrique sa propre nourriture ! Découvrons comment, {prenom}.",
      fiche: [
        { t: "De quoi une plante a-t-elle besoin ?", p: [
            "Une plante verte a besoin d'<b>eau</b>, de <b>lumière</b>, de <b>sels minéraux</b> (présents dans le sol) et d'<b>air</b>, qui contient du <b>dioxyde de carbone</b> (CO₂)."
          ] },
        { t: "Fabriquer sa matière", p: [
            "Grâce à la <b>lumière</b>, la plante utilise l'eau, les sels minéraux et le CO₂ pour fabriquer sa propre matière (des sucres).",
            "En même temps, elle rejette du <b>dioxygène</b> dans l'air.",
            "Les plantes vertes sont des <b>producteurs</b> : elles fabriquent de la matière dont les animaux se nourrissent."
          ], vocab: [["Producteur", "être vivant qui fabrique sa propre matière"]] },
        { t: "Les organes de la plante", p: [
            "Les <b>racines</b> absorbent l'eau et les sels minéraux.",
            "La <b>tige</b> conduit la sève. Les <b>feuilles</b> captent la lumière et échangent des gaz avec l'air.",
            "Les <b>fleurs</b> servent à la reproduction ; elles donnent des fruits contenant des graines."
          ] },
        { t: "La germination", p: [
            "Une <b>graine</b> germe si elle a de l'<b>eau</b>, de l'<b>air</b> et une <b>température</b> convenable. Elle n'a pas besoin de lumière pour germer.",
            "Pour tester un besoin, on fait une <b>expérience témoin</b> : on ne change qu'<b>une seule condition</b>, toutes les autres restent identiques."
          ], astuce: "Une expérience, c'est comme une enquête : on change une chose à la fois pour savoir laquelle compte !" }
      ],
      retenir: [
        ["Quels sont les besoins d'une plante verte ?", "Eau, lumière, sels minéraux et air (CO₂)."],
        ["Quel est le rôle des racines ?", "Absorber l'eau et les sels minéraux."],
        ["Une graine a-t-elle besoin de lumière pour germer ?", "Non : eau, air et température convenable suffisent."],
        ["Que fait une plante verte avec la lumière ?", "Elle fabrique sa matière et rejette du dioxygène."]
      ],
      questions: [
        { t: "qcm", q: "Quel organe de la plante absorbe l'eau dans le sol ?", c: ["Les feuilles", "Les racines", "Les fleurs", "Les fruits"], a: 1, e: "Les racines absorbent l'eau et les sels minéraux." },
        { t: "vf", q: "Une plante verte a besoin de lumière pour fabriquer sa matière.", a: true, e: "Sans lumière, elle ne peut pas fabriquer sa matière." },
        { t: "qcm", q: "Quel gaz de l'air la plante utilise-t-elle pour fabriquer sa matière ?", c: ["le dioxygène", "le dioxyde de carbone", "l'azote", "l'hélium"], a: 1, e: "Elle utilise le dioxyde de carbone (CO₂)." },
        { t: "saisie", q: "Quel gaz la plante rejette-t-elle en fabriquant sa matière ? (un mot)", a: ["dioxygène", "oxygène", "le dioxygène", "l'oxygène"], e: "Elle rejette du dioxygène." },
        { t: "qcm", q: "Pour savoir si l'eau est indispensable à une plante, on compare…", c: ["deux plantes arrosées", "une plante arrosée et une non arrosée, toutes les autres conditions identiques", "deux plantes dans le noir", "une plante et une pierre"], a: 1, e: "On ne change qu'une seule condition : c'est l'expérience témoin." },
        { t: "assoc", q: "Associe chaque organe à son rôle.", p: [["Racines", "absorbent eau et sels minéraux"], ["Feuilles", "captent la lumière"], ["Tige", "conduit la sève"], ["Fleurs", "reproduction"]], e: "Chaque organe a un rôle précis." },
        { t: "vf", q: "Une graine a besoin de lumière pour germer.", a: false, e: "Eau, air et température convenable suffisent." },
        { t: "ordre", q: "Remets dans l'ordre le développement d'une plante à fleurs.", o: ["La graine germe", "La plantule grandit", "La plante fleurit", "Le fruit contenant des graines se forme"], e: "Germination, croissance, floraison, fruit." }
      ]
    },
    {
      id: "svt-chaines", titre: "Les chaînes alimentaires", resume: "Producteurs, consommateurs, décomposeurs, régimes alimentaires.",
      intro: "Qui mange qui dans la nature ? Les oiseaux, les poissons, les plantes… tout est lié. Suis-moi, {prenom} !",
      fiche: [
        { t: "Qui mange qui ?", p: [
            "Une <b>chaîne alimentaire</b> est une suite d'êtres vivants où chacun mange celui qui le précède.",
            "La <b>flèche</b> signifie « <b>est mangé par</b> »."
          ], ex: "herbe → lapin → renard : l'herbe est mangée par le lapin, qui est mangé par le renard." },
        { t: "Producteurs, consommateurs, décomposeurs", p: [
            "Le <b>producteur</b> est une plante verte (ou une algue) : elle fabrique sa matière.",
            "Les <b>consommateurs</b> mangent d'autres êtres vivants : herbivores (végétaux) ou carnivores (animaux).",
            "Les <b>décomposeurs</b> (champignons, bactéries) transforment les êtres morts et les déchets en sels minéraux, utiles aux plantes."
          ], vocab: [["Décomposeur", "être vivant qui transforme la matière morte en sels minéraux"]] },
        { t: "Les régimes alimentaires", p: [
            "<b>Herbivore</b> : il mange des végétaux (lapin, vache).",
            "<b>Carnivore</b> : il mange des animaux (renard, chouette, sterne).",
            "<b>Omnivore</b> : il mange des végétaux et des animaux (l'être humain, le sanglier)."
          ], ex: "Dans la mer : plancton → sardine → sterne. La sterne attrape de petits poissons." },
        { t: "Un équilibre fragile", p: [
            "Plusieurs chaînes alimentaires reliées forment un <b>réseau alimentaire</b>.",
            "Si une espèce disparaît, les autres en subissent les effets : l'équilibre est fragile."
          ] }
      ],
      retenir: [
        ["Que signifie la flèche dans une chaîne alimentaire ?", "« Est mangé par »."],
        ["Quel est le rôle d'un producteur ?", "Fabriquer sa matière avec la lumière, l'eau, les sels minéraux et le CO₂."],
        ["Que font les décomposeurs ?", "Ils transforment les êtres morts et les déchets en sels minéraux."],
        ["Qu'est-ce qu'un omnivore ?", "Un animal qui mange des végétaux et des animaux."]
      ],
      questions: [
        { t: "ordre", q: "Remets cette chaîne alimentaire dans l'ordre (de celui qui est mangé à celui qui mange).", o: ["herbe", "lapin", "renard"], e: "herbe → lapin → renard : chaque flèche veut dire « est mangé par »." },
        { t: "qcm", q: "Un animal qui mange uniquement des végétaux est…", c: ["carnivore", "herbivore", "omnivore", "décomposeur"], a: 1, e: "Herbivore : « herbe » + « vore » (qui mange)." },
        { t: "qcm", q: "Dans la chaîne salade → escargot → hérisson, qui est le producteur ?", c: ["l'escargot", "le hérisson", "la salade", "aucun"], a: 2, e: "La salade est une plante verte : elle fabrique sa matière." },
        { t: "vf", q: "Les champignons peuvent être des décomposeurs.", a: true, e: "Ils transforment les êtres morts en sels minéraux." },
        { t: "saisie", q: "Un animal qui mange des végétaux et des animaux est un … (un mot)", a: ["omnivore"], e: "Omnivore : il mange de tout." },
        { t: "assoc", q: "Associe chaque rôle à son exemple.", p: [["Producteur", "plante verte"], ["Herbivore", "consommateur de végétaux"], ["Carnivore", "consommateur d'animaux"], ["Décomposeur", "champignon ou bactérie"]], e: "Chaque être vivant a sa place dans la chaîne." },
        { t: "qcm", q: "Dans la chaîne plancton → sardine → sterne, que représente la flèche entre sardine et sterne ?", c: ["La sardine mange la sterne", "La sterne mange la sardine", "La sardine fabrique la sterne", "Elles ne sont pas liées"], a: 1, e: "La flèche signifie « est mangé par » : la sardine est mangée par la sterne." },
        { t: "vf", q: "Si on supprime tous les lapins d'une prairie, les renards n'en sont pas affectés.", a: false, e: "Les renards mangent des lapins : ils manqueraient de nourriture." }
      ]
    },
    {
      id: "svt-naissance", titre: "Naître et se développer", resume: "Ovipares, vivipares, fécondation, cycle de vie et métamorphose.",
      intro: "Comment naissent les animaux ? Un œuf, un ventre, une chrysalide… Les oiseaux nous donnent un bel exemple, {prenom} !",
      fiche: [
        { t: "Ovipares et vivipares", p: [
            "Un animal <b>ovipare</b> pond des œufs : le petit se développe dans l'œuf, en dehors de la mère (oiseaux, poissons, reptiles, insectes…).",
            "Un animal <b>vivipare</b> se développe dans le ventre de sa mère et naît vivant (la plupart des mammifères : chat, cheval, humain)."
          ], vocab: [["Ovipare", "dont le petit naît d'un œuf pondu"], ["Vivipare", "dont le petit se développe dans le ventre de la mère"]] },
        { t: "La fécondation", p: [
            "La <b>fécondation</b> est la rencontre d'une <b>cellule mâle</b> et d'une <b>cellule femelle</b>.",
            "Elle donne un <b>œuf</b> (une cellule-œuf) qui se développe pour former un nouvel être vivant."
          ] },
        { t: "Le cycle de vie", p: [
            "Un être vivant naît, grandit, devient adulte, se reproduit puis meurt : c'est son <b>cycle de vie</b>.",
            "Un oiseau : œuf → poussin → adulte. Il grandit sans changer complètement de forme.",
            "Certains animaux subissent une <b>métamorphose</b> : la chenille devient chrysalide puis papillon ; le têtard devient grenouille."
          ], vocab: [["Métamorphose", "changement complet de forme au cours de la vie"]] },
        { t: "S'occuper des petits", p: [
            "Les oiseaux construisent un <b>nid</b>, <b>couvent</b> leurs œufs et nourrissent leurs petits.",
            "Les mammifères <b>allaitent</b> leurs petits."
          ], astuce: "Pour couver, l'oiseau garde les œufs au chaud : c'est ce qui permet au poussin de se développer." }
      ],
      retenir: [
        ["Que veut dire ovipare ?", "Dont le petit naît d'un œuf pondu."],
        ["Que veut dire vivipare ?", "Dont le petit se développe dans le ventre de la mère."],
        ["Qu'est-ce que la fécondation ?", "La rencontre d'une cellule mâle et d'une cellule femelle."],
        ["Cite un exemple de métamorphose.", "La chenille qui devient papillon."]
      ],
      questions: [
        { t: "qcm", q: "Quel animal est ovipare ?", c: ["le chat", "l'oiseau", "le chien", "la vache"], a: 1, e: "L'oiseau pond des œufs." },
        { t: "qcm", q: "Quel animal est vivipare ?", c: ["la grenouille", "la poule", "le cheval", "le crocodile"], a: 2, e: "Le poulain se développe dans le ventre de sa mère." },
        { t: "vf", q: "Un têtard devient une grenouille après une métamorphose.", a: true, e: "Sa forme change complètement." },
        { t: "saisie", q: "Quel animal sort d'une chrysalide ? (un mot)", a: ["papillon", "le papillon", "un papillon"], e: "La chenille devient chrysalide, puis papillon." },
        { t: "ordre", q: "Remets dans l'ordre le cycle de vie d'un papillon.", o: ["œuf", "chenille", "chrysalide", "papillon adulte"], e: "Œuf, chenille, chrysalide, papillon adulte." },
        { t: "assoc", q: "Associe chaque mot à sa définition.", p: [["Ovipare", "naît d'un œuf pondu"], ["Vivipare", "se développe dans le ventre de la mère"], ["Fécondation", "rencontre d'une cellule mâle et d'une cellule femelle"], ["Métamorphose", "changement complet de forme"]], e: "Quatre mots à bien connaître." },
        { t: "qcm", q: "Comment appelle-t-on la rencontre d'une cellule mâle et d'une cellule femelle ?", c: ["la digestion", "la fécondation", "la respiration", "la germination"], a: 1, e: "C'est la fécondation." },
        { t: "vf", q: "Un poussin change complètement de forme pour devenir une poule (métamorphose).", a: false, e: "Il grandit, mais sa forme générale ne change pas : pas de métamorphose." }
      ]
    }
  ]
});
