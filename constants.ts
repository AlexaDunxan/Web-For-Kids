import { TimelineEvent, PageInfo, DomainGameRound, SafetyGameRound, ExtraVideo } from './types';

export const PAGES: PageInfo[] = [
  { path: '/', title: 'Accueil', color: 'bg-red-200', borderColor: 'border-red-300' },
  { path: '/chapitre1', title: 'Chapitre 1: La Création', color: 'bg-orange-200', borderColor: 'border-orange-300' },
  { path: '/chapitre2', title: 'Chapitre 2: Les URLs', color: 'bg-yellow-200', borderColor: 'border-yellow-300' },
  { path: '/chapitre3', title: 'Chapitre 3: Les Domaines', color: 'bg-green-200', borderColor: 'border-green-300' },
  { path: '/chapitre4', title: 'Chapitre 4: Le W3C', color: 'bg-blue-200', borderColor: 'border-blue-300' },
  { path: '/chapitre5', title: 'Chapitre 5: Les Dangers', color: 'bg-purple-200', borderColor: 'border-purple-300' },
  { path: '/chapitre6', title: 'Extras', color: 'bg-indigo-200', borderColor: 'border-indigo-300' },
];

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: '1969',
    title: 'Première Étape : L\'ancêtre Secret',
    description: 'Wow ! Léo atterrit en 1969. Ici, pas encore de TikTok ou de jeux en ligne. Des scientifiques en blouse blanche lui montrent ARPANET, un réseau super secret pour partager des informations. C\'est comme le grand-père un peu mystérieux d\'Internet !',
    illustrationUrl: 'https://www.svgrepo.com/show/453340/network.svg',
    color: 'bg-sky-200'
  },
  {
    year: '1971',
    title: 'Léo Découvre le Courrier Magique',
    description: 'Bip Bip ! Léo rencontre un ingénieur, Ray Tomlinson, qui vient d\'envoyer le tout premier e-mail. Il a utilisé un drôle de signe, "@", pour que le message sache où aller. C\'est le début d\'une nouvelle façon de s\'écrire des secrets !',
    illustrationUrl: 'https://www.svgrepo.com/show/503462/email.svg',
    color: 'bg-teal-200'
  },
  {
    year: '1983',
    title: 'Le Langage Universel des Ordinateurs',
    description: 'Léo voit que les ordinateurs du monde entier ne se comprennent pas. Heureusement, des génies inventent le TCP/IP, une langue spéciale que toutes les machines peuvent parler. Et avec le DNS, on peut donner des noms rigolos aux sites au lieu de numéros compliqués !',
    illustrationUrl: 'https://www.svgrepo.com/show/484556/protocol.svg',
    color: 'bg-indigo-200'
  },
  {
    year: '1991',
    title: 'La Toile d\'Araignée Mondiale de Tim',
    description: 'Léo arrive dans le bureau de Tim Berners-Lee. Il est en train de tisser une toile immense, mais avec des pages et des liens ! C\'est le World Wide Web. On peut sauter d\'une page à l\'autre juste en cliquant. Léo est épaté, c\'est comme un livre magique infini !',
    illustrationUrl: 'https://www.svgrepo.com/show/508933/internet.svg',
    color: 'bg-pink-200'
  },
  {
    year: '1993',
    title: 'Des Images Apparaissent sur l\'Écran !',
    description: 'Jusqu\'à présent, le web était un peu triste, juste avec du texte. Mais Léo découvre Mosaic, le premier navigateur qui montre des images ! D\'un coup, le web devient super coloré et amusant. C\'est beaucoup plus chouette pour regarder des dessins de chats !',
    illustrationUrl: 'https://www.svgrepo.com/show/15896/browser.svg',
    color: 'bg-amber-200'
  },
  {
    year: '1998',
    title: 'Léo Rencontre les Super-Détectives',
    description: 'Léo se perd un peu dans l\'immense toile du web. Heureusement, il rencontre Larry et Sergey qui créent Google. C\'est comme une baguette magique pour trouver n\'importe quoi sur Internet en un clin d\'œil. Léo peut maintenant trouver la meilleure recette de cookies !',
    illustrationUrl: 'https://www.svgrepo.com/show/475656/google-color.svg',
    color: 'bg-lime-200'
  }
];

