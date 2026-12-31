// Convertir.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE, TSV_VS_CSV, convertSteps } from "./tools.shared.ts";

export const convert = {
  "csv-to-excel": {
    name: "CSV vers Excel",
    title: "Convertir CSV en Excel (XLSX) en ligne, gratuit",
    h1: ["Convertir un CSV", "en Excel."],
    description:
      "Convertissez un CSV en Excel (.xlsx) dans votre navigateur. Zéros de début et longs nombres conservés, séparateur détecté automatiquement, aucun envoi.",
    lede: "Obtenez un vrai fichier .xlsx à partir de n'importe quel CSV, sans l'assistant d'importation d'Excel. Les codes postaux gardent leurs zéros de début et les longs identifiants ne passent pas en notation scientifique.",
    steps: convertSteps("CSV", "Excel"),
    points: [
      ["Les zéros de début sont conservés", "Les valeurs telles que 00123 sont stockées en texte : codes postaux, numéros de téléphone et références produit s'affichent comme il faut."],
      ["Séparateur détecté pour vous", "Les fichiers séparés par des virgules, des points-virgules, des tabulations ou des barres verticales sont tous reconnus automatiquement."],
      ["Conversion par lot", "Convertissez de nombreux fichiers CSV en une seule fois et téléchargez-les ensemble."],
    ],
    faqs: [
      ["Les zéros de début sont-ils conservés ?", "Oui. Une valeur qui commence par un zéro, comme 00123, est écrite en texte et non en nombre : Excel ne supprime donc pas les zéros."],
      ["Les longs nombres passent-ils en notation scientifique ?", "Non. Les nombres de plus de 15 chiffres, comme les numéros de carte ou de suivi, sont conservés en texte, car Excel ne peut pas les stocker avec précision sous forme de nombres."],
      ["Fonctionne-t-il avec les CSV séparés par des points-virgules ?", "Oui. Le séparateur est détecté automatiquement, ce qui couvre les CSV à points-virgules produits par Excel en France et dans de nombreux pays européens."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-csv": {
    name: "Excel vers CSV",
    title: "Convertir Excel en CSV en ligne, gratuit",
    h1: ["Convertir un fichier Excel", "en CSV."],
    description:
      "Convertissez un fichier Excel (.xlsx, .xls) en CSV dans votre navigateur. Chaque feuille devient un fichier CSV en UTF-8. Gratuit, sans inscription ni envoi.",
    lede: "Transformez un classeur en CSV UTF-8 propre, accepté par n'importe quelle base de données, n'importe quel script ou formulaire d'import. Un classeur de plusieurs feuilles donne un CSV par feuille.",
    steps: convertSteps("Excel", "CSV"),
    points: [
      ["Un CSV par feuille", "Les classeurs de plusieurs feuilles sont exportés feuille par feuille, chaque fichier portant le nom de sa feuille."],
      ["De l'UTF-8 qu'Excel rouvre correctement", "Les accents et les caractères non latins sont préservés et restent lisibles si vous rouvrez le CSV dans Excel."],
      ["Lit les anciens formats", "Fonctionne avec les fichiers .xlsx, .xls, .xlsm, .xlsb et OpenDocument .ods."],
    ],
    faqs: [
      ["Que se passe-t-il avec un classeur de plusieurs feuilles ?", "Un fichier CSV ne contient qu'un seul tableau : chaque feuille est donc enregistrée dans un CSV distinct, nommé d'après le classeur et la feuille. Ils sont regroupés dans un ZIP à télécharger."],
      ["Dans quel encodage le CSV est-il enregistré ?", "En UTF-8. Lorsque les données contiennent des caractères accentués ou non latins, une marque d'ordre d'octets (BOM) est ajoutée pour qu'Excel les affiche correctement."],
      ["Comment les dates sont-elles exportées ?", "Les dates sont écrites au format année-mois-jour, par exemple 2026-03-14, qui se trie correctement et que la plupart des systèmes comprennent."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-json": {
    name: "CSV vers JSON",
    title: "Convertir CSV en JSON en ligne, gratuit",
    h1: ["Convertir un CSV", "en JSON."],
    description:
      "Convertissez un CSV en tableau JSON d'objets dans votre navigateur. Les en-têtes deviennent les clés et les nombres sont typés. Rien ne quitte votre ordinateur.",
    lede: "Transformez les lignes en un tableau d'objets prêt pour une API ou un script. La ligne d'en-tête fournit les clés et les nombres simples sont écrits comme des nombres JSON.",
    steps: convertSteps("CSV", "JSON"),
    points: [
      ["Tableau d'objets", "Chaque ligne devient un objet dont les clés sont vos en-têtes de colonne."],
      ["Des types cohérents", "Les nombres simples deviennent des nombres JSON. Les codes avec des zéros de début restent des chaînes pour ne pas être altérés."],
      ["Un résultat lisible", "Le JSON est indenté et prêt à être collé dans du code ou dans le corps d'une requête."],
    ],
    faqs: [
      ["À quoi ressemble le JSON obtenu ?", "À un tableau contenant un objet par ligne. Chaque objet utilise la ligne d'en-tête pour ses clés, par exemple [{\"id\": 1, \"name\": \"Ann\"}]."],
      ["Les nombres sont-ils convertis en nombres JSON ?", "Les valeurs numériques simples le sont. Les valeurs avec des zéros de début et les nombres de plus de 15 chiffres restent des chaînes pour éviter toute perte d'information."],
      ["Et si un en-tête est vide ou répété ?", "Les en-têtes vides sont nommés column_1, column_2, etc., et les en-têtes répétés reçoivent un suffixe numérique : chaque clé d'un objet est donc unique."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-csv": {
    name: "JSON vers CSV",
    title: "Convertir JSON en CSV en ligne, gratuit",
    h1: ["Convertir du JSON", "en CSV."],
    description:
      "Convertissez un tableau JSON en CSV dans votre navigateur. Les objets imbriqués sont aplatis en colonnes avec la notation pointée. Gratuit, sans envoi.",
    lede: "Transformez la réponse d'une API en feuille de calcul. Les objets imbriqués sont aplatis en colonnes telles que address.city, et les enregistrements auxquels il manque des clés reçoivent simplement des cellules vides.",
    steps: convertSteps("JSON", "CSV"),
    points: [
      ["Données imbriquées aplaties", "Les objets contenus dans d'autres objets deviennent des colonnes nommées en notation pointée : rien ne se perd dans un bloc illisible."],
      ["Gère les enregistrements inégaux", "Les colonnes réunissent toutes les clés présentes dans les enregistrements. Les valeurs manquantes deviennent des cellules vides."],
      ["Comprend les enveloppes d'API", "Une réponse de la forme {\"data\": [...]} est reconnue et la liste qu'elle contient est utilisée."],
    ],
    faqs: [
      ["Comment les objets imbriqués sont-ils traités ?", "Ils sont aplatis. Un enregistrement comme {\"user\": {\"name\": \"Ann\"}} produit une colonne appelée user.name. Les tableaux contenus dans un enregistrement sont conservés sous forme de texte JSON dans une seule cellule."],
      ["Quelle structure JSON est prise en charge ?", "Le cas habituel est un tableau d'objets. Un tableau de tableaux fonctionne aussi, de même qu'un objet qui enveloppe un seul tableau, comme {\"data\": [...]}."],
      ["Et si les enregistrements n'ont pas les mêmes clés ?", "Chaque clé présente dans au moins un enregistrement devient une colonne, dans l'ordre de première apparition. Les enregistrements auxquels il manque une clé reçoivent une cellule vide."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-json": {
    name: "Excel vers JSON",
    title: "Convertir Excel en JSON en ligne, gratuit",
    h1: ["Convertir un fichier Excel", "en JSON."],
    description:
      "Convertissez une feuille Excel en JSON dans votre navigateur. Chaque ligne devient un objet dont les clés sont les en-têtes de colonne. Sans envoi ni compte.",
    lede: "Exportez une feuille de calcul en JSON pour une application web, un fichier de configuration ou un script. Les lignes deviennent des objets, les en-têtes des clés, et les feuilles multiples sont regroupées par nom de feuille.",
    steps: convertSteps("Excel", "JSON"),
    points: [
      ["Les lignes deviennent des objets", "La première ligne de la feuille fournit les clés de chaque objet."],
      ["Gère plusieurs feuilles", "Un classeur de plusieurs feuilles produit un seul objet JSON contenant un tableau par feuille."],
      ["Valeurs typées", "Les cellules numériques sont écrites comme des nombres et le texte reste du texte."],
    ],
    faqs: [
      ["Que se passe-t-il avec plusieurs feuilles ?", "Un classeur d'une seule feuille devient un tableau JSON. Avec plusieurs feuilles, le résultat est un objet dont les clés sont les noms des feuilles et dont les valeurs sont des tableaux de lignes."],
      ["Comment les dates sont-elles écrites ?", "Les dates sont exportées en texte au format année-mois-jour, par exemple 2026-03-14."],
      ["La première ligne doit-elle être un en-tête ?", "Oui. La première ligne sert de clés aux objets. Les en-têtes vides reçoivent des noms tels que column_3."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-excel": {
    name: "JSON vers Excel",
    title: "Convertir JSON en Excel (XLSX) en ligne, gratuit",
    h1: ["Convertir du JSON", "en Excel."],
    description:
      "Convertissez du JSON en fichier Excel .xlsx dans votre navigateur. Les champs imbriqués sont aplatis en colonnes. Gratuit, sans inscription ni envoi de fichier.",
    lede: "Ouvrez un export d'API dans Excel sans écrire de script. Chaque enregistrement devient une ligne et les champs imbriqués deviennent des colonnes à part entière.",
    steps: convertSteps("JSON", "Excel"),
    points: [
      ["Directement en .xlsx", "Évitez le CSV intermédiaire et obtenez un classeur qui s'ouvre avec les bonnes colonnes."],
      ["Champs imbriqués en colonnes", "Les objets contenus dans les enregistrements sont aplatis en notation pointée, comme customer.email."],
      ["Des feuilles d'après les clés", "Un objet JSON composé de plusieurs tableaux nommés devient un classeur avec une feuille par tableau."],
    ],
    faqs: [
      ["Comment les objets imbriqués apparaissent-ils dans Excel ?", "Chaque champ imbriqué reçoit sa propre colonne, nommée en notation pointée. Par exemple, {\"address\": {\"city\": \"Pune\"}} devient une colonne appelée address.city."],
      ["Un seul fichier JSON peut-il créer plusieurs feuilles ?", "Oui. Si le fichier est un objet dont toutes les valeurs sont des tableaux, comme {\"orders\": [...], \"customers\": [...]}, chaque tableau devient sa propre feuille."],
      ["Y a-t-il une limite de lignes ?", "Une feuille Excel peut contenir 1 048 576 lignes. Si votre JSON compte davantage d'enregistrements, convertissez-le plutôt en CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-csv": {
    name: "TSV vers CSV",
    title: "Convertir TSV en CSV en ligne, gratuit",
    h1: ["Convertir un TSV", "en CSV."],
    description:
      "Convertissez des fichiers TSV séparés par des tabulations en CSV séparé par des virgules, dans votre navigateur. Guillemets gérés correctement, sans envoi.",
    lede: "Passez d'un export délimité par des tabulations à un CSV standard séparé par des virgules. Les cellules qui contiennent des virgules ou des guillemets sont correctement échappées : les colonnes restent alignées.",
    steps: convertSteps("TSV", "CSV"),
    points: [
      ["Guillemets corrects", "Les valeurs contenant des virgules, des guillemets ou des sauts de ligne sont entourées et échappées conformément au standard CSV."],
      ["Accepte les exports .txt", "Les fichiers .txt et .tab délimités par des tabulations sont acceptés au même titre que les .tsv."],
      ["Conversion par lot", "Convertissez tout le contenu d'un dossier en une fois."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["Que deviennent les valeurs qui contiennent des virgules ?", "Elles sont placées entre guillemets doubles dans le CSV, ce qui est la façon standard de garder une virgule à l'intérieur d'une seule cellule."],
      ["Puis-je convertir un fichier .txt délimité par des tabulations ?", "Oui. Les fichiers texte séparés par des tabulations portant l'extension .txt ou .tab sont traités comme les fichiers .tsv."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-tsv": {
    name: "CSV vers TSV",
    title: "Convertir CSV en TSV en ligne, gratuit",
    h1: ["Convertir un CSV", "en TSV."],
    description:
      "Convertissez un CSV séparé par des virgules en TSV séparé par des tabulations, dans votre navigateur. Idéal pour les imports en base de données.",
    lede: "Certaines bases de données et certains outils en ligne de commande veulent des tabulations, pas des virgules. Convertissez un CSV en valeurs séparées par des tabulations en un clic.",
    steps: convertSteps("CSV", "TSV"),
    points: [
      ["Prêt pour les chargements en masse", "Produit le format délimité par des tabulations qu'attendent de nombreuses commandes d'import de bases de données et de nombreux pipelines de données."],
      ["Séparateur détecté", "Les fichiers séparés par des virgules ou par des points-virgules sont reconnus automatiquement."],
      ["Fiable avec les valeurs délicates", "Les cellules contenant des tabulations ou des sauts de ligne sont mises entre guillemets : chaque enregistrement reste sur sa propre ligne."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["Quand utiliser le TSV plutôt que le CSV ?", "Utilisez le TSV lorsque vos données sont pleines de virgules, comme des adresses ou du texte libre, ou lorsque l'outil vers lequel vous importez demande des données délimitées par des tabulations."],
      ["Et si une cellule contient déjà une tabulation ?", "Cette cellule est placée entre guillemets doubles dans le fichier obtenu, pour que la tabulation ne soit pas prise pour un séparateur de colonnes."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-excel": {
    name: "TSV vers Excel",
    title: "Convertir TSV en Excel (XLSX) en ligne, gratuit",
    h1: ["Convertir un TSV", "en Excel."],
    description:
      "Convertissez des fichiers TSV ou TXT séparés par des tabulations en Excel .xlsx dans votre navigateur. Zéros de début conservés. Sans inscription ni envoi.",
    lede: "Transformez un export délimité par des tabulations en véritable classeur Excel, avec des identifiants et des codes conservés exactement tels qu'ils ont été écrits.",
    steps: convertSteps("TSV", "Excel"),
    points: [
      ["Pas d'assistant d'importation", "Évitez les étapes d'importation de texte d'Excel et obtenez un classeur dont les colonnes sont déjà séparées."],
      ["Codes conservés en texte", "Les zéros de début et les longs identifiants sont préservés au lieu d'être reformatés en nombres."],
      ["Accepte les .txt et .tab", "Tout fichier texte délimité par des tabulations convient, quelle que soit son extension."],
    ],
    faqs: [
      ["Excel va-t-il modifier mes identifiants ou mes noms de gènes ?", "Les valeurs avec des zéros de début et les nombres de plus de 15 chiffres sont stockés en texte. Le reste du texte est écrit exactement tel qu'il apparaît, et le convertisseur n'applique aucune conversion automatique en date."],
      TSV_VS_CSV,
      ["Puis-je convertir plusieurs fichiers TSV à la fois ?", "Oui. Chaque fichier devient son propre classeur et vous pouvez tous les télécharger dans un ZIP."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-tsv": {
    name: "Excel vers TSV",
    title: "Convertir Excel en TSV en ligne, gratuit",
    h1: ["Convertir un fichier Excel", "en TSV."],
    description:
      "Convertissez un fichier Excel (.xlsx, .xls) en TSV séparé par des tabulations, dans votre navigateur. Un TSV par feuille, en UTF-8. Gratuit, sans envoi.",
    lede: "Exportez un classeur en texte séparé par des tabulations pour un chargement en base de données ou un pipeline d'analyse. Chaque feuille est écrite dans son propre fichier UTF-8.",
    steps: convertSteps("Excel", "TSV"),
    points: [
      ["Un fichier par feuille", "Chaque feuille du classeur est exportée séparément et porte le nom de la feuille."],
      ["Sortie en UTF-8", "Les caractères spéciaux sont préservés dans un encodage que les outils modernes lisent par défaut."],
      ["Lit les anciens formats", "Accepte les fichiers .xlsx, .xls, .xlsm, .xlsb et .ods."],
    ],
    faqs: [
      ["Que se passe-t-il avec plusieurs feuilles ?", "Chaque feuille devient son propre fichier .tsv. S'il y en a plusieurs, les fichiers sont proposés ensemble dans un ZIP."],
      TSV_VS_CSV,
      ["Comment les dates sont-elles exportées ?", "En texte au format année-mois-jour, par exemple 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-markdown": {
    name: "CSV vers Markdown",
    title: "Convertir CSV en tableau Markdown en ligne, gratuit",
    h1: ["Convertir un CSV", "en tableau Markdown."],
    description:
      "Convertissez un CSV en tableau Markdown dans votre navigateur et copiez-le dans un README, une issue GitHub ou une page de documentation. Gratuit, sans envoi.",
    lede: "Collez des données dans un README, une pull request ou un wiki sous forme de vrai tableau. La première ligne devient l'en-tête et les barres verticales sont échappées pour vous.",
    steps: convertSteps("CSV", "Markdown"),
    points: [
      ["Tableaux au format GitHub", "Le résultat utilise la syntaxe de tableau à barres verticales comprise par GitHub, GitLab, Notion, Obsidian et la plupart des outils Markdown."],
      ["Copie en un clic", "Copiez le tableau dans le presse-papiers au lieu de télécharger un fichier."],
      ["Caractères spéciaux échappés", "Les barres verticales dans les cellules sont échappées et les sauts de ligne deviennent <br> : le tableau ne casse pas."],
    ],
    faqs: [
      ["Quelle variante de Markdown est produite ?", "Des tableaux à barres verticales au format GitHub Flavored Markdown : une ligne d'en-tête, une ligne de séparation faite de tirets, puis une ligne par ligne de données. Le rendu fonctionne sur GitHub, GitLab, Bitbucket et dans la plupart des outils de documentation."],
      ["Que deviennent les cellules qui contiennent une barre verticale ?", "La barre verticale est échappée par une barre oblique inverse : elle s'affiche comme du texte au lieu de commencer une nouvelle colonne."],
      ["Y a-t-il une limite de taille pour les tableaux Markdown ?", "Le convertisseur n'a pas de limite, mais les très longs tableaux sont difficiles à lire en Markdown. Au-delà de quelques centaines de lignes, mieux vaut en général faire un lien vers un fichier CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-markdown": {
    name: "Excel vers Markdown",
    title: "Convertir Excel en tableau Markdown en ligne, gratuit",
    h1: ["Convertir un fichier Excel", "en tableau Markdown."],
    description:
      "Convertissez une feuille Excel en tableau Markdown dans votre navigateur. Copiez-le dans un README, un wiki ou une issue. Sans envoi ni complément à installer.",
    lede: "Transférez un tableau d'une feuille de calcul vers une documentation sans le ressaisir. Chaque feuille devient un tableau Markdown à barres verticales que vous pouvez copier et coller.",
    steps: convertSteps("Excel", "Markdown"),
    points: [
      ["Aucun complément nécessaire", "Rien à installer dans Excel. Déposez le classeur et copiez le résultat."],
      ["Un tableau par feuille", "Les classeurs de plusieurs feuilles produisent un fichier Markdown distinct pour chacune."],
      ["Prêt pour la documentation", "Le résultat s'insère directement dans les README, les wikis, les issues et les pages de sites statiques."],
    ],
    faqs: [
      ["La mise en forme des cellules, comme le gras, est-elle conservée ?", "Non. Ce sont les valeurs qui sont converties, pas leur mise en forme. Ajoutez la mise en valeur Markdown à la main là où vous en avez besoin."],
      ["Qu'en est-il des cellules fusionnées ?", "Les tableaux Markdown ne peuvent pas représenter les cellules fusionnées. La valeur apparaît dans la première cellule de la zone fusionnée et les autres restent vides."],
      ["Puis-je convertir seulement une partie d'une feuille ?", "Toute la feuille est convertie. Pour exporter une sélection, copiez-la d'abord dans un nouveau classeur, ou supprimez les colonnes inutiles avec l'outil Colonnes."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-csv": {
    name: "Markdown vers CSV",
    title: "Convertir un tableau Markdown en CSV, gratuit",
    h1: ["Convertir un tableau Markdown", "en CSV."],
    description:
      "Extrayez les tableaux d'un fichier Markdown et convertissez-les en CSV dans votre navigateur. Compatible avec les tableaux à barres verticales de GitHub.",
    lede: "Récupérez les données d'un README ou d'une page de wiki. Chaque tableau à barres verticales du fichier Markdown est repéré et enregistré en CSV.",
    steps: convertSteps("Markdown", "CSV"),
    points: [
      ["Repère tous les tableaux", "Tous les tableaux à barres verticales du document sont détectés et chacun est exporté dans son propre CSV."],
      ["Ignore le reste", "Les titres, les paragraphes et le code qui entourent les tableaux sont laissés de côté."],
      ["Rétablit le contenu des cellules", "Les barres verticales échappées et les sauts de ligne <br> redeviennent des caractères normaux."],
    ],
    faqs: [
      ["Quels tableaux Markdown sont reconnus ?", "Les tableaux à barres verticales, ceux qu'utilisent GitHub, GitLab et la plupart des éditeurs, où les colonnes sont séparées par le caractère | et où l'en-tête est suivi d'une ligne de tirets."],
      ["Et si le fichier contient plusieurs tableaux ?", "Chaque tableau est exporté dans un fichier CSV distinct, numéroté selon son ordre d'apparition, et vous pouvez les télécharger ensemble dans un ZIP."],
      ["La mise en forme dans les cellules est-elle supprimée ?", "Non. Le Markdown présent dans une cellule, comme **gras** ou des liens, est conservé tel quel : à vous de décider quoi en faire."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-excel": {
    name: "Markdown vers Excel",
    title: "Convertir un tableau Markdown en Excel, gratuit",
    h1: ["Convertir un tableau Markdown", "en Excel."],
    description:
      "Convertissez des tableaux Markdown en classeur Excel .xlsx dans votre navigateur. Chaque tableau devient une feuille. Gratuit, sans inscription ni envoi.",
    lede: "Faites passer un tableau d'une documentation à un tableur pour le trier et faire des calculs. Chaque tableau du fichier Markdown devient une feuille d'un même classeur.",
    steps: convertSteps("Markdown", "Excel"),
    points: [
      ["Une feuille par tableau", "Un document contenant plusieurs tableaux devient un seul classeur avec une feuille pour chacun."],
      ["Des nombres prêts à l'emploi", "Les cellules numériques sont stockées comme des nombres : vous pouvez les additionner et en faire des graphiques tout de suite."],
      ["Fonctionne avec tout fichier .md", "README, journaux de modifications, exports de wiki et notes conviennent tous."],
    ],
    faqs: [
      ["Comment plusieurs tableaux sont-ils traités ?", "Chaque tableau trouvé dans le fichier est placé sur sa propre feuille, nommée Table 1, Table 2, etc."],
      ["Dois-je d'abord nettoyer le Markdown ?", "Non. Le texte qui ne fait pas partie d'un tableau est ignoré : vous pouvez déposer un document complet."],
      ["L'alignement des colonnes est-il conservé ?", "Non. Les marqueurs d'alignement de la ligne de séparation sont lus mais pas appliqués, car ils décrivent la présentation et non les données."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-sql": {
    name: "CSV vers SQL",
    title: "Convertir CSV en SQL : instructions INSERT, gratuit",
    h1: ["Convertir un CSV", "en instructions SQL INSERT."],
    description:
      "Convertissez un CSV en SQL dans votre navigateur : une instruction CREATE TABLE et des INSERT correctement échappés, avec types de colonnes déduits. Sans envoi.",
    lede: "Chargez un CSV dans une base de données sans assistant d'importation. Vous obtenez une instruction CREATE TABLE avec des types de colonnes déduits et des instructions INSERT regroupées par lots, prêtes à être exécutées.",
    steps: convertSteps("CSV", "SQL"),
    points: [
      ["Types déduits", "Les colonnes qui ne contiennent que des nombres entiers deviennent INTEGER, les décimaux REAL et tout le reste TEXT."],
      ["Échappement sûr", "Les apostrophes à l'intérieur des valeurs sont échappées et les cellules vides sont écrites NULL."],
      ["Fonctionne presque partout", "Les instructions utilisent du SQL standard, compatible avec PostgreSQL, MySQL, MariaDB et SQLite."],
    ],
    faqs: [
      ["Avec quelles bases de données le SQL fonctionne-t-il ?", "Le résultat est du SQL standard avec des instructions INSERT multilignes, acceptées par PostgreSQL, MySQL, MariaDB et SQLite. Pour SQL Server, notez qu'un seul INSERT est limité à 1 000 lignes, seuil que les lots de 500 lignes ne dépassent pas."],
      ["Comment les noms de table et de colonnes sont-ils choisis ?", "La table porte le nom du fichier et les colonnes ceux de la ligne d'en-tête. Les noms sont mis en minuscules et tout ce qui n'est pas une lettre, un chiffre ou un tiret bas est remplacé par un tiret bas."],
      ["Comment les cellules vides sont-elles traitées ?", "Les cellules vides sont écrites NULL plutôt que sous forme de chaîne vide."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-sql": {
    name: "Excel vers SQL",
    title: "Convertir Excel en SQL : instructions INSERT, gratuit",
    h1: ["Convertir un fichier Excel", "en SQL."],
    description:
      "Convertissez une feuille Excel en instructions SQL CREATE TABLE et INSERT dans votre navigateur. Chaque feuille devient une table. Gratuit, sans envoi.",
    lede: "Transférez les données d'un tableur vers une base de données. Chaque feuille devient une table, avec des types de colonnes déduits des valeurs et des instructions INSERT prêtes à être exécutées.",
    steps: convertSteps("Excel", "SQL"),
    points: [
      ["Une table par feuille", "Les classeurs de plusieurs feuilles produisent, pour chaque feuille, un CREATE TABLE et ses instructions INSERT."],
      ["Types de colonnes déduits", "Les colonnes numériques sont déclarées INTEGER ou REAL, et les autres TEXT."],
      ["Un seul script à exécuter", "Tout est écrit dans un seul fichier .sql que vous pouvez exécuter dans votre client de base de données."],
    ],
    faqs: [
      ["Comment les feuilles sont-elles associées aux tables ?", "Avec une seule feuille, la table prend le nom de fichier du classeur. Avec plusieurs, chaque table porte le nom de sa feuille."],
      ["Comment les dates sont-elles stockées ?", "Les dates sont écrites en texte au format année-mois-jour, par exemple 2026-03-14, que toutes les grandes bases de données savent convertir en type date."],
      ["Quelles bases de données sont prises en charge ?", "Le SQL est standard et s'exécute sans modification sur PostgreSQL, MySQL, MariaDB et SQLite."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-html": {
    name: "CSV vers HTML",
    title: "Convertir CSV en tableau HTML en ligne, gratuit",
    h1: ["Convertir un CSV", "en tableau HTML."],
    description:
      "Convertissez un CSV en code de tableau HTML propre dans votre navigateur. Copiez le code dans une page web, un e-mail ou un CMS. Sans envoi ni style en ligne.",
    lede: "Transformez un CSV en balisage de tableau à coller dans une page, un modèle d'e-mail ou un CMS. Le résultat est du HTML sémantique simple, avec une ligne d'en-tête et un corps.",
    steps: convertSteps("CSV", "HTML"),
    points: [
      ["Balisage sémantique", "Un vrai tableau avec les éléments thead, tbody, th et td, bon pour l'accessibilité et facile à styler."],
      ["Aucun style en ligne", "Le balisage est propre : il adopte le style de la page dans laquelle vous le collez."],
      ["Échappement sûr", "Les caractères tels que < et & présents dans vos données sont échappés pour s'afficher comme du texte."],
    ],
    faqs: [
      ["À quoi ressemble le HTML obtenu ?", "À un seul élément table contenant un thead avec une ligne de cellules th pour l'en-tête, et un tbody avec un tr par ligne de données. Il n'y a ni classes ni styles en ligne."],
      ["Puis-je copier le code au lieu de le télécharger ?", "Oui. Utilisez le bouton de copie pour placer le balisage dans votre presse-papiers."],
      ["Les caractères spéciaux sont-ils échappés ?", "Oui. Les esperluettes, les chevrons et les guillemets sont convertis en entités HTML : les données ne peuvent pas casser le balisage."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-html": {
    name: "Excel vers HTML",
    title: "Convertir Excel en tableau HTML en ligne, gratuit",
    h1: ["Convertir un fichier Excel", "en tableau HTML."],
    description:
      "Convertissez une feuille Excel en code de tableau HTML propre dans votre navigateur, sans le balisage surchargé que produit l'export d'Excel. Sans envoi.",
    lede: "La fonction Enregistrer en tant que page web d'Excel produit des pages de balisage inutilisable. Ici, vous obtenez un petit tableau propre que vous pouvez réellement coller dans un site.",
    steps: convertSteps("Excel", "HTML"),
    points: [
      ["Propre, pas surchargé", "Aucun attribut propre à Office, aucun style intégré. Seulement thead, tbody, des lignes et des cellules."],
      ["Toutes les feuilles incluses", "Chaque feuille du classeur est écrite dans son propre tableau."],
      ["Prêt pour un CMS", "Collez le balisage dans WordPress, un éditeur d'e-mails ou n'importe quel éditeur HTML."],
    ],
    faqs: [
      ["Pourquoi ne pas utiliser Enregistrer en tant que page web dans Excel ?", "Cet export enveloppe vos données dans un document complet comptant des centaines de lignes de styles propres à Office. Ce convertisseur ne produit que le tableau lui-même, bien plus facile à coller et à styler."],
      ["La mise en forme, comme les couleurs, est-elle conservée ?", "Non. Le résultat contient les valeurs dans un balisage de tableau simple : le tableau adopte donc le style de votre propre site."],
      ["Et s'il y a plusieurs feuilles ?", "Chaque feuille devient un tableau distinct dans le même fichier, dans l'ordre où les feuilles apparaissent dans le classeur."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-csv": {
    name: "Tableau HTML vers CSV",
    title: "Convertir un tableau HTML en CSV en ligne, gratuit",
    h1: ["Convertir un tableau HTML", "en CSV."],
    description:
      "Extrayez les tableaux d'un fichier HTML et convertissez-les en CSV dans votre navigateur. Enregistrez une page web, déposez-la et téléchargez les données.",
    lede: "Récupérez les données d'une page web. Enregistrez la page au format HTML, déposez le fichier ici, et chaque tableau qu'il contient est converti en CSV.",
    steps: convertSteps("HTML", "CSV"),
    points: [
      ["Tous les tableaux repérés", "Tous les éléments table du fichier sont détectés et exportés séparément."],
      ["Texte uniquement", "Les balises présentes dans les cellules, comme les liens et le texte en gras, sont réduites à leur texte visible."],
      ["Fonctionne avec les pages enregistrées", "Utilisez la commande Enregistrer la page sous de votre navigateur, puis déposez le fichier .html."],
    ],
    faqs: [
      ["Comment récupérer un tableau depuis un site web ?", "Ouvrez la page, choisissez Enregistrer la page sous dans votre navigateur et enregistrez-la au format HTML. Déposez ensuite le fichier .html dans l'outil. Chaque tableau de la page devient un CSV."],
      ["Et si la page contient plusieurs tableaux ?", "Chaque tableau est exporté dans son propre fichier CSV et tous sont proposés ensemble dans un ZIP. De petits tableaux de mise en page peuvent en faire partie : consultez les nombres de lignes pour trouver celui qui vous intéresse."],
      ["Les liens présents dans les cellules sont-ils conservés ?", "Seul le texte visible de chaque cellule est conservé. Les adresses des liens et les autres attributs sont abandonnés."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-excel": {
    name: "Tableau HTML vers Excel",
    title: "Convertir un tableau HTML en Excel en ligne, gratuit",
    h1: ["Convertir un tableau HTML", "en Excel."],
    description:
      "Convertissez les tableaux d'un fichier HTML en classeur Excel .xlsx dans votre navigateur. Chaque tableau devient une feuille. Sans envoi ni inscription.",
    lede: "Transformez les tableaux d'une page web enregistrée en un classeur que vous pouvez trier et analyser. Chaque tableau a sa propre feuille.",
    steps: convertSteps("HTML", "Excel"),
    points: [
      ["Une feuille par tableau", "Les pages contenant plusieurs tableaux deviennent un seul classeur avec une feuille pour chacun."],
      ["Les nombres en tant que nombres", "Les cellules numériques sont stockées comme des nombres, prêtes pour les formules et les graphiques."],
      ["Plus propre qu'un copier-coller", "Évitez la mise en forme parasite et les cellules fusionnées qu'apporte un collage depuis un navigateur."],
    ],
    faqs: [
      ["Comment exporter vers Excel un tableau d'une page web ?", "Enregistrez la page en fichier HTML depuis votre navigateur, déposez ce fichier ici et téléchargez le classeur. Chaque tableau de la page est placé sur sa propre feuille."],
      ["Les cellules fusionnées sont-elles préservées ?", "Non. Les cellules qui s'étendent sur plusieurs colonnes ou lignes apparaissent une seule fois, à leur première position, et le tableau est lu comme une grille simple."],
      ["Fonctionne-t-il avec les tableaux chargés par JavaScript ?", "L'outil lit les tableaux présents dans le fichier enregistré. Enregistrer la page depuis votre navigateur une fois son chargement terminé suffit en général à les capturer."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-xml": {
    name: "CSV vers XML",
    title: "Convertir CSV en XML en ligne, gratuit",
    h1: ["Convertir un CSV", "en XML."],
    description:
      "Convertissez un CSV en XML bien formé dans votre navigateur. Chaque ligne devient un élément row et chaque colonne un élément enfant nommé d'après son en-tête.",
    lede: "Produisez du XML pour un flux ou un import dans un ancien système. Chaque ligne devient un élément, avec un élément enfant par colonne nommé d'après votre en-tête.",
    steps: convertSteps("CSV", "XML"),
    points: [
      ["Un résultat bien formé", "Les caractères spéciaux sont échappés et les noms d'éléments sont rendus valides automatiquement."],
      ["Les en-têtes deviennent des balises", "Les en-têtes de colonne servent de noms d'éléments, les espaces étant remplacés par des tirets bas."],
      ["UTF-8 avec déclaration", "Le fichier commence par une déclaration XML standard et est encodé en UTF-8."],
    ],
    faqs: [
      ["À quoi ressemble le XML obtenu ?", "À un élément racine data contenant un élément row par ligne de données. Chaque row contient un élément par colonne, nommé d'après l'en-tête, qui renferme la valeur de la cellule."],
      ["Et si un en-tête n'est pas un nom XML valide ?", "Les caractères interdits dans les noms d'éléments sont remplacés par des tirets bas, et les noms qui commencent par un chiffre sont précédés d'un tiret bas."],
      ["Les caractères spéciaux sont-ils échappés ?", "Oui. Les esperluettes, les chevrons et les guillemets sont écrits sous forme d'entités XML : le document peut toujours être analysé."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-xml": {
    name: "Excel vers XML",
    title: "Convertir Excel en XML en ligne, gratuit",
    h1: ["Convertir un fichier Excel", "en XML."],
    description:
      "Convertissez une feuille Excel en XML propre dans votre navigateur, sans définir de mappage XML. Les lignes deviennent des éléments nommés d'après vos en-têtes.",
    lede: "L'export XML d'Excel exige un schéma et un mappage XML. Ici, vous vous passez des deux : vos en-têtes deviennent les noms d'éléments et chaque ligne devient un enregistrement.",
    steps: convertSteps("Excel", "XML"),
    points: [
      ["Aucun mappage XML nécessaire", "Oubliez l'onglet Développeur, le fichier de schéma et l'étape de mappage."],
      ["Structure simple", "Une disposition plate et prévisible d'éléments row, facile à transformer ou à importer."],
      ["Feuilles multiples regroupées", "Les lignes de chaque feuille sont enveloppées dans un élément sheet qui porte le nom de la feuille."],
    ],
    faqs: [
      ["Ai-je besoin d'un schéma ou d'un mappage XML ?", "Non. La structure est générée à partir de vos données : un élément par ligne et un élément enfant par colonne, nommé d'après l'en-tête."],
      ["Comment plusieurs feuilles sont-elles représentées ?", "Chaque feuille est enveloppée dans un élément sheet doté d'un attribut name, et ses lignes sont listées à l'intérieur."],
      ["Comment les dates sont-elles écrites ?", "En texte au format année-mois-jour, par exemple 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "change-csv-delimiter": {
    name: "Changer séparateur CSV",
    title: "Changer le séparateur d'un CSV : point-virgule, virgule",
    h1: ["Changer le séparateur", "d'un CSV."],
    description:
      "Changez le séparateur d'un fichier CSV dans votre navigateur : point-virgule en virgule, virgule en point-virgule, tabulation ou barre verticale. Sans envoi.",
    lede: "Corrigez le CSV qui s'ouvre dans une seule colonne. Convertissez les fichiers séparés par des points-virgules en virgules, ou l'inverse, en gérant correctement les guillemets.",
    steps: [
      ["Déposez votre CSV", "Le séparateur actuel est détecté automatiquement, quel qu'il soit."],
      ["Choisissez le nouveau séparateur", "Sélectionnez la virgule, le point-virgule, la tabulation ou la barre verticale pour le fichier de sortie."],
      ["Téléchargez le nouveau fichier", "Enregistrez le CSV avec le nouveau séparateur. Les valeurs qui le contiennent sont mises entre guillemets : les colonnes restent intactes."],
    ],
    points: [
      ["Règle le problème de la colonne unique", "Quand Excel affiche tout dans la colonne A, c'est que le séparateur du fichier ne correspond pas à vos paramètres régionaux. Le changer résout le problème."],
      ["Une vraie analyse du CSV", "Il ne s'agit pas d'un rechercher-remplacer à l'aveugle. Les séparateurs situés dans des valeurs entre guillemets ne sont pas touchés."],
      ["Quatre séparateurs", "Virgule, point-virgule, tabulation et barre verticale couvrent presque tous les systèmes."],
    ],
    faqs: [
      ["Pourquoi mon CSV s'ouvre-t-il dans une seule colonne dans Excel ?", "Excel utilise le séparateur de liste de vos paramètres régionaux. En France et dans de nombreux pays européens, c'est le point-virgule : un fichier séparé par des virgules n'est donc pas réparti en colonnes, et l'inverse se produit ailleurs. Convertir le fichier vers le séparateur attendu par votre Excel règle le problème."],
      ["Pourquoi ne pas simplement utiliser rechercher et remplacer ?", "Remplacer toutes les virgules modifierait aussi celles qui se trouvent dans des valeurs comme les adresses ou les montants, ce qui corromprait le fichier. Cet outil analyse correctement le CSV et ne change que les séparateurs entre les colonnes."],
      ["Quels séparateurs sont pris en charge ?", "Le séparateur d'entrée est détecté automatiquement. Pour la sortie, vous pouvez choisir la virgule, le point-virgule, la tabulation ou la barre verticale."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
