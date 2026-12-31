import type { Ui } from "../en/ui.ts";

export const ui: Ui = {
  "nav": {
    "tools": "Herramientas",
    "guides": "Guías",
    "about": "Acerca de",
    "privacy": "Privacidad",
    "allTools": "Todas las herramientas",
    "menu": "Menú",
    "home": "Inicio",
    "skip": "Saltar al contenido",
    "language": "Idioma",
    "contact": "Contacto"
  },
  "groups": {
    "combine": "Unir y dividir",
    "clean": "Limpiar y editar",
    "convert": "Convertir",
    "inspect": "Comparar e inspeccionar"
  },
  "kinds": {
    "merge": {
      "label": "Unir",
      "blurb": "Une muchos archivos Excel o CSV en uno solo, emparejando las columnas por nombre."
    },
    "split": {
      "label": "Dividir",
      "blurb": "Parte un archivo enorme en otros más pequeños por filas, por hoja o por los valores de una columna."
    },
    "join": {
      "label": "Cruzar",
      "blurb": "Busca filas de un segundo archivo mediante una clave común, como un BUSCARV sin fórmula."
    },
    "dedupe": {
      "label": "Quitar duplicados",
      "blurb": "Elimina filas duplicadas, por la fila entera o por las columnas que elijas."
    },
    "clean": {
      "label": "Limpiar",
      "blurb": "Recorta espacios sobrantes y elimina filas y columnas vacías de una sola pasada."
    },
    "replace": {
      "label": "Buscar y reemplazar",
      "blurb": "Reemplaza texto en todo un archivo o en una columna, con expresiones regulares opcionales."
    },
    "filter": {
      "label": "Filtrar",
      "blurb": "Conserva solo las filas que cumplen una condición y guárdalas como un archivo nuevo."
    },
    "sort": {
      "label": "Ordenar",
      "blurb": "Ordena las filas por una o dos columnas, con los números ordenados como números."
    },
    "columns": {
      "label": "Columnas",
      "blurb": "Quita, reordena y renombra columnas sin abrir una aplicación de hojas de cálculo."
    },
    "transpose": {
      "label": "Transponer",
      "blurb": "Gira una tabla para que las filas pasen a ser columnas y las columnas, filas."
    },
    "sample": {
      "label": "Muestra",
      "blurb": "Extrae una muestra aleatoria de filas o mezcla el archivo entero."
    },
    "convert": {
      "label": "Convertir",
      "blurb": "CSV, Excel, JSON, Markdown, SQL, HTML y XML, un archivo o un lote."
    },
    "compare": {
      "label": "Comparar",
      "blurb": "Mira qué filas se añadieron, se eliminaron o cambiaron entre dos hojas."
    },
    "view": {
      "label": "Abrir archivos grandes",
      "blurb": "Recorre un CSV con millones de filas que Excel se niega a cargar."
    },
    "count": {
      "label": "Contar filas",
      "blurb": "Cuenta las filas y columnas de archivos de cualquier tamaño, en segundos."
    }
  },
  "common": {
    "runsLocal": "Funciona en tu dispositivo",
    "nothingUploaded": "no se sube nada",
    "chips": [
      "Sin subir archivos",
      "Sin registro",
      "Gratis para siempre"
    ],
    "sample": "¿No tienes un archivo a mano? Pruébalo con datos de ejemplo",
    "addMore": "Añadir más archivos",
    "reading": "Leyendo el archivo…",
    "working": "Procesando…",
    "rows": "{n} filas",
    "columns": "{n} columnas",
    "sheets": "{n} hojas",
    "remove": "Quitar {name}",
    "sheet": "Hoja",
    "saveAs": "Guardar como",
    "download": "Descargar {name}",
    "downloadAll": "Descargar los {n} archivos (.zip)",
    "zipping": "Comprimiendo…",
    "previewCaption": "Mostrando {shown} de {total} filas",
    "previewCols": "y {shown} de {total} columnas",
    "column": "columna {n}",
    "allColumns": "Todas las columnas",
    "rowsBefore": "filas antes",
    "rowsAfter": "filas después",
    "streamed": "leído por partes desde el disco",
    "copy": "Copiar al portapapeles",
    "copied": "Copiado",
    "errorGeneric": "Algo ha fallado al leer ese archivo.",
    "startOver": "Elegir otro archivo"
  },
  "drop": {
    "single": "Suelta tu archivo aquí",
    "singleHint": "CSV, TSV o Excel. La primera fila se trata como encabezado.",
    "merge": "Suelta los archivos que quieres unir",
    "mergeHint": "CSV, TSV o Excel. Añade todos los que quieras, mezclados como sea.",
    "mergeSheets": "Suelta el libro cuyas hojas quieres unir",
    "split": "Suelta el archivo que quieres dividir",
    "splitHint": "De cualquier tamaño. Los CSV grandes se leen por partes directamente desde tu disco.",
    "convert": "Suelta tu archivo {from} aquí",
    "convertHint": "Se convierte a {to} en tu dispositivo. Añade varios archivos para convertirlos de una vez.",
    "view": "Suelta un archivo de cualquier tamaño",
    "viewHint": "Millones de filas no son un problema. El CSV se indexa en tu disco y nunca se carga entero en la memoria.",
    "count": "Suelta los archivos que quieres contar",
    "countHint": "CSV, TSV, Excel o JSON, tantos como quieras y de cualquier tamaño.",
    "tableHint": "CSV, TSV o Excel",
    "original": "Suelta el archivo original",
    "newer": "Suelta el archivo nuevo",
    "main": "Suelta el archivo principal",
    "lookup": "Suelta el archivo de búsqueda"
  },
  "merge": {
    "byHeader": "Emparejar columnas por nombre de encabezado",
    "addSource": "Añadir una columna con el nombre del archivo de origen",
    "allSheets": "Incluir todas las hojas de cada libro",
    "separateSheets": "Poner cada archivo en su propia hoja",
    "run": "Unir archivos",
    "done": "Se han unido {rows} filas y {cols} columnas en un solo archivo.",
    "doneSheets": "Se ha creado un libro con {n} hojas."
  },
  "split": {
    "by": "Dividir por",
    "rowsPer": "Filas por archivo",
    "files": "Número de archivos",
    "perSheet": "Un archivo por hoja",
    "perValue": "Valores de una columna",
    "column": "Columna",
    "keepHeader": "Mantener la fila de encabezado en cada archivo",
    "run": "Dividir archivo",
    "running": "Dividiendo…",
    "scanning": "Buscando los límites de las filas en el archivo…",
    "dataRows": "filas de datos",
    "filesCreated": "archivos creados",
    "none": "Este archivo no tiene filas de datos que dividir.",
    "badNumber": "Introduce un número entero igual o mayor que 1.",
    "tooMany": "Esa columna tiene {n} valores distintos, lo que crearía demasiados archivos. Elige una columna con menos valores distintos."
  },
  "transform": {
    "run": {
      "dedupe": "Quitar duplicados",
      "clean": "Limpiar archivo",
      "replace": "Reemplazar todo",
      "filter": "Filtrar filas",
      "sort": "Ordenar filas",
      "columns": "Aplicar cambios",
      "transpose": "Transponer",
      "sample": "Tomar muestra",
      "shuffle": "Mezclar filas"
    },
    "done": {
      "dedupe": "{n} filas duplicadas eliminadas.",
      "clean": "{n} celdas, filas o columnas limpiadas.",
      "replace": "{n} celdas modificadas.",
      "filter": "{n} filas cumplen la condición y se han conservado.",
      "sort": "{n} filas ordenadas.",
      "columns": "{n} columnas conservadas.",
      "transpose": "Filas y columnas intercambiadas.",
      "sample": "{n} filas elegidas al azar.",
      "shuffle": "{n} filas mezcladas."
    },
    "dedupe": {
      "define": "Columnas que definen un duplicado",
      "wholeRow": "Fila entera",
      "trim": "Ignorar los espacios alrededor de los valores",
      "ignoreCase": "Ignorar mayúsculas y minúsculas",
      "keep": "Conservar",
      "first": "Primera aparición",
      "last": "Última aparición"
    },
    "clean": {
      "trim": "Recortar los espacios alrededor de los valores",
      "collapse": "Reducir los espacios repetidos dentro de los valores",
      "emptyRows": "Quitar filas vacías",
      "emptyCols": "Quitar columnas vacías"
    },
    "replace": {
      "find": "Buscar",
      "replaceWith": "Reemplazar con",
      "within": "Buscar en",
      "regex": "Usar una expresión regular",
      "caseSensitive": "Distinguir mayúsculas de minúsculas",
      "wholeCell": "Coincidir solo con la celda completa",
      "badRegex": "Esa expresión regular no es válida."
    },
    "filter": {
      "where": "Conservar las filas donde",
      "anyColumn": "Cualquier columna",
      "value": "Valor",
      "caseSensitive": "Distinguir mayúsculas de minúsculas",
      "ops": {
        "contains": "contiene",
        "notContains": "no contiene",
        "equals": "es exactamente",
        "notEquals": "no es",
        "startsWith": "empieza por",
        "endsWith": "termina en",
        "empty": "está vacío",
        "notEmpty": "no está vacío",
        "greater": "es mayor que",
        "less": "es menor que",
        "regex": "coincide con la regex"
      }
    },
    "sort": {
      "by": "Ordenar por",
      "thenBy": "Luego por",
      "none": "(ninguna)",
      "asc": "Ascendente (de la A a la Z, del 1 al 9)",
      "desc": "Descendente (de la Z a la A, del 9 al 1)"
    },
    "columns": {
      "hint": "Desmarca una columna para quitarla. Usa las flechas para cambiar el orden y escribe un nombre nuevo para renombrarla.",
      "moveUp": "Subir {name}",
      "moveDown": "Bajar {name}",
      "needOne": "Conserva al menos una columna."
    },
    "sample": {
      "size": "Filas de la muestra"
    }
  },
  "compare": {
    "original": "Archivo original",
    "newer": "Archivo nuevo",
    "matchBy": "Emparejar filas por",
    "columnOption": "Columna: {name}",
    "position": "Posición de la fila",
    "hint": "Elige una columna cuyo valor sea único en cada registro, como un ID. Así las filas se emparejan aunque los dos archivos estén ordenados de forma distinta.",
    "run": "Comparar archivos",
    "running": "Comparando…",
    "added": "filas añadidas",
    "removed": "filas eliminadas",
    "changed": "filas modificadas",
    "same": "filas idénticas",
    "duplicateKeys": "{n} filas comparten el valor de la clave con una fila anterior y se han omitido. Elige una columna con valores únicos para una comparación exacta.",
    "identical": "Sin diferencias. Las dos hojas contienen los mismos datos.",
    "status": "Estado",
    "row": "Fila",
    "empty": "(vacío)",
    "more": "Mostrando las primeras {shown} de {total} diferencias. El informe descargado las contiene todas.",
    "statusAdded": "añadida",
    "statusRemoved": "eliminada",
    "statusChanged": "modificada"
  },
  "join": {
    "main": "Archivo principal",
    "lookup": "Archivo de búsqueda",
    "keyMain": "Columna clave del archivo principal",
    "keyLookup": "Columna clave del archivo de búsqueda",
    "matchedOnly": "Conservar solo las filas con coincidencia",
    "ignoreCase": "Ignorar mayúsculas y minúsculas en las claves",
    "hint": "Se conservan todas las filas del archivo principal. Las columnas del archivo de búsqueda se añaden donde coincide la clave.",
    "run": "Cruzar archivos",
    "matched": "filas con coincidencia",
    "unmatched": "filas sin coincidencia"
  },
  "convert": {
    "converting": "Convirtiendo…",
    "to": "Convertir a",
    "delimiter": "Separador",
    "delims": {
      "comma": "Coma ( , )",
      "semicolon": "Punto y coma ( ; )",
      "tab": "Tabulador",
      "pipe": "Barra vertical ( | )"
    },
    "output": "Resultado"
  },
  "view": {
    "goTo": "Ir a la fila",
    "jump": "Ir",
    "range": "Filas {from}–{to} de {total}",
    "cols": "{n} columnas",
    "showing": "(se muestran {n})",
    "indexing": "Indexando filas… {pct}%",
    "aria": "Filas de la hoja de cálculo"
  },
  "count": {
    "file": "Archivo",
    "size": "Tamaño",
    "rows": "Filas",
    "columns": "Columnas",
    "total": "Total",
    "counting": "Contando filas…",
    "note": "El recuento de filas no incluye la fila de encabezado."
  },
  "toolPage": {
    "how": "Cómo {title}",
    "howLowercase": "yes",
    "howAccent": "en tres pasos.",
    "step": "Paso {n}",
    "why": "Hecha para la tarea.",
    "whyAccent": "Privada por diseño.",
    "faq": "Buenas",
    "faqAccent": "preguntas.",
    "more": "Más herramientas",
    "moreAccent": "para tus hojas de cálculo.",
    "facts": {
      "title": "Datos clave",
      "input": "Entrada",
      "output": "Salida",
      "price": "Precio",
      "priceValue": "Gratis, sin cuenta",
      "privacy": "Privacidad",
      "privacyValue": "Se procesa en tu navegador, nunca se sube",
      "limit": "Tamaño del archivo",
      "limitStreamed": "Sin límite fijo. Los CSV grandes se leen por partes desde el disco",
      "limitMemory": "Sin límite fijo. Depende de la memoria de tu dispositivo",
      "updated": "Última actualización"
    }
  },
  "footer": {
    "blurb": "Herramientas gratuitas para hojas de cálculo. Tus archivos se procesan en tu navegador y nunca salen de tu equipo.",
    "license": "© {name}. Código abierto con licencia MIT. Sin cookies ni seguimiento de tus archivos.",
    "tagline": "Hecho para quien tiene un problema pequeño y molesto con una hoja de cálculo.",
    "site": "SheetUtils",
    "languages": "Idiomas",
    "source": "Código fuente"
  }
};