export const DOMAIN_GAME_ROUNDS: DomainGameRound[] = [
  {
    scenario: 'Léo doit livrer un colis plein de jouets au plus grand magasin de la ville ! Quelle est la bonne adresse ?',
    image: 'https://www.svgrepo.com/show/493757/gift.svg',
    choices: ['magasindejouets.org', 'magasindejouets.gouv', 'magasindejouets.com'],
    correctAnswer: 'magasindejouets.com',
    correctExplanation: "Bravo ! Le '.com' à la fin veut souvent dire 'commercial'. C'est pour les entreprises qui vendent des choses, comme les magasins de jouets !",
    incorrectExplanation: "Presque ! Pour un magasin qui vend des choses, on utilise '.com' pour 'commercial'. Les adresses en '.org' ou '.gouv' sont pour d'autres types de sites.",
    correctIllustration: 'https://www.svgrepo.com/show/493751/happy.svg',
    incorrectIllustration: 'https://www.svgrepo.com/show/493766/sad.svg',
  },
  {
    scenario: "Maintenant, Léo a un colis de croquettes pour une association qui s'occupe des animaux abandonnés. Quelle est leur adresse ?",
    image: 'https://www.svgrepo.com/show/493749/dog.svg',
    choices: ['aideauxanimaux.org', 'aideauxanimaux.com', 'aideauxanimaux.edu'],
    correctAnswer: 'aideauxanimaux.org',
    correctExplanation: "Exact ! Le '.org' est souvent utilisé par les organisations, comme les associations qui aident les autres sans chercher à gagner de l'argent.",
    incorrectExplanation: "Pas tout à fait. Une association qui aide les animaux est une 'organisation'. C'est pour ça que son adresse se termine par '.org'. L'adresse '.com' est plutôt pour les magasins.",
    correctIllustration: 'https://www.svgrepo.com/show/493751/happy.svg',
    incorrectIllustration: 'https://www.svgrepo.com/show/493766/sad.svg',
  },
  {
    scenario: 'Dernière livraison ! C\'est un courrier très important pour le bureau du gouvernement de la ville. Quelle adresse Léo doit-il chercher ?',
    image: 'https://www.svgrepo.com/show/494391/mail.svg',
    choices: ['mairie.com', 'mairie.gouv.fr', 'mairie.org'],
    correctAnswer: 'mairie.gouv.fr',
    correctExplanation: "Parfait ! Le '.gouv' (pour gouvernement) est utilisé par les sites officiels de l'État. C'est comme ça qu'on sait que c'est un site de confiance !",
    incorrectExplanation: "Attention ! Le bureau du gouvernement est un site officiel très important. Il utilise une adresse spéciale en '.gouv' pour 'gouvernement', pas les adresses classiques comme '.com' ou '.org'.",
    correctIllustration: 'https://www.svgrepo.com/show/493751/happy.svg',
    incorrectIllustration: 'https://www.svgrepo.com/show/493766/sad.svg',
  }
];

export const SAFETY_GAME_ROUNDS: SafetyGameRound[] = [
  {
    scenario: "Un e-mail te dit que tu as gagné un super jouet ! Il te demande de cliquer sur un lien et d'entrer le mot de passe de tes parents pour le recevoir. Que fais-tu ?",
    image: 'https://www.svgrepo.com/show/493757/gift.svg',
    choices: ['Sûr', 'Bizarre'],
    correctAnswer: 'Bizarre',
    explanation: "C'est bizarre ! C'est sûrement du phishing. On ne doit jamais donner de mot de passe, même pour un cadeau. Il faut toujours demander à un adulte avant de cliquer."
  },
  {
    scenario: "Tu veux télécharger un nouveau jeu, mais le site web a l'air étrange, avec plein de publicités clignotantes. Le bouton de téléchargement est énorme et dit 'TÉLÉCHARGEMENT GRATUIT IMMÉDIAT'.",
    image: 'https://www.svgrepo.com/show/494291/virus.svg',
    choices: ['Sûr', 'Bizarre'],
    correctAnswer: 'Bizarre',
    explanation: "Méfiance ! C'est peut-être un malware déguisé en jeu. Les sites bizarres peuvent cacher des virus qui rendent ton ordinateur malade. Télécharge toujours depuis des sites de confiance."
  },
  {
    scenario: "Ton ami(e) t'envoie un lien vers une vidéo de chatons super mignonne sur un site très connu comme YouTube.",
    image: 'https://www.svgrepo.com/show/493779/cat.svg',
    choices: ['Sûr', 'Bizarre'],
    correctAnswer: 'Sûr',
    explanation: "Ça a l'air sûr ! Le lien vient d'un(e) ami(e) et mène à un site connu. C'est bien de partager des choses amusantes avec des gens que tu connais."
  },
  {
    scenario: "Quelqu'un que tu ne connais pas te demande ton adresse pour t'envoyer un cadeau d'anniversaire en avance.",
    image: 'https://www.svgrepo.com/show/494165/house-with-number.svg',
    choices: ['Sûr', 'Bizarre'],
    correctAnswer: 'Bizarre',
    explanation: "Jamais ! On ne donne jamais son adresse ou des informations personnelles à des inconnus sur Internet. C'est une règle d'or pour rester en sécurité."
  }
];

export const EXTRA_VIDEOS: ExtraVideo[] = [
  {
    id: 'Hq1fGXpI2_I',
    title: "C'est quoi Internet ? - 1 jour, 1 question",
    description: "Une vidéo simple qui explique les bases d'Internet pour les enfants.",
    thumbnail: 'https://img.youtube.com/vi/Hq1fGXpI2_I/mqdefault.jpg',
  },
  {
    id: '-PD-0J50MaQ',
    title: 'Comment fonctionne Internet ? - Lumni',
    description: "Découvre les coulisses d'Internet et comment les informations voyagent à travers le monde.",
    thumbnail: 'https://img.youtube.com/vi/-PD-0J50MaQ/mqdefault.jpg',
  },
  {
    id: 'tfak95vjfTA',
    title: "Les Dangers d'Internet - Vinz et Lou",
    description: 'Apprends à te protéger sur Internet avec les conseils de Vinz et Lou.',
    thumbnail: 'https://img.youtube.com/vi/tfak95vjfTA/mqdefault.jpg',
  },
  {
    id: 'Ge2eeAHOf1Y',
    title: 'Comment reconnaître une fake news ? - Lumni',
    description: "Une vidéo importante pour apprendre à ne pas croire tout ce que l'on voit sur Internet.",
    thumbnail: 'https://img.youtube.com/vi/Ge2eeAHOf1Y/mqdefault.jpg',
  },
];
