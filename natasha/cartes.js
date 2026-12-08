/* Cartes mentales des chapitres : [branche, [feuilles]]
   Un chapitre sans entrée ici n'affiche simplement pas le bouton « Carte mentale ». */
window.CARTES = {
  "mat-decimaux": [
    ["Lire un nombre", ["partie entière", "partie décimale", "dixièmes, centièmes, millièmes"]],
    ["Comparer", ["la partie entière d'abord", "puis les dixièmes…", "2,4 = 2,40"]],
    ["Fractions décimales", ["1/10 = 0,1", "1/100 = 0,01", "25/100 = 0,25"]]
  ],
  "mat-fractions": [
    ["Une fraction", ["dénominateur : parts égales", "numérateur : parts prises"]],
    ["Fractions égales", ["× ou ÷ en haut et en bas", "1/2 = 2/4 = 5/10"]],
    ["Comparer", ["même dénominateur : on compare les hauts", "plus petite, égale ou plus grande que 1"]],
    ["Fraction d'une quantité", ["÷ dénominateur", "× numérateur"]]
  ],
  "mat-calculs": [
    ["Priorités", ["parenthèses", "× et ÷", "+ et −"]],
    ["Division euclidienne", ["a = b × q + r", "reste plus petit que le diviseur"]],
    ["Multiples et diviseurs", ["table de multiplication", "diviseurs de 12 : 1, 2, 3, 4, 6, 12"]],
    ["Divisibilité", ["par 2 : unités paires", "par 5 : finit par 0 ou 5", "par 3 et 9 : somme des chiffres"]]
  ],
  "mat-geometrie": [
    ["Segment, droite", ["segment [AB]", "demi-droite [AB)", "droite (AB)"]],
    ["Perpendiculaires et parallèles", ["perpendiculaires : angle droit", "parallèles : jamais sécantes"]],
    ["Angles", ["aigu : moins de 90°", "droit : 90°", "obtus : 90° à 180°", "plat : 180°"]],
    ["Triangles", ["isocèle : 2 côtés égaux", "équilatéral : 3 côtés égaux", "rectangle : angle droit"]],
    ["Cercle", ["rayon", "diamètre = 2 × rayon", "compas"]]
  ],
  "mat-aires": [
    ["Périmètre", ["carré : 4 × côté", "rectangle : 2 × (L + l)", "cercle : π × d"]],
    ["Aire", ["rectangle : L × l", "carré : côté × côté", "triangle rectangle : b × h ÷ 2"]],
    ["Unités", ["périmètre : cm", "aire : cm²", "1 m² = 10 000 cm²"]]
  ],
  "fr-natures": [
    ["Le nom", ["nom commun", "nom propre : majuscule", "déterminant devant"]],
    ["L'adjectif", ["précise le nom", "s'accorde avec lui"]],
    ["Le verbe", ["action ou état", "se conjugue"]],
    ["Le pronom", ["remplace un nom", "il, elle, nous…"]],
    ["Mots invariables", ["adverbe", "préposition", "mais, ou, et, donc, or, ni, car"]]
  ],
  "fr-phrase": [
    ["Types de phrases", ["déclarative", "interrogative", "injonctive", "exclamative"]],
    ["Le sujet", ["Qui est-ce qui ?", "commande l'accord du verbe"]],
    ["Les compléments", ["COD : quoi ? qui ?", "circonstanciels : lieu, temps, manière"]],
    ["Simple ou complexe", ["1 verbe conjugué : simple", "plusieurs verbes : complexe"]]
  ],
  "fr-conjugaison": [
    ["3 groupes", ["1er : -er", "2e : -ir, nous -issons", "3e : tous les autres"]],
    ["Présent", ["-e -es -e -ons -ez -ent", "être et avoir à part"]],
    ["Imparfait", ["radical de « nous »", "-ais -ais -ait -ions -iez -aient"]],
    ["Futur", ["infinitif + -ai -as -a -ons -ez -ont", "je serai, j'irai"]]
  ],
  "fr-orthographe": [
    ["a / à", ["a = avait", "à = préposition"]],
    ["et / est", ["est = était", "et = et puis"]],
    ["on / ont, son / sont", ["ont = avaient", "sont = étaient", "son = mon"]],
    ["ces / ses", ["ses = mes", "ces = ceux-là"]],
    ["Les accords", ["verbe avec le sujet", "déterminant, adjectif, nom"]]
  ],
  "hg-prehistoire": [
    ["La Préhistoire", ["avant l'écriture", "Homo sapiens"]],
    ["Paléolithique", ["chasseurs-cueilleurs", "nomades", "art des grottes"]],
    ["Néolithique", ["agriculture et élevage", "sédentaires", "villages, poterie"]],
    ["L'écriture", ["Mésopotamie", "cunéiforme", "début de l'Histoire"]]
  ],
  "hg-athenes": [
    ["Cités grecques", ["Athènes, Sparte…", "Jeux olympiques"]],
    ["Athènes", ["Acropole, Parthénon", "agora"]],
    ["Démocratie", ["pouvoir du peuple", "citoyens : hommes adultes", "femmes et esclaves exclus"]],
    ["Dieux et savoirs", ["Zeus, Athéna, Poséidon", "théâtre", "philosophes"]]
  ],
  "hg-rome": [
    ["La légende", ["Romulus et Rémus", "753 av. J.-C."]],
    ["La République", ["509 av. J.-C.", "consuls et Sénat"]],
    ["L'Empire", ["César, Alésia : 52 av. J.-C.", "Auguste : 27 av. J.-C."]],
    ["La Gaule romaine", ["romanisation", "routes, aqueducs, thermes", "latin"]]
  ],
  "hg-metropole": [
    ["Métropole", ["très grande ville", "habitants, emplois, services"]],
    ["Centre et périphérie", ["centre ancien", "banlieues", "étalement urbain"]],
    ["Se déplacer", ["transports en commun", "vélo, marche", "embouteillages, pollution"]],
    ["Ville durable", ["espaces verts", "moins de voitures"]]
  ],
  "en-presenter": [
    ["Saluer", ["Hello / Hi", "Good morning, afternoon, evening", "Goodbye"]],
    ["Se présenter", ["My name is… / I'm…", "I'm 11", "I live in…"]],
    ["Pays", ["France → French", "England → English", "toujours une majuscule"]],
    ["Nombres", ["one… ten", "eleven… twenty"]]
  ],
  "en-be-have": [
    ["To be", ["I am", "he, she, it is", "we, you, they are"]],
    ["Have got", ["I have got", "he, she, it has got"]],
    ["Négation", ["isn't, aren't", "haven't got"]],
    ["Décrire", ["adjectif avant le nom", "a big dog"]]
  ],
  "en-famille": [
    ["La famille", ["mother, father", "sister, brother", "aunt, uncle, cousin"]],
    ["Possessifs", ["my, your", "his (lui) / her (elle)", "our, their"]],
    ["Le 's", ["Manon's cat"]],
    ["Couleurs", ["red, blue, green", "yellow, black, white"]]
  ],
  "en-can": [
    ["Can", ["+ verbe sans « to »", "jamais de -s"]],
    ["Négation, question", ["can't", "Can you swim ?"]],
    ["Animaux", ["owl, swan, eagle", "penguin, parrot"]],
    ["Actions", ["run, jump, swim", "fly, sing, dance"]]
  ],
  "svt-classer": [
    ["L'espèce", ["individus semblables", "se reproduisent entre eux"]],
    ["Classer", ["caractères communs", "groupes emboîtés"]],
    ["Vertébrés", ["mammifères", "oiseaux", "reptiles, amphibiens, poissons"]],
    ["Invertébrés", ["insectes : 6 pattes", "arachnides : 8 pattes"]],
    ["Clé de détermination", ["questions oui / non"]]
  ],
  "svt-plantes": [
    ["Les besoins", ["eau", "lumière", "sels minéraux", "air (CO₂)"]],
    ["Fabriquer sa matière", ["producteur", "rejette du dioxygène"]],
    ["Les organes", ["racines", "tige", "feuilles", "fleurs"]],
    ["Germination", ["eau, air, chaleur", "pas besoin de lumière", "expérience témoin"]]
  ],
  "svt-chaines": [
    ["Chaîne alimentaire", ["flèche : est mangé par", "herbe → lapin → renard"]],
    ["Les rôles", ["producteur", "consommateur", "décomposeur"]],
    ["Les régimes", ["herbivore", "carnivore", "omnivore"]],
    ["Le réseau", ["équilibre fragile"]]
  ],
  "svt-naissance": [
    ["Ovipare", ["naît d'un œuf", "oiseaux, poissons"]],
    ["Vivipare", ["dans le ventre de la mère", "mammifères"]],
    ["Fécondation", ["cellule mâle + cellule femelle", "donne un œuf"]],
    ["Cycle de vie", ["naître, grandir, se reproduire", "chenille → papillon"]],
    ["Soins aux petits", ["nid, couver", "allaiter"]]
  ]
};
