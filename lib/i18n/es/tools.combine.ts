// Unir, dividir y cruzar.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE, VALUES_ONLY, WHICH_SHEET } from "./tools.shared.ts";

export const combine = {
  "merge-csv-files": {
    name: "Unir CSV",
    title: "Unir archivos CSV online gratis, sin subirlos",
    h1: ["Unir archivos CSV", "en uno solo."],
    description:
      "Une varios archivos CSV en uno solo desde tu navegador. Las columnas se emparejan por encabezado, el encabezado se escribe una sola vez y no se sube nada.",
    lede: "Suelta diez exportaciones mensuales y recibe un único CSV limpio. Las columnas se alinean por el nombre del encabezado, así que los archivos con columnas de más o en otro orden se unen igual de bien.",
    steps: [
      ["Añade tus archivos CSV", "Suelta todos los archivos que necesites. Cada uno se lee en tu dispositivo y aparece en la lista con su número de filas."],
      ["Elige cómo unirlos", "Empareja las columnas por el nombre del encabezado o simplemente apila las filas. Si quieres, añade una columna que indique de qué archivo viene cada fila."],
      ["Descarga el archivo unido", "Guarda el resultado como un solo CSV, o como un libro de Excel si ese es su siguiente destino."],
    ],
    points: [
      ["El encabezado, una sola vez", "La fila de encabezado aparece una única vez al principio, no repetida en medio de tus datos por cada archivo."],
      ["Columnas emparejadas por nombre", "Los archivos con las columnas en distinto orden, o con una columna que solo tienen algunos, se alinean en lugar de desplazarse."],
      ["Columna de archivo de origen", "Activa la columna de origen para saber a qué archivo original pertenece cada fila."],
    ],
    faqs: [
      ["¿Qué pasa si mis archivos CSV tienen columnas distintas?", "Con el emparejamiento de columnas activado, el archivo unido contiene todas las columnas que aparecen en cualquiera de los archivos de entrada. Las filas de un archivo al que le falta una columna reciben ahí una celda vacía. El emparejamiento ignora mayúsculas y minúsculas y los espacios sobrantes alrededor de los nombres de encabezado."],
      ["¿Se repite la fila de encabezado por cada archivo?", "No. La primera fila de cada archivo se trata como su encabezado y el archivo unido lleva una sola fila de encabezado al principio."],
      ["¿Puedo unir archivos CSV en un solo archivo de Excel?", "Sí. Elige Excel como formato de salida y las filas unidas se guardan en una única hoja .xlsx. También puedes mezclar archivos CSV y Excel como entrada."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-files": {
    name: "Unir Excel",
    title: "Unir archivos Excel en uno solo, gratis y sin subirlos",
    h1: ["Unir archivos Excel", "en una sola hoja."],
    description:
      "Une varios libros de Excel en una sola hoja desde tu navegador. Funciona con .xlsx y .xls, empareja las columnas por encabezado y nunca sube tus datos.",
    lede: "Deja de copiar y pegar entre libros. Añade tus archivos .xlsx o .xls y SheetUtils apila todas las hojas en una, alineando las columnas por sus encabezados.",
    steps: [
      ["Añade tus libros", "Suelta tus archivos de Excel. Cada libro se abre en tu equipo y se muestran sus hojas y su número de filas."],
      ["Elige cómo unirlos", "Apila todas las hojas de todos los libros, o solo la primera de cada uno. Empareja las columnas por el nombre del encabezado para que nada se desplace."],
      ["Descarga un solo libro", "Guarda un único .xlsx con todas las filas en una hoja, o expórtalo como CSV."],
    ],
    points: [
      ["Todas las hojas, todos los libros", "Une todas las hojas de todos los archivos de una pasada, sin abrir Excel ni escribir una macro."],
      ["Los números siguen siendo números", "Las celdas numéricas se mantienen numéricas, mientras que los ID con ceros a la izquierda y los números de cuenta largos se conservan como texto."],
      ["Funciona con formatos antiguos", "Lee .xlsx, .xls, .xlsm, .xlsb y .ods, y también puedes mezclar archivos CSV."],
    ],
    faqs: [
      ["¿Une todas las hojas de cada libro?", "Por defecto, sí: todas las hojas de todos los libros se apilan en una sola. Desactiva la opción de todas las hojas para usar solo la primera hoja de cada archivo."],
      VALUES_ONLY,
      ["¿Puedo unir archivos Excel y CSV a la vez?", "Sí. Las entradas pueden ser cualquier mezcla de archivos Excel, CSV y TSV. Todos se leen como tablas y se unen de la misma forma."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-sheets": {
    name: "Unir hojas de Excel",
    title: "Unir hojas de Excel en una sola hoja, gratis",
    h1: ["Unir las hojas de un Excel", "en una sola hoja."],
    description:
      "Une todas las hojas de un libro de Excel en una sola desde tu navegador. Las columnas se emparejan por encabezado. Gratis, sin subir nada y sin escribir macros.",
    lede: "Un libro con una pestaña por cada mes, región o equipo se convierte en una única tabla larga. Suéltalo y todas las hojas se apilan en una sola, con las columnas alineadas por nombre.",
    steps: [
      ["Suelta tu libro", "Añade el archivo de Excel que contiene las hojas. Se detectan y se cuentan todas sus pestañas."],
      ["Elige cómo unirlas", "Deja activada la opción de todas las hojas, empareja las columnas por encabezado y, si quieres, añade una columna que indique de qué hoja viene cada fila."],
      ["Descarga una sola hoja", "Guarda un libro con todas las filas en una hoja, o expórtalo como CSV."],
    ],
    points: [
      ["Sin VBA ni Power Query", "Las respuestas habituales pasan por una macro o una consulta. Aquí basta con soltar el archivo y hacer un clic."],
      ["Recuerda la pestaña de origen", "La columna de origen guarda el nombre del archivo y de la hoja, así que puedes seguir distinguiendo enero de febrero."],
      ["Admite pestañas desiguales", "Las hojas con columnas de más o de menos se alinean por encabezado en lugar de generar datos desplazados."],
    ],
    faqs: [
      ["¿Puedo unir hojas de varios libros a la vez?", "Sí. Añade más de un libro y todas las hojas de todos ellos se unen en la misma hoja."],
      ["¿Y si las hojas tienen columnas distintas?", "El resultado contiene todas las columnas que aparecen en alguna hoja. Las filas de una hoja a la que le falta una columna quedan vacías en esa columna."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "csv-files-to-excel-sheets": {
    name: "CSV a hojas de Excel",
    title: "Juntar varios CSV en un Excel con una hoja por archivo",
    h1: ["Juntar archivos CSV", "en un solo libro de Excel."],
    description:
      "Reúne varios archivos CSV en un único libro de Excel, cada uno en su propia hoja. Funciona en tu navegador, conserva los ceros a la izquierda y no sube nada.",
    lede: "Convierte una carpeta de exportaciones CSV en un archivo .xlsx ordenado, con una pestaña distinta para cada una. Los nombres de las hojas salen de los nombres de los archivos.",
    steps: [
      ["Añade tus archivos CSV", "Suelta todos los CSV que van juntos. Cada uno se lee en tu equipo."],
      ["Deja cada archivo en su propia hoja", "La opción de hojas separadas viene activada. Desactívala si prefieres apilarlo todo en una sola hoja."],
      ["Descarga el libro", "Guarda un único archivo .xlsx con una hoja por cada CSV."],
    ],
    points: [
      ["Una pestaña por archivo", "Cada CSV pasa a ser una hoja con el nombre de su archivo, así que es fácil moverse por el libro."],
      ["Ceros a la izquierda intactos", "Los códigos como 00123 se guardan como texto y los ID largos no se convierten a notación científica."],
      ["Cualquier delimitador", "Los archivos separados por coma, punto y coma, tabulador o barra vertical se detectan automáticamente."],
    ],
    faqs: [
      ["¿Cómo se nombran las hojas?", "Cada hoja toma el nombre de su archivo CSV sin la extensión, acortado al límite de 31 caracteres de Excel. A los nombres repetidos se les añade un número."],
      ["¿Los archivos pueden tener columnas distintas?", "Sí. Como cada archivo va en su propia hoja, no hace falta que compartan ninguna estructura."],
      ["¿Hay un límite de filas por hoja?", "Una hoja de Excel admite como máximo 1.048.576 filas. Un CSV con más filas hay que dividirlo antes."],
      PRIVATE,
      FREE,
    ],
  },
  "split-csv": {
    name: "Dividir CSV",
    title: "Dividir un archivo CSV online, gratis, sin límite",
    h1: ["Dividir un CSV grande", "en archivos más pequeños."],
    description:
      "Divide un CSV grande en archivos más pequeños por número de filas o de partes. Admite archivos de varios gigabytes en tu navegador y conserva el encabezado.",
    lede: "Cuando un CSV es demasiado grande para Excel o para un formulario de importación, córtalo en trozos. Indica las filas por archivo, conserva el encabezado en cada parte y descárgalo todo.",
    steps: [
      ["Suelta tu CSV", "Elige el archivo que quieres dividir. Se lee directamente desde tu disco en fragmentos pequeños, así que se abren incluso los archivos muy grandes."],
      ["Indica el tamaño de cada parte", "Elige un número de filas por archivo o un número de archivos iguales. Conserva la fila de encabezado en cada parte si la necesitas."],
      ["Descarga las partes", "Guarda cada parte por separado o llévatelas todas en un único ZIP."],
    ],
    points: [
      ["Pensado para archivos enormes", "El archivo nunca se carga entero en la memoria, así que se pueden dividir CSV de varios gigabytes en un portátil normal."],
      ["Encabezado en cada parte", "Cada archivo de salida puede empezar con la fila de encabezado original, listo para importarse por separado."],
      ["Las filas nunca se parten", "Se reconocen las celdas entre comillas que contienen saltos de línea, así que un registro siempre queda entero."],
    ],
    faqs: [
      ["¿Cómo divido un CSV demasiado grande para Excel?", "Excel puede mostrar como máximo 1.048.576 filas por hoja. Pon 1.000.000 de filas por archivo y cada parte se abrirá en Excel con espacio para su encabezado."],
      ["¿Cada archivo dividido conserva la fila de encabezado?", "Sí, cuando la opción de mantener el encabezado está activada, que es lo predeterminado. Cada parte empieza con el encabezado del archivo original."],
      ["¿Qué tamaño de CSV puede dividir?", "Funciona con archivos de varios gigabytes. El divisor recorre el archivo por fragmentos y lo corta en los límites de las filas sin cargarlo entero, de modo que el uso de memoria se mantiene bajo."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel": {
    name: "Dividir Excel",
    title: "Dividir un archivo Excel en varios archivos, gratis",
    h1: ["Dividir una hoja de Excel", "en varios archivos."],
    description:
      "Divide una hoja de Excel en varios libros más pequeños por número de filas, en tu navegador. Conserva el encabezado en cada archivo. Gratis y sin subir nada.",
    lede: "Convierte una hoja larga en varios libros más pequeños. Elige cuántas filas van en cada archivo y todas las partes conservan la fila de encabezado.",
    steps: [
      ["Suelta tu libro", "Añade un archivo .xlsx o .xls y elige la hoja que quieres dividir."],
      ["Indica el tamaño de cada parte", "Introduce las filas por archivo o cuántos archivos quieres."],
      ["Descarga las partes", "Cada parte se guarda como un libro independiente. Descárgalas una a una o todas juntas en un ZIP."],
    ],
    points: [
      ["Elige la hoja", "En los libros con varias hojas puedes elegir cuál dividir."],
      ["Salida en Excel o CSV", "Las partes se escriben como .xlsx por defecto, o como CSV si van a alimentar otro sistema."],
      ["Encabezado en cada parte", "Cada archivo empieza con la fila de encabezado original, para que se entienda por sí solo."],
    ],
    faqs: [
      WHICH_SHEET,
      ["¿Puedo dividir un archivo Excel en partes iguales?", "Sí. Cambia de filas por archivo a número de archivos y las filas se reparten de la forma más equilibrada posible."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-sheets": {
    name: "Separar hojas de Excel",
    title: "Separar hojas de Excel en archivos distintos, gratis",
    h1: ["Separar las hojas de un Excel", "en archivos independientes."],
    description:
      "Guarda cada hoja de un libro de Excel como un archivo propio desde tu navegador. Exporta cada pestaña como .xlsx o CSV. Gratis, sin subir nada y sin macros.",
    lede: "Un libro, muchas pestañas, y necesitas cada una en su propio archivo. Suéltalo y cada hoja se guarda por separado, con el nombre de su pestaña.",
    steps: [
      ["Suelta tu libro", "Añade el archivo de Excel. Se detectan todas sus hojas."],
      ["Elige un archivo por hoja", "Este modo ya viene seleccionado. Decide si cada hoja se guarda como Excel o como CSV."],
      ["Descarga los archivos", "Obtén un archivo por hoja, uno a uno o agrupados en un ZIP."],
    ],
    points: [
      ["Con el nombre de las pestañas", "Cada archivo de salida lleva el nombre del libro y el de la hoja, así que no hay que renombrar nada a mano."],
      ["Excel o CSV", "Conserva las hojas como libros .xlsx o convierte cada una en un CSV para importarla en otro sitio."],
      ["Sin macros", "La solución clásica es un script de VBA. Esto hace lo mismo sin habilitar macros."],
    ],
    faqs: [
      ["¿Cómo se nombran los archivos?", "Cada archivo lleva el nombre del libro original seguido del nombre de la hoja, por ejemplo budget-January.xlsx."],
      ["¿Puedo exportar todas las hojas como CSV?", "Sí. Elige CSV como formato de salida y cada hoja se convierte en su propio archivo CSV en UTF-8."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-csv-by-column": {
    name: "Dividir CSV por columna",
    title: "Dividir un CSV por el valor de una columna, gratis online",
    h1: ["Dividir un CSV", "por los valores de una columna."],
    description:
      "Divide un CSV en archivos separados según los valores de una columna: un archivo por país, cliente o categoría. Funciona en tu navegador, sin subir nada.",
    lede: "Obtén un archivo por cada región, cliente o estado. Elige una columna y cada valor distinto que contenga pasa a ser un CSV propio, con su fila de encabezado.",
    steps: [
      ["Suelta tu CSV", "El archivo se abre en tu dispositivo y se muestra la lista de sus columnas."],
      ["Elige la columna por la que dividir", "Elige la columna cuyos valores definen los grupos, como el país o el departamento."],
      ["Descarga un archivo por valor", "Cada grupo se guarda en un archivo con el nombre del valor. Descárgalos todos juntos en un ZIP."],
    ],
    points: [
      ["Un archivo por valor", "Las filas que comparten el mismo valor en la columna elegida acaban juntas en el mismo archivo."],
      ["Archivos ya nombrados", "Cada archivo lleva el nombre del valor que contiene, así que ves de un vistazo cuál es cuál."],
      ["Encabezado en todos", "Cada archivo de salida empieza con la fila de encabezado original."],
    ],
    faqs: [
      ["¿Qué pasa con las filas donde la columna está vacía?", "Se agrupan en un archivo propio, así que no se pierde ninguna fila."],
      ["¿Cuántos archivos puede crear?", "Hasta 2.000. Si la columna tiene más valores distintos, probablemente sea una columna de ID y no una categoría, y la herramienta te pide que elijas otra."],
      ["¿Los valores se comparan de forma exacta?", "Sí. Los valores se comparan tal como están escritos, así que Paris y paris se tratan como dos grupos. Si necesitas unificarlos, pasa antes el archivo por la herramienta de limpiar o por la de buscar y reemplazar."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-by-column": {
    name: "Dividir Excel por columna",
    title: "Dividir un Excel en archivos por el valor de una columna",
    h1: ["Dividir una hoja de Excel", "por los valores de una columna."],
    description:
      "Divide una hoja de Excel en varios archivos según los valores de una columna, un libro por grupo. Gratis, en tu navegador, sin subir nada y sin VBA.",
    lede: "Envía a cada responsable solo sus filas. Elige una columna y la hoja se divide en un libro por cada valor distinto.",
    steps: [
      ["Suelta tu libro", "Añade un archivo .xlsx o .xls y elige la hoja con la que quieres trabajar."],
      ["Elige la columna por la que dividir", "Selecciona la columna que define los grupos, como la región, el responsable o el mes."],
      ["Descarga un archivo por valor", "Cada grupo pasa a ser un libro propio con el nombre del valor. Descárgalos en un ZIP."],
    ],
    points: [
      ["Sustituye a una macro de VBA", "Es la tarea que se suele resolver con un script. Aquí lleva unos segundos y nada de código."],
      ["Salida en Excel o CSV", "Guarda cada grupo como un libro .xlsx o como un archivo CSV."],
      ["Encabezado en cada archivo", "Cada archivo empieza con la fila de encabezado de la hoja original."],
    ],
    faqs: [
      WHICH_SHEET,
      ["¿Cuántos archivos puede crear?", "Hasta 2.000, uno por cada valor distinto de la columna que elijas."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "join-csv-files": {
    name: "Cruzar CSV",
    title: "Cruzar dos archivos CSV por una columna, gratis online",
    h1: ["Cruzar dos archivos CSV", "por una columna común."],
    description:
      "Cruza dos archivos CSV por una columna clave común, como un BUSCARV o un JOIN de SQL, en tu navegador. Añade columnas de un archivo al otro. Sin subir nada.",
    lede: "Lleva el nombre del cliente al archivo de pedidos, o los precios a una lista de productos. Elige la columna clave de cada archivo y las columnas coincidentes se añaden a cada fila.",
    steps: [
      ["Añade los dos archivos", "Suelta el archivo principal a la izquierda y el archivo donde buscar los valores a la derecha."],
      ["Elige las columnas clave", "Elige en cada archivo la columna que contiene el valor común, como un ID, un SKU o un correo electrónico."],
      ["Descarga el archivo cruzado", "Cada fila del archivo principal recibe las columnas coincidentes del archivo de búsqueda. Guárdalo como CSV o Excel."],
    ],
    points: [
      ["BUSCARV sin fórmula", "Sin rangos, sin números de índice de columna y sin errores #N/D que perseguir."],
      ["Las claves pueden llamarse distinto", "La columna clave no necesita el mismo encabezado en los dos archivos. Tú eliges cada una."],
      ["Mira qué no ha coincidido", "El resultado indica cuántas filas han encontrado coincidencia y cuántas no."],
    ],
    faqs: [
      ["¿Es un left join o un inner join?", "Por defecto es un left join: se conservan todas las filas del archivo principal y las columnas añadidas quedan vacías donde no hay coincidencia. Marca la opción de solo coincidencias para descartar las filas sin coincidencia, lo que equivale a un inner join."],
      ["¿Y si una clave aparece más de una vez en el archivo de búsqueda?", "Se usa la primera fila que coincide, que es el mismo comportamiento de VLOOKUP (BUSCARV)."],
      ["¿Las columnas clave tienen que llamarse igual?", "No. Seleccionas la columna clave de cada archivo por separado, así que customer_id en un archivo puede emparejarse con id en el otro."],
      PRIVATE,
      FREE,
    ],
  },
  "join-excel-files": {
    name: "Cruzar Excel (BUSCARV)",
    title: "BUSCARV entre dos archivos Excel online, gratis",
    h1: ["Cruzar dos archivos Excel", "sin fórmulas BUSCARV."],
    description:
      "Busca valores entre dos archivos de Excel y añade las columnas coincidentes sin escribir BUSCARV (VLOOKUP) ni BUSCARX. En tu navegador, sin subir nada.",
    lede: "Olvídate de la fórmula, de las referencias absolutas y de los errores #N/D. Suelta dos libros, elige la columna que comparten y los datos coincidentes se reúnen en una hoja.",
    steps: [
      ["Añade los dos libros", "Suelta el libro principal a la izquierda y el libro de búsqueda a la derecha, y luego elige la hoja de cada uno."],
      ["Elige las columnas clave", "Selecciona en cada hoja la columna que contiene el valor común."],
      ["Descarga la hoja cruzada", "La hoja principal se guarda con las columnas de búsqueda añadidas a cada fila que coincide."],
    ],
    points: [
      ["Todas las columnas a la vez", "Un BUSCARV devuelve una columna por fórmula. Esto trae todas las columnas de la hoja de búsqueda en un solo paso."],
      ["Sin referencias rotas", "El resultado son valores sin fórmulas, así que nada se rompe cuando el otro libro se mueve o se cierra."],
      ["Coincidencias tolerantes", "Puedes ignorar mayúsculas y minúsculas, y los espacios alrededor siempre se ignoran."],
    ],
    faqs: [
      ["¿En qué se diferencia de BUSCARV?", "Da el mismo resultado que buscar cada columna con VLOOKUP (BUSCARV) y después pegar como valores. No escribes ninguna fórmula, la columna clave puede estar en cualquier posición de la hoja y el resultado no depende de que el otro libro siga abierto."],
      ["¿Qué pasa con las filas sin coincidencia?", "Se conservan con las columnas añadidas vacías, salvo que marques la opción de conservar solo las filas con coincidencia."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
