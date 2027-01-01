import type { Pages } from "../types.ts";

export const pages: Pages = {
  "home": {
    "metaTitle": "SheetUtils - Outils Excel et CSV gratuits dans le navigateur",
    "description": "Outils gratuits pour les fichiers Excel et CSV. Fusionnez, divisez, nettoyez, comparez, convertissez et ouvrez d'énormes feuilles de calcul dans votre navigateur. Sans inscription, sans envoi.",
    "h1": [
      "Réparez votre feuille de calcul",
      "en quelques secondes."
    ],
    "sub": "Des outils gratuits pour les fichiers Excel et CSV, qui fonctionnent",
    "subStrong": "entièrement dans votre navigateur.",
    "cta": "Choisir un outil",
    "promise": "Sans inscription. Sans envoi de fichier. Sans limite.",
    "launcher": "Que voulez-vous faire ?",
    "filesStay": "Les fichiers restent sur votre appareil",
    "dropTitle": "Déposez une feuille de calcul pour commencer",
    "dropHint": "CSV, Excel, TSV ou JSON. Le fichier s'ouvre sur votre appareil et n'est jamais envoyé sur un serveur.",
    "dropChoose": "Que souhaitez-vous faire avec {name} ?",
    "how": [
      "De la corvée de tableur",
      "au fichier terminé."
    ],
    "howSub": "Vous arrivez avec un petit problème. Vous repartez avec le fichier corrigé. Rien à installer, rien à apprendre.",
    "steps": [
      [
        "Déposez votre fichier",
        "Faites glisser un fichier CSV ou Excel. Il s'ouvre directement depuis votre disque, si bien que même les gros fichiers sont prêts tout de suite."
      ],
      [
        "Choisissez quoi corriger",
        "Fusionner, diviser, nettoyer, comparer ou convertir. Chaque outil propose quelques options claires et un aperçu en direct."
      ],
      [
        "Téléchargez le résultat",
        "Enregistrez le fichier terminé sur votre ordinateur. Fermez l'onglet et il n'en reste aucune trace nulle part."
      ]
    ],
    "privacy": {
      "title": [
        "Votre fichier ne quitte jamais",
        "votre ordinateur."
      ],
      "body": "La plupart des convertisseurs en ligne envoient votre feuille de calcul sur leurs serveurs. SheetUtils fait l'inverse : ce sont les outils qui sont téléchargés chez vous, et vos données ne bougent pas. Vous pouvez donc l'utiliser sans risque pour des listes de clients, des exports de paie et tout ce que vous n'enverriez pas par e-mail à un inconnu.",
      "points": [
        "Aucun envoi, donc rien à intercepter, à stocker ou à laisser fuiter",
        "Ni compte, ni adresse e-mail, ni moyen de paiement",
        "Rien à croire sur parole : le panneau réseau de votre navigateur montre qu'aucun fichier n'est envoyé"
      ],
      "diagram": "Ce qu'il advient de votre fichier",
      "yourFile": "Votre fichier",
      "onDisk": "sur votre disque",
      "yourTab": "L'onglet de votre navigateur",
      "doesWork": "fait tout le travail",
      "servers": "Nos serveurs ne voient jamais le fichier. Ils vous envoient seulement la page."
    },
    "every": [
      "Tous les outils,",
      "à portée de clic."
    ],
    "everySub": "{n} outils ciblés pour les formats que l'on reçoit vraiment : CSV, Excel, TSV et JSON.",
    "guides": [
      "Des guides courts",
      "pour les problèmes de tableur courants."
    ],
    "guidesAll": "Tous les guides",
    "faqs": [
      [
        "Mes fichiers sont-ils envoyés sur un serveur ?",
        "Non. SheetUtils ne comporte aucune étape d'envoi. Votre feuille de calcul est ouverte par du JavaScript qui s'exécute dans l'onglet de votre propre navigateur, le traitement se fait sur votre appareil et le fichier final est enregistré directement depuis votre navigateur. Rien du contenu de votre fichier n'est transmis où que ce soit."
      ],
      [
        "SheetUtils est-il vraiment gratuit ?",
        "Oui. Tous les outils sont gratuits, sans compte, sans limite de nombre de fichiers et sans filigrane."
      ],
      [
        "Quels types de fichiers puis-je utiliser ?",
        "Les fichiers CSV, TSV et autres fichiers texte délimités, les classeurs Excel (.xlsx, .xls, .xlsm, .xlsb), les feuilles de calcul OpenDocument (.ods), le JSON, les tableaux Markdown et les tableaux HTML. Les séparateurs virgule, point-virgule, tabulation et barre verticale sont détectés automatiquement."
      ],
      [
        "Y a-t-il une limite de taille de fichier ?",
        "Il n'y a pas de limite fixe. L'outil de division de CSV, le compteur de lignes et la visionneuse de gros fichiers lisent le fichier par blocs, si bien que des fichiers de plusieurs gigaoctets fonctionnent. Les autres outils gardent les données dans la mémoire de votre navigateur : leur plafond dépend donc de votre appareil."
      ],
      [
        "Dois-je installer quelque chose ?",
        "Non. SheetUtils fonctionne dans tout navigateur récent sous Windows, macOS, Linux et ChromeOS. Vous n'avez besoin ni d'Excel ni d'aucun autre logiciel."
      ],
      [
        "Puis-je l'utiliser pour des données confidentielles ou professionnelles ?",
        "Comme les fichiers ne quittent jamais votre ordinateur, il n'existe aucune copie sur le serveur de quelqu'un d'autre. Vous pouvez le vérifier vous-même en observant le panneau réseau de votre navigateur pendant qu'un outil fonctionne."
      ]
    ],
    "ctaTitle": "Un problème de tableur ? Réglez-le maintenant."
  },
  "tools": {
    "title": "Tous les outils tableur : Excel et CSV, gratuits",
    "description": "La liste complète des outils gratuits SheetUtils pour les fichiers Excel, CSV, TSV et JSON : fusionner, diviser, joindre, nettoyer, trier, filtrer, convertir.",
    "h1": [
      "Tous les outils pour tableur,",
      "au même endroit."
    ],
    "lede": "{n} outils gratuits pour les fichiers Excel, CSV, TSV et JSON. Chacun fonctionne dans votre navigateur : vos données ne sont jamais envoyées sur un serveur."
  },
  "guides": {
    "title": "Guides tableur - Tutoriels Excel et CSV",
    "description": "Des réponses claires et pratiques aux problèmes courants d'Excel et de CSV : limite de lignes, fichiers trop volumineux, fusion, doublons, zéros de début.",
    "h1": [
      "Des guides",
      "pour les problèmes de tableur du quotidien."
    ],
    "lede": "Des réponses courtes et pratiques, avec à chaque fois la méthode manuelle et la méthode rapide.",
    "read": "Lire le guide",
    "related": "Les outils pour cette tâche",
    "more": [
      "D'autres",
      "guides."
    ],
    "updated": "Mis à jour le {date}",
    "by": "Par l'équipe {name}"
  },
  "about": {
    "title": "À propos de SheetUtils",
    "description": "SheetUtils est une collection gratuite d'outils pour tableurs qui fonctionnent entièrement dans votre navigateur : vos fichiers Excel et CSV ne quittent jamais votre ordinateur.",
    "h1": [
      "De petits outils",
      "pour les problèmes de tableur agaçants."
    ],
    "sections": [
      [
        "Ce qu'est SheetUtils",
        "SheetUtils est une collection d'outils gratuits pour les fichiers Excel, CSV, TSV et JSON. Chaque outil fait une seule chose : fusionner des fichiers, diviser un fichier trop gros, supprimer les doublons, comparer deux versions, convertir d'un format à un autre ou ouvrir un fichier qu'Excel ne parvient pas à charger. Vous déposez un fichier et vous récupérez le fichier corrigé."
      ],
      [
        "Comment ça marche",
        "Chaque outil s'exécute dans votre navigateur web. Lorsque vous choisissez un fichier, il est lu par du code qui tourne sur votre propre appareil, traité dans la mémoire de votre navigateur, puis le résultat est enregistré directement sur votre ordinateur. Votre fichier n'est envoyé à aucun serveur, à aucun moment. C'est pourquoi il n'y a pas de barre de progression d'envoi et pourquoi les outils continuent de fonctionner avec de gros fichiers."
      ],
      [
        "Pourquoi c'est gratuit",
        "Les corvées de tableur sont de petits problèmes qui ne devraient exiger ni compte, ni abonnement, ni confiance dans un serveur inconnu. Comme le travail se fait sur votre propre appareil, faire fonctionner les outils coûte très peu, ce qui leur permet de rester gratuits."
      ],
      [
        "Technologie",
        "Les fichiers sont analysés avec les bibliothèques SheetJS et Papa Parse, et compressés avec fflate. Les gros fichiers CSV sont traités en indexant la position des lignes sur le disque et en ne lisant que les parties nécessaires. C'est ce qui permet de diviser, de compter et de consulter des fichiers de plusieurs gigaoctets."
      ],
      [
        "Code source ouvert",
        "Tout le site est open source, sous licence MIT. Vous pouvez lire exactement ce qui arrive à un fichier quand vous le déposez, vérifier que rien n'est envoyé, faire tourner votre propre copie, signaler un bug ou proposer une amélioration."
      ]
    ],
    "sourceCta": "Voir sur GitHub"
  },
  "privacy": {
    "title": "Confidentialité - Vos fichiers restent sur votre appareil",
    "description": "SheetUtils traite les feuilles de calcul entièrement dans votre navigateur. Aucun fichier envoyé, aucun compte, aucun cookie de suivi. Voici ce qui est collecté.",
    "h1": [
      "La confidentialité,",
      "en termes simples."
    ],
    "sections": [
      [
        "Vos fichiers",
        "Les fichiers que vous ouvrez dans SheetUtils sont traités dans votre navigateur et ne sont jamais envoyés, transmis ni stockés sur un serveur. Nous ne pouvons voir ni leur nom, ni leur contenu, ni les résultats que vous téléchargez. Lorsque vous fermez ou rechargez l'onglet, les données disparaissent de la mémoire."
      ],
      [
        "Comptes et données personnelles",
        "Il n'y a pas de compte. Nous ne demandons ni votre nom, ni votre adresse e-mail, ni vos coordonnées de paiement, et nous n'utilisons aucun cookie de suivi ou publicitaire."
      ],
      [
        "Ce que voit le serveur",
        "Comme pour tout site web, l'hébergeur qui délivre ces pages reçoit les informations habituelles d'une requête, telles que votre adresse IP, le type de navigateur et la page demandée. Elles servent à afficher le site et à le protéger. Elles ne contiennent rien sur les fichiers que vous traitez. Nous comptons aussi les pages vues avec Vercel Web Analytics, qui n'utilise aucun cookie et n'identifie ni ne suit les visiteurs. Il enregistre la page ouverte, jamais ce que vous faites d'un fichier."
      ],
      [
        "Vérifiez par vous-même",
        "Ouvrez les outils de développement de votre navigateur, observez le panneau réseau pendant que vous utilisez un outil et constatez qu'aucune requête ne contient vos données."
      ]
    ]
  },
  "notFound": {
    "title": "Page introuvable",
    "h1": [
      "Cette page ne figure",
      "dans aucune feuille."
    ],
    "text": "Le lien est peut-être ancien ou mal saisi. Tous les outils sont listés ci-dessous."
  },
  "contact": {
    "title": "Contacter SheetUtils",
    "description": "Contactez SheetUtils : signalez un bug, proposez un outil ou demandez comment vos fichiers sont traités. Chaque message est lu par une personne.",
    "h1": [
      "Entrez en contact",
      "avec SheetUtils."
    ],
    "cta": "Écrivez-nous",
    "sections": [
      [
        "E-mail",
        "Le moyen le plus rapide de nous joindre est l'e-mail, à l'adresse {email}. Les signalements de bugs, les idées de nouveaux outils, les corrections d'un guide et les questions sur le site sont les bienvenus. Chaque message est lu par une personne."
      ],
      [
        "Signaler un problème",
        "Indiquez l'outil que vous utilisiez, votre navigateur, le type de fichier (CSV ou Excel, et sa taille approximative) et ce qui s'est passé par rapport à ce que vous attendiez. Ne joignez pas de fichiers confidentiels. Un petit exemple inventé qui reproduit le même problème est plus utile et préserve vos données."
      ],
      [
        "Proposer un outil",
        "Beaucoup d'outils du site sont nés d'une demande. Si une corvée de tableur revient sans cesse, décrivez le fichier de départ et le fichier que vous voulez obtenir, et nous verrons si elle a sa place ici."
      ],
      [
        "Questions sur la confidentialité",
        "Les fichiers que vous ouvrez dans SheetUtils sont traités dans votre navigateur et ne nous sont jamais envoyés : nous ne pouvons donc ni consulter, ni récupérer, ni supprimer un fichier à votre place. Pour savoir comment le site traite les données, consultez la page de confidentialité ou écrivez-nous si un point n'est pas clair."
      ]
    ]
  }
};
