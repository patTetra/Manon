/* Mathématiques — 6e
   Rappel : écrire une fraction {3/4} avec des accolades. Pas de < ni > nus : utiliser &lt; et &gt;. */
(window.MATIERES = window.MATIERES || []).push({
  id: "maths", nom: "Mathématiques", court: "Maths", couleur: "#2F6CC4", icone: "maths",
  natacha: "En maths, on avance pas à pas, {prenom}. Lis bien la fiche, puis lance-toi : se tromper fait partie de l'apprentissage !",
  chapitres: [
    {
      id: "mat-decimaux", titre: "Nombres décimaux", resume: "Lire, comparer et ranger des nombres à virgule.",
      intro: "Les nombres décimaux, c'est partout : les prix, les mesures, les temps de course… Voyons comment s'y retrouver sans se tromper, {prenom} !",
      fiche: [
        { t: "Lire un nombre décimal", p: [
            "Un nombre décimal a une <b>partie entière</b> (avant la virgule) et une <b>partie décimale</b> (après la virgule).",
            "Après la virgule, les rangs s'appellent : les <b>dixièmes</b>, les <b>centièmes</b>, puis les <b>millièmes</b>."
          ], ex: "45,372 se lit « quarante-cinq unités et trois cent soixante-douze millièmes ».",
          astuce: "Dans 45,372 : 4 dizaines, 5 unités, 3 dixièmes, 7 centièmes, 2 millièmes. Repère bien le rang de chaque chiffre !" },
        { t: "Comparer des décimaux", p: [
            "On compare d'abord les <b>parties entières</b>.",
            "Si elles sont égales, on compare les <b>dixièmes</b>, puis les <b>centièmes</b>, etc.",
            "On peut ajouter des zéros à droite de la partie décimale sans changer la valeur : <b>2,4 = 2,40</b>."
          ], ex: "3,5 et 3,45 : on écrit 3,50 et 3,45. Comme 50 centièmes &gt; 45 centièmes, <b>3,5 &gt; 3,45</b>.",
          astuce: "Piège classique : un nombre avec plus de chiffres après la virgule n'est pas forcément plus grand !" },
        { t: "Fractions décimales", p: [
            "Une <b>fraction décimale</b> a pour dénominateur 10, 100 ou 1 000.",
            "{1/10} = 0,1 &nbsp; ; &nbsp; {1/100} = 0,01 &nbsp; ; &nbsp; {1/1000} = 0,001.",
            "{3/10} = 0,3 &nbsp; ; &nbsp; {25/100} = 0,25."
          ], ex: "{7/10} + {5/100} = 0,7 + 0,05 = 0,75." }
      ],
      retenir: [
        ["Comment s'appelle le 1er chiffre après la virgule ?", "Le chiffre des dixièmes."],
        ["Que vaut {1/10} en écriture décimale ?", "0,1"],
        ["Comment comparer 3,5 et 3,45 ?", "On écrit 3,50 et 3,45 : 3,50 &gt; 3,45, donc 3,5 &gt; 3,45."],
        ["Peut-on ajouter des zéros à droite de la partie décimale ?", "Oui, sans changer la valeur : 2,4 = 2,40."]
      ],
      questions: [
        { t: "qcm", q: "Dans 52,718, quel est le chiffre des centièmes ?", c: ["5", "7", "1", "8"], a: 2, e: "Après la virgule : 7 dixièmes, 1 centième, 8 millièmes." },
        { t: "vf", q: "7,3 est plus grand que 7,29.", a: true, e: "7,3 = 7,30 et 30 centièmes &gt; 29 centièmes." },
        { t: "saisie", q: "Écris {3/10} en écriture décimale.", a: ["0,3", "0.3"], e: "{3/10} = 3 dixièmes = 0,3." },
        { t: "qcm", q: "Quel nombre est le plus grand ?", c: ["4,9", "4,85", "4,095", "4,5"], a: 0, e: "Partie entière identique (4). On compare les dixièmes : 9 est le plus grand." },
        { t: "saisie", q: "Écris en chiffres : douze unités et huit centièmes.", a: ["12,08", "12.08"], e: "Pas de dixième : on met un 0 avant les 8 centièmes → 12,08." },
        { t: "ordre", q: "Range ces nombres du plus petit au plus grand.", o: ["0,45", "0,5", "0,505", "1,2"], e: "0,45 &lt; 0,50 &lt; 0,505 &lt; 1,2." },
        { t: "assoc", q: "Associe chaque fraction décimale à son écriture décimale.", p: [["{1/10}", "0,1"], ["{1/100}", "0,01"], ["{25/100}", "0,25"], ["{7/10}", "0,7"]], e: "Dénominateur 10 → un chiffre après la virgule ; 100 → deux chiffres." },
        { t: "qcm", q: "Combien y a-t-il de dixièmes dans 1 unité ?", c: ["10", "100", "1", "1 000"], a: 0, e: "1 = {10/10} : il y a 10 dixièmes dans une unité." }
      ]
    },
    {
      id: "mat-fractions", titre: "Fractions", resume: "Partager, comparer, calculer une fraction d'une quantité.",
      intro: "Une fraction, c'est une façon de partager. Pense à une pizza, {prenom} : combien de parts, et combien j'en prends ?",
      fiche: [
        { t: "Qu'est-ce qu'une fraction ?", p: [
            "Dans {3/4}, le nombre du bas est le <b>dénominateur</b> : il dit en combien de parts <b>égales</b> on partage le tout.",
            "Le nombre du haut est le <b>numérateur</b> : il dit combien de parts on prend."
          ], ex: "Une pizza coupée en 8 parts égales ; j'en mange 3 : j'ai mangé {3/8} de la pizza.",
          astuce: "Le tout doit être partagé en parts égales, sinon ce n'est pas une fraction !" },
        { t: "Fractions égales", p: [
            "On ne change pas la valeur d'une fraction en multipliant (ou divisant) le numérateur <b>et</b> le dénominateur par le même nombre.",
            "{1/2} = {2/4} = {5/10} &nbsp; ; &nbsp; {6/8} = {3/4}."
          ], astuce: "Simplifier une fraction, c'est la rendre plus simple en divisant en haut et en bas par le même nombre." },
        { t: "Comparer des fractions", p: [
            "Même dénominateur : la plus grande est celle qui a le plus grand numérateur. {3/7} &lt; {5/7}.",
            "Une fraction est <b>plus petite que 1</b> si le numérateur est plus petit que le dénominateur, <b>égale à 1</b> s'ils sont égaux, <b>plus grande que 1</b> sinon.",
            "Dénominateurs différents : on se ramène au même dénominateur. {1/2} = {4/8}, donc {1/2} &gt; {3/8}."
          ] },
        { t: "Fraction d'une quantité", p: [
            "Pour prendre {1/4} de 20 : on <b>divise</b> par 4 → 20 ÷ 4 = 5.",
            "Pour prendre {3/4} de 20 : on divise par 4, puis on <b>multiplie</b> par 3 → 5 × 3 = 15."
          ], astuce: "On divise par le dénominateur, puis on multiplie par le numérateur. Facile !" }
      ],
      retenir: [
        ["Dans {3/5}, que représente le 5 ?", "Le dénominateur : le nombre de parts égales du tout."],
        ["Comment trouver {2/3} de 12 ?", "12 ÷ 3 = 4, puis 4 × 2 = 8."],
        ["Quand une fraction est-elle égale à 1 ?", "Quand le numérateur est égal au dénominateur."],
        ["{1/2} s'écrit comment avec 10 au dénominateur ?", "{5/10}"]
      ],
      questions: [
        { t: "qcm", q: "Dans la fraction {5/8}, quel est le dénominateur ?", c: ["5", "8", "13", "3"], a: 1, e: "Le dénominateur est le nombre du bas : 8 parts égales." },
        { t: "saisie", q: "Calcule {1/4} de 36.", a: ["9"], e: "36 ÷ 4 = 9." },
        { t: "vf", q: "{3/6} est égal à {1/2}.", a: true, e: "On divise le haut et le bas par 3 : {3/6} = {1/2}." },
        { t: "qcm", q: "Quelle fraction est la plus grande ?", c: ["{2/9}", "{5/9}", "{4/9}", "{1/9}"], a: 1, e: "Même dénominateur : on compare les numérateurs, 5 est le plus grand." },
        { t: "saisie", q: "Calcule {3/5} de 20.", a: ["12"], e: "20 ÷ 5 = 4, puis 4 × 3 = 12." },
        { t: "qcm", q: "Un gâteau est coupé en 6 parts égales. Léa en mange 2. Quelle fraction a-t-elle mangée ?", c: ["{2/6}", "{6/2}", "{2/8}", "{4/6}"], a: 0, e: "2 parts mangées sur 6 : {2/6} (qui est égal à {1/3})." },
        { t: "assoc", q: "Associe les fractions égales.", p: [["{1/2}", "{4/8}"], ["{3/4}", "{6/8}"], ["{1/5}", "{2/10}"], ["{2/3}", "{4/6}"]], e: "On multiplie le haut et le bas par le même nombre." },
        { t: "vf", q: "{7/4} est plus petit que 1.", a: false, e: "Le numérateur (7) est plus grand que le dénominateur (4) : la fraction est plus grande que 1." }
      ]
    },
    {
      id: "mat-calculs", titre: "Calculs et divisions", resume: "Priorités, division euclidienne, multiples et critères de divisibilité.",
      intro: "Ici, on apprend à calculer dans le bon ordre et à reconnaître les nombres qui « tombent juste ». Prête, {prenom} ?",
      fiche: [
        { t: "Les priorités de calcul", p: [
            "On calcule d'abord ce qui est entre <b>parenthèses</b>.",
            "Ensuite les <b>multiplications et divisions</b> (de gauche à droite).",
            "Enfin les <b>additions et soustractions</b> (de gauche à droite)."
          ], ex: "3 + 4 × 2 = 3 + 8 = <b>11</b> &nbsp; mais &nbsp; (3 + 4) × 2 = 7 × 2 = <b>14</b>.",
          astuce: "La multiplication passe toujours avant l'addition, sauf si des parenthèses disent le contraire." },
        { t: "La division euclidienne", p: [
            "Diviser <b>a</b> (dividende) par <b>b</b> (diviseur), c'est trouver un quotient <b>q</b> et un reste <b>r</b> tels que : <b>a = b × q + r</b>, avec <b>r &lt; b</b>."
          ], ex: "47 ÷ 5 : le quotient est 9 et le reste est 2, car 47 = 5 × 9 + 2.",
          vocab: [["Dividende", "le nombre que l'on partage"], ["Diviseur", "le nombre par lequel on divise"], ["Quotient / reste", "résultat entier de la division / ce qui reste"]] },
        { t: "Multiples et diviseurs", p: [
            "Les <b>multiples</b> de 4 sont : 0, 4, 8, 12, 16… (la table de 4).",
            "Les <b>diviseurs</b> de 12 sont les nombres qui divisent 12 sans reste : 1, 2, 3, 4, 6 et 12.",
            "12 est un multiple de 3 ; 3 est un diviseur de 12."
          ] },
        { t: "Critères de divisibilité", p: [
            "Par <b>2</b> : le chiffre des unités est 0, 2, 4, 6 ou 8.",
            "Par <b>5</b> : le nombre se termine par 0 ou 5. Par <b>10</b> : il se termine par 0.",
            "Par <b>3</b> : la somme de ses chiffres est dans la table de 3. Par <b>9</b> : la somme est dans la table de 9."
          ], ex: "132 : 1 + 3 + 2 = 6, et 6 est dans la table de 3. Donc 132 est divisible par 3." }
      ],
      retenir: [
        ["Dans 3 + 4 × 5, que calcule-t-on en premier ?", "4 × 5 : la multiplication est prioritaire sur l'addition."],
        ["Écris la division euclidienne de 47 par 5 sous forme d'égalité.", "47 = 5 × 9 + 2"],
        ["Comment savoir si un nombre est divisible par 3 ?", "Si la somme de ses chiffres est divisible par 3."],
        ["Un nombre divisible par 5 se termine par…", "0 ou 5."]
      ],
      questions: [
        { t: "saisie", q: "Calcule : 3 + 4 × 5", a: ["23"], e: "On calcule 4 × 5 = 20 d'abord, puis 3 + 20 = 23." },
        { t: "qcm", q: "Calcule : (3 + 4) × 5", c: ["35", "23", "27", "19"], a: 0, e: "Les parenthèses d'abord : 7 × 5 = 35." },
        { t: "vf", q: "Le nombre 124 est divisible par 3.", a: false, e: "1 + 2 + 4 = 7 : 7 n'est pas dans la table de 3." },
        { t: "saisie", q: "Quel est le reste de la division euclidienne de 47 par 5 ?", a: ["2"], e: "47 = 5 × 9 + 2." },
        { t: "qcm", q: "Parmi ces nombres, lequel est divisible par 9 ?", c: ["145", "234", "236", "251"], a: 1, e: "2 + 3 + 4 = 9 : la somme est dans la table de 9." },
        { t: "qcm", q: "Quels sont tous les diviseurs de 12 ?", c: ["1, 2, 3, 4, 6, 12", "1, 2, 4, 6, 12", "2, 3, 4, 6", "1, 3, 4, 12"], a: 0, e: "12 = 1 × 12 = 2 × 6 = 3 × 4." },
        { t: "ordre", q: "Calcule 8 + 2 × (5 − 1) : remets les étapes dans l'ordre.", o: ["5 − 1 = 4", "2 × 4 = 8", "8 + 8 = 16"], e: "Parenthèses, puis multiplication, puis addition." },
        { t: "assoc", q: "Associe chaque critère à son explication.", p: [["Divisible par 2", "finit par 0, 2, 4, 6 ou 8"], ["Divisible par 5", "finit par 0 ou 5"], ["Divisible par 10", "finit par 0"], ["Divisible par 3", "somme des chiffres dans la table de 3"]], e: "Ces critères évitent de poser la division !" }
      ]
    },
    {
      id: "mat-geometrie", titre: "Géométrie : droites, angles, cercle", resume: "Segments, perpendiculaires, angles, triangles et cercles.",
      intro: "La géométrie, c'est dessiner avec précision. Sors ta règle, ton équerre et ton compas dans ta tête, {prenom} !",
      fiche: [
        { t: "Points, segments, droites", p: [
            "Un <b>segment</b> [AB] a deux extrémités : on peut mesurer sa longueur AB.",
            "Une <b>demi-droite</b> [AB) commence en A, passe par B et continue sans fin.",
            "Une <b>droite</b> (AB) passe par A et B et n'a ni début ni fin."
          ], astuce: "Les crochets [ ] montrent une extrémité, les parenthèses ( ) montrent que ça continue." },
        { t: "Perpendiculaires et parallèles", p: [
            "Deux droites <b>perpendiculaires</b> se coupent en formant un <b>angle droit</b> (on code avec un petit carré). On les trace avec l'équerre.",
            "Deux droites <b>parallèles</b> ne se coupent jamais : elles gardent toujours le même écart."
          ] },
        { t: "Les angles", p: [
            "Angle <b>droit</b> : 90°. Angle <b>aigu</b> : moins de 90°.",
            "Angle <b>obtus</b> : entre 90° et 180°. Angle <b>plat</b> : 180°.",
            "On mesure un angle avec un <b>rapporteur</b>."
          ] },
        { t: "Triangles particuliers", p: [
            "Triangle <b>isocèle</b> : deux côtés de même longueur.",
            "Triangle <b>équilatéral</b> : trois côtés de même longueur.",
            "Triangle <b>rectangle</b> : un angle droit."
          ] },
        { t: "Le cercle", p: [
            "Le <b>rayon</b> relie le centre à un point du cercle.",
            "Le <b>diamètre</b> passe par le centre et relie deux points du cercle : <b>diamètre = 2 × rayon</b>.",
            "On trace un cercle avec un <b>compas</b>."
          ], ex: "Un cercle de rayon 4 cm a un diamètre de 8 cm." }
      ],
      retenir: [
        ["Combien mesure un angle droit ?", "90°."],
        ["Qu'est-ce qu'un angle obtus ?", "Un angle compris entre 90° et 180°."],
        ["Quel est le lien entre diamètre et rayon ?", "Diamètre = 2 × rayon."],
        ["Qu'est-ce qu'un triangle équilatéral ?", "Un triangle dont les trois côtés ont la même longueur."]
      ],
      questions: [
        { t: "qcm", q: "Un angle de 120° est un angle…", c: ["aigu", "droit", "obtus", "plat"], a: 2, e: "Entre 90° et 180° : c'est un angle obtus." },
        { t: "saisie", q: "Un cercle a un rayon de 7 cm. Quel est son diamètre, en cm ?", a: ["14"], e: "Diamètre = 2 × rayon = 2 × 7 = 14 cm." },
        { t: "vf", q: "Deux droites parallèles se coupent en un point.", a: false, e: "Des droites parallèles ne se coupent jamais." },
        { t: "qcm", q: "Un triangle qui a deux côtés de même longueur est…", c: ["équilatéral", "isocèle", "rectangle", "plat"], a: 1, e: "Deux côtés égaux : isocèle. Trois côtés égaux : équilatéral." },
        { t: "assoc", q: "Associe chaque angle à sa mesure.", p: [["Angle droit", "90°"], ["Angle plat", "180°"], ["Angle aigu", "moins de 90°"], ["Angle obtus", "entre 90° et 180°"]], e: "Aigu &lt; droit &lt; obtus &lt; plat." },
        { t: "saisie", q: "Quel est le rayon, en cm, d'un cercle de diamètre 10 cm ?", a: ["5"], e: "Rayon = diamètre ÷ 2 = 5 cm." },
        { t: "qcm", q: "Quel outil sert à tracer un cercle ?", c: ["La règle", "L'équerre", "Le compas", "Le rapporteur"], a: 2, e: "Le compas, avec le centre et l'écartement du rayon." },
        { t: "vf", q: "Le segment [AB] a une longueur, alors que la droite (AB) n'a pas de fin.", a: true, e: "Un segment est limité par deux extrémités ; une droite continue des deux côtés." }
      ]
    },
    {
      id: "mat-aires", titre: "Périmètres et aires", resume: "Contour et surface des carrés, rectangles, triangles et cercles.",
      intro: "Le périmètre, c'est le tour ; l'aire, c'est le dedans. Pense à une clôture et à la pelouse qu'elle entoure !",
      fiche: [
        { t: "Le périmètre", p: [
            "Le <b>périmètre</b> est la longueur du contour d'une figure.",
            "Carré de côté c : <b>4 × c</b>. Rectangle de longueur L et largeur l : <b>2 × (L + l)</b>.",
            "Cercle de diamètre d : <b>π × d</b>, soit environ 3,14 × d."
          ], ex: "Rectangle de 8 cm sur 5 cm : 2 × (8 + 5) = 26 cm." },
        { t: "L'aire", p: [
            "L'<b>aire</b> mesure la surface d'une figure, en <b>cm²</b>, m²…",
            "Rectangle : <b>L × l</b>. Carré : <b>c × c</b>.",
            "Triangle rectangle : <b>(base × hauteur) ÷ 2</b>, car c'est la moitié d'un rectangle."
          ], ex: "Rectangle de 8 cm sur 5 cm : 8 × 5 = 40 cm².",
          astuce: "Un périmètre est une longueur (cm), une aire est une surface (cm²). Ne mélange pas les unités !" },
        { t: "Les unités", p: [
            "1 m = 100 cm &nbsp; ; &nbsp; 1 km = 1 000 m.",
            "1 m² = 10 000 cm² &nbsp; (un carré de 1 m de côté contient 100 × 100 petits carrés de 1 cm)."
          ] }
      ],
      retenir: [
        ["Formule du périmètre d'un rectangle ?", "2 × (longueur + largeur)."],
        ["Formule de l'aire d'un rectangle ?", "longueur × largeur."],
        ["Aire d'un triangle rectangle ?", "(base × hauteur) ÷ 2 : la moitié d'un rectangle."],
        ["Périmètre d'un cercle de diamètre d ?", "π × d, soit environ 3,14 × d."]
      ],
      questions: [
        { t: "saisie", q: "Un rectangle mesure 8 cm sur 5 cm. Quel est son périmètre, en cm ?", a: ["26"], e: "2 × (8 + 5) = 2 × 13 = 26 cm." },
        { t: "saisie", q: "Quelle est l'aire de ce même rectangle (8 cm sur 5 cm), en cm² ?", a: ["40"], e: "8 × 5 = 40 cm²." },
        { t: "qcm", q: "Quel est le périmètre d'un carré de côté 9 cm ?", c: ["18 cm", "27 cm", "36 cm", "81 cm"], a: 2, e: "4 × 9 = 36 cm. (81 est l'aire en cm²)." },
        { t: "vf", q: "L'aire se mesure en centimètres (cm).", a: false, e: "L'aire se mesure en unités carrées : cm², m²…" },
        { t: "qcm", q: "Un triangle rectangle a deux côtés de l'angle droit de 6 cm et 4 cm. Quelle est son aire ?", c: ["10 cm²", "12 cm²", "24 cm²", "20 cm²"], a: 1, e: "(6 × 4) ÷ 2 = 24 ÷ 2 = 12 cm²." },
        { t: "saisie", q: "Un carré a pour aire 49 cm². Quelle est la longueur de son côté, en cm ?", a: ["7"], e: "7 × 7 = 49." },
        { t: "assoc", q: "Associe chaque formule à la bonne figure.", p: [["Périmètre du carré", "4 × côté"], ["Périmètre du rectangle", "2 × (L + l)"], ["Aire du rectangle", "L × l"], ["Aire du carré", "côté × côté"]], e: "Le périmètre est le tour, l'aire est la surface." },
        { t: "qcm", q: "Un cercle a un diamètre de 10 cm. Son périmètre vaut environ…", c: ["31,4 cm", "62,8 cm", "15,7 cm", "10 cm"], a: 0, e: "π × d ≈ 3,14 × 10 = 31,4 cm." }
      ]
    }
  ]
});
