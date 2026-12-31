// Ferramentas para comparar e inspecionar arquivos.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE } from "./tools.shared.ts";

export const inspect = {
  "compare-csv-files": {
    name: "Comparar CSV",
    title: "Comparar dois arquivos CSV online, grátis",
    h1: ["Comparar dois arquivos CSV", "e ver o que mudou."],
    description:
      "Compare dois arquivos CSV e veja as linhas adicionadas, removidas e alteradas, com as células alteradas em destaque. Roda no navegador, sem upload dos dados.",
    lede: "Descubra exatamente o que mudou entre a exportação da semana passada e a de hoje. As linhas são pareadas por uma coluna-chave, então uma simples reordenação não aparece como ruído.",
    steps: [
      ["Adicione os dois arquivos", "Solte o arquivo original à esquerda e o arquivo mais novo à direita."],
      ["Escolha como parear as linhas", "Escolha uma coluna-chave, como um ID ou e-mail, ou compare linha a linha, na ordem."],
      ["Revise as diferenças", "As linhas adicionadas, removidas e alteradas são listadas, com as células alteradas marcadas. Baixe o resultado como relatório."],
    ],
    points: [
      ["Pareado pela chave, não pela linha", "As linhas são pareadas por uma coluna que você escolhe, então um arquivo reordenado não é apontado como totalmente diferente."],
      ["Alterações no nível da célula", "Nas linhas alteradas, você vê o valor antigo e o novo lado a lado, na célula exata."],
      ["Relatório exportável", "Salve todas as diferenças em um CSV para compartilhar ou guardar como trilha de auditoria."],
    ],
    faqs: [
      ["Como ele pareia as linhas dos dois arquivos?", "Escolha uma coluna-chave que identifique cada registro, como um ID. As linhas com a mesma chave são comparadas célula a célula. Se não houver uma coluna assim, escolha Posição da linha e os arquivos são comparados linha a linha."],
      ["E se as linhas estiverem em outra ordem?", "Use uma coluna-chave. As linhas passam a ser pareadas pelo valor da chave, onde quer que apareçam, então a ordem não importa."],
      ["E se as colunas estiverem em outra ordem?", "As colunas são pareadas pelo nome do cabeçalho, não pela posição. Uma coluna que existe em só um dos arquivos aparece como valores adicionados ou removidos."],
      PRIVATE,
      FREE,
    ],
  },
  "compare-excel-files": {
    name: "Comparar Excel",
    title: "Comparar dois arquivos do Excel e achar diferenças",
    h1: ["Comparar dois arquivos do Excel", "e encontrar as diferenças."],
    description:
      "Compare duas planilhas do Excel e destaque as diferenças: linhas adicionadas, linhas removidas e células alteradas. Grátis, no seu navegador, sem upload.",
    lede: "Duas versões da mesma pasta de trabalho e nenhuma ideia do que mudou? Solte as duas e receba uma lista clara das linhas novas, ausentes e editadas.",
    steps: [
      ["Adicione as duas pastas de trabalho", "Solte a versão mais antiga à esquerda e a mais nova à direita, depois escolha a planilha em cada uma."],
      ["Escolha como parear as linhas", "Pareie por uma coluna-chave, como o número da nota fiscal, ou compare pela posição da linha."],
      ["Revise as diferenças", "Todas as linhas adicionadas, removidas e alteradas são listadas, com os valores antigos e novos das células editadas."],
    ],
    points: [
      ["Comparação de versões sem suplementos", "Sem o suplemento Inquire, sem fórmulas, sem macro. Só dois arquivos e um resultado."],
      ["Escolha as planilhas", "Compare qualquer planilha da primeira pasta de trabalho com qualquer planilha da segunda."],
      ["Relatório de diferenças para compartilhar", "Baixe as diferenças em um arquivo que você pode enviar a um colega."],
    ],
    faqs: [
      ["Ele compara fórmulas ou valores?", "Valores. A comparação olha o que cada célula exibe, então uma fórmula que agora dá outro resultado é apontada como valor alterado."],
      ["Posso comparar duas planilhas da mesma pasta de trabalho?", "Sim. Adicione a mesma pasta de trabalho nos dois lados e selecione uma planilha diferente em cada um."],
      ["A formatação conta como diferença?", "Não. Cores, fontes e larguras de coluna são ignoradas. Só o conteúdo das células é comparado."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-viewer": {
    name: "Visualizador de CSV",
    title: "Visualizador de CSV grande: abrir CSV enorme online",
    h1: ["Abrir um CSV", "grande demais para o Excel."],
    description:
      "Abra e navegue por arquivos CSV com milhões de linhas que o Excel não consegue carregar. Um visualizador online grátis que roda no navegador, sem upload.",
    lede: "O Excel para em 1.048.576 linhas e fica lento muito antes disso. Este visualizador indexa o arquivo no seu disco e mostra qualquer linha na hora, mesmo em um arquivo de vários gigabytes.",
    steps: [
      ["Solte seu CSV", "Escolha o arquivo. Ele fica no seu computador e é lido em pedaços pequenos."],
      ["Aguarde a indexação", "O SheetUtils percorre o arquivo uma vez para contar as linhas. Um gigabyte costuma levar alguns segundos."],
      ["Role ou vá direto a qualquer linha", "Navegue pela tabela inteira ou digite um número de linha para ir direto a ela."],
    ],
    points: [
      ["Sem limite de linhas", "Dezenas de milhões de linhas, sem problema, porque só as linhas que estão na tela são lidas para a memória."],
      ["Salto instantâneo para a linha", "Vá direto à linha 5.000.000 sem rolar por tudo o que vem antes."],
      ["Abre outros formatos também", "Arquivos Excel, TSV e JSON podem ser visualizados na mesma grade."],
    ],
    faqs: [
      ["Como ele abre arquivos que o Excel não consegue?", "O Excel carrega o arquivo inteiro na memória e tem um limite rígido de 1.048.576 linhas. Este visualizador monta um índice leve de onde cada linha começa e depois lê só as poucas linhas visíveis no momento."],
      ["Qual o tamanho máximo de CSV que posso abrir?", "Arquivos de vários gigabytes, com dezenas de milhões de linhas, funcionam em um notebook comum, já que o arquivo em si nunca fica na memória."],
      ["Posso editar o arquivo?", "Não, o visualizador é somente leitura. Para trabalhar com um arquivo enorme no Excel, use a ferramenta de divisão para cortá-lo em partes abaixo do limite de linhas."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-viewer": {
    name: "Visualizador de Excel",
    title: "Visualizador de Excel online: abrir XLSX sem Excel",
    h1: ["Abrir um arquivo do Excel", "sem o Excel."],
    description:
      "Visualize arquivos .xlsx e .xls online sem o Microsoft Excel. Um visualizador grátis que roda no navegador, então seu arquivo nunca vai para um servidor.",
    lede: "Alguém mandou uma planilha e este computador não tem o Office. Solte o arquivo para ler todas as planilhas, sem instalar nada e sem enviar nada.",
    steps: [
      ["Solte sua pasta de trabalho", "Escolha um arquivo .xlsx, .xls, .xlsm, .xlsb ou .ods. Ele é aberto dentro do seu navegador."],
      ["Escolha uma planilha", "Alterne entre as planilhas da pasta de trabalho pelo menu de planilhas."],
      ["Navegue pelos dados", "Role pelas linhas ou vá direto a um número de linha."],
    ],
    points: [
      ["Sem precisar de licença do Office", "Leia planilhas em qualquer dispositivo com navegador, inclusive Chromebooks e computadores compartilhados."],
      ["Privado por natureza", "Diferente dos visualizadores na nuvem, a pasta de trabalho não é enviada aos servidores de ninguém para ser exibida."],
      ["Todas as planilhas disponíveis", "Todas as planilhas da pasta de trabalho podem ser abertas, não só a primeira."],
    ],
    faqs: [
      ["Posso abrir um arquivo .xlsx sem ter o Excel instalado?", "Sim. O visualizador lê a pasta de trabalho direto no navegador, então você não precisa do Excel, de uma conta da Microsoft nem de nenhum outro programa."],
      ["Quais formatos do Excel ele abre?", "Ele abre arquivos .xlsx, .xls, .xlsm, .xlsb e OpenDocument .ods, além de CSV, TSV e JSON."],
      ["Ele mostra formatação e gráficos?", "Não. Ele mostra os valores de cada célula em uma grade simples. Cores, gráficos e imagens não são exibidos."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-row-counter": {
    name: "Contador de linhas CSV",
    title: "Contar linhas de arquivo CSV online, qualquer tamanho",
    h1: ["Contar as linhas", "de um arquivo CSV."],
    description:
      "Conte as linhas e colunas de arquivos CSV, Excel e JSON de qualquer tamanho, no navegador. Funciona com arquivos grandes demais para abrir. Grátis, sem upload.",
    lede: "Descubra quantos registros um arquivo tem sem abri-lo. Arquivos CSV de vários gigabytes são contados em segundos, e dá para somar vários arquivos de uma vez.",
    steps: [
      ["Solte seus arquivos", "Adicione um arquivo ou vários. Os arquivos CSV são percorridos em blocos, direto do seu disco."],
      ["Aguarde um instante", "As linhas são contadas enquanto o arquivo é lido. Mesmo arquivos muito grandes terminam rápido."],
      ["Leia os totais", "Veja o número de linhas e colunas de cada arquivo e o total de todos eles."],
    ],
    points: [
      ["Conta registros, não linhas de texto", "Quebras de linha dentro de células entre aspas são tratadas corretamente, então a contagem bate com o número de registros."],
      ["Qualquer tamanho", "Arquivos muito além do limite de 1.048.576 linhas do Excel são contados sem serem carregados na memória."],
      ["Vários arquivos de uma vez", "Solte um lote inteiro para ter a contagem por arquivo e o total geral."],
    ],
    faqs: [
      ["A linha de cabeçalho entra na contagem?", "Não. A contagem é o número de linhas de dados, sem a linha de cabeçalho."],
      ["Por que a contagem é diferente do número de linhas de texto?", "Uma célula pode conter quebras de linha quando está entre aspas. Contar as linhas de texto contaria um registro assim mais de uma vez. Esta ferramenta conta registros, que é o que um banco de dados ou o Excel enxergaria."],
      ["Como saber se meu arquivo é grande demais para o Excel?", "Se a contagem passar de 1.048.575 linhas de dados, o arquivo não cabe em uma planilha do Excel. Use a ferramenta de divisão para quebrá-lo em partes ou abra-o com o visualizador."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
