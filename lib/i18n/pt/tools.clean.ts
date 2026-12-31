// Ferramentas para limpar e editar arquivos.

import type { ToolCopy } from "../types.ts";
import { FREE, ORIGINAL_SAFE, PRIVATE, VALUES_ONLY, WHICH_SHEET, editSteps } from "./tools.shared.ts";

const CSV = "seu CSV";
const WORKBOOK = "sua pasta de trabalho";

export const clean = {
  "remove-duplicates-csv": {
    name: "Remover duplicatas CSV",
    title: "Remover linhas duplicadas de CSV online, grátis",
    h1: ["Remover linhas duplicadas", "de um CSV."],
    description:
      "Exclua linhas duplicadas de um arquivo CSV no navegador. Compare linhas inteiras ou só as colunas que você escolher, ignorando maiúsculas e espaços. Sem upload.",
    lede: "Limpe uma lista de e-mails ou uma exportação em um passo. Compare linhas inteiras ou só uma coluna, como o e-mail, e decida se fica a primeira ou a última cópia.",
    steps: editSteps(CSV, "Escolha o que conta como duplicata", "Compare linhas inteiras ou marque só as colunas que identificam um registro. Se quiser, ignore letras maiúsculas e espaços sobrando."),
    points: [
      ["Duplicatas por coluna", "Trate linhas como duplicatas quando só o e-mail, o ID ou qualquer conjunto de colunas coincidir."],
      ["Comparação tolerante", "Se quiser, ignore maiúsculas e minúsculas e espaços no início ou no fim, o que pega as duplicatas que passam despercebidas."],
      ["Ordem preservada", "As linhas que sobram ficam na ordem original. Nada é ordenado nem embaralhado."],
    ],
    faqs: [
      ["Como ele decide que duas linhas são duplicatas?", "Por padrão, duas linhas são duplicatas quando todas as células coincidem. Se você selecionar colunas específicas, só essas colunas são comparadas e o resto da linha é ignorado."],
      ["Posso remover duplicatas com base em uma coluna, como o e-mail?", "Sim. Marque só essa coluna. As linhas com o mesmo valor nela são reduzidas a uma única linha."],
      ["Qual cópia é mantida, a primeira ou a última?", "Você escolhe. Primeira ocorrência mantém a mais antiga, e última ocorrência mantém a mais recente, o que é útil quando as linhas posteriores trazem dados atualizados."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-duplicates-excel": {
    name: "Remover duplicatas Excel",
    title: "Remover duplicatas do Excel online, grátis",
    h1: ["Remover duplicatas", "de uma planilha do Excel."],
    description:
      "Remova linhas duplicadas de um arquivo Excel online, sem abrir o Excel. Compare linhas inteiras ou colunas selecionadas. Roda no seu navegador, sem upload.",
    lede: "Solte uma pasta de trabalho, escolha as colunas que definem uma duplicata e baixe uma cópia limpa. Seu arquivo original nunca é modificado.",
    steps: editSteps(WORKBOOK, "Escolha o que conta como duplicata", "Compare linhas inteiras ou só as colunas-chave. Se quiser, ignore maiúsculas e minúsculas e os espaços em volta."),
    points: [
      ["Seu original fica intacto", "O resultado é um arquivo novo. Nada é sobrescrito, então não há risco de perder linhas por engano."],
      ["Pega as quase duplicatas", "Remover espaços e ignorar maiúsculas encontra duplicatas que diferem só por um espaço ou uma maiúscula acidental."],
      ["Não precisa do Excel", "Funciona em qualquer computador com navegador, inclusive nos que não têm o Office instalado."],
    ],
    faqs: [
      ["Qual é a diferença em relação ao Remover Duplicadas do Excel?", "O comando nativo do Excel edita a planilha diretamente e trata como diferentes as células que só se distinguem por um espaço no final. Aqui o arquivo original fica intacto, você pode remover os espaços antes de comparar e pode escolher manter a última cópia em vez da primeira."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "clean-csv": {
    name: "Limpar CSV",
    title: "Limpar CSV online: remover espaços e linhas vazias",
    h1: ["Limpar", "um CSV bagunçado."],
    description:
      "Limpe um arquivo CSV no navegador: remova espaços sobrando, reduza espaços duplos e elimine linhas e colunas vazias. Grátis, privado e sem upload.",
    lede: "Corrija os pequenos problemas que quebram importações e buscas. Tire os espaços sobrando de todas as células e elimine as linhas e colunas em branco que as exportações deixam para trás.",
    steps: editSteps(CSV, "Escolha o que limpar", "Remova os espaços em volta dos valores, reduza espaços repetidos e elimine linhas ou colunas totalmente vazias."),
    points: [
      ["Espaços invisíveis removidos", "Espaços no início e no fim são o motivo mais comum de dois valores que parecem iguais não coincidirem."],
      ["Sem linhas e colunas em branco", "Linhas e colunas sem dados são removidas, e a tabela vira um bloco contínuo."],
      ["Seguro por padrão", "Só os espaços em branco mudam. Seus valores ficam exatamente como estavam."],
    ],
    faqs: [
      ["O que exatamente a remoção de espaços faz?", "Remove espaços, tabulações e espaços não separáveis do início e do fim de cada célula. O texto no meio de um valor não é tocado, a menos que você também escolha reduzir espaços repetidos."],
      ["Quando uma linha é considerada vazia?", "Quando todas as células dela estão em branco ou contêm só espaços. Linhas com pelo menos um valor são sempre mantidas."],
      ["Ele vai alterar meus números ou datas?", "Não. Os valores são tratados como texto e só os espaços em branco são removidos, então números, datas e códigos mantêm exatamente os mesmos caracteres."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-csv": {
    name: "Linhas vazias (CSV)",
    title: "Remover linhas vazias de CSV online, grátis",
    h1: ["Remover linhas vazias", "de um CSV."],
    description:
      "Exclua linhas em branco de um arquivo CSV no navegador. Linhas que contêm só células vazias ou espaços são removidas. Grátis, instantâneo e sem upload.",
    lede: "Linhas em branco quebram importações e bagunçam a contagem de linhas. Solte seu CSV e todas as linhas sem dados são removidas de uma vez.",
    steps: editSteps(CSV, "Confirme o que remover", "As linhas vazias já vêm selecionadas. Você também pode remover colunas vazias e espaços sobrando na mesma passada."),
    points: [
      ["Acha linhas que só parecem vazias", "Linhas feitas só de vírgulas, ou de células que contêm apenas espaços, também são tratadas como vazias."],
      ["Ordem preservada", "As linhas que sobram mantêm a ordem original."],
      ["Funciona com arquivos grandes", "Centenas de milhares de linhas são limpas em um instante."],
    ],
    faqs: [
      ["Ele remove linhas que estão só parcialmente vazias?", "Não. Uma linha só é removida quando todas as células dela estão em branco. Se você quer eliminar as linhas em que uma coluna específica está vazia, use a ferramenta de filtro com a condição não está vazio."],
      ["Linhas que contêm só espaços são removidas?", "Sim. Células que contêm apenas espaços ou tabulações contam como em branco."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-excel": {
    name: "Linhas vazias (Excel)",
    title: "Remover linhas em branco do Excel online, grátis",
    h1: ["Remover linhas em branco", "de uma planilha do Excel."],
    description:
      "Exclua linhas em branco de uma planilha do Excel online, sem Ir para Especial nem filtros. Roda no navegador, preserva o arquivo original e não envia nada.",
    lede: "Dispense o truque do Ir para Especial e o risco de excluir as células erradas. Solte sua pasta de trabalho e baixe uma cópia sem nenhuma linha em branco.",
    steps: editSteps(WORKBOOK, "Confirme o que remover", "As linhas vazias já vêm selecionadas. Inclua colunas vazias ou a remoção de espaços se quiser uma limpeza mais completa."),
    points: [
      ["Mais seguro que o Ir para Especial", "Selecionar células em branco no Excel pode excluir linhas que têm dados em outras colunas. Aqui só as linhas totalmente vazias são removidas."],
      ["Colunas em branco também", "Remova colunas que ocupam uma posição no cabeçalho, mas não têm nenhum valor."],
      ["Original intacto", "Você recebe um arquivo novo, então sempre pode voltar à origem."],
    ],
    faqs: [
      ["Por que não usar o Ir para Especial do Excel?", "O Ir para Especial seleciona todas as células em branco, e excluir essas linhas também remove as que estão em branco em uma coluna, mas preenchidas em outras. Esta ferramenta só remove uma linha quando todas as células dela estão vazias."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-csv": {
    name: "Substituir (CSV)",
    title: "Localizar e substituir em CSV online, com regex",
    h1: ["Localizar e substituir", "texto em um CSV."],
    description:
      "Localize e substitua texto em um CSV no navegador. Aplique em uma coluna ou em todas, diferencie maiúsculas, case células inteiras ou use regex. Sem upload.",
    lede: "Padronize uma grafia, corrija um prefixo ou apague um valor provisório em milhares de linhas. Limite a alteração a uma coluna para que nada mais seja afetado sem querer.",
    steps: editSteps(CSV, "Informe o que localizar e substituir", "Digite o texto a localizar e pelo que substituí-lo. Restrinja a uma coluna, coincida só com células inteiras ou ative as expressões regulares."),
    points: [
      ["Uma coluna ou todas", "Restrinja a substituição a uma única coluna para que o mesmo texto em outros lugares fique como está."],
      ["Correspondência de célula inteira", "Substitua NA só onde ele é o valor inteiro, e não dentro de palavras como NASA."],
      ["Expressões regulares", "Use padrões e grupos de captura para alterações que texto simples não consegue descrever."],
    ],
    faqs: [
      ["Posso substituir texto em uma única coluna?", "Sim. Escolha a coluna no menu Procurar em e as outras colunas não são alteradas, mesmo que contenham o mesmo texto."],
      ["Ele aceita expressões regulares?", "Sim. Ative a opção de expressão regular para usar a sintaxe de regex do JavaScript. Na substituição, você pode se referir aos grupos de captura com $1, $2 e assim por diante."],
      ["A linha de cabeçalho é alterada?", "Não. As substituições valem só para as linhas de dados, então os nomes das colunas ficam como estão. Para renomear uma coluna, use a ferramenta de colunas."],
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-excel": {
    name: "Substituir (Excel)",
    title: "Localizar e substituir em arquivos Excel online, grátis",
    h1: ["Localizar e substituir", "em uma planilha do Excel."],
    description:
      "Localize e substitua valores em uma planilha do Excel online. Limite a uma coluna, case células inteiras ou use regex, que o próprio Excel não tem. Sem upload.",
    lede: "Faça as substituições que a caixa de diálogo do Excel não consegue: restrinja a uma única coluna pelo nome ou use uma expressão regular para remodelar os valores.",
    steps: editSteps(WORKBOOK, "Informe o que localizar e substituir", "Digite o texto de busca e a substituição. Escolha uma coluna, coincida só com células inteiras ou ative as expressões regulares."),
    points: [
      ["Regex, que o Excel não tem", "O Localizar e Substituir do Excel só tem curingas simples. Aqui você tem expressões regulares completas, com grupos de captura."],
      ["Contagem de alterações", "Veja quantas células foram alteradas antes de baixar qualquer coisa."],
      ["Original intacto", "O resultado é uma pasta de trabalho nova. Não há nada para desfazer."],
    ],
    faqs: [
      ["Posso usar curingas ou expressões regulares?", "Sim. Ative a opção de expressão regular para usar padrões como ^\\s+ ou (\\d{3})-(\\d{4}) e se referir aos grupos na substituição com $1 e $2."],
      ["Ele procura dentro das fórmulas?", "Não. Ele trabalha com os valores que cada célula exibe. O arquivo de saída contém valores, não fórmulas."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "filter-csv": {
    name: "Filtrar CSV",
    title: "Filtrar linhas de CSV online grátis, sem upload",
    h1: ["Filtrar as linhas", "de um CSV."],
    description:
      "Filtre um arquivo CSV por uma condição e baixe só as linhas encontradas. Contém, é igual, maior que, vazio ou regex. Roda no seu navegador, sem upload.",
    lede: "Extraia de uma exportação grande só as linhas de que você precisa: um país, pedidos acima de um valor ou registros sem e-mail. As linhas encontradas são salvas em um novo arquivo.",
    steps: editSteps(CSV, "Defina a condição", "Escolha uma coluna, uma comparação como contém ou é maior que e o valor a testar."),
    points: [
      ["Onze tipos de condição", "Correspondência de texto, comparações numéricas, checagem de vazios e expressões regulares cobrem a maioria das necessidades."],
      ["Busca em todas as colunas", "Escolha Qualquer coluna para manter as linhas em que o valor aparece em qualquer lugar da linha."],
      ["Um arquivo menor para trabalhar", "Filtrar antes costuma ser o jeito mais fácil de deixar um arquivo enorme pequeno o bastante para o Excel."],
    ],
    faqs: [
      ["Posso filtrar por números, como valores acima de 100?", "Sim. Use é maior que ou é menor que. Os valores são comparados como números, e as células em branco ficam de fora."],
      ["Como manter só as linhas em que uma coluna está preenchida?", "Escolha essa coluna e a condição não está vazio. As linhas com valor em branco ali são descartadas."],
      ["Posso combinar várias condições?", "Cada execução aplica uma condição. Para combinar condições, filtre o arquivo e depois passe o resultado pela ferramenta de novo com a condição seguinte."],
      PRIVATE,
      FREE,
    ],
  },
  "filter-excel": {
    name: "Filtrar Excel",
    title: "Filtrar linhas do Excel e exportar, online e grátis",
    h1: ["Filtrar uma planilha do Excel", "e exportar as linhas encontradas."],
    description:
      "Filtre uma planilha do Excel por uma condição e salve só as linhas encontradas em um novo arquivo. Grátis, no navegador, sem upload e sem copiar e colar.",
    lede: "No Excel, salvar linhas filtradas significa copiar as células visíveis para uma nova pasta de trabalho. Aqui você define uma condição e baixa direto as linhas encontradas.",
    steps: editSteps(WORKBOOK, "Defina a condição", "Escolha uma coluna, selecione uma comparação e informe o valor. Números são comparados como números."),
    points: [
      ["Linhas filtradas em um arquivo de verdade", "O download contém só as linhas que atenderam à condição, sem nada oculto."],
      ["Sem copiar e colar", "Evite a rotina de selecionar somente células visíveis e os erros que vêm com ela."],
      ["Saída em Excel ou CSV", "Salve o resultado como pasta de trabalho ou como CSV."],
    ],
    faqs: [
      ["Qual é a diferença em relação ao Filtro Automático do Excel?", "O Filtro Automático só oculta as linhas que não atendem à condição, então elas continuam no arquivo. Esta ferramenta grava um novo arquivo que contém só as linhas encontradas."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "sort-csv": {
    name: "Ordenar CSV",
    title: "Ordenar arquivo CSV por coluna online, grátis",
    h1: ["Ordenar um CSV", "por qualquer coluna."],
    description:
      "Ordene um arquivo CSV por uma ou duas colunas no navegador. Números em ordem numérica, texto em ordem alfabética e o cabeçalho no topo. Grátis, sem upload.",
    lede: "Ordene um arquivo por data, valor ou nome sem abrir uma planilha. Números são ordenados como números, então 9 vem antes de 10, e a linha de cabeçalho fica onde deve.",
    steps: editSteps(CSV, "Escolha a coluna e a direção", "Escolha a coluna da ordenação, crescente ou decrescente. Adicione uma segunda coluna para desempatar."),
    points: [
      ["Números ordenados como números", "Os valores são comparados numericamente quando são números, então 2 vem antes de 10, e não depois."],
      ["Ordenação em dois níveis", "Ordene por uma coluna e depois por outra, por exemplo por país e depois por cidade."],
      ["Células em branco por último", "As linhas com valor vazio na coluna de ordenação vão para o fim nas duas direções."],
    ],
    faqs: [
      ["A linha de cabeçalho fica no topo?", "Sim. A primeira linha é tratada como cabeçalho e nunca é ordenada junto com os dados."],
      ["Como as datas são ordenadas?", "Datas escritas com o ano primeiro, como 2026-03-14, ficam na ordem correta. Datas em outros formatos são ordenadas como texto, então converta antes para ano-mês-dia para ter uma ordem cronológica de verdade."],
      ["A ordenação é estável?", "Sim. Linhas iguais nas colunas de ordenação mantêm a ordem relativa original."],
      PRIVATE,
      FREE,
    ],
  },
  "sort-excel": {
    name: "Ordenar Excel",
    title: "Ordenar planilha do Excel por coluna online, grátis",
    h1: ["Ordenar uma planilha do Excel", "por qualquer coluna."],
    description:
      "Ordene (classifique) uma planilha do Excel por uma ou duas colunas online e baixe o resultado. As linhas ficam inteiras e o cabeçalho no topo. Sem upload.",
    lede: "Ordene uma pasta de trabalho sem o risco de classificar uma coluna e embaralhar o resto. As linhas inteiras sempre se movem juntas.",
    steps: editSteps(WORKBOOK, "Escolha a coluna e a direção", "Selecione a coluna da ordenação e se ela é crescente ou decrescente. Adicione uma segunda coluna se precisar."),
    points: [
      ["As linhas ficam intactas", "Cada linha se move como uma unidade, então os dados nunca ficam desalinhados entre as colunas."],
      ["Ordenação em dois níveis", "Ordene por uma coluna principal e depois por uma segunda, para organizar as linhas dentro de cada grupo."],
      ["Original intacto", "Você baixa uma cópia ordenada. A pasta de trabalho de origem não é alterada."],
    ],
    faqs: [
      ["A ordenação pode misturar minhas linhas?", "Não. Diferente de classificar uma única coluna selecionada no Excel, aqui sempre são reordenadas as linhas completas, então os valores de cada linha ficam juntos."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-csv": {
    name: "Remover colunas (CSV)",
    title: "Remover colunas de CSV online, grátis",
    h1: ["Remover colunas", "de um CSV."],
    description:
      "Exclua, reordene e renomeie colunas de um arquivo CSV no navegador. Desmarque as colunas de que você não precisa e baixe o restante. Grátis, sem upload.",
    lede: "Tire as colunas de que você não precisa antes de compartilhar ou importar um arquivo. Desmarque essas colunas e, se quiser, reordene ou renomeie as que ficam.",
    steps: editSteps(CSV, "Desmarque as colunas a remover", "Todas as colunas são listadas com uma caixa de seleção. Desmarque as que vão sair e use as setas ou o campo de nome para reordenar e renomear."),
    points: [
      ["Remova colunas sensíveis", "Elimine dados pessoais, como números de telefone, antes de o arquivo sair das suas mãos, sem enviá-lo a lugar nenhum."],
      ["Reordene ao mesmo tempo", "Mova as colunas para cima ou para baixo para seguir o layout que outro sistema espera."],
      ["Renomeie cabeçalhos", "Digite um novo nome para qualquer coluna para seguir um modelo de importação."],
    ],
    faqs: [
      ["Posso manter só algumas colunas de um arquivo largo?", "Sim. Desmarque tudo de que você não precisa. Só as colunas marcadas são gravadas no novo arquivo."],
      ["Também posso renomear colunas?", "Sim. Digite um novo nome no campo ao lado da coluna e o cabeçalho do arquivo de saída passa a usá-lo."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-excel": {
    name: "Remover colunas (Excel)",
    title: "Remover colunas do Excel online, grátis",
    h1: ["Remover colunas", "de uma planilha do Excel."],
    description:
      "Exclua, reordene e renomeie colunas de uma planilha do Excel online. Escolha as colunas que ficam e baixe uma nova pasta de trabalho. Grátis, sem upload.",
    lede: "Faça uma cópia mais enxuta de uma pasta de trabalho para compartilhar. Escolha as colunas que ficam, coloque na ordem que quiser e baixe o resultado.",
    steps: editSteps(WORKBOOK, "Desmarque as colunas a remover", "Desmarque as colunas que vão sair. Reordene com as setas e renomeie nos campos de texto."),
    points: [
      ["Compartilhe só o necessário", "Remova colunas internas ou pessoais antes de enviar uma planilha a outra pessoa."],
      ["Sem dados ocultos", "Diferente de ocultar colunas no Excel, as colunas removidas realmente somem do arquivo de saída."],
      ["Reordene e renomeie", "Organize e nomeie as colunas restantes no mesmo passo."],
    ],
    faqs: [
      ["Isso é diferente de ocultar colunas no Excel?", "Sim. As colunas ocultas continuam dentro do arquivo e qualquer pessoa pode reexibi-las. Aqui as colunas que você desmarca simplesmente não são gravadas no novo arquivo."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "reorder-csv-columns": {
    name: "Reordenar colunas CSV",
    title: "Reordenar colunas de CSV online grátis, sem upload",
    h1: ["Reordenar as colunas", "de um CSV."],
    description:
      "Reorganize as colunas de um arquivo CSV no navegador. Mova colunas para cima ou para baixo, renomeie cabeçalhos e baixe o arquivo na nova ordem. Sem upload.",
    lede: "Siga a ordem de colunas que um modelo de importação exige. Coloque cada coluna no lugar, renomeie os cabeçalhos se for preciso e salve o arquivo reorganizado.",
    steps: editSteps(CSV, "Coloque as colunas em ordem", "Use as setas para cima e para baixo ao lado de cada coluna para definir a nova ordem. Aproveite para renomear ou remover colunas."),
    points: [
      ["Serve para qualquer modelo de importação", "Coloque as colunas exatamente na ordem que um CRM, uma loja virtual ou um banco espera."],
      ["Renomeie no caminho", "Troque os nomes dos cabeçalhos pelos que o outro sistema exige."],
      ["Todas as linhas acompanham", "Os dados de cada coluna se movem junto com o cabeçalho, em todas as linhas do arquivo."],
    ],
    faqs: [
      ["Reordenar altera os dados?", "Não. Só a posição das colunas muda. Cada valor continua na sua linha e debaixo do seu cabeçalho."],
      ["Posso mover uma coluna para o começo?", "Sim. Pressione a seta para cima ao lado da coluna até ela chegar ao topo da lista, que é a primeira posição no arquivo."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "transpose-csv": {
    name: "Transpor CSV",
    title: "Transpor CSV online: trocar linhas por colunas",
    h1: ["Transpor um CSV:", "trocar linhas por colunas."],
    description:
      "Transponha um arquivo CSV no navegador, transformando linhas em colunas e colunas em linhas. Grátis, instantâneo, e seu arquivo nunca é enviado.",
    lede: "Vire uma tabela de lado. A primeira linha vira a primeira coluna, a segunda linha vira a segunda coluna e assim por diante.",
    steps: editSteps(CSV, "Clique em transpor", "Não há nada para configurar. A tabela é girada de modo que linhas e colunas troquem de lugar."),
    points: [
      ["Um clique", "Nenhuma opção para aprender. Solte o arquivo, clique no botão e baixe."],
      ["Lida com linhas desiguais", "Linhas mais curtas que a mais larga são completadas com células em branco, então o resultado é um retângulo limpo."],
      ["Funciona nos dois sentidos", "Transponha o resultado de novo para voltar ao layout original."],
    ],
    faqs: [
      ["O que a transposição faz?", "Troca os dois eixos de uma tabela. Um arquivo com 3 colunas e 100 linhas vira um com 100 colunas e 3 linhas, com cada linha original transformada em coluna."],
      ["Quando transpor é útil?", "Quando os dados chegam com um registro por coluna em vez de por linha, ou quando uma ferramenta espera os nomes dos campos na lateral, e não no topo."],
      ["Existe limite de colunas?", "O CSV não tem limite de colunas, mas as planilhas do Excel param em 16.384 colunas. Um arquivo com mais linhas de dados do que isso não pode ser salvo como Excel depois de transposto, então salve em CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "transpose-excel": {
    name: "Transpor Excel",
    title: "Transpor planilha do Excel online: linhas em colunas",
    h1: ["Transpor uma planilha do Excel:", "transformar linhas em colunas."],
    description:
      "Transponha uma planilha do Excel online, convertendo linhas em colunas sem Colar Especial nem a função TRANSPOR. Grátis, no seu navegador, sem upload.",
    lede: "Gire uma planilha inteira sem selecionar intervalos nem digitar uma fórmula de matriz. Solte a pasta de trabalho e baixe a cópia transposta.",
    steps: editSteps(WORKBOOK, "Clique em transpor", "Escolha a planilha, se houver mais de uma, e transponha. Linhas e colunas trocam de lugar."),
    points: [
      ["Sem Colar Especial", "Dispense copiar, escolher um destino e marcar a caixa Transpor."],
      ["Valores estáticos", "O resultado são valores simples, e não uma fórmula TRANSPOR que depende do intervalo de origem."],
      ["A planilha inteira de uma vez", "Todo o intervalo usado é girado em um único passo."],
    ],
    faqs: [
      ["Qual é a diferença em relação ao Colar Especial, Transpor?", "O resultado é o mesmo, mas não há nada para selecionar nem colar. Você recebe uma nova pasta de trabalho com os valores girados."],
      ["Existe limite de tamanho?", "Uma planilha do Excel tem no máximo 16.384 colunas, então uma planilha com mais linhas do que isso não pode ser transposta para o formato Excel. Nesse caso, escolha a saída em CSV."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "random-sample-csv": {
    name: "Amostra aleatória",
    title: "Amostra aleatória de linhas de CSV, online e grátis",
    h1: ["Extrair uma amostra aleatória", "de linhas de um CSV."],
    description:
      "Extraia uma amostra aleatória de linhas de um arquivo CSV ou Excel no navegador. Escolha quantas linhas você quer e mantenha o cabeçalho. Grátis, sem upload.",
    lede: "Tire 100 ou 10.000 linhas aleatórias de um arquivo grande para testes, auditoria ou uma olhada rápida. Todas as linhas têm a mesma chance de serem escolhidas.",
    steps: editSteps(CSV, "Informe o tamanho da amostra", "Digite quantas linhas você quer. Elas são escolhidas ao acaso e mantidas na ordem original."),
    points: [
      ["Seleção sem viés", "As linhas são escolhidas com um embaralhamento correto, então cada uma tem a mesma probabilidade de entrar."],
      ["Ordem preservada", "As linhas da amostra aparecem na mesma ordem do arquivo de origem."],
      ["Bom para dados de teste", "Crie um arquivo pequeno e realista para testar uma importação ou compartilhar um exemplo sem enviar tudo."],
    ],
    faqs: [
      ["A amostra é realmente aleatória?", "As linhas são selecionadas com um embaralhamento de Fisher-Yates usando o gerador de números aleatórios do seu navegador, o que dá a todas as linhas a mesma chance. Cada execução produz uma amostra diferente."],
      ["A mesma linha pode ser escolhida duas vezes?", "Não. A amostragem é feita sem reposição, então uma linha aparece no máximo uma vez."],
      ["E se eu pedir mais linhas do que o arquivo tem?", "Você recebe todas as linhas. A amostra nunca pode ser maior que o arquivo."],
      PRIVATE,
      FREE,
    ],
  },
  "shuffle-csv": {
    name: "Embaralhar CSV",
    title: "Embaralhar linhas de CSV online em ordem aleatória",
    h1: ["Embaralhar as linhas", "de um CSV."],
    description:
      "Coloque em ordem aleatória as linhas de um arquivo CSV ou Excel no navegador. O cabeçalho fica no topo. Grátis, instantâneo, e seus dados nunca são enviados.",
    lede: "Coloque as linhas de um arquivo em ordem aleatória para um sorteio, uma divisão justa em grupos ou para preparar dados de treinamento. A linha de cabeçalho fica no topo.",
    steps: editSteps(CSV, "Clique em embaralhar", "Não há nada para definir. As linhas de dados são colocadas em ordem aleatória, e o cabeçalho continua em primeiro."),
    points: [
      ["Embaralhamento justo", "Todas as ordens possíveis têm a mesma probabilidade, sem nenhum padrão herdado do arquivo original."],
      ["O cabeçalho não sai do lugar", "Só as linhas de dados se movem. A primeira linha continua sendo o cabeçalho."],
      ["Rode de novo para uma nova ordem", "Cada embaralhamento é independente, então repetir dá um arranjo diferente."],
    ],
    faqs: [
      ["O embaralhamento é justo?", "Sim. Ele usa o algoritmo de Fisher-Yates, que produz todas as ordenações possíveis com a mesma probabilidade."],
      ["A linha de cabeçalho se move?", "Não. A primeira linha fica no lugar e só as linhas abaixo dela são embaralhadas."],
      ["Consigo obter a mesma ordem de novo?", "Não. O embaralhamento não usa semente, então cada execução é diferente. Guarde o arquivo baixado se precisar reutilizar uma ordem."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
