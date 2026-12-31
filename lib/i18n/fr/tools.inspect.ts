// Comparer et consulter.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE } from "./tools.shared.ts";

export const inspect = {
  "compare-csv-files": {
    name: "Comparer CSV",
    title: "Comparer deux fichiers CSV en ligne, outil gratuit",
    h1: ["Comparer deux fichiers CSV", "et voir ce qui a changé."],
    description:
      "Comparez deux fichiers CSV et voyez les lignes ajoutées, supprimées et modifiées, cellules modifiées en évidence. Dans votre navigateur, sans envoi de données.",
    lede: "Découvrez précisément ce qui diffère entre l'export de la semaine dernière et celui d'aujourd'hui. Les lignes sont associées par une colonne clé : un changement d'ordre ne crée donc pas de bruit.",
    steps: [
      ["Ajoutez les deux fichiers", "Déposez le fichier d'origine à gauche et le fichier le plus récent à droite."],
      ["Choisissez comment associer les lignes", "Sélectionnez une colonne clé, par exemple un identifiant ou un e-mail, ou comparez ligne par ligne dans l'ordre."],
      ["Examinez les différences", "Les lignes ajoutées, supprimées et modifiées sont listées, avec les cellules modifiées signalées. Téléchargez le résultat sous forme de rapport."],
    ],
    points: [
      ["Association par clé, pas par ligne", "Les lignes sont appariées grâce à une colonne que vous choisissez : un fichier simplement retrié n'est pas signalé comme entièrement différent."],
      ["Modifications au niveau de la cellule", "Pour les lignes modifiées, vous voyez l'ancienne et la nouvelle valeur côte à côte, dans la cellule concernée."],
      ["Rapport exportable", "Enregistrez toutes les différences dans un CSV à partager ou à conserver comme piste d'audit."],
    ],
    faqs: [
      ["Comment les lignes des deux fichiers sont-elles associées ?", "Choisissez une colonne clé qui identifie chaque enregistrement, par exemple un identifiant. Les lignes ayant la même clé sont comparées cellule par cellule. S'il n'existe pas de colonne de ce type, choisissez la position de la ligne et les fichiers sont comparés ligne à ligne."],
      ["Et si les lignes ne sont pas dans le même ordre ?", "Utilisez une colonne clé. Les lignes sont alors associées par la valeur de leur clé, où qu'elles se trouvent : l'ordre n'a pas d'importance."],
      ["Et si les colonnes ne sont pas dans le même ordre ?", "Les colonnes sont associées par nom d'en-tête, pas par position. Une colonne qui n'existe que dans un fichier apparaît sous forme de valeurs ajoutées ou supprimées."],
      PRIVATE,
      FREE,
    ],
  },
  "compare-excel-files": {
    name: "Comparer Excel",
    title: "Comparer deux fichiers Excel : trouver les différences",
    h1: ["Comparer deux fichiers Excel", "pour repérer les différences."],
    description:
      "Comparez deux feuilles Excel et repérez les différences : lignes ajoutées, lignes supprimées, cellules modifiées. Gratuit, dans votre navigateur, sans envoi.",
    lede: "Deux versions du même classeur et aucune idée de ce qui a changé ? Déposez-les toutes les deux et obtenez la liste claire des lignes nouvelles, manquantes et modifiées.",
    steps: [
      ["Ajoutez les deux classeurs", "Déposez l'ancienne version à gauche et la plus récente à droite, puis choisissez la feuille dans chacune."],
      ["Choisissez comment associer les lignes", "Associez-les par une colonne clé, par exemple un numéro de facture, ou comparez par position de ligne."],
      ["Examinez les différences", "Chaque ligne ajoutée, supprimée ou modifiée est listée, avec l'ancienne et la nouvelle valeur des cellules modifiées."],
    ],
    points: [
      ["Comparer des versions sans complément", "Pas de complément Inquire, pas de formules, pas de macro. Deux fichiers et un résultat."],
      ["Choisissez les feuilles", "Comparez n'importe quelle feuille du premier classeur à n'importe quelle feuille du second."],
      ["Rapport de différences à partager", "Téléchargez les différences dans un fichier que vous pouvez envoyer à un collègue."],
    ],
    faqs: [
      ["Compare-t-il les formules ou les valeurs ?", "Les valeurs. La comparaison porte sur ce que chaque cellule affiche : une formule qui produit désormais un résultat différent est signalée comme une valeur modifiée."],
      ["Puis-je comparer deux feuilles du même classeur ?", "Oui. Ajoutez le même classeur des deux côtés et sélectionnez une feuille différente pour chacun."],
      ["La mise en forme compte-t-elle comme une différence ?", "Non. Les couleurs, les polices et les largeurs de colonne sont ignorées. Seul le contenu des cellules est comparé."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-viewer": {
    name: "Visionneuse CSV",
    title: "Visionneuse CSV : ouvrir un gros fichier CSV en ligne",
    h1: ["Ouvrir un CSV", "trop volumineux pour Excel."],
    description:
      "Ouvrez et parcourez des fichiers CSV de plusieurs millions de lignes qu'Excel ne peut pas charger. Visionneuse gratuite dans votre navigateur, sans envoi.",
    lede: "Excel s'arrête à 1 048 576 lignes et ralentit bien avant. Cette visionneuse indexe le fichier sur votre disque et affiche n'importe quelle ligne instantanément, même dans un fichier de plusieurs gigaoctets.",
    steps: [
      ["Déposez votre CSV", "Choisissez le fichier. Il reste sur votre ordinateur et est lu par petits morceaux."],
      ["Patientez pendant l'indexation", "SheetUtils parcourt le fichier une fois pour compter les lignes. Un gigaoctet prend en général quelques secondes."],
      ["Faites défiler ou allez à une ligne", "Parcourez tout le tableau, ou saisissez un numéro de ligne pour y accéder directement."],
    ],
    points: [
      ["Aucune limite de lignes", "Des dizaines de millions de lignes ne posent pas de problème, car seules les lignes affichées à l'écran sont lues en mémoire."],
      ["Accès immédiat à une ligne", "Allez directement à la ligne 5 000 000 sans faire défiler tout ce qui précède."],
      ["Ouvre aussi d'autres formats", "Les fichiers Excel, TSV et JSON peuvent être consultés dans la même grille."],
    ],
    faqs: [
      ["Comment peut-elle ouvrir des fichiers qu'Excel ne peut pas ouvrir ?", "Excel charge le fichier entier en mémoire et s'arrête à une limite stricte de 1 048 576 lignes. Cette visionneuse construit un index léger indiquant où commence chaque ligne, puis ne lit que les quelques lignes visibles à l'écran."],
      ["Quelle taille de CSV puis-je ouvrir ?", "Des fichiers de plusieurs gigaoctets comptant des dizaines de millions de lignes fonctionnent sur un ordinateur portable ordinaire, puisque le fichier lui-même n'est jamais gardé en mémoire."],
      ["Puis-je modifier le fichier ?", "Non, la visionneuse est en lecture seule. Pour travailler sur un fichier énorme dans Excel, utilisez l'outil de division afin de le découper en parties inférieures à la limite de lignes."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-viewer": {
    name: "Visionneuse Excel",
    title: "Visionneuse Excel en ligne : ouvrir un XLSX sans Excel",
    h1: ["Ouvrir un fichier Excel", "sans Excel."],
    description:
      "Consultez des fichiers .xlsx et .xls en ligne sans Microsoft Excel. Une visionneuse gratuite qui fonctionne dans votre navigateur, sans envoi sur un serveur.",
    lede: "On vous a envoyé une feuille de calcul et cet ordinateur n'a pas Office. Déposez le fichier pour lire toutes ses feuilles, sans rien installer et sans rien envoyer.",
    steps: [
      ["Déposez votre classeur", "Choisissez un fichier .xlsx, .xls, .xlsm, .xlsb ou .ods. Il est ouvert dans votre navigateur."],
      ["Choisissez une feuille", "Passez d'une feuille du classeur à l'autre depuis le menu des feuilles."],
      ["Parcourez les données", "Faites défiler les lignes ou allez directement à un numéro de ligne."],
    ],
    points: [
      ["Aucune licence Office nécessaire", "Lisez des feuilles de calcul sur tout appareil doté d'un navigateur, y compris les Chromebooks et les ordinateurs partagés."],
      ["Confidentiel par nature", "Contrairement aux visionneuses dans le cloud, le classeur n'est envoyé sur les serveurs de personne pour être affiché."],
      ["Toutes les feuilles accessibles", "Chaque feuille du classeur peut être ouverte, pas seulement la première."],
    ],
    faqs: [
      ["Puis-je ouvrir un fichier .xlsx sans avoir Excel ?", "Oui. La visionneuse lit le classeur directement dans votre navigateur : vous n'avez besoin ni d'Excel, ni d'un compte Microsoft, ni d'aucun autre logiciel."],
      ["Quels formats Excel peut-elle ouvrir ?", "Elle ouvre les fichiers .xlsx, .xls, .xlsm, .xlsb et OpenDocument .ods, ainsi que les fichiers CSV, TSV et JSON."],
      ["Affiche-t-elle la mise en forme et les graphiques ?", "Non. Elle affiche les valeurs de chaque cellule dans une grille simple. Les couleurs, les graphiques et les images ne sont pas affichés."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-row-counter": {
    name: "Compteur de lignes CSV",
    title: "Compter les lignes d'un fichier CSV en ligne",
    h1: ["Compter les lignes", "d'un fichier CSV."],
    description:
      "Comptez les lignes et les colonnes de fichiers CSV, Excel et JSON de toute taille, dans votre navigateur. Même pour les fichiers trop gros à ouvrir. Sans envoi.",
    lede: "Sachez combien d'enregistrements contient un fichier sans l'ouvrir. Les fichiers CSV de plusieurs gigaoctets sont comptés en quelques secondes, et plusieurs fichiers peuvent être additionnés d'un coup.",
    steps: [
      ["Déposez vos fichiers", "Ajoutez un ou plusieurs fichiers. Les fichiers CSV sont parcourus par blocs directement depuis votre disque."],
      ["Patientez un instant", "Les lignes sont comptées au fil de la lecture. Même les très gros fichiers sont traités rapidement."],
      ["Lisez les totaux", "Consultez le nombre de lignes et de colonnes de chaque fichier, ainsi que le total pour l'ensemble."],
    ],
    points: [
      ["Compte les enregistrements, pas les lignes de texte", "Les sauts de ligne à l'intérieur des cellules entre guillemets sont gérés correctement : le total correspond au nombre d'enregistrements."],
      ["Toute taille", "Les fichiers dépassant de loin la limite de 1 048 576 lignes d'Excel sont comptés sans être chargés en mémoire."],
      ["Plusieurs fichiers à la fois", "Déposez tout un lot pour obtenir le décompte par fichier et le total général."],
    ],
    faqs: [
      ["La ligne d'en-tête est-elle comprise dans le total ?", "Non. Le total correspond au nombre de lignes de données, sans la ligne d'en-tête."],
      ["Pourquoi le total diffère-t-il du nombre de lignes de texte ?", "Une cellule peut contenir des sauts de ligne lorsqu'elle est entre guillemets. Compter les lignes de texte reviendrait à compter un tel enregistrement plusieurs fois. Cet outil compte les enregistrements, c'est-à-dire ce que verrait une base de données ou Excel."],
      ["Comment savoir si mon fichier est trop volumineux pour Excel ?", "Si le fichier compte plus de 1 048 575 lignes de données, il ne tiendra pas dans une seule feuille Excel. Utilisez l'outil de division pour le découper en parties, ou ouvrez-le avec la visionneuse."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
