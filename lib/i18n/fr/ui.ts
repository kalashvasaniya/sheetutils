import type { Ui } from "../en/ui.ts";

export const ui: Ui = {
  "nav": {
    "tools": "Outils",
    "guides": "Guides",
    "about": "À propos",
    "privacy": "Confidentialité",
    "allTools": "Tous les outils",
    "menu": "Menu",
    "home": "Accueil",
    "skip": "Aller au contenu",
    "language": "Langue",
    "contact": "Contact"
  },
  "groups": {
    "combine": "Fusionner et diviser",
    "clean": "Nettoyer et modifier",
    "convert": "Convertir",
    "inspect": "Comparer et consulter"
  },
  "kinds": {
    "merge": {
      "label": "Fusionner",
      "blurb": "Réunissez plusieurs fichiers Excel ou CSV en un seul, en alignant les colonnes par leur nom."
    },
    "split": {
      "label": "Diviser",
      "blurb": "Découpez un fichier énorme en fichiers plus petits, par lignes, par feuille ou selon les valeurs d'une colonne."
    },
    "join": {
      "label": "Joindre",
      "blurb": "Récupérez les lignes d'un second fichier grâce à une clé commune, comme RECHERCHEV mais sans formule."
    },
    "dedupe": {
      "label": "Dédoublonner",
      "blurb": "Supprimez les lignes en double, sur la ligne entière ou sur les colonnes de votre choix."
    },
    "clean": {
      "label": "Nettoyer",
      "blurb": "Supprimez les espaces superflus ainsi que les lignes et colonnes vides en une seule passe."
    },
    "replace": {
      "label": "Rechercher et remplacer",
      "blurb": "Remplacez du texte dans tout un fichier ou dans une seule colonne, avec ou sans regex."
    },
    "filter": {
      "label": "Filtrer",
      "blurb": "Ne gardez que les lignes qui remplissent une condition et enregistrez-les dans un nouveau fichier."
    },
    "sort": {
      "label": "Trier",
      "blurb": "Classez les lignes selon une ou deux colonnes, les nombres étant triés comme des nombres."
    },
    "columns": {
      "label": "Colonnes",
      "blurb": "Supprimez, réordonnez et renommez des colonnes sans ouvrir de tableur."
    },
    "transpose": {
      "label": "Transposer",
      "blurb": "Faites pivoter un tableau : les lignes deviennent des colonnes et les colonnes des lignes."
    },
    "sample": {
      "label": "Échantillon",
      "blurb": "Tirez un échantillon aléatoire de lignes ou mélangez tout le fichier."
    },
    "convert": {
      "label": "Convertir",
      "blurb": "CSV, Excel, JSON, Markdown, SQL, HTML et XML, un fichier à la fois ou par lot."
    },
    "compare": {
      "label": "Comparer",
      "blurb": "Voyez quelles lignes ont été ajoutées, supprimées ou modifiées entre deux feuilles."
    },
    "view": {
      "label": "Ouvrir les gros fichiers",
      "blurb": "Parcourez un CSV de plusieurs millions de lignes qu'Excel refuse de charger."
    },
    "count": {
      "label": "Compter les lignes",
      "blurb": "Comptez les lignes et les colonnes de fichiers de toute taille, en quelques secondes."
    }
  },
  "common": {
    "runsLocal": "Fonctionne sur votre appareil",
    "nothingUploaded": "rien n'est envoyé",
    "chips": [
      "Sans envoi de fichier",
      "Sans inscription",
      "Gratuit pour toujours"
    ],
    "sample": "Pas de fichier sous la main ? Essayez avec des données d'exemple",
    "addMore": "Ajouter d'autres fichiers",
    "reading": "Lecture du fichier…",
    "working": "Traitement en cours…",
    "rows": "{n} lignes",
    "columns": "{n} colonnes",
    "sheets": "{n} feuilles",
    "remove": "Retirer {name}",
    "sheet": "Feuille",
    "saveAs": "Enregistrer au format",
    "download": "Télécharger {name}",
    "downloadAll": "Télécharger les {n} fichiers (.zip)",
    "zipping": "Compression…",
    "previewCaption": "Affichage de {shown} lignes sur {total}",
    "previewCols": "et de {shown} colonnes sur {total}",
    "column": "colonne {n}",
    "allColumns": "Toutes les colonnes",
    "rowsBefore": "lignes avant",
    "rowsAfter": "lignes après",
    "streamed": "lu en continu depuis le disque",
    "copy": "Copier dans le presse-papiers",
    "copied": "Copié",
    "errorGeneric": "Une erreur s'est produite pendant la lecture de ce fichier.",
    "startOver": "Choisir un autre fichier"
  },
  "drop": {
    "single": "Déposez votre fichier ici",
    "singleHint": "CSV, TSV ou Excel. La première ligne est considérée comme l'en-tête.",
    "merge": "Déposez les fichiers à fusionner",
    "mergeHint": "CSV, TSV ou Excel. Ajoutez-en autant que vous voulez, même de formats différents.",
    "mergeSheets": "Déposez le classeur dont vous voulez regrouper les feuilles",
    "split": "Déposez le fichier à diviser",
    "splitHint": "Toute taille. Les gros fichiers CSV sont lus par blocs directement depuis votre disque.",
    "convert": "Déposez votre fichier {from} ici",
    "convertHint": "Il est converti en {to} sur votre appareil. Ajoutez plusieurs fichiers pour les convertir en une seule fois.",
    "view": "Déposez un fichier de n'importe quelle taille",
    "viewHint": "Des millions de lignes ne posent aucun problème. Un CSV est indexé sur votre disque et n'est jamais chargé en mémoire d'un seul bloc.",
    "count": "Déposez les fichiers à compter",
    "countHint": "CSV, TSV, Excel ou JSON, en nombre et en taille illimités.",
    "tableHint": "CSV, TSV ou Excel",
    "original": "Déposez le fichier d'origine",
    "newer": "Déposez le nouveau fichier",
    "main": "Déposez le fichier principal",
    "lookup": "Déposez le fichier de référence"
  },
  "merge": {
    "byHeader": "Aligner les colonnes par nom d'en-tête",
    "addSource": "Ajouter une colonne avec le nom du fichier source",
    "allSheets": "Inclure toutes les feuilles de chaque classeur",
    "separateSheets": "Placer chaque fichier sur sa propre feuille",
    "run": "Fusionner les fichiers",
    "done": "{rows} lignes et {cols} colonnes fusionnées en un seul fichier.",
    "doneSheets": "Un classeur de {n} feuilles a été créé."
  },
  "split": {
    "by": "Diviser par",
    "rowsPer": "Lignes par fichier",
    "files": "Nombre de fichiers",
    "perSheet": "Un fichier par feuille",
    "perValue": "Valeurs d'une colonne",
    "column": "Colonne",
    "keepHeader": "Conserver la ligne d'en-tête dans chaque fichier",
    "run": "Diviser le fichier",
    "running": "Division en cours…",
    "scanning": "Analyse du fichier pour repérer les limites des lignes…",
    "dataRows": "lignes de données",
    "filesCreated": "fichiers créés",
    "none": "Ce fichier ne contient aucune ligne de données à diviser.",
    "badNumber": "Saisissez un nombre entier supérieur ou égal à 1.",
    "tooMany": "Cette colonne contient {n} valeurs différentes, ce qui créerait trop de fichiers. Choisissez une colonne comportant moins de valeurs distinctes."
  },
  "transform": {
    "run": {
      "dedupe": "Supprimer les doublons",
      "clean": "Nettoyer le fichier",
      "replace": "Tout remplacer",
      "filter": "Filtrer les lignes",
      "sort": "Trier les lignes",
      "columns": "Appliquer les modifications",
      "transpose": "Transposer",
      "sample": "Tirer l'échantillon",
      "shuffle": "Mélanger les lignes"
    },
    "done": {
      "dedupe": "{n} lignes en double supprimées.",
      "clean": "{n} cellules, lignes ou colonnes nettoyées.",
      "replace": "{n} cellules modifiées.",
      "filter": "{n} lignes correspondent et ont été conservées.",
      "sort": "{n} lignes triées.",
      "columns": "{n} colonnes conservées.",
      "transpose": "Lignes et colonnes inversées.",
      "sample": "{n} lignes tirées au hasard.",
      "shuffle": "{n} lignes mélangées."
    },
    "dedupe": {
      "define": "Colonnes qui définissent un doublon",
      "wholeRow": "Ligne entière",
      "trim": "Ignorer les espaces autour des valeurs",
      "ignoreCase": "Ignorer les majuscules et minuscules",
      "keep": "Conserver",
      "first": "Première occurrence",
      "last": "Dernière occurrence"
    },
    "clean": {
      "trim": "Supprimer les espaces autour des valeurs",
      "collapse": "Réduire les espaces répétés à l'intérieur des valeurs",
      "emptyRows": "Supprimer les lignes vides",
      "emptyCols": "Supprimer les colonnes vides"
    },
    "replace": {
      "find": "Rechercher",
      "replaceWith": "Remplacer par",
      "within": "Rechercher dans",
      "regex": "Utiliser une expression régulière",
      "caseSensitive": "Respecter la casse",
      "wholeCell": "Uniquement si la cellule entière correspond",
      "badRegex": "Cette expression régulière n'est pas valide."
    },
    "filter": {
      "where": "Conserver les lignes où",
      "anyColumn": "N'importe quelle colonne",
      "value": "Valeur",
      "caseSensitive": "Respecter la casse",
      "ops": {
        "contains": "contient",
        "notContains": "ne contient pas",
        "equals": "est exactement",
        "notEquals": "est différent de",
        "startsWith": "commence par",
        "endsWith": "se termine par",
        "empty": "est vide",
        "notEmpty": "n'est pas vide",
        "greater": "est supérieur à",
        "less": "est inférieur à",
        "regex": "correspond à la regex"
      }
    },
    "sort": {
      "by": "Trier par",
      "thenBy": "Puis par",
      "none": "(aucune)",
      "asc": "Croissant (A à Z, 1 à 9)",
      "desc": "Décroissant (Z à A, 9 à 1)"
    },
    "columns": {
      "hint": "Décochez une colonne pour la supprimer. Utilisez les flèches pour changer l'ordre et saisissez un nouveau nom pour la renommer.",
      "moveUp": "Monter {name}",
      "moveDown": "Descendre {name}",
      "needOne": "Conservez au moins une colonne."
    },
    "sample": {
      "size": "Nombre de lignes de l'échantillon"
    }
  },
  "compare": {
    "original": "Fichier d'origine",
    "newer": "Nouveau fichier",
    "matchBy": "Associer les lignes par",
    "columnOption": "Colonne : {name}",
    "position": "Position de la ligne",
    "hint": "Choisissez une colonne dont la valeur est unique pour chaque enregistrement, par exemple un identifiant. Les lignes sont alors associées même si les deux fichiers ne sont pas triés de la même façon.",
    "run": "Comparer les fichiers",
    "running": "Comparaison en cours…",
    "added": "lignes ajoutées",
    "removed": "lignes supprimées",
    "changed": "lignes modifiées",
    "same": "lignes identiques",
    "duplicateKeys": "{n} lignes ont la même valeur de clé qu'une ligne précédente et ont été ignorées. Choisissez une colonne aux valeurs uniques pour une comparaison exacte.",
    "identical": "Aucune différence. Les deux feuilles contiennent les mêmes données.",
    "status": "État",
    "row": "Ligne",
    "empty": "(vide)",
    "more": "Affichage des {shown} premières différences sur {total}. Le rapport téléchargé les contient toutes.",
    "statusAdded": "ajoutée",
    "statusRemoved": "supprimée",
    "statusChanged": "modifiée"
  },
  "join": {
    "main": "Fichier principal",
    "lookup": "Fichier de référence",
    "keyMain": "Colonne clé du fichier principal",
    "keyLookup": "Colonne clé du fichier de référence",
    "matchedOnly": "Ne garder que les lignes avec une correspondance",
    "ignoreCase": "Ignorer les majuscules et minuscules dans les clés",
    "hint": "Toutes les lignes du fichier principal sont conservées. Les colonnes du fichier de référence sont ajoutées là où la clé correspond.",
    "run": "Joindre les fichiers",
    "matched": "lignes avec correspondance",
    "unmatched": "lignes sans correspondance"
  },
  "convert": {
    "converting": "Conversion en cours…",
    "to": "Convertir en",
    "delimiter": "Séparateur",
    "delims": {
      "comma": "Virgule ( , )",
      "semicolon": "Point-virgule ( ; )",
      "tab": "Tabulation",
      "pipe": "Barre verticale ( | )"
    },
    "output": "Résultat"
  },
  "view": {
    "goTo": "Aller à la ligne",
    "jump": "Aller",
    "range": "Lignes {from}–{to} sur {total}",
    "cols": "{n} colonnes",
    "showing": "({n} affichées)",
    "indexing": "Indexation des lignes… {pct} %",
    "aria": "Lignes de la feuille de calcul"
  },
  "count": {
    "file": "Fichier",
    "size": "Taille",
    "rows": "Lignes",
    "columns": "Colonnes",
    "total": "Total",
    "counting": "Comptage des lignes…",
    "note": "Le nombre de lignes ne tient pas compte de la ligne d'en-tête."
  },
  "toolPage": {
    "how": "Comment {title}",
    "howLowercase": "yes",
    "howAccent": "en trois étapes.",
    "step": "Étape {n}",
    "why": "Conçu pour la tâche.",
    "whyAccent": "Confidentiel par nature.",
    "faq": "Questions",
    "faqAccent": "fréquentes.",
    "more": "D'autres outils",
    "moreAccent": "pour vos feuilles de calcul.",
    "facts": {
      "title": "En bref",
      "input": "Entrée",
      "output": "Sortie",
      "price": "Prix",
      "priceValue": "Gratuit, sans compte",
      "privacy": "Confidentialité",
      "privacyValue": "Traité dans votre navigateur, jamais envoyé sur un serveur",
      "limit": "Taille du fichier",
      "limitStreamed": "Aucune limite fixe. Les gros fichiers CSV sont lus en continu depuis le disque",
      "limitMemory": "Aucune limite fixe. Elle dépend de la mémoire de votre appareil",
      "updated": "Dernière mise à jour"
    }
  },
  "footer": {
    "blurb": "Outils gratuits pour tableurs. Vos fichiers sont traités dans votre navigateur et ne quittent jamais votre ordinateur.",
    "license": "© {name}. Code source ouvert sous licence MIT. Aucun cookie, aucun suivi de vos fichiers.",
    "tagline": "Conçu pour celles et ceux qui ont un petit problème de tableur agaçant.",
    "site": "SheetUtils",
    "languages": "Langues",
    "source": "Code source"
  }
};
