import type { Ui } from "../en/ui.ts";

export const ui: Ui = {
  "nav": {
    "tools": "Ferramentas",
    "guides": "Guias",
    "about": "Sobre",
    "privacy": "Privacidade",
    "allTools": "Todas as ferramentas",
    "menu": "Menu",
    "home": "Início",
    "skip": "Pular para o conteúdo",
    "language": "Idioma",
    "contact": "Contato"
  },
  "groups": {
    "combine": "Juntar e dividir",
    "clean": "Limpar e editar",
    "convert": "Converter",
    "inspect": "Comparar e inspecionar"
  },
  "kinds": {
    "merge": {
      "label": "Juntar",
      "blurb": "Junte vários arquivos Excel ou CSV em um só, combinando as colunas pelo nome."
    },
    "split": {
      "label": "Dividir",
      "blurb": "Divida um arquivo enorme em arquivos menores por linhas, por planilha ou pelos valores de uma coluna."
    },
    "join": {
      "label": "Cruzar",
      "blurb": "Busque linhas de um segundo arquivo por uma chave em comum, como um PROCV sem fórmula."
    },
    "dedupe": {
      "label": "Duplicatas",
      "blurb": "Remova linhas duplicadas, pela linha inteira ou pelas colunas que você escolher."
    },
    "clean": {
      "label": "Limpar",
      "blurb": "Remova espaços sobrando e elimine linhas e colunas vazias de uma só vez."
    },
    "replace": {
      "label": "Localizar e substituir",
      "blurb": "Substitua texto no arquivo inteiro ou em uma coluna, com regex opcional."
    },
    "filter": {
      "label": "Filtrar",
      "blurb": "Mantenha só as linhas que atendem a uma condição e salve em um novo arquivo."
    },
    "sort": {
      "label": "Ordenar",
      "blurb": "Ordene as linhas por uma ou duas colunas, com números tratados como números."
    },
    "columns": {
      "label": "Colunas",
      "blurb": "Remova, reordene e renomeie colunas sem abrir um editor de planilhas."
    },
    "transpose": {
      "label": "Transpor",
      "blurb": "Inverta uma tabela para que linhas virem colunas e colunas virem linhas."
    },
    "sample": {
      "label": "Amostra",
      "blurb": "Extraia uma amostra aleatória de linhas ou embaralhe o arquivo inteiro."
    },
    "convert": {
      "label": "Converter",
      "blurb": "CSV, Excel, JSON, Markdown, SQL, HTML e XML, um arquivo ou vários de uma vez."
    },
    "compare": {
      "label": "Comparar",
      "blurb": "Veja quais linhas foram adicionadas, removidas ou alteradas entre duas planilhas."
    },
    "view": {
      "label": "Abrir arquivos grandes",
      "blurb": "Navegue por um CSV com milhões de linhas que o Excel se recusa a abrir."
    },
    "count": {
      "label": "Contar linhas",
      "blurb": "Conte as linhas e colunas de arquivos de qualquer tamanho, em segundos."
    }
  },
  "common": {
    "runsLocal": "Roda no seu dispositivo",
    "nothingUploaded": "nada é enviado",
    "chips": [
      "Sem upload",
      "Sem cadastro",
      "Grátis para sempre"
    ],
    "sample": "Sem arquivo à mão? Teste com dados de exemplo",
    "addMore": "Adicionar mais arquivos",
    "reading": "Lendo o arquivo…",
    "working": "Processando…",
    "rows": "{n} linhas",
    "columns": "{n} colunas",
    "sheets": "{n} planilhas",
    "remove": "Remover {name}",
    "sheet": "Planilha",
    "saveAs": "Salvar como",
    "download": "Baixar {name}",
    "downloadAll": "Baixar todos os {n} arquivos (.zip)",
    "zipping": "Compactando…",
    "previewCaption": "Mostrando {shown} de {total} linhas",
    "previewCols": "e {shown} de {total} colunas",
    "column": "coluna {n}",
    "allColumns": "Todas as colunas",
    "rowsBefore": "linhas antes",
    "rowsAfter": "linhas depois",
    "streamed": "lido direto do disco",
    "copy": "Copiar para a área de transferência",
    "copied": "Copiado",
    "errorGeneric": "Algo deu errado ao ler esse arquivo.",
    "startOver": "Escolher outro arquivo"
  },
  "drop": {
    "single": "Solte seu arquivo aqui",
    "singleHint": "CSV, TSV ou Excel. A primeira linha é tratada como cabeçalho.",
    "merge": "Solte os arquivos que você quer juntar",
    "mergeHint": "CSV, TSV ou Excel. Adicione quantos quiser, em qualquer combinação.",
    "mergeSheets": "Solte a pasta de trabalho cujas planilhas você quer juntar",
    "split": "Solte o arquivo que você quer dividir",
    "splitHint": "Qualquer tamanho. Arquivos CSV grandes são lidos em blocos, direto do seu disco.",
    "convert": "Solte seu arquivo {from} aqui",
    "convertHint": "Ele é convertido para {to} no seu dispositivo. Adicione vários arquivos para converter todos de uma vez.",
    "view": "Solte um arquivo de qualquer tamanho",
    "viewHint": "Milhões de linhas, sem problema. O CSV é indexado no seu disco e nunca é carregado inteiro na memória.",
    "count": "Solte os arquivos que você quer contar",
    "countHint": "CSV, TSV, Excel ou JSON, em qualquer quantidade e de qualquer tamanho.",
    "tableHint": "CSV, TSV ou Excel",
    "original": "Solte o arquivo original",
    "newer": "Solte o arquivo novo",
    "main": "Solte o arquivo principal",
    "lookup": "Solte o arquivo de consulta"
  },
  "merge": {
    "byHeader": "Combinar colunas pelo nome do cabeçalho",
    "addSource": "Adicionar uma coluna com o nome do arquivo de origem",
    "allSheets": "Incluir todas as planilhas de cada pasta de trabalho",
    "separateSheets": "Colocar cada arquivo em uma planilha própria",
    "run": "Juntar arquivos",
    "done": "{rows} linhas e {cols} colunas reunidas em um único arquivo.",
    "doneSheets": "Uma pasta de trabalho criada com {n} planilhas."
  },
  "split": {
    "by": "Dividir por",
    "rowsPer": "Linhas por arquivo",
    "files": "Número de arquivos",
    "perSheet": "Um arquivo por planilha",
    "perValue": "Valores de uma coluna",
    "column": "Coluna",
    "keepHeader": "Manter a linha de cabeçalho em todos os arquivos",
    "run": "Dividir arquivo",
    "running": "Dividindo…",
    "scanning": "Procurando os limites das linhas no arquivo…",
    "dataRows": "linhas de dados",
    "filesCreated": "arquivos criados",
    "none": "Este arquivo não tem linhas de dados para dividir.",
    "badNumber": "Digite um número inteiro igual ou maior que 1.",
    "tooMany": "Essa coluna tem {n} valores diferentes, o que criaria arquivos demais. Escolha uma coluna com menos valores distintos."
  },
  "transform": {
    "run": {
      "dedupe": "Remover duplicatas",
      "clean": "Limpar arquivo",
      "replace": "Substituir tudo",
      "filter": "Filtrar linhas",
      "sort": "Ordenar linhas",
      "columns": "Aplicar alterações",
      "transpose": "Transpor",
      "sample": "Gerar amostra",
      "shuffle": "Embaralhar linhas"
    },
    "done": {
      "dedupe": "{n} linhas duplicadas removidas.",
      "clean": "{n} células, linhas ou colunas limpas.",
      "replace": "{n} células alteradas.",
      "filter": "{n} linhas atenderam à condição e foram mantidas.",
      "sort": "{n} linhas ordenadas.",
      "columns": "{n} colunas mantidas.",
      "transpose": "Linhas e colunas trocadas.",
      "sample": "{n} linhas aleatórias selecionadas.",
      "shuffle": "{n} linhas embaralhadas."
    },
    "dedupe": {
      "define": "Colunas que definem uma duplicata",
      "wholeRow": "Linha inteira",
      "trim": "Ignorar espaços em volta dos valores",
      "ignoreCase": "Ignorar maiúsculas e minúsculas",
      "keep": "Manter",
      "first": "Primeira ocorrência",
      "last": "Última ocorrência"
    },
    "clean": {
      "trim": "Remover espaços em volta dos valores",
      "collapse": "Reduzir espaços repetidos dentro dos valores",
      "emptyRows": "Remover linhas vazias",
      "emptyCols": "Remover colunas vazias"
    },
    "replace": {
      "find": "Localizar",
      "replaceWith": "Substituir por",
      "within": "Procurar em",
      "regex": "Usar expressão regular",
      "caseSensitive": "Diferenciar maiúsculas de minúsculas",
      "wholeCell": "Coincidir somente com a célula inteira",
      "badRegex": "Essa expressão regular não é válida."
    },
    "filter": {
      "where": "Manter as linhas em que",
      "anyColumn": "Qualquer coluna",
      "value": "Valor",
      "caseSensitive": "Diferenciar maiúsculas de minúsculas",
      "ops": {
        "contains": "contém",
        "notContains": "não contém",
        "equals": "é exatamente",
        "notEquals": "é diferente de",
        "startsWith": "começa com",
        "endsWith": "termina com",
        "empty": "está vazio",
        "notEmpty": "não está vazio",
        "greater": "é maior que",
        "less": "é menor que",
        "regex": "corresponde à regex"
      }
    },
    "sort": {
      "by": "Ordenar por",
      "thenBy": "Depois por",
      "none": "(nenhuma)",
      "asc": "Crescente (A a Z, 1 a 9)",
      "desc": "Decrescente (Z a A, 9 a 1)"
    },
    "columns": {
      "hint": "Desmarque uma coluna para removê-la. Use as setas para mudar a ordem e digite um novo nome para renomear.",
      "moveUp": "Mover {name} para cima",
      "moveDown": "Mover {name} para baixo",
      "needOne": "Mantenha pelo menos uma coluna."
    },
    "sample": {
      "size": "Linhas na amostra"
    }
  },
  "compare": {
    "original": "Arquivo original",
    "newer": "Arquivo novo",
    "matchBy": "Parear linhas por",
    "columnOption": "Coluna: {name}",
    "position": "Posição da linha",
    "hint": "Escolha uma coluna cujo valor seja único para cada registro, como um ID. Assim as linhas são pareadas mesmo que os dois arquivos estejam em ordens diferentes.",
    "run": "Comparar arquivos",
    "running": "Comparando…",
    "added": "linhas adicionadas",
    "removed": "linhas removidas",
    "changed": "linhas alteradas",
    "same": "linhas idênticas",
    "duplicateKeys": "{n} linhas têm o mesmo valor de chave que uma linha anterior e foram ignoradas. Escolha uma coluna com valores únicos para uma comparação exata.",
    "identical": "Nenhuma diferença. As duas planilhas contêm os mesmos dados.",
    "status": "Situação",
    "row": "Linha",
    "empty": "(vazio)",
    "more": "Mostrando as primeiras {shown} de {total} diferenças. O relatório baixado contém todas elas.",
    "statusAdded": "adicionada",
    "statusRemoved": "removida",
    "statusChanged": "alterada"
  },
  "join": {
    "main": "Arquivo principal",
    "lookup": "Arquivo de consulta",
    "keyMain": "Coluna-chave no arquivo principal",
    "keyLookup": "Coluna-chave no arquivo de consulta",
    "matchedOnly": "Manter só as linhas com correspondência",
    "ignoreCase": "Ignorar maiúsculas e minúsculas nas chaves",
    "hint": "Todas as linhas do arquivo principal são mantidas. As colunas do arquivo de consulta são adicionadas onde a chave coincide.",
    "run": "Cruzar arquivos",
    "matched": "linhas com correspondência",
    "unmatched": "linhas sem correspondência"
  },
  "convert": {
    "converting": "Convertendo…",
    "to": "Converter para",
    "delimiter": "Separador",
    "delims": {
      "comma": "Vírgula ( , )",
      "semicolon": "Ponto e vírgula ( ; )",
      "tab": "Tabulação",
      "pipe": "Barra vertical ( | )"
    },
    "output": "Saída"
  },
  "view": {
    "goTo": "Ir para a linha",
    "jump": "Ir",
    "range": "Linhas {from}–{to} de {total}",
    "cols": "{n} colunas",
    "showing": "(mostrando {n})",
    "indexing": "Indexando linhas… {pct}%",
    "aria": "Linhas da planilha"
  },
  "count": {
    "file": "Arquivo",
    "size": "Tamanho",
    "rows": "Linhas",
    "columns": "Colunas",
    "total": "Total",
    "counting": "Contando linhas…",
    "note": "A contagem de linhas não inclui a linha de cabeçalho."
  },
  "toolPage": {
    "how": "Como {title}",
    "howLowercase": "yes",
    "howAccent": "em três passos.",
    "step": "Passo {n}",
    "why": "Feito para a tarefa.",
    "whyAccent": "Privado por natureza.",
    "faq": "Boas",
    "faqAccent": "perguntas.",
    "more": "Mais ferramentas",
    "moreAccent": "para suas planilhas.",
    "facts": {
      "title": "Resumo rápido",
      "input": "Entrada",
      "output": "Saída",
      "price": "Preço",
      "priceValue": "Grátis, sem precisar de conta",
      "privacy": "Privacidade",
      "privacyValue": "Processado no seu navegador, nunca enviado",
      "limit": "Tamanho do arquivo",
      "limitStreamed": "Sem limite fixo. Arquivos CSV grandes são lidos direto do disco",
      "limitMemory": "Sem limite fixo. Depende da memória do seu dispositivo",
      "updated": "Última atualização"
    }
  },
  "footer": {
    "blurb": "Ferramentas gratuitas para planilhas. Seus arquivos são processados no navegador e nunca saem do seu computador.",
    "license": "© {name}. Código aberto sob a licença MIT. Sem cookies e sem rastreamento dos seus arquivos.",
    "tagline": "Feito para quem tem um problema pequeno e chato com uma planilha.",
    "site": "SheetUtils",
    "languages": "Idiomas",
    "source": "Código-fonte"
  }
};
