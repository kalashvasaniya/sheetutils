// Ferramentas para juntar, dividir e cruzar arquivos.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE, VALUES_ONLY, WHICH_SHEET } from "./tools.shared.ts";

export const combine = {
  "merge-csv-files": {
    name: "Juntar CSV",
    title: "Juntar arquivos CSV online grátis, sem upload",
    h1: ["Juntar arquivos CSV", "em um só."],
    description:
      "Junte vários arquivos CSV em um só no seu navegador. As colunas são combinadas pelo nome do cabeçalho, o cabeçalho aparece uma única vez e nada é enviado.",
    lede: "Solte dez exportações mensais e receba um CSV limpo de volta. As colunas são alinhadas pelo nome do cabeçalho, então arquivos com colunas a mais ou em outra ordem são unidos corretamente.",
    steps: [
      ["Adicione seus arquivos CSV", "Solte quantos arquivos precisar. Cada um é lido no seu dispositivo e listado com a quantidade de linhas."],
      ["Escolha como juntar", "Combine as colunas pelo nome do cabeçalho ou simplesmente empilhe as linhas. Se quiser, adicione uma coluna que registra de qual arquivo veio cada linha."],
      ["Baixe o arquivo reunido", "Salve o resultado como um único CSV ou como uma pasta de trabalho do Excel, se for esse o próximo destino."],
    ],
    points: [
      ["Cabeçalho escrito uma vez", "A linha de cabeçalho aparece uma única vez no topo, e não repetida no meio dos dados a cada arquivo."],
      ["Colunas combinadas pelo nome", "Arquivos com colunas em ordens diferentes, ou com uma coluna que só alguns têm, são alinhados em vez de ficarem deslocados."],
      ["Coluna do arquivo de origem", "Ative a coluna de origem para saber a qual arquivo original cada linha pertence."],
    ],
    faqs: [
      ["O que acontece se meus arquivos CSV tiverem colunas diferentes?", "Com a combinação de colunas ativada, o arquivo final contém todas as colunas que aparecem em qualquer arquivo de entrada. As linhas de um arquivo que não tem certa coluna ficam com a célula vazia ali. A combinação ignora maiúsculas e minúsculas e espaços sobrando em volta dos nomes dos cabeçalhos."],
      ["A linha de cabeçalho vai se repetir a cada arquivo?", "Não. A primeira linha de cada arquivo é tratada como cabeçalho, e o arquivo final recebe uma única linha de cabeçalho no topo."],
      ["Posso juntar arquivos CSV em um único arquivo Excel?", "Sim. Escolha Excel como formato de saída e as linhas reunidas são salvas em uma única planilha .xlsx. Você também pode misturar arquivos CSV e Excel na entrada."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-files": {
    name: "Juntar Excel",
    title: "Juntar arquivos Excel em um só, grátis e sem upload",
    h1: ["Juntar arquivos Excel", "em uma só planilha."],
    description:
      "Junte várias pastas de trabalho do Excel em uma só planilha, direto no navegador. Funciona com .xlsx e .xls, combina as colunas pelo cabeçalho e não envia nada.",
    lede: "Pare de copiar e colar entre pastas de trabalho. Adicione seus arquivos .xlsx ou .xls e o SheetUtils empilha todas as planilhas em uma só, alinhando as colunas pelos cabeçalhos.",
    steps: [
      ["Adicione suas pastas de trabalho", "Solte seus arquivos Excel. Cada pasta de trabalho é aberta localmente, e suas planilhas e quantidades de linhas são listadas."],
      ["Escolha como juntar", "Empilhe todas as planilhas de todas as pastas de trabalho ou só a primeira de cada uma. Combine as colunas pelo nome do cabeçalho para nada sair do lugar."],
      ["Baixe uma única pasta de trabalho", "Salve um único .xlsx com todas as linhas em uma planilha ou exporte em CSV."],
    ],
    points: [
      ["Todas as planilhas, todos os arquivos", "Junte todas as planilhas de todos os arquivos de uma só vez, sem abrir o Excel nem escrever uma macro."],
      ["Números continuam números", "Células numéricas continuam numéricas, enquanto IDs com zeros à esquerda e números de conta longos são mantidos como texto."],
      ["Funciona com formatos antigos", "Lê .xlsx, .xls, .xlsm, .xlsb e .ods, e você também pode incluir arquivos CSV."],
    ],
    faqs: [
      ["Ele junta todas as planilhas de cada pasta de trabalho?", "Por padrão, sim: todas as planilhas de todas as pastas de trabalho são empilhadas em uma só. Desative a opção de todas as planilhas para usar apenas a primeira de cada arquivo."],
      VALUES_ONLY,
      ["Posso juntar arquivos Excel e CSV ao mesmo tempo?", "Sim. As entradas podem ser qualquer combinação de arquivos Excel, CSV e TSV. Todos são lidos como tabelas e reunidos da mesma forma."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-sheets": {
    name: "Juntar planilhas Excel",
    title: "Juntar planilhas do Excel em uma só, grátis",
    h1: ["Juntar planilhas do Excel", "em uma só."],
    description:
      "Junte todas as planilhas de uma pasta de trabalho do Excel em uma só, no navegador. As colunas são combinadas pelo cabeçalho. Grátis, sem upload e sem macro.",
    lede: "Uma pasta de trabalho com uma aba para cada mês, região ou equipe vira uma única tabela comprida. Solte o arquivo e todas as planilhas são empilhadas em uma só, com as colunas alinhadas pelo nome.",
    steps: [
      ["Solte sua pasta de trabalho", "Adicione o arquivo Excel que contém as planilhas. Todas as abas são detectadas e contadas."],
      ["Escolha como juntar", "Deixe a opção de todas as planilhas ativada, combine as colunas pelo cabeçalho e, se quiser, adicione uma coluna que registra de qual planilha veio cada linha."],
      ["Baixe uma única planilha", "Salve uma pasta de trabalho com todas as linhas em uma planilha ou exporte em CSV."],
    ],
    points: [
      ["Sem VBA, sem Power Query", "As respostas de sempre envolvem uma macro ou uma consulta. Aqui basta soltar o arquivo e dar um clique."],
      ["Lembra a aba de origem", "A coluna de origem guarda o nome do arquivo e da planilha, então você continua sabendo o que é de janeiro e o que é de fevereiro."],
      ["Lida com abas desiguais", "Planilhas com colunas a mais ou a menos são alinhadas pelo cabeçalho, em vez de gerarem dados deslocados."],
    ],
    faqs: [
      ["Posso juntar planilhas de várias pastas de trabalho de uma vez?", "Sim. Adicione mais de uma pasta de trabalho e todas as planilhas de todas elas são reunidas na mesma planilha."],
      ["E se as planilhas tiverem colunas diferentes?", "O resultado contém todas as colunas encontradas em qualquer planilha. As linhas de uma planilha que não tem certa coluna ficam em branco nessa coluna."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "csv-files-to-excel-sheets": {
    name: "CSVs em abas do Excel",
    title: "Juntar arquivos CSV em uma pasta de trabalho do Excel",
    h1: ["Reunir arquivos CSV", "em uma única pasta de trabalho do Excel."],
    description:
      "Coloque vários arquivos CSV em uma única pasta de trabalho do Excel, cada um na sua planilha. Roda no navegador, mantém os zeros à esquerda e não envia nada.",
    lede: "Transforme uma pasta cheia de exportações CSV em um arquivo .xlsx organizado, com uma aba para cada uma. Os nomes das planilhas vêm dos nomes dos arquivos.",
    steps: [
      ["Adicione seus arquivos CSV", "Solte todos os arquivos CSV que fazem parte do mesmo conjunto. Cada um é lido localmente."],
      ["Mantenha cada arquivo em uma planilha própria", "A opção de planilhas separadas vem ativada por padrão. Desative se preferir empilhar tudo em uma só planilha."],
      ["Baixe a pasta de trabalho", "Salve um único arquivo .xlsx com uma planilha para cada CSV."],
    ],
    points: [
      ["Uma aba por arquivo", "Cada CSV vira uma planilha com o nome do arquivo, então é fácil se achar na pasta de trabalho."],
      ["Zeros à esquerda preservados", "Códigos como 00123 são armazenados como texto, e IDs longos não viram notação científica."],
      ["Qualquer delimitador", "Arquivos separados por vírgula, ponto e vírgula, tabulação e barra vertical são detectados automaticamente."],
    ],
    faqs: [
      ["Como as planilhas são nomeadas?", "Cada planilha recebe o nome do arquivo CSV sem a extensão, encurtado para o limite de 31 caracteres do Excel. Nomes repetidos ganham um número."],
      ["Os arquivos podem ter colunas diferentes?", "Sim. Como cada arquivo vai para uma planilha própria, os arquivos não precisam ter nenhuma estrutura em comum."],
      ["Existe limite de linhas por planilha?", "Uma planilha do Excel comporta no máximo 1.048.576 linhas. Um CSV com mais linhas do que isso precisa ser dividido antes."],
      PRIVATE,
      FREE,
    ],
  },
  "split-csv": {
    name: "Dividir CSV",
    title: "Dividir arquivo CSV online grátis, de qualquer tamanho",
    h1: ["Dividir um CSV grande", "em arquivos menores."],
    description:
      "Divida um CSV grande em arquivos menores por número de linhas ou de partes. Aguenta vários gigabytes no navegador, mantém o cabeçalho e não envia nada.",
    lede: "Quando um CSV é grande demais para o Excel ou para um formulário de importação, corte em pedaços. Defina as linhas por arquivo, mantenha o cabeçalho em cada parte e baixe tudo.",
    steps: [
      ["Solte seu CSV", "Escolha o arquivo que você quer dividir. Ele é lido direto do seu disco em blocos pequenos, então até arquivos muito grandes abrem."],
      ["Defina o tamanho de cada parte", "Escolha um número de linhas por arquivo ou um número de arquivos iguais. Mantenha a linha de cabeçalho em todas as partes, se precisar."],
      ["Baixe as partes", "Salve cada parte separadamente ou baixe todas em um único ZIP."],
    ],
    points: [
      ["Feito para arquivos enormes", "O arquivo nunca é carregado inteiro na memória, então CSVs de vários gigabytes podem ser divididos em um notebook comum."],
      ["Cabeçalho em todas as partes", "Cada arquivo de saída pode começar com a linha de cabeçalho original, pronto para ser importado sozinho."],
      ["Linhas nunca são cortadas ao meio", "Células entre aspas que contêm quebras de linha são reconhecidas, então um registro sempre fica inteiro."],
    ],
    faqs: [
      ["Como dividir um CSV grande demais para o Excel?", "O Excel mostra no máximo 1.048.576 linhas por planilha. Defina 1.000.000 de linhas por arquivo e cada parte vai abrir no Excel com espaço para o cabeçalho."],
      ["Cada arquivo dividido mantém a linha de cabeçalho?", "Sim, quando a opção de manter o cabeçalho está ativada, que é o padrão. Todas as partes começam com o cabeçalho do arquivo original."],
      ["Qual o tamanho máximo de CSV que ele divide?", "Arquivos de vários gigabytes funcionam. O divisor percorre o arquivo em blocos e corta nos limites das linhas sem carregar tudo, então o uso de memória fica baixo."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel": {
    name: "Dividir Excel",
    title: "Dividir arquivo Excel em vários arquivos, grátis",
    h1: ["Dividir uma planilha do Excel", "em vários arquivos."],
    description:
      "Divida uma planilha do Excel em várias pastas de trabalho menores por quantidade de linhas, no navegador. O cabeçalho fica em cada arquivo. Grátis, sem upload.",
    lede: "Transforme uma planilha comprida em várias pastas de trabalho menores. Escolha quantas linhas vão em cada arquivo, e todas as partes mantêm a linha de cabeçalho.",
    steps: [
      ["Solte sua pasta de trabalho", "Adicione um arquivo .xlsx ou .xls e escolha a planilha que você quer dividir."],
      ["Defina o tamanho de cada parte", "Informe as linhas por arquivo ou quantos arquivos você quer."],
      ["Baixe as partes", "Cada parte é salva em uma pasta de trabalho própria. Baixe uma a uma ou todas juntas em um ZIP."],
    ],
    points: [
      ["Escolha a planilha", "Em pastas de trabalho com várias planilhas, você escolhe qual delas dividir."],
      ["Saída em Excel ou CSV", "As partes são gravadas em .xlsx por padrão, ou em CSV se forem alimentar outro sistema."],
      ["Cabeçalho em todas as partes", "Cada arquivo começa com a linha de cabeçalho original, então faz sentido sozinho."],
    ],
    faqs: [
      WHICH_SHEET,
      ["Posso dividir um arquivo Excel em partes iguais?", "Sim. Troque de linhas por arquivo para número de arquivos e as linhas são distribuídas da forma mais uniforme possível."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-sheets": {
    name: "Separar planilhas Excel",
    title: "Separar planilhas do Excel em arquivos, grátis",
    h1: ["Separar as planilhas do Excel", "em arquivos individuais."],
    description:
      "Salve cada planilha de uma pasta de trabalho do Excel em um arquivo próprio, no navegador. Exporte cada aba como .xlsx ou CSV. Grátis, sem upload e sem macro.",
    lede: "Uma pasta de trabalho, muitas abas, e você precisa de cada uma em um arquivo próprio. Solte o arquivo e cada planilha é salva separadamente, com o nome da aba.",
    steps: [
      ["Solte sua pasta de trabalho", "Adicione o arquivo Excel. Todas as planilhas são detectadas."],
      ["Escolha um arquivo por planilha", "Esse modo já vem selecionado. Escolha se cada planilha deve ser salva como Excel ou CSV."],
      ["Baixe os arquivos", "Receba um arquivo por planilha, um a um ou reunidos em um ZIP."],
    ],
    points: [
      ["Nomeados conforme as abas", "Cada arquivo de saída leva o nome da pasta de trabalho e o da planilha, então não é preciso renomear nada à mão."],
      ["Excel ou CSV", "Mantenha as planilhas como pastas de trabalho .xlsx ou transforme cada uma em um CSV para importar em outro lugar."],
      ["Sem precisar de macro", "A solução clássica é um script em VBA. Aqui o mesmo trabalho é feito sem habilitar macros."],
    ],
    faqs: [
      ["Como os arquivos são nomeados?", "Cada arquivo recebe o nome da pasta de trabalho original seguido do nome da planilha, por exemplo budget-January.xlsx."],
      ["Posso exportar todas as planilhas como CSV?", "Sim. Escolha CSV como formato de saída e cada planilha vira um arquivo CSV próprio em UTF-8."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-csv-by-column": {
    name: "Dividir CSV por coluna",
    title: "Dividir CSV pelo valor de uma coluna, online e grátis",
    h1: ["Dividir um CSV", "pelos valores de uma coluna."],
    description:
      "Divida um CSV em arquivos separados conforme os valores de uma coluna: um arquivo por país, cliente ou categoria. Roda no seu navegador, sem upload.",
    lede: "Tenha um arquivo para cada região, cliente ou status. Escolha uma coluna e cada valor distinto dela vira um CSV próprio, com a linha de cabeçalho.",
    steps: [
      ["Solte seu CSV", "O arquivo é aberto no seu dispositivo e as colunas são listadas."],
      ["Escolha a coluna da divisão", "Escolha a coluna cujos valores definem os grupos, como país ou departamento."],
      ["Baixe um arquivo por valor", "Cada grupo é salvo em um arquivo próprio, com o nome do valor. Baixe todos juntos em um ZIP."],
    ],
    points: [
      ["Um arquivo por valor", "As linhas que têm o mesmo valor na coluna escolhida ficam juntas no mesmo arquivo."],
      ["Arquivos já nomeados", "Cada arquivo recebe o nome do valor que contém, então dá para saber de relance qual é qual."],
      ["Cabeçalho em todos", "Todos os arquivos de saída começam com a linha de cabeçalho original."],
    ],
    faqs: [
      ["O que acontece com as linhas em que a coluna está vazia?", "Elas são agrupadas em um arquivo só delas, então nenhuma linha se perde."],
      ["Quantos arquivos ele consegue criar?", "Até 2.000. Se a coluna tiver mais valores distintos do que isso, provavelmente é uma coluna de ID e não uma categoria, e a ferramenta pede que você escolha outra."],
      ["Os valores são comparados de forma exata?", "Sim. Os valores são comparados como estão escritos, então Paris e paris são tratados como dois grupos. Se precisar padronizá-los, passe o arquivo antes pela ferramenta de limpeza ou pela de localizar e substituir."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-by-column": {
    name: "Dividir Excel por coluna",
    title: "Dividir Excel em arquivos pelo valor de uma coluna",
    h1: ["Dividir uma planilha do Excel", "pelos valores de uma coluna."],
    description:
      "Divida uma planilha do Excel em vários arquivos conforme os valores de uma coluna, uma pasta de trabalho por grupo. Grátis, no navegador, sem upload e sem VBA.",
    lede: "Envie a cada gestor só as linhas dele. Escolha uma coluna e a planilha é dividida em uma pasta de trabalho para cada valor distinto.",
    steps: [
      ["Solte sua pasta de trabalho", "Adicione um arquivo .xlsx ou .xls e escolha a planilha em que vai trabalhar."],
      ["Escolha a coluna da divisão", "Selecione a coluna que define os grupos, como região, responsável ou mês."],
      ["Baixe um arquivo por valor", "Cada grupo vira uma pasta de trabalho própria, com o nome do valor. Baixe tudo em um ZIP."],
    ],
    points: [
      ["Substitui uma macro em VBA", "Essa é a tarefa que normalmente se resolve com um script. Aqui leva alguns segundos e nenhum código."],
      ["Saída em Excel ou CSV", "Salve cada grupo como uma pasta de trabalho .xlsx ou como um arquivo CSV."],
      ["Cabeçalho em todos os arquivos", "Cada saída começa com a linha de cabeçalho da planilha original."],
    ],
    faqs: [
      WHICH_SHEET,
      ["Quantos arquivos ele consegue criar?", "Até 2.000, um para cada valor distinto da coluna que você escolher."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "join-csv-files": {
    name: "Cruzar CSV",
    title: "Cruzar dois arquivos CSV por uma coluna, online grátis",
    h1: ["Cruzar dois arquivos CSV", "por uma coluna em comum."],
    description:
      "Cruze dois arquivos CSV por uma coluna-chave em comum, como um PROCV ou um join de SQL, no navegador. Leve colunas de um arquivo para o outro. Sem upload.",
    lede: "Leve o nome do cliente para o arquivo de pedidos, ou os preços para uma lista de produtos. Escolha a coluna-chave em cada arquivo e as colunas correspondentes são adicionadas a cada linha.",
    steps: [
      ["Adicione os dois arquivos", "Solte o arquivo principal à esquerda e, à direita, o arquivo em que os valores serão buscados."],
      ["Escolha as colunas-chave", "Escolha em cada arquivo a coluna que contém o valor em comum, como um ID, SKU ou e-mail."],
      ["Baixe o arquivo cruzado", "Cada linha do arquivo principal ganha as colunas correspondentes do arquivo de consulta. Salve em CSV ou Excel."],
    ],
    points: [
      ["PROCV sem fórmula", "Sem intervalos, sem números de índice de coluna e sem erros #N/D para caçar."],
      ["As chaves podem ter nomes diferentes", "A coluna-chave não precisa ter o mesmo cabeçalho nos dois arquivos. Você escolhe cada uma."],
      ["Veja o que não bateu", "O resultado informa quantas linhas encontraram correspondência e quantas não."],
    ],
    faqs: [
      ["Isso é um left join ou um inner join?", "Por padrão é um left join: todas as linhas do arquivo principal são mantidas, e as colunas adicionadas ficam em branco onde não há correspondência. Marque a opção de manter só as linhas com correspondência para descartar as demais, o que dá um inner join."],
      ["E se uma chave aparecer mais de uma vez no arquivo de consulta?", "É usada a primeira linha correspondente, o mesmo comportamento do PROCV (VLOOKUP)."],
      ["As colunas-chave precisam ter o mesmo nome?", "Não. Você seleciona a coluna-chave de cada arquivo separadamente, então customer_id em um arquivo pode ser pareado com id no outro."],
      PRIVATE,
      FREE,
    ],
  },
  "join-excel-files": {
    name: "Cruzar Excel (PROCV)",
    title: "PROCV entre dois arquivos do Excel online, grátis",
    h1: ["Cruzar dois arquivos do Excel", "sem fórmula PROCV."],
    description:
      "Busque valores entre dois arquivos do Excel e adicione as colunas correspondentes, sem escrever PROCV (VLOOKUP) nem PROCX. Roda no seu navegador, sem upload.",
    lede: "Dispense a fórmula, as referências absolutas e os erros #N/D. Solte duas pastas de trabalho, escolha a coluna que elas têm em comum e os dados correspondentes são reunidos em uma só planilha.",
    steps: [
      ["Adicione as duas pastas de trabalho", "Solte a pasta de trabalho principal à esquerda e a de consulta à direita, depois escolha a planilha em cada uma."],
      ["Escolha as colunas-chave", "Selecione em cada planilha a coluna que contém o valor em comum."],
      ["Baixe a planilha cruzada", "A planilha principal é salva com as colunas de consulta adicionadas a cada linha com correspondência."],
    ],
    points: [
      ["Todas as colunas de uma vez", "Um PROCV devolve uma coluna por fórmula. Aqui todas as colunas da planilha de consulta vêm em um único passo."],
      ["Sem referências quebradas", "O resultado são valores simples, então nada quebra quando a outra pasta de trabalho é movida ou fechada."],
      ["Correspondência tolerante", "Se quiser, ignore maiúsculas e minúsculas. Os espaços em volta são sempre ignorados."],
    ],
    faqs: [
      ["Qual é a diferença em relação ao PROCV (VLOOKUP)?", "O resultado é o mesmo de buscar cada coluna com PROCV e depois colar como valores. Você não escreve fórmula, a coluna-chave pode estar em qualquer lugar da planilha e a saída não depende de a outra pasta de trabalho continuar aberta."],
      ["O que acontece com as linhas sem correspondência?", "Elas são mantidas, com as colunas adicionadas em branco, a menos que você marque a opção de manter só as linhas com correspondência."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
