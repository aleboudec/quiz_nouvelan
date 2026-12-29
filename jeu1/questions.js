// ====== QUESTIONS DU MYTHO-MÈTRE (JEU 1) ======
// 👉 Ajoute tes questions ICI uniquement ! Le format :
//    - question : le texte de la question
//    - affirmations : tableau de 4 phrases
//    - mytho : l'index (0, 1, 2 ou 3) de la réponse affichée en vert à la révélation
//    - explication : affichée sur l'écran public après révélation
export const QUESTIONS = [
  {
    question: "Au Nouvel An, qu'est-ce qu'on ne fait surtout pas ?",
    affirmations: [
      "En Espagne, on mange 12 raisins à minuit, un par coup de minuit.",
      "Au Danemark, on casse de la vaisselle contre les portes de ses amis.",
      "En Écosse, le premier janvier, on s'offre des brosses à dents.",
      "En Italie, on jette un vieux matelas par la fenêtre à minuit."
    ],
    mytho: 2,
    explication: "Les Écossais offrent plutôt... du charbon ! (le « first footing »)"
  },
  {
    question: "Quelle phrase sur Noël est fausse ?",
    affirmations: [
      "L'usage du sapin de Noël est attesté en Alsace au XVIe siècle.",
      "Les boules de Noël ont été fabriquées en verre soufflé.",
      "Le rouge du Père Noël a été inventé par Coca-Cola.",
      "« Douce nuit » a été composée en Autriche."
    ],
    mytho: 2,
    explication: "Le rouge existait déjà avant la pub Coca-Cola, qui l'a juste popularisé !"
  },
  {
    question: "Quelle affirmation est vraie sur Jack Nicholson ?",
    affirmations: [
      "Sa sœur était en fait sa mère, et sa « mère » sa grand-mère ! Drôle d'idée.",
      "Il lui manque un orteil à chaque pied, au moins c'est équilibré.",
      "Il est né aveugle mais a retrouvé la vue à 6 ans, dans les dents, Ray Charles !",
      "Son régime ne contient pas de poulet, car son animal de compagnie est une poule."
    ],
    mytho: 0,
    explication: "Sa mère était très jeune, la famille a donc menti au petit Jack. Il ne l'a appris qu'à 37 ans !"
  },
  {
    question: "Pourquoi certains films sont-ils signés Alan Smithee ?",
    affirmations: [
      "Dans les années 40, ce nom signalait un film financé par la pègre new-yorkaise.",
      "C'est un pseudonyme qui permet au réalisateur d'éviter de se taper la honte.",
      "Alan Smithee était une sommité des années 20, c'est un hommage à son art.",
      "Un chef op a un jour mal écrit le nom du réalisateur, et c'est devenu un running gag."
    ],
    mytho: 1,
    explication: "Un réalisateur en désaccord avec la production ou avec le résultat final pouvait utiliser ce pseudonyme."
  },
  {
    question: "Quel casting est celui du film « Inception » ?",
    affirmations: [
      "Mark Ruffalo, Ben Kingsley, Michelle Williams",
      "Elliot Page, Ken Watanabe, Cillian Murphy",
      "Marion Cotillard, Tom Hardy, Anne Hathaway",
      "Jessica Chastain, Matt Damon, Michael Caine"
    ],
    mytho: 1,
    explication: "A : Shutter Island, C : The Dark Knight Rises, D : Interstellar."
  },
  {
    question: "Que peut bien signifier le fameux mot « cuniculiculture » ?",
    affirmations: [
      "L'étude de l'écriture cunéiforme, cuneni !",
      "L'élevage des lapins, vraiment des petits coquins",
      "La collection de photos de derrières célèbres, c'est culotté",
      "L'art du cunnilingus, enseigné dès l'Antiquité"
    ],
    mytho: 1,
    explication: "C'est l'élevage des lapins. Rien de cochon, promis."
  },
  {
    question: "De quoi a peur une personne « hippopotomonstrosesquippédaliophobe » ?",
    affirmations: [
      "Des hippopotames en rut",
      "Des mots trop longs",
      "Des très gros sexes",
      "De se faire écraser pendant l'amour"
    ],
    mytho: 1,
    explication: "C'est la peur des mots trop longs. Le nom est un peu cruel."
  },
  {
    question: "Qu'est-ce qu'un « bijoutier au clair de lune » ?",
    affirmations: [
      "Un amant qui s'éclipse avant l'aube",
      "Un exhibitionniste nocturne",
      "Un voleur",
      "Un homme qui se baigne nu la nuit"
    ],
    mytho: 2,
    explication: "En argot ancien, c'est un voleur qui opère la nuit."
  },
  {
    question: "Comment certains harengs communiqueraient-ils entre eux ?",
    affirmations: [
      "En se frottant le ventre",
      "En pétant",
      "En s'embrassant",
      "En claquant des fesses"
    ],
    mytho: 1,
    explication: "Des chercheurs ont observé qu'ils émettent des bulles par l'anus, avec un son qui pourrait leur servir à communiquer."
  },
  {
    question: "Que plantent certains escargots dans leur partenaire pendant la parade amoureuse ?",
    affirmations: [
      "Un petit caillou",
      "Un bout de salade",
      "Un dard",
      "Leur coquille"
    ],
    mytho: 2,
    explication: "On l'appelle le « dard d'amour ». Cupidon n'a qu'à bien se tenir."
  },
  {
    question: "Qu'est-ce que l'« omphaloskepsie » ?",
    affirmations: [
      "La passion des grosses poitrines",
      "L'art de faire l'amour debout",
      "La peur de perdre son slip",
      "La contemplation de son nombril"
    ],
    mytho: 3,
    explication: "Du grec « omphalos », le nombril. Certains la pratiquent à plein temps."
  },
  {
    question: "Que signifie « billevesée » ?",
    affirmations: [
      "Une petite fessée",
      "Une parole vide, une sottise",
      "Une bourse à testicules en cuir",
      "Un baiser volé"
    ],
    mytho: 1,
    explication: "Malgré les apparences, rien à voir avec les bijoux de famille."
  },
  {
    question: "Que signifie « callipyge » ?",
    affirmations: [
      "Qui a de belles fesses",
      "Qui a une belle écriture",
      "Qui embrasse avec la langue",
      "Qui dort tout nu"
    ],
    mytho: 0,
    explication: "Du grec « beau » et « fesse ». Un compliment à placer avec prudence."
  },
  {
    question: "Au Québec, que désignent familièrement les « foufounes » ?",
    affirmations: [
      "Les fesses",
      "Les chaussons",
      "Les couettes d'une petite fille",
      "Les boulettes de pâte frite"
    ],
    mytho: 0,
    explication: "Au Québec, on peut tomber sur les foufounes sans que personne ne rougisse."
  },
  {
    question: "Quel était le talent de Joseph Pujol, vedette du Moulin-Rouge ?",
    affirmations: [
      "Jongler avec des soutiens-gorge",
      "Péter en musique",
      "Danser le cancan tout nu",
      "Imiter les cris de l'amour"
    ],
    mytho: 1,
    explication: "Surnommé « le Pétomane », il remplissait les salles. Un artiste à vent."
  },
  {
    question: "Que signifie « lutiner » quelqu'un ?",
    affirmations: [
      "Le déguiser en lutin",
      "Le taquiner de caresses galantes",
      "Lui voler ses chaussettes",
      "Le faire travailler à Noël"
    ],
    mytho: 1,
    explication: "Un verbe coquin qui sonne très innocent en cette période de fêtes."
  },
  {
  question: "Quel casting est celui du film « Pulp Fiction » ?",
  affirmations: [
    "Uma Thurman, Samuel L. Jackson, Robert De Niro",
    "Harvey Keitel, Tim Roth, Michael Madsen",
    "John Travolta, Uma Thurman, Bruce Willis",
    "Uma Thurman, Lucy Liu, David Carradine"
  ],
  mytho: 2,
  explication: "A : Jackie Brown, B : Reservoir Dogs, D : Kill Bill."
  },
  {
  question: "Comment s'appelle un village bien réel de Haute-Vienne ?",
  affirmations: [
    "La Fesse",
    "La Mort-aux-Juments",
    "Saint-Slip",
    "La Trique"
  ],
  mytho: 3,
  explication: "La Trique est un lieu-dit de Haute-Vienne. Ses habitants ont sûrement entendu toutes les blagues."
},
{
  question: "Qu'a déclaré l'Australie en 1932 à des oiseaux ?",
  affirmations: [
    "La guerre aux émeus",
    "La paix aux pingouins",
    "Le mariage aux kookaburras",
    "Un impôt sur les perroquets"
  ],
  mytho: 0,
  explication: "La « guerre des émeus »... et ce sont les émeus qui ont gagné."
},
{
  question: "Combien de temps a duré la guerre entre le Royaume-Uni et Zanzibar en 1896 ?",
  affirmations: [
    "Trois ans",
    "Six mois",
    "Onze jours",
    "Moins d'une heure"
  ],
  mytho: 3,
  explication: "Environ 40 minutes. Plus court qu'un repas de Noël."
}
];
