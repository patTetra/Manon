/* Français — 6e */
(window.MATIERES = window.MATIERES || []).push({
  id: "francais", nom: "Français", court: "Français", couleur: "#C24A33", icone: "francais",
  natacha: "En français, la clé c'est d'observer les mots, {prenom}. On va jouer aux détectives de la langue !",
  chapitres: [
    {
      id: "fr-natures", titre: "Les natures de mots", resume: "Nom, déterminant, adjectif, verbe, pronom, adverbe…",
      intro: "Chaque mot a une « nature », comme chaque oiseau a son espèce. Apprenons à les reconnaître, {prenom} !",
      fiche: [
        { t: "Le nom et le déterminant", p: [
            "Le <b>nom</b> désigne une personne, un animal, une chose ou une idée : <i>un chat, la joie</i>. Un <b>nom propre</b> prend une majuscule : <i>Manon, Brest</i>.",
            "Le <b>déterminant</b> se place devant le nom : <i>le, la, les, un, une, des, mon, ton, son, ce, cette…</i>"
          ], ex: "<b>Mon</b> frère mange <b>une</b> pomme : « mon » et « une » sont des déterminants ; « frère » et « pomme » sont des noms." },
        { t: "L'adjectif qualificatif", p: [
            "L'<b>adjectif</b> donne une précision sur le nom. Il s'accorde en genre et en nombre avec lui.",
            "On peut le supprimer sans casser la phrase."
          ], ex: "une <b>petite</b> fille <b>curieuse</b> ; des chats <b>noirs</b>." },
        { t: "Le verbe", p: [
            "Le <b>verbe</b> exprime une action ou un état.",
            "Il se <b>conjugue</b> : il change selon la personne et le temps. À l'infinitif, il se termine par -er, -ir, -re, -oir…"
          ], ex: "je <b>chante</b>, nous <b>chantions</b>, ils <b>chanteront</b> : verbe chanter.",
          astuce: "Pour savoir si un mot est un verbe, essaie de changer le temps : « hier… », « demain… »." },
        { t: "Pronom, adverbe et mots invariables", p: [
            "Le <b>pronom</b> remplace un nom : <i>il, elle, nous, le, la, lui…</i>",
            "L'<b>adverbe</b> précise un verbe ou un adjectif et ne change jamais : <i>vite, très, souvent, aujourd'hui</i>.",
            "Les <b>conjonctions de coordination</b> : <b>mais, ou, et, donc, or, ni, car</b>."
          ], astuce: "Pour retenir les conjonctions : « Mais où est donc Ornicar ? »" }
      ],
      retenir: [
        ["À quoi sert un déterminant ?", "Il se place devant un nom et donne son genre et son nombre."],
        ["Quelle est la nature de « rapidement » ?", "Un adverbe (un mot invariable)."],
        ["Comment reconnaître un verbe ?", "Il se conjugue : on peut changer la personne et le temps."],
        ["Cite les 7 conjonctions de coordination.", "Mais, ou, et, donc, or, ni, car."]
      ],
      questions: [
        { t: "qcm", q: "Quelle est la nature du mot « petite » dans « la petite souris » ?", c: ["nom", "adjectif qualificatif", "verbe", "déterminant"], a: 1, e: "« petite » précise le nom « souris » : c'est un adjectif qualificatif." },
        { t: "qcm", q: "Dans « Mon frère mange une pomme », quel mot est un déterminant ?", c: ["frère", "mange", "Mon", "pomme"], a: 2, e: "« Mon » se place devant le nom « frère »." },
        { t: "vf", q: "Le mot « souvent » est un adverbe : il est invariable.", a: true, e: "Un adverbe ne s'accorde jamais." },
        { t: "saisie", q: "Quelle est la nature du mot « Brest » ? (deux mots)", a: ["nom propre"], e: "Brest est le nom d'une ville : un nom propre (avec une majuscule)." },
        { t: "assoc", q: "Associe chaque mot à sa nature.", p: [["chanter", "verbe"], ["joyeux", "adjectif qualificatif"], ["très", "adverbe"], ["elle", "pronom"]], e: "Chanter est à l'infinitif ; « elle » remplace un nom." },
        { t: "qcm", q: "Quelle est la nature de « elle » dans « Léa est partie, elle a pris son vélo » ?", c: ["déterminant", "pronom", "adjectif", "adverbe"], a: 1, e: "« elle » remplace « Léa » : c'est un pronom." },
        { t: "saisie", q: "Écris l'infinitif du verbe dans « nous finissons ».", a: ["finir"], e: "nous finissons → verbe finir." },
        { t: "qcm", q: "Lequel de ces mots est invariable ?", c: ["maison", "gentille", "chantent", "aujourd'hui"], a: 3, e: "« aujourd'hui » est un adverbe : il ne change jamais." }
      ]
    },
    {
      id: "fr-phrase", titre: "La phrase : sujet, verbe, compléments", resume: "Types de phrases, sujet, COD, compléments circonstanciels.",
      intro: "Une phrase, c'est comme un petit orchestre : chaque mot a sa place. Apprenons qui joue quoi, {prenom} !",
      fiche: [
        { t: "La phrase et ses types", p: [
            "Une phrase commence par une <b>majuscule</b> et se termine par un point (. ! ? …).",
            "<b>Déclarative</b> : elle raconte (<i>Il fait beau.</i>). <b>Interrogative</b> : elle pose une question (<i>Quelle heure est-il ?</i>).",
            "<b>Injonctive</b> : elle donne un ordre ou un conseil (<i>Ferme la porte !</i>). <b>Exclamative</b> : elle exprime une émotion (<i>Comme c'est beau !</i>)."
          ] },
        { t: "Le sujet et le verbe", p: [
            "Le <b>verbe conjugué</b> est le noyau de la phrase.",
            "Pour trouver le <b>sujet</b>, on pose « Qui est-ce qui ? » ou « Qu'est-ce qui ? » devant le verbe.",
            "Le verbe s'accorde avec son sujet."
          ], ex: "Les oiseaux chantent le matin. Qui est-ce qui chante ? <b>Les oiseaux</b> (sujet)." },
        { t: "Les compléments", p: [
            "Le <b>COD</b> (complément d'objet direct) répond à « quoi ? » ou « qui ? » après le verbe, <b>sans préposition</b>.",
            "Les <b>compléments circonstanciels</b> donnent le lieu, le temps ou la manière. On peut les déplacer ou les supprimer."
          ], ex: "<b>Demain</b>, Léa lit <b>un livre</b> <b>dans le jardin</b>. « un livre » = COD ; « Demain » (temps) et « dans le jardin » (lieu) = compléments circonstanciels." },
        { t: "Phrase simple, phrase complexe", p: [
            "Une phrase contient autant de <b>propositions</b> que de verbes conjugués.",
            "Un seul verbe conjugué : phrase <b>simple</b>. Plusieurs : phrase <b>complexe</b>."
          ], ex: "Elle chante (simple). Elle chante et je danse (complexe : 2 verbes)." }
      ],
      retenir: [
        ["Comment trouver le sujet ?", "On pose « Qui est-ce qui ? » ou « Qu'est-ce qui ? » devant le verbe."],
        ["Quel signe termine une phrase interrogative ?", "Le point d'interrogation (?)."],
        ["Comment reconnaître un COD ?", "Il répond à « quoi ? » ou « qui ? » après le verbe, sans préposition."],
        ["Une phrase complexe contient…", "Plusieurs verbes conjugués."]
      ],
      questions: [
        { t: "qcm", q: "« Ferme la porte ! » est une phrase…", c: ["déclarative", "interrogative", "injonctive", "négative"], a: 2, e: "Elle donne un ordre : phrase injonctive." },
        { t: "saisie", q: "Quel est le sujet dans « Les enfants jouent dans la cour » ?", a: ["les enfants"], e: "Qui est-ce qui joue ? Les enfants." },
        { t: "qcm", q: "Dans « Léa lit un livre », quel est le COD ?", c: ["Léa", "lit", "un livre", "Léa lit"], a: 2, e: "Léa lit quoi ? Un livre." },
        { t: "vf", q: "« Elle chante et je danse » est une phrase complexe.", a: true, e: "Il y a deux verbes conjugués : chante et danse." },
        { t: "ordre", q: "Remets les mots dans l'ordre pour former une phrase.", o: ["Les", "oiseaux", "chantent", "dès", "le", "matin."], e: "Les oiseaux chantent dès le matin." },
        { t: "saisie", q: "Combien de verbes conjugués y a-t-il dans « Il pleut et nous restons à la maison » ?", a: ["2", "deux"], e: "pleut et restons : deux verbes conjugués." },
        { t: "assoc", q: "Associe chaque phrase à son type.", p: [["Il fait beau.", "déclarative"], ["Viens ici !", "injonctive"], ["Quelle heure est-il ?", "interrogative"], ["Comme ce paysage est beau !", "exclamative"]], e: "Déclarative : on raconte. Injonctive : on ordonne. Interrogative : on questionne. Exclamative : on s'exclame." },
        { t: "qcm", q: "Dans « Demain, nous partons en vacances », « Demain » est un complément…", c: ["d'objet direct", "circonstanciel de temps", "circonstanciel de lieu", "du nom"], a: 1, e: "« Demain » dit quand : c'est un complément circonstanciel de temps." }
      ]
    },
    {
      id: "fr-conjugaison", titre: "Conjugaison : présent, imparfait, futur", resume: "Les 3 groupes et les terminaisons des temps simples.",
      intro: "La conjugaison, c'est de la mécanique : une fois les terminaisons apprises, tout s'enchaîne. On s'y met, {prenom} !",
      fiche: [
        { t: "Les trois groupes de verbes", p: [
            "<b>1er groupe</b> : l'infinitif se termine par <b>-er</b> (chanter), sauf <i>aller</i>.",
            "<b>2e groupe</b> : l'infinitif se termine par <b>-ir</b> et le verbe fait <i>-issons</i> avec « nous » (finir → nous finissons).",
            "<b>3e groupe</b> : tous les autres (aller, prendre, venir, faire, dire…). <b>Être</b> et <b>avoir</b> sont à part."
          ] },
        { t: "Le présent", p: [
            "1er groupe : je chant<b>e</b>, tu chant<b>es</b>, il chant<b>e</b>, nous chant<b>ons</b>, vous chant<b>ez</b>, ils chant<b>ent</b>.",
            "2e groupe : je fini<b>s</b>, tu fini<b>s</b>, il fini<b>t</b>, nous finiss<b>ons</b>, vous finiss<b>ez</b>, ils finiss<b>ent</b>.",
            "<b>Être</b> : je suis, tu es, il est, nous sommes, vous êtes, ils sont.",
            "<b>Avoir</b> : j'ai, tu as, il a, nous avons, vous avez, ils ont."
          ] },
        { t: "L'imparfait", p: [
            "On part de « nous » au présent, on enlève -ons et on ajoute : <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.",
            "Il sert à décrire dans le passé ou à parler d'habitudes."
          ], ex: "nous chantons → je chant<b>ais</b>, nous chant<b>ions</b>. « Quand j'étais petite, je jouais dehors. »" },
        { t: "Le futur simple", p: [
            "On part de l'infinitif et on ajoute : <b>-ai, -as, -a, -ons, -ez, -ont</b>.",
            "Verbes à retenir : être → je <b>serai</b> ; avoir → j'<b>aurai</b> ; aller → j'<b>irai</b> ; faire → je <b>ferai</b>."
          ], ex: "chanter → je chanter<b>ai</b> ; finir → tu finir<b>as</b>." }
      ],
      retenir: [
        ["Comment reconnaître un verbe du 1er groupe ?", "Son infinitif se termine par -er (sauf aller)."],
        ["Quelles sont les terminaisons de l'imparfait ?", "-ais, -ais, -ait, -ions, -iez, -aient."],
        ["Futur du verbe être avec « je » ?", "Je serai."],
        ["Présent du verbe avoir avec « nous » ?", "Nous avons."]
      ],
      questions: [
        { t: "qcm", q: "À quel groupe appartient le verbe « finir » ?", c: ["1er groupe", "2e groupe", "3e groupe", "Aucun"], a: 1, e: "Infinitif en -ir et « nous finissons » : 2e groupe." },
        { t: "saisie", q: "Conjugue « chanter » au présent : ils …", a: ["chantent"], e: "1er groupe : ils chantent (terminaison -ent)." },
        { t: "saisie", q: "Conjugue « être » au présent : nous …", a: ["sommes"], e: "Je suis, tu es, il est, nous sommes." },
        { t: "qcm", q: "« Quand j'étais petite, je jouais dans le jardin. » Quel temps est utilisé ?", c: ["présent", "imparfait", "futur", "passé composé"], a: 1, e: "étais et jouais : terminaisons de l'imparfait." },
        { t: "saisie", q: "Conjugue « jouer » à l'imparfait : tu …", a: ["jouais"], e: "nous jouons → jou- + ais : tu jouais." },
        { t: "saisie", q: "Conjugue « aller » au futur : demain, j'… (écris seulement le verbe)", a: ["irai"], e: "Futur irrégulier : j'irai." },
        { t: "assoc", q: "Associe chaque verbe conjugué à son temps.", p: [["Je finis", "présent"], ["Nous chanterons", "futur"], ["Il mangeait", "imparfait"]], e: "-rons : futur. -ait : imparfait. -is : présent." },
        { t: "vf", q: "Le verbe « aller » appartient au 1er groupe.", a: false, e: "« Aller » est une exception : il appartient au 3e groupe." }
      ]
    },
    {
      id: "fr-orthographe", titre: "Orthographe : les homophones et les accords", resume: "a/à, et/est, on/ont, son/sont, ces/ses et les accords.",
      intro: "Les homophones se prononcent pareil mais s'écrivent différemment. On va apprendre les astuces de Natasha pour ne plus se tromper !",
      fiche: [
        { t: "a / à", p: [
            "<b>a</b> (sans accent) est le verbe <b>avoir</b> : on peut le remplacer par <i>avait</i>.",
            "<b>à</b> (avec accent) est une préposition : on ne peut pas le remplacer par avait."
          ], ex: "Il <b>a</b> faim (il avait faim). Il va <b>à</b> Brest.",
          astuce: "Le test : remplace par « avait ». Si ça marche, pas d'accent !" },
        { t: "et / est", p: [
            "<b>est</b> est le verbe <b>être</b> : on peut le remplacer par <i>était</i>.",
            "<b>et</b> relie deux mots ou deux groupes : on peut dire « et puis »."
          ], ex: "Il <b>est</b> content (il était content). Léa <b>et</b> Tom jouent." },
        { t: "on / ont, son / sont", p: [
            "<b>ont</b> = verbe avoir (<i>avaient</i>). <b>on</b> = pronom (<i>il, elle</i>).",
            "<b>sont</b> = verbe être (<i>étaient</i>). <b>son</b> = déterminant (<i>mon, ton</i>)."
          ], ex: "Ils <b>ont</b> faim. <b>On</b> joue. Ils <b>sont</b> là. <b>Son</b> sac est neuf." },
        { t: "ces / ses, c'est / s'est", p: [
            "<b>ses</b> = « à lui, à elle » (on peut dire <i>mes</i>). <b>ces</b> = on les montre (on peut dire <i>ceux-là</i>).",
            "<b>c'est</b> = cela est. <b>s'est</b> = se + est, dans un verbe pronominal (<i>il s'est lavé</i>)."
          ], ex: "Camille range <b>ses</b> affaires. Regarde <b>ces</b> oiseaux !" },
        { t: "Les accords", p: [
            "Le <b>verbe</b> s'accorde avec son <b>sujet</b> : <i>Les enfants jouent.</i>",
            "Dans le groupe nominal, le <b>déterminant</b> et l'<b>adjectif</b> s'accordent avec le nom : <i>des petites fleurs rouges</i>."
          ], astuce: "Cherche toujours le sujet : c'est lui qui commande la terminaison du verbe." }
      ],
      retenir: [
        ["Comment distinguer « a » et « à » ?", "On remplace par « avait » : si ça marche, c'est le verbe avoir (a)."],
        ["Comment distinguer « et » et « est » ?", "On remplace par « était » : si ça marche, on écrit « est »."],
        ["Astuce pour « ses » et « ces » ?", "Ses : on peut dire « mes ». Ces : on peut dire « ceux-là »."],
        ["Le verbe s'accorde avec…", "Son sujet."]
      ],
      questions: [
        { t: "qcm", q: "Complète : « Mon frère ___ faim. »", c: ["a", "à"], a: 0, e: "On peut dire « avait faim » : c'est le verbe avoir, donc « a »." },
        { t: "qcm", q: "Complète : « Nous allons ___ la piscine. »", c: ["a", "à"], a: 1, e: "On ne peut pas dire « avait » : c'est la préposition « à »." },
        { t: "qcm", q: "Complète : « Les élèves ___ partis. »", c: ["sont", "son"], a: 0, e: "On peut dire « étaient partis » : c'est le verbe être, donc « sont »." },
        { t: "qcm", q: "Complète : « Léa a perdu ___ cartable. »", c: ["son", "sont"], a: 0, e: "On peut dire « mon cartable » : c'est un déterminant, donc « son »." },
        { t: "saisie", q: "Complète : « Les oiseaux ___ construit un nid. » (on ou ont ?)", a: ["ont"], e: "On peut dire « avaient construit » : verbe avoir, donc « ont »." },
        { t: "vf", q: "Dans « Léa et Tom sont contents », « sont » s'écrit ainsi car on peut dire « étaient ».", a: true, e: "Léa et Tom étaient contents : verbe être, donc « sont »." },
        { t: "saisie", q: "Accorde ce groupe nominal : « des fleur… rouge… » (écris-le en entier).", a: ["des fleurs rouges"], e: "Le nom et l'adjectif s'accordent au pluriel : des fleurs rouges." },
        { t: "qcm", q: "Complète : « Camille range ___ affaires » (les affaires de Camille).", c: ["ses", "ces"], a: 0, e: "On peut dire « mes affaires » : c'est « ses »." }
      ]
    }
  ]
});
