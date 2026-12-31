// Fusionner, diviser et joindre.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE, VALUES_ONLY, WHICH_SHEET } from "./tools.shared.ts";

export const combine = {
  "merge-csv-files": {
    name: "Fusionner CSV",
    title: "Fusionner des fichiers CSV en ligne, gratuit",
    h1: ["Fusionner des fichiers CSV", "en un seul."],
    description:
      "Fusionnez plusieurs fichiers CSV en un seul dans votre navigateur. Colonnes alignées par nom d'en-tête, en-tête écrit une seule fois, aucun envoi de fichier.",
    lede: "Déposez dix exports mensuels et récupérez un seul CSV propre. Les colonnes sont alignées par nom d'en-tête : les fichiers dont les colonnes sont en plus ou dans un autre ordre fusionnent quand même correctement.",
    steps: [
      ["Ajoutez vos fichiers CSV", "Déposez autant de fichiers que nécessaire. Chacun est lu sur votre appareil et listé avec son nombre de lignes."],
      ["Choisissez comment les réunir", "Alignez les colonnes par nom d'en-tête ou empilez simplement les lignes. Vous pouvez ajouter une colonne indiquant de quel fichier provient chaque ligne."],
      ["Téléchargez le fichier fusionné", "Enregistrez le résultat en un seul CSV, ou en classeur Excel si c'est là qu'il doit finir."],
    ],
    points: [
      ["En-tête écrit une seule fois", "La ligne d'en-tête apparaît une seule fois, tout en haut, au lieu d'être répétée au milieu de vos données pour chaque fichier."],
      ["Colonnes alignées par nom", "Les fichiers dont l'ordre des colonnes diffère, ou dont une colonne n'existe que dans certains, sont alignés au lieu d'être décalés."],
      ["Colonne du fichier source", "Activez la colonne source pour savoir à quel fichier d'origine appartient chaque ligne."],
    ],
    faqs: [
      ["Que se passe-t-il si mes fichiers CSV n'ont pas les mêmes colonnes ?", "Lorsque l'alignement des colonnes est activé, le fichier fusionné contient toutes les colonnes présentes dans au moins un fichier d'entrée. Les lignes d'un fichier auquel il manque une colonne y reçoivent une cellule vide. L'alignement ignore les majuscules et minuscules ainsi que les espaces autour des noms d'en-tête."],
      ["La ligne d'en-tête sera-t-elle répétée pour chaque fichier ?", "Non. La première ligne de chaque fichier est considérée comme son en-tête, et le fichier fusionné ne comporte qu'une ligne d'en-tête, en haut."],
      ["Puis-je fusionner des fichiers CSV en un seul fichier Excel ?", "Oui. Choisissez Excel comme format de sortie et les lignes fusionnées sont enregistrées dans une seule feuille .xlsx. Vous pouvez aussi mélanger des fichiers CSV et Excel en entrée."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-files": {
    name: "Fusionner Excel",
    title: "Fusionner des fichiers Excel en un seul, gratuit",
    h1: ["Fusionner des fichiers Excel", "en une seule feuille."],
    description:
      "Fusionnez plusieurs classeurs Excel en une seule feuille, dans votre navigateur. Compatible .xlsx et .xls, colonnes alignées par en-tête, aucun envoi.",
    lede: "Fini les copier-coller d'un classeur à l'autre. Ajoutez vos fichiers .xlsx ou .xls et SheetUtils empile toutes les feuilles en une seule, en alignant les colonnes sur leurs en-têtes.",
    steps: [
      ["Ajoutez vos classeurs", "Déposez vos fichiers Excel. Chaque classeur est ouvert en local, et ses feuilles sont listées avec leur nombre de lignes."],
      ["Choisissez comment les réunir", "Empilez toutes les feuilles de tous les classeurs, ou seulement la première de chacun. Alignez les colonnes par nom d'en-tête pour que rien ne se décale."],
      ["Téléchargez un seul classeur", "Enregistrez un unique fichier .xlsx avec toutes les lignes dans une feuille, ou exportez plutôt en CSV."],
    ],
    points: [
      ["Toutes les feuilles, tous les classeurs", "Réunissez toutes les feuilles de tous les fichiers en une seule passe, sans ouvrir Excel ni écrire de macro."],
      ["Les nombres restent des nombres", "Les cellules numériques restent numériques, tandis que les identifiants commençant par des zéros et les longs numéros de compte sont conservés en texte."],
      ["Compatible avec les anciens formats", "Lit les fichiers .xlsx, .xls, .xlsm, .xlsb et .ods, et vous pouvez y ajouter des fichiers CSV."],
    ],
    faqs: [
      ["Toutes les feuilles de chaque classeur sont-elles fusionnées ?", "Par défaut, oui : chaque feuille de chaque classeur est empilée dans une seule feuille. Désactivez l'option qui inclut toutes les feuilles pour n'utiliser que la première feuille de chaque fichier."],
      VALUES_ONLY,
      ["Puis-je réunir des fichiers Excel et CSV ?", "Oui. Les fichiers d'entrée peuvent mêler Excel, CSV et TSV. Ils sont tous lus comme des tableaux et fusionnés de la même façon."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-sheets": {
    name: "Fusionner feuilles Excel",
    title: "Fusionner des feuilles Excel en une seule, gratuit",
    h1: ["Regrouper des feuilles Excel", "en une seule feuille."],
    description:
      "Regroupez toutes les feuilles d'un classeur Excel en une seule, dans votre navigateur. Colonnes alignées par en-tête. Gratuit, sans envoi ni macro à écrire.",
    lede: "Un classeur avec un onglet par mois, par région ou par équipe devient un seul long tableau. Déposez-le et toutes les feuilles sont empilées en une seule, les colonnes étant alignées par nom.",
    steps: [
      ["Déposez votre classeur", "Ajoutez le fichier Excel qui contient les feuilles. Tous ses onglets sont détectés et comptés."],
      ["Choisissez comment les réunir", "Laissez activée l'option qui inclut toutes les feuilles, alignez les colonnes par en-tête et, si vous le souhaitez, ajoutez une colonne indiquant la feuille d'origine de chaque ligne."],
      ["Téléchargez une seule feuille", "Enregistrez un classeur dont toutes les lignes sont dans une seule feuille, ou exportez-le en CSV."],
    ],
    points: [
      ["Ni VBA ni Power Query", "Les réponses habituelles passent par une macro ou une requête. Ici, un dépôt et un clic suffisent."],
      ["L'onglet d'origine est conservé", "La colonne source contient le nom du fichier et celui de la feuille : vous distinguez toujours janvier de février."],
      ["Gère les onglets inégaux", "Les feuilles ayant des colonnes en plus ou en moins sont alignées par en-tête au lieu de produire des données décalées."],
    ],
    faqs: [
      ["Puis-je regrouper les feuilles de plusieurs classeurs à la fois ?", "Oui. Ajoutez plusieurs classeurs et toutes leurs feuilles sont réunies dans la même feuille unique."],
      ["Et si les feuilles n'ont pas les mêmes colonnes ?", "Le résultat contient toutes les colonnes présentes dans au moins une feuille. Les lignes d'une feuille à laquelle il manque une colonne restent vides dans cette colonne."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "csv-files-to-excel-sheets": {
    name: "CSV vers feuilles Excel",
    title: "Regrouper des fichiers CSV dans un classeur Excel",
    h1: ["Regrouper des fichiers CSV", "dans un seul classeur Excel."],
    description:
      "Placez plusieurs fichiers CSV dans un seul classeur Excel, chacun sur sa propre feuille. Dans votre navigateur, zéros de début conservés, aucun envoi.",
    lede: "Transformez un dossier d'exports CSV en un seul fichier .xlsx bien rangé, avec un onglet par fichier. Les noms des feuilles reprennent ceux des fichiers.",
    steps: [
      ["Ajoutez vos fichiers CSV", "Déposez tous les fichiers CSV qui vont ensemble. Chacun est lu en local."],
      ["Gardez chaque fichier sur sa propre feuille", "L'option de feuilles séparées est activée par défaut. Désactivez-la si vous préférez tout empiler dans une seule feuille."],
      ["Téléchargez le classeur", "Enregistrez un unique fichier .xlsx contenant une feuille par CSV."],
    ],
    points: [
      ["Un onglet par fichier", "Chaque CSV devient une feuille qui porte le nom de son fichier : on s'y retrouve facilement dans le classeur."],
      ["Zéros de début conservés", "Les codes tels que 00123 sont stockés en texte et les longs identifiants ne sont pas convertis en notation scientifique."],
      ["N'importe quel séparateur", "Les fichiers séparés par des virgules, des points-virgules, des tabulations ou des barres verticales sont détectés automatiquement."],
    ],
    faqs: [
      ["Comment les feuilles sont-elles nommées ?", "Chaque feuille prend le nom de son fichier CSV sans l'extension, raccourci à la limite de 31 caractères imposée par Excel. Un numéro est ajouté aux noms en double."],
      ["Les fichiers peuvent-ils avoir des colonnes différentes ?", "Oui. Comme chaque fichier va sur sa propre feuille, les fichiers n'ont besoin d'aucune structure commune."],
      ["Y a-t-il une limite de lignes par feuille ?", "Une feuille Excel contient au maximum 1 048 576 lignes. Un CSV qui en compte davantage doit d'abord être divisé."],
      PRIVATE,
      FREE,
    ],
  },
  "split-csv": {
    name: "Diviser CSV",
    title: "Diviser un fichier CSV en ligne, gratuit, toute taille",
    h1: ["Diviser un gros CSV", "en fichiers plus petits."],
    description:
      "Divisez un gros CSV en fichiers plus petits, par nombre de lignes ou de parties. Gère des fichiers de plusieurs gigaoctets dans le navigateur, sans aucun envoi.",
    lede: "Quand un CSV est trop volumineux pour Excel ou pour un formulaire d'import, découpez-le. Fixez le nombre de lignes par fichier, gardez l'en-tête dans chaque partie et téléchargez le tout.",
    steps: [
      ["Déposez votre CSV", "Choisissez le fichier à diviser. Il est lu directement depuis votre disque par petits blocs, si bien que même les très gros fichiers s'ouvrent."],
      ["Définissez la taille de chaque partie", "Choisissez un nombre de lignes par fichier ou un nombre de fichiers égaux. Conservez la ligne d'en-tête dans chaque partie si vous en avez besoin."],
      ["Téléchargez les parties", "Enregistrez chaque partie séparément ou récupérez-les toutes dans un seul ZIP."],
    ],
    points: [
      ["Pensé pour les fichiers énormes", "Le fichier n'est jamais chargé en mémoire d'un seul bloc : des CSV de plusieurs gigaoctets peuvent être divisés sur un ordinateur portable ordinaire."],
      ["En-tête dans chaque partie", "Chaque fichier de sortie peut commencer par la ligne d'en-tête d'origine, prêt à être importé tel quel."],
      ["Aucune ligne coupée en deux", "Les cellules entre guillemets qui contiennent des sauts de ligne sont reconnues : un enregistrement reste toujours entier."],
    ],
    faqs: [
      ["Comment diviser un CSV trop volumineux pour Excel ?", "Excel affiche au maximum 1 048 576 lignes par feuille. Réglez le nombre de lignes par fichier sur 1 000 000 et chaque partie s'ouvrira dans Excel, en laissant la place pour son en-tête."],
      ["Chaque fichier obtenu conserve-t-il la ligne d'en-tête ?", "Oui, lorsque l'option de conservation de l'en-tête est activée, ce qui est le cas par défaut. Chaque partie commence par l'en-tête du fichier d'origine."],
      ["Quelle taille de CSV peut-il diviser ?", "Des fichiers de plusieurs gigaoctets fonctionnent. L'outil parcourt le fichier par blocs et le coupe aux limites des lignes sans le charger en entier : la mémoire utilisée reste faible."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel": {
    name: "Diviser Excel",
    title: "Diviser un fichier Excel en plusieurs fichiers, gratuit",
    h1: ["Diviser une feuille Excel", "en plusieurs fichiers."],
    description:
      "Divisez une feuille Excel en plusieurs classeurs plus petits par nombre de lignes, dans votre navigateur. En-tête conservé. Gratuit, sans envoi ni inscription.",
    lede: "Transformez une longue feuille de calcul en plusieurs classeurs plus petits. Choisissez le nombre de lignes de chaque fichier : chaque partie conserve la ligne d'en-tête.",
    steps: [
      ["Déposez votre classeur", "Ajoutez un fichier .xlsx ou .xls et choisissez la feuille à diviser."],
      ["Définissez la taille de chaque partie", "Saisissez le nombre de lignes par fichier ou le nombre de fichiers souhaité."],
      ["Téléchargez les parties", "Chaque partie est enregistrée dans son propre classeur. Téléchargez-les une à une ou ensemble dans un ZIP."],
    ],
    points: [
      ["Choisissez la feuille", "Si le classeur contient plusieurs feuilles, vous choisissez celle à diviser."],
      ["Sortie Excel ou CSV", "Les parties sont écrites en .xlsx par défaut, ou en CSV si elles alimentent un autre système."],
      ["En-tête dans chaque partie", "Chaque fichier commence par la ligne d'en-tête d'origine et se comprend donc à lui seul."],
    ],
    faqs: [
      WHICH_SHEET,
      ["Puis-je diviser un fichier Excel en parties égales ?", "Oui. Passez du nombre de lignes par fichier au nombre de fichiers et les lignes sont réparties aussi équitablement que possible."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-sheets": {
    name: "Séparer feuilles Excel",
    title: "Séparer les feuilles Excel en fichiers distincts",
    h1: ["Séparer les feuilles Excel", "en fichiers distincts."],
    description:
      "Enregistrez chaque feuille d'un classeur Excel dans son propre fichier, dans votre navigateur. Chaque onglet devient un .xlsx ou un CSV. Sans envoi ni macro.",
    lede: "Un classeur, de nombreux onglets, et il vous faut un fichier pour chacun. Déposez-le et chaque feuille est enregistrée séparément, sous le nom de son onglet.",
    steps: [
      ["Déposez votre classeur", "Ajoutez le fichier Excel. Toutes ses feuilles sont détectées."],
      ["Choisissez un fichier par feuille", "Ce mode est déjà sélectionné. Indiquez si chaque feuille doit être enregistrée en Excel ou en CSV."],
      ["Téléchargez les fichiers", "Récupérez un fichier par feuille, séparément ou regroupés dans un ZIP."],
    ],
    points: [
      ["Nommés d'après les onglets", "Chaque fichier de sortie porte le nom du classeur et celui de la feuille : rien à renommer à la main."],
      ["Excel ou CSV", "Gardez les feuilles en classeurs .xlsx ou transformez chacune en CSV pour l'importer ailleurs."],
      ["Aucune macro nécessaire", "La solution classique est un script VBA. Cet outil fait le même travail sans activer les macros."],
    ],
    faqs: [
      ["Comment les fichiers sont-ils nommés ?", "Chaque fichier porte le nom du classeur d'origine suivi du nom de la feuille, par exemple budget-Janvier.xlsx."],
      ["Puis-je exporter chaque feuille en CSV ?", "Oui. Choisissez CSV comme format de sortie et chaque feuille devient son propre fichier CSV en UTF-8."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-csv-by-column": {
    name: "CSV par colonne",
    title: "Diviser un CSV selon les valeurs d'une colonne, gratuit",
    h1: ["Diviser un CSV", "selon les valeurs d'une colonne."],
    description:
      "Divisez un CSV en fichiers distincts selon les valeurs d'une colonne : un fichier par pays, par client ou par catégorie. Dans votre navigateur, sans envoi.",
    lede: "Obtenez un fichier par région, par client ou par statut. Choisissez une colonne et chaque valeur distincte qu'elle contient devient son propre CSV, avec la ligne d'en-tête.",
    steps: [
      ["Déposez votre CSV", "Le fichier est ouvert sur votre appareil et ses colonnes sont listées."],
      ["Choisissez la colonne de division", "Sélectionnez la colonne dont les valeurs définissent les groupes, par exemple le pays ou le service."],
      ["Téléchargez un fichier par valeur", "Chaque groupe est enregistré dans son propre fichier, nommé d'après la valeur. Téléchargez-les ensemble dans un ZIP."],
    ],
    points: [
      ["Un fichier par valeur", "Les lignes qui ont la même valeur dans la colonne choisie se retrouvent ensemble dans le même fichier."],
      ["Des fichiers déjà nommés", "Chaque fichier porte le nom de la valeur qu'il contient : vous voyez d'un coup d'œil lequel est lequel."],
      ["En-tête conservé partout", "Chaque fichier de sortie commence par la ligne d'en-tête d'origine."],
    ],
    faqs: [
      ["Que deviennent les lignes dont la colonne est vide ?", "Elles sont regroupées dans un fichier à part : aucune ligne n'est perdue."],
      ["Combien de fichiers peut-il créer ?", "Jusqu'à 2 000. Si la colonne contient davantage de valeurs distinctes, il s'agit sans doute d'une colonne d'identifiants plutôt que d'une catégorie, et l'outil vous demande d'en choisir une autre."],
      ["Les valeurs sont-elles comparées à l'identique ?", "Oui. Les valeurs sont comparées telles qu'elles sont écrites : Paris et paris forment donc deux groupes. Passez d'abord le fichier dans l'outil de nettoyage ou de recherche et remplacement si vous devez les uniformiser."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-by-column": {
    name: "Excel par colonne",
    title: "Diviser un fichier Excel selon une colonne, gratuit",
    h1: ["Diviser une feuille Excel", "selon les valeurs d'une colonne."],
    description:
      "Divisez une feuille Excel en plusieurs fichiers selon les valeurs d'une colonne, un classeur par groupe. Gratuit, dans votre navigateur, sans envoi ni VBA.",
    lede: "Envoyez à chaque responsable uniquement ses propres lignes. Choisissez une colonne et la feuille est répartie en un classeur par valeur distincte.",
    steps: [
      ["Déposez votre classeur", "Ajoutez un fichier .xlsx ou .xls et choisissez la feuille à traiter."],
      ["Choisissez la colonne de division", "Sélectionnez la colonne qui définit les groupes, par exemple la région, le responsable ou le mois."],
      ["Téléchargez un fichier par valeur", "Chaque groupe devient son propre classeur, nommé d'après la valeur. Téléchargez-les dans un ZIP."],
    ],
    points: [
      ["Remplace une macro VBA", "C'est une tâche que l'on règle d'habitude avec un script. Ici, elle prend quelques secondes et aucun code."],
      ["Sortie Excel ou CSV", "Enregistrez chaque groupe en classeur .xlsx ou en fichier CSV."],
      ["En-tête dans chaque fichier", "Chaque fichier de sortie commence par la ligne d'en-tête de la feuille d'origine."],
    ],
    faqs: [
      WHICH_SHEET,
      ["Combien de fichiers peut-il créer ?", "Jusqu'à 2 000, soit un par valeur distincte de la colonne que vous choisissez."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "join-csv-files": {
    name: "Joindre CSV",
    title: "Joindre deux fichiers CSV sur une colonne, gratuit",
    h1: ["Joindre deux fichiers CSV", "sur une colonne commune."],
    description:
      "Joignez deux fichiers CSV sur une colonne clé commune, comme avec RECHERCHEV ou une jointure SQL. Ajoutez les colonnes d'un fichier à l'autre, sans envoi.",
    lede: "Faites apparaître le nom du client dans le fichier des commandes, ou les prix dans une liste de produits. Choisissez la colonne clé de chaque fichier et les colonnes correspondantes sont ajoutées à chaque ligne.",
    steps: [
      ["Ajoutez les deux fichiers", "Déposez le fichier principal à gauche et, à droite, le fichier dans lequel chercher les valeurs."],
      ["Choisissez les colonnes clés", "Sélectionnez dans chaque fichier la colonne qui contient la valeur commune, par exemple un identifiant, une référence produit ou un e-mail."],
      ["Téléchargez le fichier joint", "Chaque ligne du fichier principal reçoit les colonnes correspondantes du fichier de référence. Enregistrez-le en CSV ou en Excel."],
    ],
    points: [
      ["RECHERCHEV sans la formule", "Pas de plages, pas de numéros d'index de colonne et pas d'erreurs #N/A à traquer."],
      ["Les clés peuvent porter des noms différents", "La colonne clé n'a pas besoin du même en-tête dans les deux fichiers. Vous choisissez chacune."],
      ["Voyez ce qui n'a pas trouvé de correspondance", "Le résultat indique combien de lignes ont trouvé une correspondance et combien n'en ont pas."],
    ],
    faqs: [
      ["S'agit-il d'une jointure gauche ou d'une jointure interne ?", "Par défaut, c'est une jointure gauche (left join) : toutes les lignes du fichier principal sont conservées et les colonnes ajoutées restent vides en l'absence de correspondance. Cochez l'option qui ne garde que les lignes avec une correspondance pour écarter les autres, ce qui donne une jointure interne (inner join)."],
      ["Et si une clé apparaît plusieurs fois dans le fichier de référence ?", "La première ligne correspondante est utilisée, comme le fait RECHERCHEV."],
      ["Les colonnes clés doivent-elles porter le même nom ?", "Non. Vous sélectionnez la colonne clé de chaque fichier séparément : customer_id dans un fichier peut donc être associé à id dans l'autre."],
      PRIVATE,
      FREE,
    ],
  },
  "join-excel-files": {
    name: "Joindre Excel",
    title: "RECHERCHEV entre deux fichiers Excel en ligne, gratuit",
    h1: ["Joindre deux fichiers Excel", "sans formule RECHERCHEV."],
    description:
      "Recherchez des valeurs entre deux fichiers Excel et ajoutez les colonnes correspondantes, sans écrire de RECHERCHEV (VLOOKUP) ni de RECHERCHEX. Sans envoi.",
    lede: "Oubliez la formule, les références absolues et les erreurs #N/A. Déposez deux classeurs, choisissez la colonne qu'ils ont en commun et les données correspondantes sont réunies dans une seule feuille.",
    steps: [
      ["Ajoutez les deux classeurs", "Déposez le classeur principal à gauche et le classeur de référence à droite, puis choisissez la feuille dans chacun."],
      ["Choisissez les colonnes clés", "Sélectionnez dans chaque feuille la colonne qui contient la valeur commune."],
      ["Téléchargez la feuille jointe", "La feuille principale est enregistrée avec les colonnes de référence ajoutées à chaque ligne correspondante."],
    ],
    points: [
      ["Toutes les colonnes d'un coup", "Une RECHERCHEV renvoie une colonne par formule. Ici, toutes les colonnes de la feuille de référence sont rapatriées en une seule étape."],
      ["Aucune référence rompue", "Le résultat ne contient que des valeurs : rien ne casse lorsque l'autre classeur est déplacé ou fermé."],
      ["Correspondances tolérantes", "Vous pouvez ignorer les majuscules et minuscules, et les espaces en début et en fin de valeur sont toujours ignorés."],
    ],
    faqs: [
      ["Quelle différence avec RECHERCHEV (VLOOKUP) ?", "Le résultat est le même que si vous recherchiez chaque colonne avec RECHERCHEV avant de coller en valeurs. Vous n'écrivez aucune formule, la colonne clé peut se trouver n'importe où dans la feuille et le fichier obtenu ne dépend pas de l'ouverture de l'autre classeur."],
      ["Que deviennent les lignes sans correspondance ?", "Elles sont conservées, avec les colonnes ajoutées laissées vides, sauf si vous cochez l'option qui ne garde que les lignes avec une correspondance."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
