// Questions fréquentes et étapes communes à plusieurs outils.

import type { Pair } from "../types.ts";

export const PRIVATE: Pair = [
  "Mon fichier est-il envoyé sur un serveur ?",
  "Non. SheetUtils ne comporte aucune étape d'envoi. Le fichier est lu par du JavaScript qui s'exécute dans l'onglet de votre propre navigateur et le résultat est créé sur votre appareil. Vous pouvez le vérifier vous-même : ouvrez l'onglet Réseau de votre navigateur pendant que vous utilisez l'outil et vous constaterez qu'aucune requête ne transporte vos données.",
];
export const FREE: Pair = [
  "Est-ce vraiment gratuit ?",
  "Oui. Tous les outils sont gratuits, sans compte, sans limite de fichiers, sans quota journalier et sans filigrane.",
];
export const VALUES_ONLY: Pair = [
  "Les formules et la mise en forme sont-elles conservées ?",
  "L'outil travaille sur les valeurs des cellules. Les résultats des formules sont conservés tels que vous les voyez dans Excel, mais les formules elles-mêmes, les couleurs de cellule, les graphiques et les tableaux croisés dynamiques ne sont pas repris dans le fichier de sortie.",
];
export const TSV_VS_CSV: Pair = [
  "Quelle est la différence entre TSV et CSV ?",
  "Ce sont deux formats de tableau en texte brut, avec une ligne par enregistrement. Le CSV sépare les colonnes par des virgules et le TSV par des tabulations. Le TSV est courant dans les exports de bases de données et d'outils scientifiques, car les tabulations apparaissent rarement dans les données elles-mêmes.",
];
export const WHICH_SHEET: Pair = [
  "Quelle feuille est utilisée ?",
  "La première feuille est sélectionnée par défaut. Si le classeur en contient plusieurs, choisissez celle que vous voulez dans le menu des feuilles qui apparaît une fois le fichier ajouté.",
];
export const ORIGINAL_SAFE: Pair = [
  "Mon fichier d'origine est-il modifié ?",
  "Non. L'outil lit votre fichier et en crée un nouveau que vous téléchargez. L'original présent sur votre disque n'est jamais modifié.",
];

export const convertSteps = (from: string, to: string): Pair[] => [
  [`Déposez votre fichier ${from}`, `Choisissez un fichier ${from} ou tout un lot. Ils s'ouvrent instantanément, car rien ne transite par le réseau.`],
  ["Vérifiez l'aperçu", "SheetUtils lit les lignes et les colonnes et affiche les premières lignes pour que vous puissiez vérifier que les données ont été correctement interprétées."],
  [`Téléchargez le fichier ${to}`, `Enregistrez le fichier ${to} converti. Avec plusieurs fichiers, vous récupérez tous les résultats dans un seul ZIP.`],
];

export const editSteps = (file: string, optionTitle: string, optionBody: string): Pair[] => [
  [`Déposez votre ${file}`, "Le fichier s'ouvre dans votre navigateur et ses colonnes sont listées. Rien n'est envoyé sur un serveur."],
  [optionTitle, optionBody],
  ["Téléchargez le résultat", "Vérifiez l'aperçu et enregistrez le nouveau fichier au format CSV ou Excel. Votre fichier d'origine reste intact."],
];
