// Nettoyer et modifier.

import type { ToolCopy } from "../types.ts";
import { FREE, ORIGINAL_SAFE, PRIVATE, VALUES_ONLY, WHICH_SHEET, editSteps } from "./tools.shared.ts";

export const clean = {
  "remove-duplicates-csv": {
    name: "Dédoublonner CSV",
    title: "Supprimer les doublons d'un fichier CSV en ligne",
    h1: ["Supprimer les lignes en double", "d'un CSV."],
    description:
      "Supprimez les lignes en double d'un fichier CSV dans votre navigateur. Comparez la ligne entière ou certaines colonnes, en ignorant la casse. Sans envoi.",
    lede: "Nettoyez une liste de diffusion ou un export en une seule étape. Comparez les lignes entières ou seulement une colonne comme l'e-mail, et décidez de garder la première ou la dernière occurrence.",
    steps: editSteps("fichier CSV", "Définissez ce qu'est un doublon", "Comparez les lignes entières ou cochez uniquement les colonnes qui identifient un enregistrement. Vous pouvez ignorer les majuscules et les espaces superflus."),
    points: [
      ["Dédoublonnage par colonne", "Considérez des lignes comme des doublons dès que l'e-mail, l'identifiant ou tout ensemble de colonnes est identique."],
      ["Comparaison tolérante", "Ignorez si vous le souhaitez les majuscules et minuscules ainsi que les espaces en début et en fin de valeur : vous repérez ainsi les doublons qui échappent à l'œil."],
      ["Ordre conservé", "Les lignes restantes gardent leur ordre d'origine. Rien n'est trié ni mélangé."],
    ],
    faqs: [
      ["Comment l'outil décide-t-il que deux lignes sont des doublons ?", "Par défaut, deux lignes sont des doublons lorsque toutes leurs cellules sont identiques. Si vous sélectionnez des colonnes précises, seules celles-ci sont comparées et le reste de la ligne est ignoré."],
      ["Puis-je supprimer les doublons d'après une seule colonne, comme l'e-mail ?", "Oui. Cochez uniquement cette colonne. Les lignes qui y ont la même valeur sont réduites à une seule."],
      ["Quelle occurrence est conservée, la première ou la dernière ?", "C'est vous qui choisissez. Première occurrence garde la ligne la plus ancienne, et Dernière occurrence la plus récente, ce qui est utile lorsque les lignes suivantes contiennent des données mises à jour."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-duplicates-excel": {
    name: "Dédoublonner Excel",
    title: "Supprimer les doublons Excel en ligne, gratuit",
    h1: ["Supprimer les doublons", "d'une feuille Excel."],
    description:
      "Supprimez les lignes en double d'un fichier Excel en ligne, sans ouvrir Excel. Sur la ligne entière ou sur certaines colonnes. Dans le navigateur, sans envoi.",
    lede: "Déposez un classeur, choisissez les colonnes qui définissent un doublon et téléchargez une copie propre. Votre fichier d'origine n'est jamais modifié.",
    steps: editSteps("classeur", "Définissez ce qu'est un doublon", "Comparez les lignes entières ou seulement les colonnes clés. Vous pouvez ignorer la casse et les espaces en début et en fin de valeur."),
    points: [
      ["Votre original reste intact", "Le résultat est un nouveau fichier. Rien n'est écrasé : aucun risque de perdre des lignes par erreur."],
      ["Repère les quasi-doublons", "En supprimant les espaces et en ignorant la casse, l'outil trouve les doublons qui ne diffèrent que par un espace ou une majuscule involontaire."],
      ["Excel n'est pas nécessaire", "Fonctionne sur tout ordinateur doté d'un navigateur, y compris ceux où Office n'est pas installé."],
    ],
    faqs: [
      ["Quelle différence avec Supprimer les doublons dans Excel ?", "La commande intégrée d'Excel modifie directement votre feuille et considère comme différentes deux cellules qui ne se distinguent que par un espace final. Ici, le fichier d'origine n'est pas touché, vous pouvez supprimer les espaces avant la comparaison et vous pouvez garder la dernière occurrence plutôt que la première."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "clean-csv": {
    name: "Nettoyer CSV",
    title: "Nettoyer un fichier CSV : espaces et lignes vides",
    h1: ["Nettoyer", "un CSV désordonné."],
    description:
      "Nettoyez un fichier CSV dans votre navigateur : espaces superflus, doubles espaces, lignes et colonnes vides. Gratuit, confidentiel, sans envoi de fichier.",
    lede: "Corrigez les petits défauts qui font échouer les imports et les recherches. Retirez les espaces parasites de chaque cellule et supprimez les lignes et colonnes vides que les exports laissent derrière eux.",
    steps: editSteps("fichier CSV", "Choisissez ce qu'il faut nettoyer", "Supprimez les espaces autour des valeurs, réduisez les espaces répétés et retirez les lignes ou colonnes entièrement vides."),
    points: [
      ["Espaces invisibles supprimés", "Les espaces en début et en fin de valeur sont la cause habituelle des valeurs d'apparence identique qui ne correspondent pas."],
      ["Plus de lignes ni de colonnes vides", "Les lignes et colonnes sans données sont supprimées : le tableau forme un bloc continu."],
      ["Sans risque par défaut", "Seuls les espaces sont modifiés. Vos valeurs restent exactement telles qu'elles étaient."],
    ],
    faqs: [
      ["Que fait exactement la suppression des espaces ?", "Elle retire les espaces, les tabulations et les espaces insécables au début et à la fin de chaque cellule. Le texte au milieu d'une valeur n'est pas touché, sauf si vous choisissez aussi de réduire les espaces répétés."],
      ["Quand une ligne est-elle considérée comme vide ?", "Lorsque toutes ses cellules sont vides ou ne contiennent que des espaces. Les lignes comportant au moins une valeur sont toujours conservées."],
      ["Mes nombres ou mes dates seront-ils modifiés ?", "Non. Les valeurs sont traitées comme du texte et seuls les espaces sont retirés : nombres, dates et codes gardent exactement leurs caractères."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-csv": {
    name: "Lignes vides (CSV)",
    title: "Supprimer les lignes vides d'un CSV en ligne, gratuit",
    h1: ["Supprimer les lignes vides", "d'un CSV."],
    description:
      "Supprimez les lignes vides d'un fichier CSV dans votre navigateur. Les lignes ne contenant que des cellules vides ou des espaces sont retirées. Sans envoi.",
    lede: "Les lignes vides font échouer les imports et faussent le nombre de lignes. Déposez votre CSV et toutes les lignes sans données sont supprimées d'un seul coup.",
    steps: editSteps("fichier CSV", "Confirmez ce qu'il faut supprimer", "Les lignes vides sont déjà sélectionnées. Vous pouvez aussi supprimer les colonnes vides et les espaces superflus dans la même passe."),
    points: [
      ["Repère les lignes qui semblent seulement vides", "Les lignes faites uniquement de virgules, ou de cellules ne contenant que des espaces, sont elles aussi considérées comme vides."],
      ["Ordre conservé", "Les lignes restantes gardent leur ordre d'origine."],
      ["Fonctionne avec les gros fichiers", "Des centaines de milliers de lignes sont nettoyées en un instant."],
    ],
    faqs: [
      ["Supprime-t-il les lignes qui ne sont que partiellement vides ?", "Non. Une ligne n'est supprimée que si toutes ses cellules sont vides. Pour écarter les lignes dont une colonne précise est vide, utilisez l'outil de filtrage avec la condition n'est pas vide."],
      ["Les lignes ne contenant que des espaces sont-elles supprimées ?", "Oui. Les cellules qui ne contiennent que des espaces ou des tabulations sont considérées comme vides."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-excel": {
    name: "Lignes vides (Excel)",
    title: "Supprimer les lignes vides dans Excel en ligne, gratuit",
    h1: ["Supprimer les lignes vides", "d'une feuille Excel."],
    description:
      "Supprimez les lignes vides d'une feuille Excel en ligne, sans Sélectionner les cellules ni filtre. Dans le navigateur, fichier d'origine conservé, sans envoi.",
    lede: "Évitez l'astuce Sélectionner les cellules et le risque de supprimer les mauvaises cellules. Déposez votre classeur et téléchargez une copie débarrassée de toutes ses lignes vides.",
    steps: editSteps("classeur", "Confirmez ce qu'il faut supprimer", "Les lignes vides sont déjà sélectionnées. Ajoutez les colonnes vides ou la suppression des espaces pour un nettoyage plus poussé."),
    points: [
      ["Plus sûr que Sélectionner les cellules", "Sélectionner les cellules vides dans Excel peut supprimer des lignes qui contiennent des données dans d'autres colonnes. Ici, seules les lignes entièrement vides sont retirées."],
      ["Les colonnes vides aussi", "Supprimez les colonnes qui occupent une position d'en-tête mais ne contiennent aucune valeur."],
      ["Original intact", "Vous obtenez un nouveau fichier et pouvez toujours revenir à la source."],
    ],
    faqs: [
      ["Pourquoi ne pas simplement utiliser Sélectionner les cellules dans Excel ?", "La commande Sélectionner les cellules (Go To Special), avec l'option Cellules vides, sélectionne toutes les cellules vides. Supprimer ces lignes retire aussi celles qui sont vides dans une colonne mais remplies dans les autres. Cet outil ne supprime une ligne que si toutes ses cellules sont vides."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-csv": {
    name: "Remplacer (CSV)",
    title: "Rechercher et remplacer dans un CSV en ligne, avec regex",
    h1: ["Rechercher et remplacer", "du texte dans un CSV."],
    description:
      "Recherchez et remplacez du texte dans tout un fichier CSV, dans votre navigateur. Une colonne ou toutes, casse, cellule entière ou expressions régulières.",
    lede: "Uniformisez une orthographe, corrigez un préfixe ou videz une valeur de remplissage sur des milliers de lignes. Limitez la modification à une colonne pour ne rien toucher d'autre par accident.",
    steps: editSteps("fichier CSV", "Saisissez le texte à rechercher et à remplacer", "Saisissez le texte à rechercher et celui qui le remplace. Limitez-vous à une colonne, ne remplacez que les cellules entières ou activez les expressions régulières."),
    points: [
      ["Une colonne ou toutes", "Limitez le remplacement à une seule colonne pour laisser intact le même texte ailleurs."],
      ["Correspondance sur la cellule entière", "Remplacez NA uniquement lorsqu'il constitue toute la valeur, pas à l'intérieur de mots comme NASA."],
      ["Expressions régulières", "Utilisez des motifs et des groupes de capture pour les modifications que le texte simple ne peut pas décrire."],
    ],
    faqs: [
      ["Puis-je remplacer du texte dans une seule colonne ?", "Oui. Choisissez la colonne dans le menu Rechercher dans et les autres colonnes ne sont pas modifiées, même si elles contiennent le même texte."],
      ["Les expressions régulières sont-elles prises en charge ?", "Oui. Activez l'option d'expression régulière pour utiliser la syntaxe regex de JavaScript. Dans le texte de remplacement, vous pouvez faire référence aux groupes de capture avec $1, $2, etc."],
      ["La ligne d'en-tête est-elle modifiée ?", "Non. Les remplacements ne s'appliquent qu'aux lignes de données : les noms de vos colonnes restent tels quels. Pour renommer une colonne, utilisez l'outil Colonnes."],
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-excel": {
    name: "Remplacer (Excel)",
    title: "Rechercher et remplacer dans Excel en ligne, gratuit",
    h1: ["Rechercher et remplacer", "dans toute une feuille Excel."],
    description:
      "Recherchez et remplacez des valeurs dans une feuille Excel en ligne. Une seule colonne, cellules entières ou regex, ce qu'Excel ne propose pas. Sans envoi.",
    lede: "Effectuez les remplacements que la boîte de dialogue d'Excel ne permet pas : limitez-les à une colonne désignée par son nom, ou transformez les valeurs avec une expression régulière.",
    steps: editSteps("classeur", "Saisissez le texte à rechercher et à remplacer", "Saisissez le texte recherché et son remplacement. Choisissez une colonne, ne remplacez que les cellules entières ou activez les expressions régulières."),
    points: [
      ["Les regex, absentes d'Excel", "La fonction Rechercher et remplacer d'Excel ne connaît que des caractères génériques simples. Ici, vous disposez de vraies expressions régulières avec groupes de capture."],
      ["Nombre de modifications", "Voyez combien de cellules ont été modifiées avant de télécharger quoi que ce soit."],
      ["Original intact", "Le résultat est un nouveau classeur. Il n'y a rien à annuler."],
    ],
    faqs: [
      ["Puis-je utiliser des caractères génériques ou des expressions régulières ?", "Oui. Activez l'option d'expression régulière pour utiliser des motifs tels que ^\\s+ ou (\\d{3})-(\\d{4}), et faites référence aux groupes dans le remplacement avec $1 et $2."],
      ["La recherche porte-t-elle sur les formules ?", "Non. Elle porte sur les valeurs que chaque cellule affiche. Le fichier de sortie contient des valeurs, pas des formules."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "filter-csv": {
    name: "Filtrer CSV",
    title: "Filtrer les lignes d'un CSV en ligne, gratuit",
    h1: ["Filtrer les lignes", "d'un CSV."],
    description:
      "Filtrez un fichier CSV selon une condition et téléchargez les lignes correspondantes : contient, égal, supérieur à, vide ou regex. Sans envoi de fichier.",
    lede: "Extrayez d'un gros export uniquement les lignes dont vous avez besoin : un pays, les commandes dépassant un montant ou les fiches sans e-mail. Les lignes correspondantes sont enregistrées dans un nouveau fichier.",
    steps: editSteps("fichier CSV", "Définissez la condition", "Choisissez une colonne, une comparaison telle que contient ou est supérieur à, et la valeur à tester."),
    points: [
      ["Onze types de condition", "Correspondances de texte, comparaisons numériques, tests de cellule vide et expressions régulières couvrent la plupart des besoins."],
      ["Recherche dans toutes les colonnes", "Choisissez N'importe quelle colonne pour garder les lignes où la valeur apparaît quelque part dans la ligne."],
      ["Un fichier plus léger à manipuler", "Filtrer d'abord est souvent le moyen le plus simple de rendre un fichier énorme assez petit pour Excel."],
    ],
    faqs: [
      ["Puis-je filtrer sur des nombres, par exemple les montants supérieurs à 100 ?", "Oui. Utilisez est supérieur à ou est inférieur à. Les valeurs sont comparées comme des nombres et les cellules vides sont écartées."],
      ["Comment ne garder que les lignes où une colonne est renseignée ?", "Choisissez cette colonne et la condition n'est pas vide. Les lignes dont la valeur y est vide sont écartées."],
      ["Puis-je combiner plusieurs conditions ?", "Chaque passage applique une seule condition. Pour en combiner plusieurs, filtrez le fichier, puis repassez le résultat dans l'outil avec la condition suivante."],
      PRIVATE,
      FREE,
    ],
  },
  "filter-excel": {
    name: "Filtrer Excel",
    title: "Filtrer les lignes Excel et les exporter, gratuit",
    h1: ["Filtrer une feuille Excel", "et exporter les lignes correspondantes."],
    description:
      "Filtrez une feuille Excel selon une condition et enregistrez les lignes correspondantes dans un nouveau fichier. Gratuit, sans envoi et sans copier-coller.",
    lede: "Dans Excel, enregistrer des lignes filtrées oblige à copier les cellules visibles dans un nouveau classeur. Ici, vous définissez une condition et téléchargez directement les lignes correspondantes.",
    steps: editSteps("classeur", "Définissez la condition", "Sélectionnez une colonne, choisissez une comparaison et saisissez la valeur. Les nombres sont comparés comme des nombres."),
    points: [
      ["Les lignes filtrées dans un vrai fichier", "Le fichier téléchargé ne contient que les lignes correspondantes, sans rien de masqué."],
      ["Pas de copier-coller", "Évitez la manipulation des cellules visibles uniquement et les erreurs qui l'accompagnent."],
      ["Sortie Excel ou CSV", "Enregistrez le résultat en classeur ou en CSV."],
    ],
    faqs: [
      ["Quelle différence avec le filtre automatique d'Excel ?", "Le filtre automatique se contente de masquer les lignes qui ne correspondent pas : elles restent dans le fichier. Cet outil écrit un nouveau fichier qui ne contient que les lignes correspondantes."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "sort-csv": {
    name: "Trier CSV",
    title: "Trier un fichier CSV par colonne en ligne, gratuit",
    h1: ["Trier un CSV", "selon n'importe quelle colonne."],
    description:
      "Triez un fichier CSV selon une ou deux colonnes dans votre navigateur. Nombres triés numériquement, texte par ordre alphabétique, en-tête en haut. Sans envoi.",
    lede: "Classez un fichier par date, par montant ou par nom sans ouvrir de tableur. Les nombres sont triés comme des nombres, donc 9 vient avant 10, et la ligne d'en-tête reste à sa place.",
    steps: editSteps("fichier CSV", "Choisissez la colonne et le sens", "Sélectionnez la colonne de tri, en ordre croissant ou décroissant. Ajoutez une seconde colonne pour départager les égalités."),
    points: [
      ["Nombres triés comme des nombres", "Les valeurs numériques sont comparées numériquement : 2 vient avant 10 et non après."],
      ["Tri à deux niveaux", "Triez selon une colonne puis selon une autre, par exemple par pays puis par ville."],
      ["Cellules vides en dernier", "Les lignes dont la colonne de tri est vide sont placées à la fin, dans les deux sens."],
    ],
    faqs: [
      ["La ligne d'en-tête reste-t-elle en haut ?", "Oui. La première ligne est considérée comme l'en-tête et n'est jamais triée avec les données."],
      ["Comment les dates sont-elles triées ?", "Les dates qui commencent par l'année, comme 2026-03-14, sont triées dans le bon ordre. Les dates écrites autrement sont triées comme du texte : convertissez-les d'abord au format année-mois-jour pour obtenir un vrai ordre chronologique."],
      ["Le tri est-il stable ?", "Oui. Les lignes à égalité sur les colonnes de tri gardent leur ordre relatif d'origine."],
      PRIVATE,
      FREE,
    ],
  },
  "sort-excel": {
    name: "Trier Excel",
    title: "Trier une feuille Excel par colonne en ligne, gratuit",
    h1: ["Trier une feuille Excel", "selon n'importe quelle colonne."],
    description:
      "Triez une feuille Excel selon une ou deux colonnes en ligne et téléchargez le résultat. Les lignes restent entières et l'en-tête reste en haut. Sans envoi.",
    lede: "Triez un classeur sans risquer de trier une seule colonne et de désordonner le reste. Les lignes entières se déplacent toujours ensemble.",
    steps: editSteps("classeur", "Choisissez la colonne et le sens", "Sélectionnez la colonne de tri et l'ordre, croissant ou décroissant. Ajoutez une seconde colonne si nécessaire."),
    points: [
      ["Les lignes restent entières", "Chaque ligne se déplace d'un seul bloc : les données ne peuvent jamais se décaler d'une colonne à l'autre."],
      ["Tri à deux niveaux", "Triez selon une colonne principale puis selon une seconde pour ordonner les lignes au sein de chaque groupe."],
      ["Original intact", "Vous téléchargez une copie triée. Le classeur source n'est pas modifié."],
    ],
    faqs: [
      ["Le tri peut-il mélanger mes lignes ?", "Non. Contrairement au tri d'une seule colonne sélectionnée dans Excel, l'outil réordonne toujours des lignes complètes : les valeurs de chaque ligne restent ensemble."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-csv": {
    name: "Supprimer colonnes CSV",
    title: "Supprimer des colonnes d'un CSV en ligne, gratuit",
    h1: ["Supprimer des colonnes", "d'un CSV."],
    description:
      "Supprimez, réordonnez et renommez les colonnes d'un fichier CSV dans votre navigateur. Décochez les colonnes inutiles et téléchargez le reste. Sans envoi.",
    lede: "Retirez les colonnes dont vous n'avez pas besoin avant de partager ou d'importer un fichier. Décochez-les et, si vous le souhaitez, réordonnez ou renommez celles que vous gardez.",
    steps: editSteps("fichier CSV", "Décochez les colonnes à supprimer", "Chaque colonne est listée avec une case à cocher. Décochez celles à écarter, puis servez-vous des flèches ou du champ de nom pour réordonner et renommer."),
    points: [
      ["Supprimez les colonnes sensibles", "Retirez les données personnelles telles que les numéros de téléphone avant qu'un fichier ne vous échappe, sans l'envoyer nulle part."],
      ["Réordonnez en même temps", "Montez ou descendez les colonnes pour respecter la disposition attendue par un autre système."],
      ["Renommez les en-têtes", "Saisissez un nouveau nom pour n'importe quelle colonne afin de coller à un modèle d'import."],
    ],
    faqs: [
      ["Puis-je ne garder que quelques colonnes d'un fichier très large ?", "Oui. Décochez tout ce dont vous n'avez pas besoin. Seules les colonnes cochées sont écrites dans le nouveau fichier."],
      ["Puis-je aussi renommer des colonnes ?", "Oui. Saisissez un nouveau nom dans le champ situé à côté d'une colonne et l'en-tête du fichier de sortie le reprend."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-excel": {
    name: "Supprimer colonnes Excel",
    title: "Supprimer des colonnes Excel en ligne, gratuit",
    h1: ["Supprimer des colonnes", "d'une feuille Excel."],
    description:
      "Supprimez, réordonnez et renommez les colonnes d'une feuille Excel en ligne. Choisissez les colonnes à garder et téléchargez un nouveau classeur. Sans envoi.",
    lede: "Créez une copie allégée d'un classeur à partager. Choisissez les colonnes à garder, placez-les dans l'ordre voulu et téléchargez le résultat.",
    steps: editSteps("classeur", "Décochez les colonnes à supprimer", "Décochez les colonnes à écarter. Réordonnez avec les flèches et renommez à l'aide des champs de texte."),
    points: [
      ["Ne partagez que le nécessaire", "Supprimez les colonnes internes ou personnelles avant d'envoyer une feuille à quelqu'un."],
      ["Aucune donnée masquée", "Contrairement au masquage de colonnes dans Excel, les colonnes supprimées ont réellement disparu du fichier de sortie."],
      ["Réordonnez et renommez", "Disposez et nommez les colonnes restantes dans la même étape."],
    ],
    faqs: [
      ["Est-ce différent du masquage de colonnes dans Excel ?", "Oui. Les colonnes masquées sont toujours dans le fichier et n'importe qui peut les afficher. Ici, les colonnes que vous décochez ne sont pas du tout écrites dans le nouveau fichier."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "reorder-csv-columns": {
    name: "Réordonner colonnes CSV",
    title: "Réorganiser les colonnes d'un CSV en ligne, gratuit",
    h1: ["Réorganiser les colonnes", "d'un CSV."],
    description:
      "Changez l'ordre des colonnes d'un fichier CSV dans votre navigateur. Montez ou descendez les colonnes, renommez les en-têtes et téléchargez. Sans envoi.",
    lede: "Respectez l'ordre de colonnes qu'exige un modèle d'import. Placez chaque colonne au bon endroit, renommez les en-têtes si besoin et enregistrez le fichier réorganisé.",
    steps: editSteps("fichier CSV", "Placez les colonnes dans l'ordre", "Utilisez les flèches haut et bas situées à côté de chaque colonne pour définir le nouvel ordre. Profitez-en pour renommer ou supprimer des colonnes."),
    points: [
      ["S'adapte à tout modèle d'import", "Placez les colonnes exactement dans l'ordre attendu par un CRM, une boutique en ligne ou une banque."],
      ["Renommez au passage", "Remplacez les noms d'en-tête par ceux que l'autre système exige."],
      ["Chaque ligne suit", "Les données de chaque colonne se déplacent avec leur en-tête, pour toutes les lignes du fichier."],
    ],
    faqs: [
      ["Le changement d'ordre modifie-t-il les données ?", "Non. Seule la position des colonnes change. Chaque valeur reste dans sa ligne et sous son en-tête."],
      ["Puis-je placer une colonne en premier ?", "Oui. Appuyez sur la flèche haut à côté de la colonne jusqu'à ce qu'elle atteigne le haut de la liste, qui correspond à la première position dans le fichier."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "transpose-csv": {
    name: "Transposer CSV",
    title: "Transposer un CSV : inverser lignes et colonnes",
    h1: ["Transposer un CSV", "pour inverser lignes et colonnes."],
    description:
      "Transposez un fichier CSV dans votre navigateur : les lignes deviennent des colonnes et les colonnes des lignes. Gratuit, instantané, sans envoi de fichier.",
    lede: "Faites basculer un tableau sur le côté. La première ligne devient la première colonne, la deuxième ligne devient la deuxième colonne, et ainsi de suite.",
    steps: editSteps("fichier CSV", "Cliquez sur Transposer", "Il n'y a rien à configurer. Le tableau pivote : lignes et colonnes échangent leurs places."),
    points: [
      ["Un seul clic", "Aucune option à apprendre. Déposez le fichier, cliquez sur le bouton, téléchargez."],
      ["Gère les lignes inégales", "Les lignes plus courtes que la plus large sont complétées par des cellules vides : le résultat est un rectangle net."],
      ["Fonctionne dans les deux sens", "Transposez de nouveau le résultat pour retrouver la disposition d'origine."],
    ],
    faqs: [
      ["Que fait la transposition ?", "Elle échange les deux axes d'un tableau. Un fichier de 3 colonnes et 100 lignes devient un fichier de 100 colonnes et 3 lignes, chaque ligne d'origine étant transformée en colonne."],
      ["Quand la transposition est-elle utile ?", "Lorsque les données arrivent avec un enregistrement par colonne au lieu d'un par ligne, ou lorsqu'un outil attend les noms de champs sur le côté plutôt qu'en haut."],
      ["Y a-t-il une limite de colonnes ?", "Le CSV n'a pas de limite de colonnes, mais les feuilles Excel s'arrêtent à 16 384 colonnes. Un fichier comptant plus de lignes de données que cela ne peut pas être enregistré en Excel après transposition : enregistrez-le en CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "transpose-excel": {
    name: "Transposer Excel",
    title: "Transposer une feuille Excel : lignes en colonnes",
    h1: ["Transposer une feuille Excel", "pour passer les lignes en colonnes."],
    description:
      "Transposez une feuille Excel en ligne pour convertir les lignes en colonnes, sans Collage spécial ni fonction TRANSPOSE. Gratuit, sans envoi de fichier.",
    lede: "Faites pivoter toute une feuille sans sélectionner de plage ni saisir de formule matricielle. Déposez le classeur et téléchargez la copie transposée.",
    steps: editSteps("classeur", "Cliquez sur Transposer", "Choisissez la feuille s'il y en a plusieurs, puis transposez. Lignes et colonnes échangent leurs places."),
    points: [
      ["Pas de Collage spécial", "Inutile de copier, de choisir une destination et de cocher la case Transposé."],
      ["Valeurs statiques", "Le résultat ne contient que des valeurs, pas une formule TRANSPOSE qui dépend de la plage source."],
      ["Toute la feuille d'un coup", "L'ensemble de la plage utilisée pivote en une seule étape."],
    ],
    faqs: [
      ["Quelle différence avec Collage spécial, Transposé ?", "Le résultat est le même, mais il n'y a rien à sélectionner ni à coller. Vous obtenez un nouveau classeur contenant les valeurs pivotées."],
      ["Y a-t-il une limite de taille ?", "Une feuille Excel compte au maximum 16 384 colonnes : une feuille ayant plus de lignes que cela ne peut donc pas être transposée au format Excel. Choisissez alors une sortie CSV."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "random-sample-csv": {
    name: "Échantillon aléatoire",
    title: "Échantillon aléatoire de lignes d'un CSV, gratuit",
    h1: ["Tirer un échantillon aléatoire", "de lignes d'un CSV."],
    description:
      "Extrayez un échantillon aléatoire de lignes d'un fichier CSV ou Excel dans votre navigateur. Choisissez le nombre de lignes, l'en-tête est conservé. Sans envoi.",
    lede: "Tirez 100 ou 10 000 lignes au hasard dans un gros fichier pour un test, un audit ou un coup d'œil rapide. Chaque ligne a la même chance d'être retenue.",
    steps: editSteps("fichier CSV", "Saisissez la taille de l'échantillon", "Indiquez le nombre de lignes souhaité. Elles sont tirées au hasard et conservées dans leur ordre d'origine."),
    points: [
      ["Sélection sans biais", "Les lignes sont choisies par un véritable mélange aléatoire : chacune a la même probabilité d'être incluse."],
      ["Ordre conservé", "Les lignes de l'échantillon apparaissent dans le même ordre que dans le fichier source."],
      ["Pratique pour les données de test", "Créez un petit fichier réaliste pour essayer un import ou partager un exemple sans tout envoyer."],
    ],
    faqs: [
      ["L'échantillon est-il vraiment aléatoire ?", "Les lignes sont sélectionnées par un mélange de Fisher-Yates qui s'appuie sur le générateur de nombres aléatoires de votre navigateur, ce qui donne la même chance à chaque ligne. Chaque exécution produit un échantillon différent."],
      ["Une même ligne peut-elle être tirée deux fois ?", "Non. Le tirage se fait sans remise : une ligne apparaît au plus une fois."],
      ["Et si je demande plus de lignes que le fichier n'en contient ?", "Vous obtenez toutes les lignes. L'échantillon ne peut jamais être plus grand que le fichier."],
      PRIVATE,
      FREE,
    ],
  },
  "shuffle-csv": {
    name: "Mélanger CSV",
    title: "Mélanger les lignes d'un CSV : ordre aléatoire",
    h1: ["Mélanger les lignes", "d'un CSV."],
    description:
      "Mettez dans un ordre aléatoire les lignes d'un fichier CSV ou Excel, dans votre navigateur. L'en-tête reste en haut. Gratuit, instantané, sans envoi de données.",
    lede: "Placez les lignes d'un fichier dans un ordre aléatoire, pour un tirage au sort, une répartition équitable en groupes ou la préparation de données d'entraînement. La ligne d'en-tête reste en haut.",
    steps: editSteps("fichier CSV", "Cliquez sur Mélanger", "Il n'y a rien à régler. Les lignes de données sont placées dans un ordre aléatoire tandis que l'en-tête reste en premier."),
    points: [
      ["Mélange équitable", "Tous les ordres possibles sont également probables, sans aucune trace du fichier d'origine."],
      ["L'en-tête ne bouge pas", "Seules les lignes de données se déplacent. La première ligne reste l'en-tête."],
      ["Relancez pour un nouvel ordre", "Chaque mélange est indépendant : le répéter donne une disposition différente."],
    ],
    faqs: [
      ["Le mélange est-il équitable ?", "Oui. Il utilise l'algorithme de Fisher-Yates, qui produit tous les ordres possibles avec la même probabilité."],
      ["La ligne d'en-tête se déplace-t-elle ?", "Non. La première ligne reste en place et seules les lignes situées en dessous sont mélangées."],
      ["Puis-je retrouver le même ordre ?", "Non. Le mélange n'utilise pas de graine : chaque exécution est différente. Conservez le fichier téléchargé si vous devez réutiliser un ordre."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
