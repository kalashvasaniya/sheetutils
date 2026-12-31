// Ferramentas de conversão entre formatos.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE, TSV_VS_CSV, convertSteps } from "./tools.shared.ts";

export const convert = {
  "csv-to-excel": {
    name: "CSV para Excel",
    title: "Converter CSV para Excel (XLSX) grátis, sem upload",
    h1: ["Converter CSV", "para Excel."],
    description:
      "Converta CSV para Excel (.xlsx) no navegador. Mantém zeros à esquerda e números longos intactos, detecta o delimitador sozinho e nunca envia seu arquivo.",
    lede: "Obtenha um arquivo .xlsx de verdade a partir de qualquer CSV, sem o assistente de importação do Excel. Os CEPs mantêm os zeros à esquerda e os IDs longos não viram notação científica.",
    steps: convertSteps("CSV", "Excel"),
    points: [
      ["Os zeros à esquerda sobrevivem", "Valores como 00123 são armazenados como texto, então CEPs, telefones e códigos de produto aparecem como devem."],
      ["Delimitador detectado para você", "Arquivos separados por vírgula, ponto e vírgula, tabulação e barra vertical são todos reconhecidos automaticamente."],
      ["Conversão em lote", "Converta vários arquivos CSV de uma vez e baixe todos juntos."],
    ],
    faqs: [
      ["Os zeros à esquerda são mantidos?", "Sim. Um valor que começa com zero, como 00123, é gravado como texto e não como número, então o Excel não apaga os zeros."],
      ["Números longos vão virar notação científica?", "Não. Números com mais de 15 dígitos, como os de cartão ou de rastreamento, são mantidos como texto, porque o Excel não consegue armazená-los com precisão como números."],
      ["Funciona com arquivos CSV separados por ponto e vírgula?", "Sim. O separador é detectado automaticamente, o que cobre os CSVs com ponto e vírgula que o Excel gera no Brasil e em muitos outros países."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-csv": {
    name: "Excel para CSV",
    title: "Converter Excel para CSV online grátis, sem upload",
    h1: ["Converter Excel", "para CSV."],
    description:
      "Converta Excel (.xlsx, .xls) para CSV no navegador. Cada planilha vira um arquivo CSV próprio em UTF-8. Grátis, sem cadastro e sem upload.",
    lede: "Transforme uma pasta de trabalho em CSV limpo, em UTF-8, que qualquer banco de dados, script ou formulário de importação aceita. Pastas de trabalho com várias planilhas geram um CSV por planilha.",
    steps: convertSteps("Excel", "CSV"),
    points: [
      ["Um CSV por planilha", "Pastas de trabalho com várias planilhas são exportadas planilha por planilha, cada arquivo com o nome da sua."],
      ["UTF-8 que o Excel reabre corretamente", "Acentos e caracteres não latinos são preservados e continuam legíveis se você abrir o CSV no Excel de novo."],
      ["Lê formatos antigos", "Funciona com arquivos .xlsx, .xls, .xlsm, .xlsb e OpenDocument .ods."],
    ],
    faqs: [
      ["O que acontece com uma pasta de trabalho que tem várias planilhas?", "Um arquivo CSV guarda uma única tabela, então cada planilha é salva em um CSV separado, com o nome da pasta de trabalho e da planilha. Eles são reunidos em um ZIP para download."],
      ["Em qual codificação o CSV é salvo?", "UTF-8. Quando os dados contêm caracteres acentuados ou não latinos, uma marca de ordem de bytes (BOM) é adicionada para que o Excel os exiba corretamente."],
      ["Como as datas são exportadas?", "As datas são gravadas no formato ano-mês-dia, por exemplo 2026-03-14, que ordena corretamente e é entendido pela maioria dos sistemas."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-json": {
    name: "CSV para JSON",
    title: "Converter CSV para JSON online grátis, sem upload",
    h1: ["Converter CSV", "para JSON."],
    description:
      "Converta CSV em um array JSON de objetos no navegador. Os cabeçalhos viram chaves e os números são tipados. Grátis e privado: nada sai do seu computador.",
    lede: "Transforme linhas em um array de objetos pronto para uma API ou um script. A linha de cabeçalho fornece as chaves, e os números simples são gravados como números JSON.",
    steps: convertSteps("CSV", "JSON"),
    points: [
      ["Array de objetos", "Cada linha vira um objeto cujas chaves são os cabeçalhos das suas colunas."],
      ["Tipos sensatos", "Números simples viram números JSON. Códigos com zeros à esquerda continuam como strings para não serem corrompidos."],
      ["Saída legível", "O JSON vem indentado, pronto para colar no código ou no corpo de uma requisição."],
    ],
    faqs: [
      ["Como fica a saída em JSON?", "Um array com um objeto por linha. Cada objeto usa a linha de cabeçalho como chaves, por exemplo [{\"id\": 1, \"name\": \"Ann\"}]."],
      ["Os números são convertidos em números JSON?", "Os valores numéricos simples, sim. Valores com zeros à esquerda e números com mais de 15 dígitos são mantidos como strings para não perder informação."],
      ["E se um cabeçalho estiver vazio ou repetido?", "Cabeçalhos vazios recebem os nomes column_1, column_2 e assim por diante, e os repetidos ganham um sufixo numérico, então todas as chaves de um objeto são únicas."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-csv": {
    name: "JSON para CSV",
    title: "Converter JSON para CSV online grátis, sem upload",
    h1: ["Converter JSON", "para CSV."],
    description:
      "Converta um array JSON para CSV no navegador. Objetos aninhados são achatados em colunas com notação de ponto. Grátis, privado, e nada é enviado.",
    lede: "Transforme a resposta de uma API em planilha. Objetos aninhados são achatados em colunas como address.city, e os registros sem alguma chave simplesmente ficam com células em branco.",
    steps: convertSteps("JSON", "CSV"),
    points: [
      ["Dados aninhados achatados", "Objetos dentro de objetos viram colunas nomeadas com notação de ponto, então nada se perde em um bloco ilegível."],
      ["Lida com registros desiguais", "As colunas são a união de todas as chaves de todos os registros. Valores ausentes viram células vazias."],
      ["Entende envelopes de API", "Uma resposta no formato {\"data\": [...]} é reconhecida, e a lista que está dentro é usada."],
    ],
    faqs: [
      ["Como os objetos aninhados são tratados?", "Eles são achatados. Um registro como {\"user\": {\"name\": \"Ann\"}} gera uma coluna chamada user.name. Arrays dentro de um registro são mantidos como texto JSON em uma única célula."],
      ["Quais estruturas de JSON são aceitas?", "Um array de objetos é o caso mais comum. Um array de arrays também funciona, assim como um objeto que envolve um único array, como {\"data\": [...]}."],
      ["E se os registros tiverem chaves diferentes?", "Toda chave que aparece em qualquer registro vira uma coluna, na ordem em que surge pela primeira vez. Os registros que não têm uma chave ficam com a célula vazia."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-json": {
    name: "Excel para JSON",
    title: "Converter Excel para JSON online grátis, sem upload",
    h1: ["Converter Excel", "para JSON."],
    description:
      "Converta uma planilha do Excel para JSON no navegador. Cada linha vira um objeto com as chaves do cabeçalho das colunas. Grátis, sem upload e sem conta.",
    lede: "Exporte uma planilha em JSON para um aplicativo web, um arquivo de configuração ou um script. As linhas viram objetos, os cabeçalhos viram chaves e várias planilhas são agrupadas pelo nome.",
    steps: convertSteps("Excel", "JSON"),
    points: [
      ["Linhas viram objetos", "A primeira linha da planilha fornece as chaves de todos os objetos."],
      ["Entende várias planilhas", "Uma pasta de trabalho com várias planilhas gera um objeto JSON com um array para cada planilha."],
      ["Valores tipados", "Células numéricas são gravadas como números, e texto continua texto."],
    ],
    faqs: [
      ["O que acontece com várias planilhas?", "Uma pasta de trabalho com uma só planilha vira um array JSON. Com mais de uma, a saída é um objeto cujas chaves são os nomes das planilhas e cujos valores são arrays de linhas."],
      ["Como as datas são gravadas?", "As datas são exportadas como texto no formato ano-mês-dia, como 2026-03-14."],
      ["A primeira linha precisa ser um cabeçalho?", "Sim. A primeira linha é usada para as chaves dos objetos. Cabeçalhos em branco recebem nomes como column_3."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-excel": {
    name: "JSON para Excel",
    title: "Converter JSON para Excel (XLSX) grátis, sem upload",
    h1: ["Converter JSON", "para Excel."],
    description:
      "Converta JSON em um arquivo Excel .xlsx no navegador. Campos aninhados são achatados em colunas. Grátis, privado, sem cadastro e sem upload de arquivo.",
    lede: "Abra uma exportação de API no Excel sem escrever um script. Cada registro vira uma linha, e os campos aninhados viram colunas próprias.",
    steps: convertSteps("JSON", "Excel"),
    points: [
      ["Direto para .xlsx", "Pule o CSV intermediário e receba uma pasta de trabalho que abre com as colunas certas."],
      ["Campos aninhados como colunas", "Objetos dentro dos registros são achatados com notação de ponto, como customer.email."],
      ["Planilhas a partir das chaves", "Um objeto JSON formado por vários arrays nomeados vira uma pasta de trabalho com uma planilha por array."],
    ],
    faqs: [
      ["Como os objetos aninhados aparecem no Excel?", "Cada campo aninhado ganha uma coluna própria, nomeada com notação de ponto. Por exemplo, {\"address\": {\"city\": \"Pune\"}} vira uma coluna chamada address.city."],
      ["Um arquivo JSON pode gerar várias planilhas?", "Sim. Se o arquivo for um objeto cujos valores são todos arrays, como {\"orders\": [...], \"customers\": [...]}, cada array vira uma planilha própria."],
      ["Existe limite de linhas?", "Uma planilha do Excel comporta 1.048.576 linhas. Se o seu JSON tiver mais registros do que isso, converta para CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-csv": {
    name: "TSV para CSV",
    title: "Converter TSV para CSV online grátis, sem upload",
    h1: ["Converter TSV", "para CSV."],
    description:
      "Converta arquivos TSV separados por tabulação em CSV separado por vírgulas no navegador. Valores com vírgulas ficam entre aspas corretamente. Sem upload.",
    lede: "Passe uma exportação delimitada por tabulação para o CSV padrão, separado por vírgulas. As células que contêm vírgulas ou aspas são escapadas corretamente, e as colunas continuam alinhadas.",
    steps: convertSteps("TSV", "CSV"),
    points: [
      ["Aspas corretas", "Valores com vírgulas, aspas ou quebras de linha são delimitados e escapados conforme o padrão CSV."],
      ["Funciona com exportações .txt", "Arquivos .txt e .tab delimitados por tabulação são aceitos, além de .tsv."],
      ["Conversão em lote", "Converta uma pasta inteira de arquivos de uma vez."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["O que acontece com os valores que contêm vírgulas?", "Eles ficam entre aspas duplas no CSV, que é a forma padrão de manter uma vírgula dentro de uma única célula."],
      ["Posso converter um arquivo .txt delimitado por tabulação?", "Sim. Arquivos de texto separados por tabulação com extensão .txt ou .tab são tratados da mesma forma que os arquivos .tsv."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-tsv": {
    name: "CSV para TSV",
    title: "Converter CSV para TSV online grátis, sem upload",
    h1: ["Converter CSV", "para TSV."],
    description:
      "Converta CSV separado por vírgulas em TSV separado por tabulação no navegador. Grátis e privado, sem upload. Ideal para bancos de dados e bioinformática.",
    lede: "Alguns bancos de dados e ferramentas de linha de comando querem tabulações, não vírgulas. Converta um CSV em valores separados por tabulação com um clique.",
    steps: convertSteps("CSV", "TSV"),
    points: [
      ["Pronto para cargas em massa", "Gera o layout delimitado por tabulação que muitos comandos de importação de banco de dados e pipelines de dados esperam."],
      ["Delimitador detectado", "Entradas separadas por vírgula e por ponto e vírgula são reconhecidas automaticamente."],
      ["Seguro com valores complicados", "Células que contêm tabulações ou quebras de linha ficam entre aspas, então cada registro fica na sua linha."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["Quando devo usar TSV em vez de CSV?", "Use TSV quando seus dados estão cheios de vírgulas, como endereços ou texto livre, ou quando a ferramenta de destino pede entrada delimitada por tabulação."],
      ["E se uma célula já contiver uma tabulação?", "Essa célula fica entre aspas duplas na saída, para que a tabulação não seja confundida com um separador de colunas."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-excel": {
    name: "TSV para Excel",
    title: "Converter TSV para Excel (XLSX) grátis, sem upload",
    h1: ["Converter TSV", "para Excel."],
    description:
      "Converta arquivos TSV ou TXT separados por tabulação para Excel .xlsx no navegador. Os zeros à esquerda são preservados. Grátis, sem cadastro e sem upload.",
    lede: "Transforme uma exportação delimitada por tabulação em uma pasta de trabalho do Excel de verdade, com identificadores e códigos mantidos exatamente como foram escritos.",
    steps: convertSteps("TSV", "Excel"),
    points: [
      ["Sem assistente de importação", "Pule as etapas de importação de texto do Excel e receba uma pasta de trabalho com as colunas já separadas."],
      ["Códigos mantidos como texto", "Zeros à esquerda e identificadores longos são preservados, em vez de serem reformatados como números."],
      ["Aceita .txt e .tab", "Qualquer arquivo de texto delimitado por tabulação funciona, seja qual for a extensão."],
    ],
    faqs: [
      ["O Excel vai alterar meus IDs ou nomes de genes?", "Valores com zeros à esquerda e números com mais de 15 dígitos são armazenados como texto. Os outros textos são gravados exatamente como aparecem, sem nenhuma conversão automática de data feita pelo conversor."],
      TSV_VS_CSV,
      ["Posso converter vários arquivos TSV de uma vez?", "Sim. Cada arquivo vira uma pasta de trabalho própria, e você pode baixar todas em um ZIP."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-tsv": {
    name: "Excel para TSV",
    title: "Converter Excel para TSV online grátis, sem upload",
    h1: ["Converter Excel", "para TSV."],
    description:
      "Converta Excel (.xlsx, .xls) para TSV separado por tabulação no navegador. Um TSV por planilha, codificado em UTF-8. Grátis, privado, e nada é enviado.",
    lede: "Exporte uma pasta de trabalho como texto separado por tabulação para uma carga em banco de dados ou um pipeline de análise. Cada planilha é gravada em um arquivo UTF-8 próprio.",
    steps: convertSteps("Excel", "TSV"),
    points: [
      ["Um arquivo por planilha", "Cada planilha da pasta de trabalho é exportada separadamente, com o nome da planilha."],
      ["Saída em UTF-8", "Os caracteres especiais são preservados em uma codificação que as ferramentas modernas leem por padrão."],
      ["Lê formatos antigos", "Aceita .xlsx, .xls, .xlsm, .xlsb e .ods."],
    ],
    faqs: [
      ["O que acontece com várias planilhas?", "Cada planilha vira um arquivo .tsv próprio. Com mais de uma planilha, os arquivos são oferecidos juntos em um ZIP."],
      TSV_VS_CSV,
      ["Como as datas são exportadas?", "Como texto no formato ano-mês-dia, por exemplo 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-markdown": {
    name: "CSV para Markdown",
    title: "Converter CSV em tabela Markdown, online e grátis",
    h1: ["Converter CSV", "em tabela Markdown."],
    description:
      "Converta CSV em tabela Markdown no navegador e copie direto para um README, uma issue do GitHub ou uma página de documentação. Grátis, instantâneo, sem upload.",
    lede: "Cole dados em um README, um pull request ou uma wiki como uma tabela de verdade. A primeira linha vira o cabeçalho, e as barras verticais são escapadas para você.",
    steps: convertSteps("CSV", "Markdown"),
    points: [
      ["Tabelas no padrão do GitHub", "A saída usa a sintaxe de tabela com barras verticais entendida pelo GitHub, GitLab, Notion, Obsidian e pela maioria das ferramentas de Markdown."],
      ["Copie com um clique", "Copie a tabela para a área de transferência em vez de baixar um arquivo."],
      ["Caracteres especiais escapados", "Barras verticais dentro das células são escapadas e quebras de linha viram <br>, então a tabela não quebra."],
    ],
    faqs: [
      ["Qual variante de Markdown é gerada?", "Tabelas com barras verticais do GitHub Flavored Markdown: uma linha de cabeçalho, uma linha divisória de hifens e depois uma linha por registro. Isso é renderizado no GitHub, GitLab, Bitbucket e na maioria das ferramentas de documentação."],
      ["O que acontece com as células que contêm uma barra vertical?", "A barra vertical é escapada com uma barra invertida, para ser mostrada como texto em vez de iniciar uma nova coluna."],
      ["Existe limite de tamanho para tabelas Markdown?", "O conversor não tem limite, mas tabelas muito longas são difíceis de ler em Markdown. Acima de algumas centenas de linhas, costuma ser melhor colocar um link para um arquivo CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-markdown": {
    name: "Excel para Markdown",
    title: "Converter Excel em tabela Markdown, online e grátis",
    h1: ["Converter Excel", "em tabela Markdown."],
    description:
      "Converta uma planilha do Excel em tabela Markdown no navegador. Copie para um README, uma wiki ou uma issue. Grátis, sem upload e sem suplemento para instalar.",
    lede: "Leve uma tabela de uma planilha para a documentação sem redigitar nada. Cada planilha vira uma tabela Markdown com barras verticais que você pode copiar e colar.",
    steps: convertSteps("Excel", "Markdown"),
    points: [
      ["Sem suplemento", "Nada para instalar no Excel. Solte a pasta de trabalho e copie o resultado."],
      ["Uma tabela por planilha", "Pastas de trabalho com várias planilhas geram um arquivo Markdown separado para cada uma."],
      ["Pronto para a documentação", "A saída entra direto em READMEs, wikis, issues e páginas de sites estáticos."],
    ],
    faqs: [
      ["A formatação das células, como negrito, é mantida?", "Não. Os valores são convertidos, mas a formatação não. Adicione a ênfase do Markdown à mão onde precisar."],
      ["E as células mescladas?", "Tabelas Markdown não conseguem representar células mescladas. O valor aparece na primeira célula da área mesclada e as outras ficam vazias."],
      ["Posso converter só uma parte da planilha?", "A planilha inteira é convertida. Para exportar uma seleção, copie-a antes para uma nova pasta de trabalho ou remova as colunas de que você não precisa com a ferramenta de colunas."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-csv": {
    name: "Markdown para CSV",
    title: "Converter tabela Markdown para CSV, online e grátis",
    h1: ["Converter uma tabela Markdown", "para CSV."],
    description:
      "Extraia as tabelas de um arquivo Markdown e converta para CSV no navegador. Funciona com tabelas de barras verticais no estilo do GitHub. Grátis, sem upload.",
    lede: "Tire os dados de volta de um README ou de uma página de wiki. Todas as tabelas com barras verticais do arquivo Markdown são encontradas e salvas em CSV.",
    steps: convertSteps("Markdown", "CSV"),
    points: [
      ["Encontra todas as tabelas", "Todas as tabelas com barras verticais do documento são detectadas, e cada uma é exportada para um CSV próprio."],
      ["Ignora o resto", "Títulos, parágrafos e código em volta das tabelas são pulados."],
      ["Desfaz o escape das células", "Barras verticais escapadas e quebras de linha <br> voltam a ser caracteres normais."],
    ],
    faqs: [
      ["Quais tabelas Markdown são reconhecidas?", "As tabelas com barras verticais, do tipo usado pelo GitHub, GitLab e pela maioria dos editores, em que as colunas são separadas pelo caractere | e o cabeçalho é seguido por uma linha de hifens."],
      ["E se o arquivo tiver várias tabelas?", "Cada tabela é exportada em um arquivo CSV separado, numerado na ordem em que aparece, e você pode baixar todos juntos em um ZIP."],
      ["A formatação dentro das células é removida?", "Não. Markdown como **negrito** ou links dentro de uma célula é mantido como está escrito, para você decidir o que fazer com ele."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-excel": {
    name: "Markdown para Excel",
    title: "Converter tabela Markdown para Excel, online e grátis",
    h1: ["Converter uma tabela Markdown", "para Excel."],
    description:
      "Converta tabelas Markdown em uma pasta de trabalho do Excel (.xlsx) no navegador. Cada tabela vira uma planilha própria. Grátis, sem cadastro e sem upload.",
    lede: "Leve uma tabela da documentação para uma planilha, para ordenar e fazer cálculos. Cada tabela do arquivo Markdown vira uma planilha dentro de uma única pasta de trabalho.",
    steps: convertSteps("Markdown", "Excel"),
    points: [
      ["Uma planilha por tabela", "Um documento com várias tabelas vira uma pasta de trabalho com uma planilha para cada uma."],
      ["Números prontos para usar", "Células numéricas são armazenadas como números, então você pode somar e criar gráficos na hora."],
      ["Funciona com qualquer arquivo .md", "READMEs, changelogs, exportações de wiki e anotações, tudo serve."],
    ],
    faqs: [
      ["Como várias tabelas são tratadas?", "Cada tabela encontrada no arquivo vai para uma planilha própria, chamada Table 1, Table 2 e assim por diante."],
      ["Preciso limpar o Markdown antes?", "Não. O texto que não faz parte de uma tabela é ignorado, então você pode soltar um documento completo."],
      ["O alinhamento das colunas é mantido?", "Não. Os marcadores de alinhamento da linha divisória são lidos, mas não aplicados, já que descrevem a apresentação e não os dados."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-sql": {
    name: "CSV para SQL",
    title: "Converter CSV em comandos SQL INSERT, grátis",
    h1: ["Converter CSV", "em comandos SQL INSERT."],
    description:
      "Converta CSV em SQL no navegador: um comando CREATE TABLE mais comandos INSERT com aspas corretas e tipos de coluna inferidos. Nada é enviado.",
    lede: "Carregue um CSV em um banco de dados sem assistente de importação. Você recebe um comando CREATE TABLE com os tipos de coluna inferidos e comandos INSERT em lotes, prontos para executar.",
    steps: convertSteps("CSV", "SQL"),
    points: [
      ["Tipos inferidos", "Colunas que só têm números inteiros viram INTEGER, as com decimais viram REAL e todo o resto, TEXT."],
      ["Aspas seguras", "Aspas simples dentro dos valores são escapadas, e células vazias são gravadas como NULL."],
      ["Roda em quase tudo", "Os comandos usam SQL padrão, que funciona no PostgreSQL, MySQL, MariaDB e SQLite."],
    ],
    faqs: [
      ["Com quais bancos de dados o SQL funciona?", "A saída é SQL padrão com comandos INSERT de várias linhas, aceitos pelo PostgreSQL, MySQL, MariaDB e SQLite. No SQL Server, um único INSERT é limitado a 1.000 linhas, e os lotes de 500 linhas ficam abaixo disso."],
      ["Como os nomes da tabela e das colunas são escolhidos?", "A tabela recebe o nome do arquivo, e as colunas, os da linha de cabeçalho. Os nomes vão para minúsculas, e tudo o que não for letra, dígito ou sublinhado é trocado por um sublinhado."],
      ["Como as células vazias são tratadas?", "Células vazias são gravadas como NULL, e não como uma string vazia."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-sql": {
    name: "Excel para SQL",
    title: "Converter Excel em comandos SQL INSERT, grátis",
    h1: ["Converter Excel", "para SQL."],
    description:
      "Converta uma planilha do Excel em comandos SQL CREATE TABLE e INSERT no navegador. Cada planilha vira uma tabela. Grátis, sem upload da sua pasta de trabalho.",
    lede: "Leve os dados de uma planilha para um banco de dados. Cada planilha vira uma tabela, com os tipos de coluna deduzidos a partir dos valores e comandos INSERT prontos para executar.",
    steps: convertSteps("Excel", "SQL"),
    points: [
      ["Uma tabela por planilha", "Pastas de trabalho com várias planilhas geram um CREATE TABLE e seus inserts para cada planilha."],
      ["Tipos de coluna inferidos", "Colunas numéricas são declaradas como INTEGER ou REAL, e as demais como TEXT."],
      ["Um único script para executar", "Tudo é gravado em um só arquivo .sql, que você executa no cliente do seu banco de dados."],
    ],
    faqs: [
      ["Como as planilhas são mapeadas para tabelas?", "Com uma planilha, a tabela recebe o nome do arquivo da pasta de trabalho. Com várias, cada tabela recebe o nome da sua planilha."],
      ["Como as datas são armazenadas?", "As datas são gravadas como texto no formato ano-mês-dia, como 2026-03-14, que todos os principais bancos de dados conseguem converter para um tipo de data."],
      ["Quais bancos de dados são compatíveis?", "O SQL é padrão e roda no PostgreSQL, MySQL, MariaDB e SQLite sem alterações."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-html": {
    name: "CSV para HTML",
    title: "Converter CSV em tabela HTML, online e grátis",
    h1: ["Converter CSV", "em tabela HTML."],
    description:
      "Converta CSV em código limpo de tabela HTML no navegador. Copie o código para uma página web, um e-mail ou um CMS. Grátis, sem upload e sem estilos inline.",
    lede: "Transforme um CSV em código de tabela que você pode colar em uma página, em um modelo de e-mail ou em um CMS. A saída é HTML semântico simples, com uma linha de cabeçalho e um corpo.",
    steps: convertSteps("CSV", "HTML"),
    points: [
      ["Marcação semântica", "Uma tabela de verdade, com os elementos thead, tbody, th e td, o que é bom para a acessibilidade e fácil de estilizar."],
      ["Sem estilos inline", "A marcação é limpa, então assume o estilo da página em que você a colar."],
      ["Escape seguro", "Caracteres como < e & nos seus dados são escapados para aparecerem como texto."],
    ],
    faqs: [
      ["Como fica o HTML?", "Um único elemento table contendo um thead com uma linha de células th para o cabeçalho e um tbody com um tr por linha de dados. Não há classes nem estilos inline."],
      ["Posso copiar o código em vez de baixar?", "Sim. Use o botão de copiar para levar a marcação para a área de transferência."],
      ["Os caracteres especiais são escapados?", "Sim. Os símbolos &, < e > e as aspas são convertidos em entidades HTML, então os dados não conseguem quebrar a marcação."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-html": {
    name: "Excel para HTML",
    title: "Converter Excel em tabela HTML, online e grátis",
    h1: ["Converter Excel", "em tabela HTML."],
    description:
      "Converta uma planilha do Excel em código limpo de tabela HTML no navegador, sem a marcação inchada que a exportação do próprio Excel gera. Grátis, sem upload.",
    lede: "O Salvar como Página da Web do Excel gera páginas e páginas de marcação inutilizável. Aqui você recebe uma tabela pequena e limpa, que dá mesmo para colar em um site.",
    steps: convertSteps("Excel", "HTML"),
    points: [
      ["Limpo, não inchado", "Sem atributos específicos do Office, sem estilos embutidos. Só thead, tbody, linhas e células."],
      ["Todas as planilhas incluídas", "Cada planilha da pasta de trabalho é gravada como uma tabela própria."],
      ["Pronto para um CMS", "Cole a marcação no WordPress, em um construtor de e-mails ou em qualquer editor de HTML."],
    ],
    faqs: [
      ["Por que não usar o Salvar como Página da Web do Excel?", "Essa exportação embrulha seus dados em um documento completo, com centenas de linhas de estilos específicos do Office. Este conversor gera só a tabela em si, que é muito mais fácil de colar e estilizar."],
      ["A formatação, como as cores, é mantida?", "Não. A saída contém os valores em marcação simples de tabela, então a tabela assume o estilo do seu próprio site."],
      ["E quando há várias planilhas?", "Cada planilha vira uma tabela separada no mesmo arquivo, na ordem em que as planilhas aparecem na pasta de trabalho."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-csv": {
    name: "Tabela HTML para CSV",
    title: "Converter tabela HTML para CSV, online e grátis",
    h1: ["Converter uma tabela HTML", "para CSV."],
    description:
      "Extraia as tabelas de um arquivo HTML e converta para CSV no navegador. Salve uma página da web, solte o arquivo e baixe os dados. Nada é enviado.",
    lede: "Tire os dados de uma página da web. Salve a página em HTML, solte o arquivo aqui e todas as tabelas dele são convertidas para CSV.",
    steps: convertSteps("HTML", "CSV"),
    points: [
      ["Todas as tabelas encontradas", "Todos os elementos table do arquivo são detectados e exportados separadamente."],
      ["Só texto", "As tags dentro das células, como links e negrito, são reduzidas ao texto visível."],
      ["Funciona com páginas salvas", "Use o Salvar página como do navegador e depois solte o arquivo .html."],
    ],
    faqs: [
      ["Como pego uma tabela de um site?", "Abra a página, escolha Salvar página como no navegador e salve em HTML. Depois solte o arquivo .html salvo na ferramenta. Cada tabela da página vira um CSV."],
      ["E se a página tiver várias tabelas?", "Cada tabela é exportada em um arquivo CSV próprio, e todos são oferecidos juntos em um ZIP. Pequenas tabelas de layout podem entrar na lista, então confira a quantidade de linhas para achar a que você quer."],
      ["Os links dentro das células são mantidos?", "Só o texto visível de cada célula é mantido. Os endereços dos links e outros atributos são descartados."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-excel": {
    name: "Tabela HTML para Excel",
    title: "Converter tabela HTML para Excel, online e grátis",
    h1: ["Converter uma tabela HTML", "para Excel."],
    description:
      "Converta as tabelas de um arquivo HTML em uma pasta de trabalho do Excel (.xlsx) no navegador. Cada tabela vira uma planilha. Grátis, sem upload nem cadastro.",
    lede: "Transforme as tabelas de uma página da web salva em uma pasta de trabalho que você pode ordenar e analisar. Cada tabela ganha uma planilha própria.",
    steps: convertSteps("HTML", "Excel"),
    points: [
      ["Uma planilha por tabela", "Páginas com várias tabelas viram uma pasta de trabalho com uma planilha para cada uma."],
      ["Números como números", "Células numéricas são armazenadas como números, prontas para fórmulas e gráficos."],
      ["Mais limpo que copiar e colar", "Evite a formatação perdida e as células mescladas que vêm junto quando se cola de um navegador."],
    ],
    faqs: [
      ["Como exportar uma tabela de uma página da web para o Excel?", "Salve a página como arquivo HTML pelo navegador, solte esse arquivo aqui e baixe a pasta de trabalho. Cada tabela da página vai para uma planilha própria."],
      ["As células mescladas são preservadas?", "Não. Células que ocupam várias colunas ou linhas aparecem uma vez, na primeira posição, e a tabela é lida como uma grade simples."],
      ["Funciona com tabelas carregadas por JavaScript?", "Ele lê as tabelas presentes no arquivo salvo. Salvar a página pelo navegador depois que ela terminar de carregar costuma capturá-las."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-xml": {
    name: "CSV para XML",
    title: "Converter CSV para XML online grátis, sem upload",
    h1: ["Converter CSV", "para XML."],
    description:
      "Converta CSV em XML bem formado no navegador. Cada linha vira um elemento row e cada coluna, um elemento filho com o nome do cabeçalho. Sem upload.",
    lede: "Gere XML para um feed ou uma importação em sistema legado. Cada linha vira um elemento, com um elemento filho para cada coluna, nomeado conforme o seu cabeçalho.",
    steps: convertSteps("CSV", "XML"),
    points: [
      ["Saída bem formada", "Os caracteres especiais são escapados e os nomes dos elementos são tornados válidos automaticamente."],
      ["Cabeçalhos viram tags", "Os cabeçalhos das colunas são usados como nomes de elementos, com os espaços trocados por sublinhados."],
      ["UTF-8 com declaração", "O arquivo começa com uma declaração XML padrão e é codificado em UTF-8."],
    ],
    faqs: [
      ["Como fica o XML?", "Um elemento raiz data contendo um elemento row por linha de dados. Dentro de cada row há um elemento por coluna, com o nome do cabeçalho, guardando o valor da célula."],
      ["E se um cabeçalho não for um nome XML válido?", "Os caracteres que não são permitidos em nomes de elementos são trocados por sublinhados, e os nomes que começam com um dígito ganham um sublinhado na frente."],
      ["Os caracteres especiais são escapados?", "Sim. Os símbolos &, < e > e as aspas são gravados como entidades XML, então o documento sempre pode ser lido."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-xml": {
    name: "Excel para XML",
    title: "Converter Excel para XML online grátis, sem upload",
    h1: ["Converter Excel", "para XML."],
    description:
      "Converta uma planilha do Excel em XML limpo no navegador, sem definir um mapa XML. As linhas viram elementos com os nomes dos seus cabeçalhos. Sem upload.",
    lede: "A exportação XML do próprio Excel exige um esquema e um mapa XML. Aqui você dispensa os dois: seus cabeçalhos viram os nomes dos elementos e cada linha vira um registro.",
    steps: convertSteps("Excel", "XML"),
    points: [
      ["Sem mapa XML", "Dispense a guia Desenvolvedor, o arquivo de esquema e a etapa de mapeamento."],
      ["Estrutura simples", "Um layout plano e previsível de elementos row, fácil de transformar ou importar."],
      ["Várias planilhas agrupadas", "As linhas de cada planilha ficam dentro de um elemento sheet que leva o nome da planilha."],
    ],
    faqs: [
      ["Preciso de um esquema ou mapa XML?", "Não. A estrutura é gerada a partir dos seus dados: um elemento por linha e um elemento filho por coluna, com o nome do cabeçalho."],
      ["Como várias planilhas são representadas?", "Cada planilha fica dentro de um elemento sheet com um atributo name, e suas linhas são listadas dentro dele."],
      ["Como as datas são gravadas?", "Como texto no formato ano-mês-dia, por exemplo 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "change-csv-delimiter": {
    name: "Trocar delimitador CSV",
    title: "Trocar delimitador de CSV: ponto e vírgula por vírgula",
    h1: ["Trocar o delimitador", "de um CSV."],
    description:
      "Troque o delimitador de um arquivo CSV no navegador: ponto e vírgula por vírgula, vírgula por ponto e vírgula, tabulação ou barra vertical. Nada é enviado.",
    lede: "Conserte o CSV que abre em uma coluna só. Converta arquivos separados por ponto e vírgula em vírgulas, ou o contrário, com as aspas tratadas corretamente.",
    steps: [
      ["Solte seu CSV", "O delimitador atual é detectado automaticamente, seja qual for."],
      ["Escolha o novo separador", "Escolha vírgula, ponto e vírgula, tabulação ou barra vertical para o arquivo de saída."],
      ["Baixe o novo arquivo", "Salve o CSV com o novo delimitador. Os valores que o contêm ficam entre aspas, então as colunas continuam intactas."],
    ],
    points: [
      ["Resolve o problema da coluna única", "Quando o Excel mostra tudo na coluna A, o delimitador do arquivo não bate com as suas configurações regionais. Trocá-lo resolve."],
      ["Leitura correta do CSV", "Não é um localizar e substituir às cegas. Os separadores dentro de valores entre aspas ficam como estão."],
      ["Quatro separadores", "Vírgula, ponto e vírgula, tabulação e barra vertical atendem a quase todos os sistemas."],
    ],
    faqs: [
      ["Por que meu CSV abre em uma coluna só no Excel?", "O Excel usa o separador de lista das suas configurações regionais. No Brasil e em boa parte da Europa ele é o ponto e vírgula, então um arquivo separado por vírgulas não é dividido em colunas, e o inverso acontece em outros lugares. Converter o arquivo para o separador que o seu Excel espera resolve."],
      ["Por que não usar simplesmente o localizar e substituir?", "Substituir todas as vírgulas também mudaria as vírgulas dentro de valores como endereços ou quantias, corrompendo o arquivo. Esta ferramenta lê o CSV corretamente e só troca os separadores entre as colunas."],
      ["Quais delimitadores são aceitos?", "O delimitador de entrada é detectado automaticamente. Para a saída, você pode escolher vírgula, ponto e vírgula, tabulação ou barra vertical."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
