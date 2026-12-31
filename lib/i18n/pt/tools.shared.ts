// Perguntas frequentes e passos compartilhados entre as páginas de ferramentas.

import type { Pair } from "../types.ts";

export const PRIVATE: Pair = [
  "Meu arquivo é enviado para um servidor?",
  "Não. O SheetUtils não tem nenhuma etapa de upload. O arquivo é lido por JavaScript rodando na aba do seu próprio navegador e o resultado é criado no seu dispositivo. Você mesmo pode conferir: abra o painel de rede do navegador enquanto usa a ferramenta e verá que nenhuma requisição leva seus dados.",
];
export const FREE: Pair = [
  "É grátis mesmo?",
  "Sim. Todas as ferramentas são gratuitas, sem conta, sem limite de arquivos, sem cota diária e sem marca d'água.",
];
export const VALUES_ONLY: Pair = [
  "As fórmulas e a formatação são mantidas?",
  "A ferramenta trabalha com os valores das células. Os resultados das fórmulas são mantidos como os valores que você vê no Excel, mas as fórmulas em si, as cores das células, os gráficos e as tabelas dinâmicas não são levados para o arquivo de saída.",
];
export const TSV_VS_CSV: Pair = [
  "Qual é a diferença entre TSV e CSV?",
  "Os dois são tabelas em texto puro, com uma linha por registro. O CSV separa as colunas com vírgulas e o TSV, com caracteres de tabulação. O TSV é comum em exportações de bancos de dados e de ferramentas científicas porque tabulações quase nunca aparecem dentro dos próprios dados.",
];
export const WHICH_SHEET: Pair = [
  "Qual planilha é usada?",
  "A primeira planilha vem selecionada por padrão. Se a pasta de trabalho tiver mais de uma planilha, escolha a que você quer no menu de planilhas que aparece depois de adicionar o arquivo.",
];
export const ORIGINAL_SAFE: Pair = [
  "Meu arquivo original é alterado?",
  "Não. A ferramenta lê seu arquivo e cria um novo para você baixar. O original no seu disco nunca é modificado.",
];

export const convertSteps = (from: string, to: string): Pair[] => [
  [`Solte seu arquivo ${from}`, `Escolha um arquivo ${from} ou vários de uma vez. Eles abrem na hora porque nada é enviado pela rede.`],
  ["Confira a prévia", "O SheetUtils lê as linhas e colunas e mostra as primeiras linhas para você confirmar que os dados foram entendidos corretamente."],
  [`Baixe o arquivo ${to}`, `Salve o arquivo ${to} convertido. Com vários arquivos, você recebe todos os resultados em um único ZIP.`],
];

/** `file` já vem com o possessivo: "seu CSV" ou "sua pasta de trabalho". */
export const editSteps = (file: string, optionTitle: string, optionBody: string): Pair[] => [
  [`Solte ${file}`, "O arquivo abre no seu navegador e as colunas são listadas. Nada é enviado."],
  [optionTitle, optionBody],
  ["Baixe o resultado", "Confira a prévia e salve o novo arquivo como CSV ou Excel. Seu arquivo original fica intacto."],
];
