/* Anglais — 6e */
(window.MATIERES = window.MATIERES || []).push({
  id: "anglais", nom: "Anglais", court: "Anglais", couleur: "#6A4BC4", icone: "anglais",
  natacha: "Let's go, {prenom} ! En anglais, on répète à voix haute : c'est comme ça que les mots restent dans la tête.",
  chapitres: [
    {
      id: "en-presenter", titre: "Se présenter", resume: "Saluer, dire son nom, son âge, son pays ; nombres jusqu'à 20.",
      intro: "Hello {prenom} ! Aujourd'hui, on apprend à se présenter en anglais. Dis les phrases à voix haute, c'est le secret !",
      fiche: [
        { t: "Dire bonjour et au revoir", p: [
            "<b>Hello</b> / <b>Hi</b> : bonjour, salut. <b>Good morning</b> : bonjour (le matin).",
            "<b>Good afternoon</b> : bonjour (l'après-midi). <b>Good evening</b> : bonsoir.",
            "<b>Goodbye</b> / <b>Bye</b> : au revoir. <b>Please</b> : s'il te plaît. <b>Thank you</b> : merci. <b>Nice to meet you</b> : enchanté(e)."
          ], astuce: "<b>Good night</b> se dit seulement pour souhaiter « bonne nuit » avant d'aller dormir." },
        { t: "Se présenter", p: [
            "<b>My name is</b> Manon. ou <b>I'm</b> Manon. (Je m'appelle Manon.)",
            "<b>I'm 11</b> (years old). (J'ai 11 ans.) En anglais, on dit « je suis 11 ans ».",
            "<b>I live in</b> France. (J'habite en France.) <b>I'm from</b> Brittany. (Je viens de Bretagne.)",
            "Questions : <b>What's your name ?</b> <b>How old are you ?</b> <b>Where do you live ?</b> <b>How are you ?</b>"
          ] },
        { t: "Pays et nationalités", p: [
            "France → <b>French</b> &nbsp; ; &nbsp; England → <b>English</b> &nbsp; ; &nbsp; Spain → <b>Spanish</b>",
            "Italy → <b>Italian</b> &nbsp; ; &nbsp; Germany → <b>German</b> &nbsp; ; &nbsp; the USA → <b>American</b>"
          ], astuce: "En anglais, les pays et les nationalités s'écrivent <b>toujours avec une majuscule</b> : French, English…" },
        { t: "Les nombres de 1 à 20", p: [
            "1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten.",
            "11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen, 16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty."
          ] }
      ],
      retenir: [
        ["Comment dit-on « Je m'appelle… » ?", "My name is… / I'm…"],
        ["Comment dit-on « J'ai 11 ans » ?", "I'm 11 (years old)."],
        ["Comment dit-on « Bonjour » le matin ?", "Good morning."],
        ["Comment écrit-on 14 en anglais ?", "Fourteen."]
      ],
      questions: [
        { t: "qcm", q: "Comment dit-on « Bonjour » le matin ?", c: ["Good night", "Good morning", "Goodbye", "Good evening"], a: 1, e: "Good morning : le matin. Good evening : le soir." },
        { t: "qcm", q: "Comment dit-on « Je m'appelle Léa » ?", c: ["I'm Léa years old.", "My name is Léa.", "I live Léa.", "Hello Léa is."], a: 1, e: "My name is… ou I'm…" },
        { t: "saisie", q: "Traduis en anglais : « J'ai 11 ans » (commence par I'm ou I am)", a: ["I'm 11", "I am 11", "I'm 11 years old", "I am 11 years old", "I'm eleven", "I am eleven", "I'm eleven years old", "I am eleven years old"], e: "On dit « I'm 11 (years old) »." },
        { t: "assoc", q: "Associe chaque pays à sa nationalité.", p: [["France", "French"], ["England", "English"], ["Spain", "Spanish"], ["Italy", "Italian"]], e: "N'oublie pas la majuscule en anglais." },
        { t: "qcm", q: "Complète : « ___ are you ? — I'm fine, thank you. »", c: ["Who", "How", "What", "Where"], a: 1, e: "How are you ? = Comment vas-tu ?" },
        { t: "saisie", q: "Écris le nombre 14 en anglais.", a: ["fourteen"], e: "14 = fourteen." },
        { t: "vf", q: "En anglais, on écrit « french » avec une minuscule.", a: false, e: "Les nationalités prennent une majuscule : French." },
        { t: "ordre", q: "Remets les mots dans l'ordre pour former une phrase.", o: ["Nice", "to", "meet", "you."], e: "Nice to meet you. = Enchanté(e)." }
      ]
    },
    {
      id: "en-be-have", titre: "To be et have got", resume: "Les verbes « être » et « avoir » au présent, en phrases simples.",
      intro: "Les deux verbes les plus utiles en anglais : être et avoir. Avec eux, tu peux déjà dire plein de choses, {prenom} !",
      fiche: [
        { t: "Le verbe être : to be", p: [
            "<b>I am</b> (I'm), <b>you are</b> (you're), <b>he / she / it is</b> (he's…), <b>we are</b>, <b>you are</b>, <b>they are</b>.",
            "Négation : <b>I'm not</b>, <b>he isn't</b>, <b>they aren't</b>.",
            "Question : on inverse. <b>Are you</b> ready ? <b>Is she</b> French ?"
          ], ex: "She <b>is</b> my sister. They <b>are</b> in the garden." },
        { t: "Le verbe avoir : have got", p: [
            "<b>I have got</b> (I've got), <b>you have got</b>, <b>he / she / it has got</b>, <b>we have got</b>, <b>they have got</b>.",
            "Négation : <b>I haven't got</b>, <b>she hasn't got</b>.",
            "Question : <b>Have you got</b> a dog ? — Yes, I <b>have</b>. / No, I <b>haven't</b>."
          ], astuce: "Avec he, she, it : <b>has</b>, pas have !" },
        { t: "Décrire", p: [
            "L'adjectif se place <b>avant le nom</b> et ne prend jamais de -s : <b>a big dog</b>, <b>two red apples</b>.",
            "On décrit avec to be : <i>I'm tall</i>. Et avec have got : <i>She has got brown eyes</i>."
          ] }
      ],
      retenir: [
        ["Conjugue to be avec « she ».", "She is."],
        ["Conjugue have got avec « he ».", "He has got."],
        ["Où met-on l'adjectif en anglais ?", "Avant le nom : a big dog."],
        ["Comment dit-on « Elle n'est pas française » ?", "She isn't French."]
      ],
      questions: [
        { t: "qcm", q: "She ___ my sister.", c: ["am", "is", "are", "be"], a: 1, e: "Avec she : is." },
        { t: "qcm", q: "We ___ in the classroom.", c: ["is", "am", "are", "has"], a: 2, e: "Avec we : are." },
        { t: "saisie", q: "Complète avec have ou has : « I ___ got a cat. »", a: ["have"], e: "Avec I : have got." },
        { t: "saisie", q: "Complète avec have ou has : « He ___ got a blue bike. »", a: ["has"], e: "Avec he : has got." },
        { t: "vf", q: "« They is happy » est une phrase correcte.", a: false, e: "On dit : They are happy." },
        { t: "qcm", q: "Comment dit-on « Elle n'est pas française » ?", c: ["She isn't French.", "She not French.", "She doesn't French.", "She haven't French."], a: 0, e: "Négation de to be : isn't." },
        { t: "assoc", q: "Associe chaque pronom à la bonne forme.", p: [["I", "am"], ["he", "is"], ["we", "are"], ["she", "has got"]], e: "I am, he is, we are. Et she has got." },
        { t: "ordre", q: "Remets les mots dans l'ordre : « J'ai un grand chien ».", o: ["I", "have got", "a", "big", "dog."], e: "L'adjectif big se place avant le nom dog." }
      ]
    },
    {
      id: "en-famille", titre: "La famille, les possessifs et les couleurs", resume: "Family, my / his / her…, le « 's » et les couleurs.",
      intro: "Parlons famille ! Qui est ta mère, ton frère, ta tante ? En anglais, c'est tout simple, {prenom}.",
      fiche: [
        { t: "La famille", p: [
            "<b>mother</b> (mum) : mère. <b>father</b> (dad) : père. <b>sister</b> : sœur. <b>brother</b> : frère.",
            "<b>grandmother</b> (grandma), <b>grandfather</b> (grandpa). <b>aunt</b> : tante. <b>uncle</b> : oncle. <b>cousin</b> : cousin(e).",
            "<b>parents</b> : les parents. <b>grandparents</b> : les grands-parents."
          ] },
        { t: "Les adjectifs possessifs", p: [
            "<b>my</b> (mon, ma, mes), <b>your</b> (ton…), <b>his</b> (son, à lui), <b>her</b> (son, à elle), <b>its</b>, <b>our</b> (notre), <b>your</b> (votre), <b>their</b> (leur).",
            "Il s'accorde avec le <b>possesseur</b> (celui qui possède), pas avec l'objet !"
          ], ex: "Tom parle de sa sœur : <b>his</b> sister. Léa parle de son frère : <b>her</b> brother.",
          astuce: "En français, « son » ne dit pas si c'est à lui ou à elle. En anglais, si : his ou her !" },
        { t: "Le « 's » de possession", p: [
            "Pour dire « le … de … », on ajoute <b>'s</b> au possesseur : <b>Manon's cat</b> = le chat de Manon.",
            "Ce <b>'s</b> n'est pas le verbe is ! On le trouve après un nom de personne ou d'animal."
          ] },
        { t: "Les couleurs", p: [
            "<b>red</b> (rouge), <b>blue</b> (bleu), <b>green</b> (vert), <b>yellow</b> (jaune), <b>black</b> (noir), <b>white</b> (blanc).",
            "<b>pink</b> (rose), <b>orange</b>, <b>purple</b> (violet), <b>grey</b> (gris), <b>brown</b> (marron)."
          ] }
      ],
      retenir: [
        ["Comment dit-on « ma grand-mère » ?", "My grandmother."],
        ["Comment dit-on « le chat de Manon » ?", "Manon's cat."],
        ["Avec quoi s'accorde « his » / « her » ?", "Avec le possesseur : his pour un garçon, her pour une fille."],
        ["Comment dit-on « vert » en anglais ?", "Green."]
      ],
      questions: [
        { t: "qcm", q: "Comment dit-on « ma grand-mère » ?", c: ["my grandmother", "my grandfather", "my aunt", "my mother"], a: 0, e: "Grandmother = grand-mère." },
        { t: "qcm", q: "Tom parle de sa sœur à lui : « This is ___ sister. »", c: ["her", "his", "my", "their"], a: 1, e: "Le possesseur est Tom (un garçon) : his." },
        { t: "qcm", q: "Léa parle de son frère à elle : « This is ___ brother. »", c: ["his", "her", "its", "your"], a: 1, e: "Le possesseur est Léa (une fille) : her." },
        { t: "saisie", q: "Traduis : « le chat de Manon »", a: ["Manon's cat"], e: "Possesseur + 's + nom : Manon's cat." },
        { t: "assoc", q: "Associe chaque mot anglais à sa traduction.", p: [["father", "père"], ["sister", "sœur"], ["uncle", "oncle"], ["aunt", "tante"]], e: "Father, sister, uncle, aunt." },
        { t: "vf", q: "En anglais, « his » et « her » s'accordent avec le possesseur.", a: true, e: "Garçon : his ; fille : her." },
        { t: "saisie", q: "Que veut dire « green » en français ? (un mot)", a: ["vert"], e: "Green = vert." },
        { t: "qcm", q: "Comment dit-on « nos parents » ?", c: ["our parents", "their parents", "your parents", "my parents"], a: 0, e: "Our = notre / nos." }
      ]
    },
    {
      id: "en-can", titre: "Can et les animaux", resume: "Dire ce qu'on sait faire, et le vocabulaire des animaux et des oiseaux.",
      intro: "Les oiseaux savent voler, les poissons savent nager… Et toi, {prenom} ? Apprenons à dire ce qu'on sait faire !",
      fiche: [
        { t: "Can : savoir, pouvoir", p: [
            "<b>can</b> + verbe sans « to » : <b>I can swim</b> (je sais nager).",
            "Can ne change jamais : <b>he can</b>, <b>she can</b> (jamais « cans »)."
          ], ex: "Birds <b>can</b> fly. My brother <b>can</b> run fast." },
        { t: "Négation et question", p: [
            "Négation : <b>cannot</b> ou <b>can't</b> : Penguins <b>can't</b> fly.",
            "Question : on met can en premier. <b>Can you</b> swim ? — Yes, I <b>can</b>. / No, I <b>can't</b>."
          ] },
        { t: "Les animaux et les oiseaux", p: [
            "<b>dog</b> (chien), <b>cat</b> (chat), <b>horse</b> (cheval), <b>rabbit</b> (lapin), <b>cow</b> (vache), <b>duck</b> (canard).",
            "Les oiseaux : <b>owl</b> (chouette, hibou), <b>swan</b> (cygne), <b>eagle</b> (aigle), <b>penguin</b> (manchot), <b>parrot</b> (perroquet), <b>sparrow</b> (moineau), <b>robin</b> (rouge-gorge)."
          ] },
        { t: "Les verbes d'action", p: [
            "<b>run</b> (courir), <b>jump</b> (sauter), <b>swim</b> (nager), <b>fly</b> (voler), <b>climb</b> (grimper).",
            "<b>sing</b> (chanter), <b>dance</b> (danser), <b>read</b> (lire), <b>draw</b> (dessiner)."
          ] }
      ],
      retenir: [
        ["Comment dit-on « Je sais nager » ?", "I can swim."],
        ["Comment dit-on « Les manchots ne savent pas voler » ?", "Penguins can't fly."],
        ["Comment dit-on « un aigle » ?", "An eagle."],
        ["Peut-on dire « she cans » ?", "Non : can ne prend jamais de -s."]
      ],
      questions: [
        { t: "qcm", q: "Penguins ___ fly.", c: ["can", "can't", "cans", "don't can"], a: 1, e: "Les manchots ne volent pas : can't." },
        { t: "qcm", q: "Comment dit-on « une chouette » en anglais ?", c: ["an owl", "a swan", "a parrot", "an eagle"], a: 0, e: "Owl = chouette ou hibou." },
        { t: "saisie", q: "Comment dit-on « un aigle » en anglais ?", a: ["eagle", "an eagle"], e: "An eagle." },
        { t: "vf", q: "On peut écrire « She cans swim ».", a: false, e: "Can ne prend pas de -s : She can swim." },
        { t: "assoc", q: "Associe chaque oiseau à sa traduction.", p: [["swan", "cygne"], ["parrot", "perroquet"], ["penguin", "manchot"], ["sparrow", "moineau"]], e: "Swan, parrot, penguin, sparrow." },
        { t: "ordre", q: "Remets les mots dans l'ordre pour former une phrase.", o: ["Birds", "can", "fly", "very", "high."], e: "Birds can fly very high." },
        { t: "qcm", q: "« Can you sing ? » — « No, ___ »", c: ["I can't.", "I don't.", "I am not.", "I haven't."], a: 0, e: "Réponse courte avec can : No, I can't." },
        { t: "saisie", q: "Traduis : « Je sais nager »", a: ["I can swim"], e: "I can swim." }
      ]
    }
  ]
});
