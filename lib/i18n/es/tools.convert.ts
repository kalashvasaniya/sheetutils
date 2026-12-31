// Convertir.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE, TSV_VS_CSV, convertSteps } from "./tools.shared.ts";

export const convert = {
  "csv-to-excel": {
    name: "CSV a Excel",
    title: "Convertir CSV a Excel (XLSX) gratis, sin subir nada",
    h1: ["Convertir CSV", "a Excel."],
    description:
      "Convierte CSV a Excel (.xlsx) en tu navegador. Conserva los ceros a la izquierda y los números largos, detecta el delimitador y nunca sube tu archivo.",
    lede: "Obtén un archivo .xlsx de verdad a partir de cualquier CSV sin el asistente de importación de Excel. Los códigos postales conservan sus ceros a la izquierda y los ID largos no se convierten a notación científica.",
    steps: convertSteps("CSV", "Excel"),
    points: [
      ["Los ceros a la izquierda sobreviven", "Los valores como 00123 se guardan como texto, así que los códigos postales, los teléfonos y los códigos de producto se ven como deben."],
      ["Delimitador detectado", "Los archivos separados por coma, punto y coma, tabulador o barra vertical se reconocen automáticamente."],
      ["Conversión por lotes", "Convierte muchos archivos CSV de una vez y descárgalos juntos."],
    ],
    faqs: [
      ["¿Se conservan los ceros a la izquierda?", "Sí. Un valor que empieza por cero, como 00123, se escribe como texto y no como número, así que Excel no elimina los ceros."],
      ["¿Los números largos se convierten a notación científica?", "No. Los números de más de 15 dígitos, como los de tarjeta o de seguimiento, se conservan como texto porque Excel no puede guardarlos con precisión como números."],
      ["¿Funciona con archivos CSV separados por punto y coma?", "Sí. El separador se detecta automáticamente, lo que incluye los CSV con punto y coma que genera Excel con la configuración regional de España y de muchos otros países."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-csv": {
    name: "Excel a CSV",
    title: "Convertir Excel a CSV online gratis, sin subir nada",
    h1: ["Convertir Excel", "a CSV."],
    description:
      "Convierte Excel (.xlsx, .xls) a CSV en tu navegador. Cada hoja pasa a ser su propio archivo CSV en UTF-8. Gratis, sin registro y sin subir tu libro.",
    lede: "Convierte un libro en un CSV limpio en UTF-8 que cualquier base de datos, script o formulario de importación aceptará. Los libros con varias hojas te dan un CSV por hoja.",
    steps: convertSteps("Excel", "CSV"),
    points: [
      ["Un CSV por hoja", "Los libros con varias hojas se exportan hoja a hoja, cada una con el nombre de su hoja."],
      ["UTF-8 que Excel reabre bien", "Los acentos y los caracteres no latinos se conservan y siguen siendo legibles si vuelves a abrir el CSV en Excel."],
      ["Lee formatos antiguos", "Funciona con archivos .xlsx, .xls, .xlsm, .xlsb y OpenDocument .ods."],
    ],
    faqs: [
      ["¿Qué pasa con un libro que tiene varias hojas?", "Un archivo CSV contiene una sola tabla, así que cada hoja se guarda como un CSV independiente con el nombre del libro y de la hoja. Se agrupan en un ZIP para la descarga."],
      ["¿En qué codificación se guarda el CSV?", "En UTF-8. Cuando los datos contienen caracteres acentuados o no latinos se añade una marca de orden de bytes para que Excel los muestre correctamente."],
      ["¿Cómo se exportan las fechas?", "Las fechas se escriben en formato año-mes-día, por ejemplo 2026-03-14, que se ordena correctamente y entienden la mayoría de los sistemas."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-json": {
    name: "CSV a JSON",
    title: "Convertir CSV a JSON online gratis, sin subir nada",
    h1: ["Convertir CSV", "a JSON."],
    description:
      "Convierte CSV en un array JSON de objetos en tu navegador. Los encabezados pasan a ser claves y los números llevan su tipo. Gratis, privado y sin subir nada.",
    lede: "Convierte las filas en un array de objetos listo para una API o un script. La fila de encabezado aporta las claves y los números simples se escriben como números JSON.",
    steps: convertSteps("CSV", "JSON"),
    points: [
      ["Array de objetos", "Cada fila pasa a ser un objeto cuyas claves son los encabezados de tus columnas."],
      ["Tipos sensatos", "Los números simples pasan a ser números JSON. Los códigos con ceros a la izquierda siguen siendo cadenas para que no se estropeen."],
      ["Salida legible", "El JSON va indentado y listo para pegarlo en el código o en el cuerpo de una petición."],
    ],
    faqs: [
      ["¿Qué aspecto tiene el JSON de salida?", "Un array con un objeto por fila. Cada objeto usa la fila de encabezado para sus claves, por ejemplo [{\"id\": 1, \"name\": \"Ann\"}]."],
      ["¿Los números se convierten en números JSON?", "Los valores numéricos simples, sí. Los valores con ceros a la izquierda y los números de más de 15 dígitos se conservan como cadenas para no perder información."],
      ["¿Y si un encabezado está vacío o repetido?", "Los encabezados vacíos reciben los nombres column_1, column_2, etc., y a los repetidos se les añade un sufijo numérico, de modo que todas las claves de un objeto son únicas."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-csv": {
    name: "JSON a CSV",
    title: "Convertir JSON a CSV online gratis, sin subir nada",
    h1: ["Convertir JSON", "a CSV."],
    description:
      "Convierte un array JSON a CSV en tu navegador. Los objetos anidados se aplanan en columnas con notación de puntos. Gratis, privado y sin subir nada.",
    lede: "Convierte la respuesta de una API en una hoja de cálculo. Los objetos anidados se aplanan en columnas como address.city, y los registros a los que les faltan claves reciben celdas vacías.",
    steps: convertSteps("JSON", "CSV"),
    points: [
      ["Datos anidados aplanados", "Los objetos dentro de objetos pasan a ser columnas con notación de puntos, así que nada se pierde en un bloque ilegible."],
      ["Admite registros desiguales", "Las columnas son la unión de todas las claves de los registros. Los valores que faltan pasan a ser celdas vacías."],
      ["Entiende las envolturas de API", "Una respuesta con la forma {\"data\": [...]} se reconoce y se usa la lista que contiene."],
    ],
    faqs: [
      ["¿Cómo se tratan los objetos anidados?", "Se aplanan. Un registro como {\"user\": {\"name\": \"Ann\"}} genera una columna llamada user.name. Los arrays dentro de un registro se conservan como texto JSON en una sola celda."],
      ["¿Qué estructura de JSON se admite?", "Lo habitual es un array de objetos. También funciona un array de arrays, y un objeto que envuelve un único array, como {\"data\": [...]}."],
      ["¿Y si los registros tienen claves distintas?", "Cada clave que aparece en algún registro pasa a ser una columna, en el orden en que se ve por primera vez. Los registros a los que les falta una clave reciben una celda vacía."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-json": {
    name: "Excel a JSON",
    title: "Convertir Excel a JSON online gratis, sin subir nada",
    h1: ["Convertir Excel", "a JSON."],
    description:
      "Convierte una hoja de Excel a JSON en tu navegador. Cada fila pasa a ser un objeto con el encabezado de la columna como clave. Gratis y sin subir nada.",
    lede: "Exporta una hoja como JSON para una aplicación web, un archivo de configuración o un script. Las filas pasan a ser objetos, los encabezados pasan a ser claves y, si hay varias hojas, se agrupan por nombre de hoja.",
    steps: convertSteps("Excel", "JSON"),
    points: [
      ["Las filas pasan a ser objetos", "La primera fila de la hoja aporta las claves de todos los objetos."],
      ["Tiene en cuenta varias hojas", "Un libro con varias hojas genera un objeto JSON con un array por cada hoja."],
      ["Valores con tipo", "Las celdas numéricas se escriben como números y el texto sigue siendo texto."],
    ],
    faqs: [
      ["¿Qué pasa si hay varias hojas?", "Un libro con una sola hoja se convierte en un array JSON. Con más de una hoja, la salida es un objeto cuyas claves son los nombres de las hojas y cuyos valores son arrays de filas."],
      ["¿Cómo se escriben las fechas?", "Las fechas se exportan como texto en formato año-mes-día, como 2026-03-14."],
      ["¿La primera fila tiene que ser un encabezado?", "Sí. La primera fila se usa para las claves de los objetos. Los encabezados vacíos reciben nombres como column_3."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-excel": {
    name: "JSON a Excel",
    title: "Convertir JSON a Excel (XLSX) gratis, sin subir nada",
    h1: ["Convertir JSON", "a Excel."],
    description:
      "Convierte JSON en un archivo de Excel .xlsx en tu navegador. Los campos anidados se aplanan en columnas. Gratis, privado, sin registro y sin subir archivos.",
    lede: "Abre una exportación de una API en Excel sin escribir un script. Cada registro pasa a ser una fila y los campos anidados pasan a ser columnas propias.",
    steps: convertSteps("JSON", "Excel"),
    points: [
      ["Directo a .xlsx", "Ahórrate el CSV intermedio y obtén un libro que se abre con las columnas correctas."],
      ["Campos anidados como columnas", "Los objetos dentro de los registros se aplanan con notación de puntos, como customer.email."],
      ["Hojas a partir de las claves", "Un objeto JSON formado por varios arrays con nombre pasa a ser un libro con una hoja por array."],
    ],
    faqs: [
      ["¿Cómo se muestran los objetos anidados en Excel?", "Cada campo anidado recibe su propia columna, nombrada con notación de puntos. Por ejemplo, {\"address\": {\"city\": \"Pune\"}} pasa a ser una columna llamada address.city."],
      ["¿Un solo archivo JSON puede crear varias hojas?", "Sí. Si el archivo es un objeto cuyos valores son todos arrays, como {\"orders\": [...], \"customers\": [...]}, cada array pasa a ser una hoja propia."],
      ["¿Hay un límite de filas?", "Una hoja de Excel admite 1.048.576 filas. Si tu JSON tiene más registros, conviértelo a CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-csv": {
    name: "TSV a CSV",
    title: "Convertir TSV a CSV online gratis, sin subir nada",
    h1: ["Convertir TSV", "a CSV."],
    description:
      "Convierte archivos TSV separados por tabuladores a CSV separado por comas en tu navegador. Los valores con comas se entrecomillan bien. Gratis y sin subir nada.",
    lede: "Pasa una exportación delimitada por tabuladores a un CSV estándar separado por comas. Las celdas que contienen comas o comillas se escapan correctamente para que las columnas sigan alineadas.",
    steps: convertSteps("TSV", "CSV"),
    points: [
      ["Entrecomillado correcto", "Los valores con comas, comillas o saltos de línea se entrecomillan y se escapan según el estándar CSV."],
      ["Funciona con exportaciones .txt", "Se aceptan archivos .txt y .tab delimitados por tabuladores, además de .tsv."],
      ["Conversión por lotes", "Convierte de una vez todos los archivos de una carpeta."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["¿Qué pasa con los valores que contienen comas?", "Se ponen entre comillas dobles en el CSV, que es la forma estándar de mantener una coma dentro de una sola celda."],
      ["¿Puedo convertir un archivo .txt delimitado por tabuladores?", "Sí. Los archivos de texto separados por tabuladores con extensión .txt o .tab se tratan igual que los .tsv."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-tsv": {
    name: "CSV a TSV",
    title: "Convertir CSV a TSV online gratis, sin subir nada",
    h1: ["Convertir CSV", "a TSV."],
    description:
      "Convierte CSV separado por comas a TSV separado por tabuladores en tu navegador. Gratis, privado y sin subir nada. Ideal para bases de datos y bioinformática.",
    lede: "Algunas bases de datos y herramientas de línea de comandos quieren tabuladores, no comas. Convierte un CSV a valores separados por tabuladores con un clic.",
    steps: convertSteps("CSV", "TSV"),
    points: [
      ["Listo para cargas masivas", "Genera el formato delimitado por tabuladores que esperan muchos comandos de importación de bases de datos y flujos de datos."],
      ["Delimitador detectado", "Las entradas separadas por coma y por punto y coma se reconocen automáticamente."],
      ["Seguro con valores difíciles", "Las celdas que contienen tabuladores o saltos de línea se entrecomillan para que cada registro quede en su propia fila."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["¿Cuándo conviene usar TSV en lugar de CSV?", "Usa TSV cuando tus datos están llenos de comas, como direcciones o texto libre, o cuando la herramienta a la que importas pide una entrada delimitada por tabuladores."],
      ["¿Y si una celda ya contiene un tabulador?", "Esa celda se pone entre comillas dobles en la salida para que el tabulador no se confunda con un separador de columnas."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-excel": {
    name: "TSV a Excel",
    title: "Convertir TSV a Excel (XLSX) gratis, sin subir nada",
    h1: ["Convertir TSV", "a Excel."],
    description:
      "Convierte archivos TSV o TXT separados por tabuladores a Excel .xlsx en tu navegador. Se conservan los ceros a la izquierda. Gratis y sin subir nada.",
    lede: "Convierte una exportación delimitada por tabuladores en un libro de Excel en condiciones, con los identificadores y los códigos tal como estaban escritos.",
    steps: convertSteps("TSV", "Excel"),
    points: [
      ["Sin asistente de importación", "Ahórrate los pasos de importación de texto de Excel y obtén un libro con las columnas ya separadas."],
      ["Códigos conservados como texto", "Los ceros a la izquierda y los identificadores largos se conservan en lugar de reformatearse como números."],
      ["Acepta .txt y .tab", "Sirve cualquier archivo de texto delimitado por tabuladores, sea cual sea su extensión."],
    ],
    faqs: [
      ["¿Excel cambiará mis ID o mis nombres de genes?", "Los valores con ceros a la izquierda y los números de más de 15 dígitos se guardan como texto. El resto del texto se escribe exactamente como aparece, sin que el conversor aplique ninguna conversión automática a fecha."],
      TSV_VS_CSV,
      ["¿Puedo convertir varios archivos TSV a la vez?", "Sí. Cada archivo pasa a ser un libro propio y puedes descargarlos todos en un ZIP."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-tsv": {
    name: "Excel a TSV",
    title: "Convertir Excel a TSV online gratis, sin subir nada",
    h1: ["Convertir Excel", "a TSV."],
    description:
      "Convierte Excel (.xlsx, .xls) a TSV separado por tabuladores en tu navegador. Un TSV por hoja, codificado en UTF-8. Gratis, privado y sin subir nada.",
    lede: "Exporta un libro como texto separado por tabuladores para una carga en una base de datos o un flujo de análisis. Cada hoja se escribe en su propio archivo UTF-8.",
    steps: convertSteps("Excel", "TSV"),
    points: [
      ["Un archivo por hoja", "Cada hoja del libro se exporta por separado y lleva el nombre de la hoja."],
      ["Salida en UTF-8", "Los caracteres especiales se conservan en una codificación que las herramientas modernas leen por defecto."],
      ["Lee formatos antiguos", "Acepta .xlsx, .xls, .xlsm, .xlsb y .ods."],
    ],
    faqs: [
      ["¿Qué pasa si hay varias hojas?", "Cada hoja pasa a ser su propio archivo .tsv. Con más de una hoja, los archivos se ofrecen juntos en un ZIP."],
      TSV_VS_CSV,
      ["¿Cómo se exportan las fechas?", "Como texto en formato año-mes-día, por ejemplo 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-markdown": {
    name: "CSV a Markdown",
    title: "Convertir CSV a tabla Markdown, gratis online",
    h1: ["Convertir CSV", "a una tabla Markdown."],
    description:
      "Convierte CSV en una tabla Markdown en tu navegador y cópiala directamente en un README, una issue de GitHub o una página de documentación. Sin subir nada.",
    lede: "Pega datos en un README, una pull request o una wiki como una tabla en condiciones. La primera fila pasa a ser el encabezado y las barras verticales se escapan automáticamente.",
    steps: convertSteps("CSV", "Markdown"),
    points: [
      ["Tablas al estilo de GitHub", "La salida usa la sintaxis de tablas con barras verticales que entienden GitHub, GitLab, Notion, Obsidian y la mayoría de las herramientas de Markdown."],
      ["Copia con un clic", "Copia la tabla al portapapeles en lugar de descargar un archivo."],
      ["Caracteres especiales escapados", "Las barras verticales dentro de las celdas se escapan y los saltos de línea pasan a ser <br>, así que la tabla no se rompe."],
    ],
    faqs: [
      ["¿Qué variante de Markdown se genera?", "Tablas con barras verticales de GitHub Flavored Markdown: una fila de encabezado, una fila divisoria de guiones y una línea por cada fila de datos. Se muestran bien en GitHub, GitLab, Bitbucket y en la mayoría de las herramientas de documentación."],
      ["¿Qué pasa con las celdas que contienen una barra vertical?", "La barra se escapa con una barra invertida para que se muestre como texto en lugar de iniciar una columna nueva."],
      ["¿Hay un límite de tamaño para las tablas Markdown?", "El conversor no tiene límite, pero las tablas muy largas son difíciles de leer en Markdown. A partir de unos cientos de filas suele ser mejor enlazar a un archivo CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-markdown": {
    name: "Excel a Markdown",
    title: "Convertir Excel a tabla Markdown, gratis online",
    h1: ["Convertir Excel", "a una tabla Markdown."],
    description:
      "Convierte una hoja de Excel en una tabla Markdown en tu navegador. Cópiala en un README, una wiki o una issue. Sin subir nada y sin instalar complementos.",
    lede: "Lleva una tabla de una hoja de cálculo a la documentación sin volver a escribirla. Cada hoja pasa a ser una tabla Markdown con barras verticales que puedes copiar y pegar.",
    steps: convertSteps("Excel", "Markdown"),
    points: [
      ["Sin complementos", "No hay nada que instalar en Excel. Suelta el libro y copia el resultado."],
      ["Una tabla por hoja", "Los libros con varias hojas generan un archivo Markdown distinto para cada una."],
      ["Listo para la documentación", "La salida encaja directamente en archivos README, wikis, issues y páginas de sitios estáticos."],
    ],
    faqs: [
      ["¿Se conserva el formato de las celdas, como la negrita?", "No. Se convierten los valores, no su formato. Añade a mano el énfasis de Markdown donde lo necesites."],
      ["¿Y las celdas combinadas?", "Las tablas Markdown no pueden representar celdas combinadas. El valor aparece en la primera celda del área combinada y las demás quedan vacías."],
      ["¿Puedo convertir solo una parte de una hoja?", "Se convierte la hoja entera. Para exportar una selección, cópiala antes a un libro nuevo o quita las columnas que no necesites con la herramienta de columnas."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-csv": {
    name: "Markdown a CSV",
    title: "Convertir tabla Markdown a CSV, gratis online",
    h1: ["Convertir una tabla Markdown", "a CSV."],
    description:
      "Extrae las tablas de un archivo Markdown y conviértelas a CSV en tu navegador. Funciona con las tablas de barras verticales al estilo de GitHub. Sin subir nada.",
    lede: "Recupera los datos de un README o de una página de wiki. Se localizan todas las tablas con barras verticales del archivo Markdown y cada una se guarda como CSV.",
    steps: convertSteps("Markdown", "CSV"),
    points: [
      ["Encuentra todas las tablas", "Se detectan todas las tablas con barras verticales del documento y cada una se exporta a su propio CSV."],
      ["Ignora lo demás", "Los títulos, los párrafos y el código que rodean las tablas se omiten."],
      ["Quita el escapado de las celdas", "Las barras verticales escapadas y los saltos de línea <br> vuelven a ser caracteres normales."],
    ],
    faqs: [
      ["¿Qué tablas Markdown se reconocen?", "Las tablas con barras verticales, las que usan GitHub, GitLab y la mayoría de los editores, donde las columnas se separan con el carácter | y al encabezado le sigue una fila de guiones."],
      ["¿Y si el archivo contiene varias tablas?", "Cada tabla se exporta como un archivo CSV independiente, numerado según el orden de aparición, y puedes descargarlos todos juntos en un ZIP."],
      ["¿Se elimina el formato en línea?", "No. El Markdown que haya dentro de una celda, como **negrita** o enlaces, se conserva tal como está escrito para que decidas qué hacer con él."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-excel": {
    name: "Markdown a Excel",
    title: "Convertir tabla Markdown a Excel, gratis online",
    h1: ["Convertir una tabla Markdown", "a Excel."],
    description:
      "Convierte tablas Markdown en un libro de Excel .xlsx en tu navegador. Cada tabla pasa a ser una hoja propia. Gratis, sin registro y sin subir nada.",
    lede: "Lleva una tabla de la documentación a una hoja de cálculo para ordenarla y hacer cálculos. Cada tabla del archivo Markdown pasa a ser una hoja de un mismo libro.",
    steps: convertSteps("Markdown", "Excel"),
    points: [
      ["Una hoja por tabla", "Un documento con varias tablas pasa a ser un libro con una hoja para cada una."],
      ["Números listos para usar", "Las celdas numéricas se guardan como números, así que puedes sumarlas y hacer gráficos al momento."],
      ["Funciona con cualquier archivo .md", "Sirven archivos README, registros de cambios, exportaciones de wikis y notas."],
    ],
    faqs: [
      ["¿Cómo se tratan varias tablas?", "Cada tabla que se encuentra en el archivo se coloca en su propia hoja, con los nombres Table 1, Table 2, etc."],
      ["¿Tengo que limpiar antes el Markdown?", "No. El texto que no forma parte de una tabla se ignora, así que puedes soltar un documento completo."],
      ["¿Se conserva la alineación de las columnas?", "No. Los marcadores de alineación de la fila divisoria se leen pero no se aplican, porque describen la presentación y no los datos."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-sql": {
    name: "CSV a SQL",
    title: "Convertir CSV a SQL (sentencias INSERT), gratis",
    h1: ["Convertir CSV", "a sentencias SQL INSERT."],
    description:
      "Convierte CSV a SQL en tu navegador: una sentencia CREATE TABLE y sentencias INSERT con el entrecomillado correcto y tipos de columna inferidos. Sin subir nada.",
    lede: "Carga un CSV en una base de datos sin un asistente de importación. Obtienes una sentencia CREATE TABLE con los tipos de columna inferidos y sentencias INSERT por lotes listas para ejecutar.",
    steps: convertSteps("CSV", "SQL"),
    points: [
      ["Tipos inferidos", "Las columnas que solo contienen números enteros pasan a ser INTEGER, las de decimales pasan a ser REAL y todo lo demás, TEXT."],
      ["Entrecomillado seguro", "Las comillas simples dentro de los valores se escapan y las celdas vacías se escriben como NULL."],
      ["Funciona casi en cualquier sitio", "Las sentencias usan SQL estándar que funciona en PostgreSQL, MySQL, MariaDB y SQLite."],
    ],
    faqs: [
      ["¿Con qué bases de datos funciona el SQL?", "La salida es SQL estándar con sentencias INSERT de varias filas, que aceptan PostgreSQL, MySQL, MariaDB y SQLite. En SQL Server, ten en cuenta que un solo INSERT está limitado a 1.000 filas, y los lotes de 500 filas quedan por debajo."],
      ["¿Cómo se eligen los nombres de la tabla y de las columnas?", "La tabla toma el nombre del archivo y las columnas, los de la fila de encabezado. Los nombres se pasan a minúsculas y todo lo que no sean letras, dígitos o guiones bajos se sustituye por un guion bajo."],
      ["¿Cómo se tratan las celdas vacías?", "Las celdas vacías se escriben como NULL y no como una cadena vacía."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-sql": {
    name: "Excel a SQL",
    title: "Convertir Excel a SQL (sentencias INSERT), gratis",
    h1: ["Convertir Excel", "a SQL."],
    description:
      "Convierte una hoja de Excel en sentencias SQL CREATE TABLE e INSERT en tu navegador. Cada hoja pasa a ser una tabla. Gratis y sin subir tu libro.",
    lede: "Lleva los datos de una hoja de cálculo a una base de datos. Cada hoja pasa a ser una tabla, con los tipos de columna deducidos de los valores y las sentencias INSERT listas para ejecutar.",
    steps: convertSteps("Excel", "SQL"),
    points: [
      ["Una tabla por hoja", "Los libros con varias hojas generan un CREATE TABLE y sus inserciones para cada hoja."],
      ["Tipos de columna inferidos", "Las columnas numéricas se declaran como INTEGER o REAL, y el resto como TEXT."],
      ["Un solo script que ejecutar", "Todo se escribe en un único archivo .sql que puedes ejecutar en tu cliente de base de datos."],
    ],
    faqs: [
      ["¿Cómo se asignan las hojas a las tablas?", "Con una sola hoja, la tabla toma el nombre del archivo del libro. Con varias, cada tabla lleva el nombre de su hoja."],
      ["¿Cómo se guardan las fechas?", "Las fechas se escriben como texto en formato año-mes-día, como 2026-03-14, que cualquier base de datos importante puede convertir a un tipo de fecha."],
      ["¿Qué bases de datos se admiten?", "El SQL es estándar y funciona en PostgreSQL, MySQL, MariaDB y SQLite sin cambios."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-html": {
    name: "CSV a HTML",
    title: "Convertir CSV a tabla HTML, gratis online",
    h1: ["Convertir CSV", "a una tabla HTML."],
    description:
      "Convierte CSV en el código limpio de una tabla HTML en tu navegador. Cópialo en una página web, un correo o un CMS. Sin subir nada, sin estilos en línea.",
    lede: "Convierte un CSV en el marcado de una tabla que puedes pegar en una página, una plantilla de correo o un CMS. La salida es HTML semántico sencillo, con una fila de encabezado y un cuerpo.",
    steps: convertSteps("CSV", "HTML"),
    points: [
      ["Marcado semántico", "Una tabla en condiciones con elementos thead, tbody, th y td, buena para la accesibilidad y fácil de estilizar."],
      ["Sin estilos en línea", "El marcado es limpio, así que adopta los estilos de la página donde lo pegues."],
      ["Escapado seguro", "Los caracteres como < y & de tus datos se escapan para que se muestren como texto."],
    ],
    faqs: [
      ["¿Qué aspecto tiene el HTML?", "Un único elemento table que contiene un thead con una fila de celdas th para el encabezado y un tbody con un tr por cada fila de datos. No hay clases ni estilos en línea."],
      ["¿Puedo copiar el código en lugar de descargarlo?", "Sí. Usa el botón de copiar para llevar el marcado al portapapeles."],
      ["¿Se escapan los caracteres especiales?", "Sí. Los símbolos &, los signos de menor y mayor y las comillas se convierten en entidades HTML, así que los datos no pueden romper el marcado."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-html": {
    name: "Excel a HTML",
    title: "Convertir Excel a tabla HTML, gratis online",
    h1: ["Convertir Excel", "a una tabla HTML."],
    description:
      "Convierte una hoja de Excel en el código limpio de una tabla HTML en tu navegador, sin el marcado recargado que genera la exportación de Excel. Sin subir nada.",
    lede: "Guardar como página web de Excel genera páginas enteras de marcado inservible. Esto te da una tabla pequeña y limpia que de verdad puedes pegar en un sitio web.",
    steps: convertSteps("Excel", "HTML"),
    points: [
      ["Limpio, no recargado", "Sin atributos propios de Office ni estilos incrustados. Solo thead, tbody, filas y celdas."],
      ["Todas las hojas incluidas", "Cada hoja del libro se escribe como una tabla propia."],
      ["Listo para un CMS", "Pega el marcado en WordPress, en un editor de correos o en cualquier editor HTML."],
    ],
    faqs: [
      ["¿Por qué no usar Guardar como página web de Excel?", "Esa exportación envuelve tus datos en un documento completo con cientos de líneas de estilos propios de Office. Este conversor genera solo la tabla, que es mucho más fácil de pegar y de estilizar."],
      ["¿Se conserva el formato, como los colores?", "No. La salida contiene los valores en un marcado de tabla sencillo, así que la tabla adopta los estilos de tu propio sitio."],
      ["¿Y si hay varias hojas?", "Cada hoja pasa a ser una tabla independiente en el mismo archivo, en el orden en que aparecen las hojas en el libro."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-csv": {
    name: "Tabla HTML a CSV",
    title: "Convertir tabla HTML a CSV, gratis online",
    h1: ["Convertir una tabla HTML", "a CSV."],
    description:
      "Extrae las tablas de un archivo HTML y conviértelas a CSV en tu navegador. Guarda una página web, suéltala aquí y descarga los datos. Sin subir nada.",
    lede: "Saca los datos de una página web. Guarda la página como HTML, suelta el archivo aquí y todas las tablas que contiene se convierten a CSV.",
    steps: convertSteps("HTML", "CSV"),
    points: [
      ["Encuentra todas las tablas", "Se detectan todos los elementos table del archivo y se exportan por separado."],
      ["Solo texto", "Las etiquetas dentro de las celdas, como los enlaces y la negrita, se reducen a su texto visible."],
      ["Funciona con páginas guardadas", "Usa Guardar página como en tu navegador y luego suelta el archivo .html."],
    ],
    faqs: [
      ["¿Cómo saco una tabla de un sitio web?", "Abre la página, elige Guardar página como en tu navegador y guárdala como HTML. Después suelta el archivo .html guardado en la herramienta. Cada tabla de la página pasa a ser un CSV."],
      ["¿Y si la página tiene varias tablas?", "Cada tabla se exporta como un archivo CSV propio y se ofrecen todas juntas en un ZIP. Puede que se incluyan pequeñas tablas de maquetación, así que mira el número de filas para encontrar la que buscas."],
      ["¿Se conservan los enlaces de las celdas?", "Solo se conserva el texto visible de cada celda. Las direcciones de los enlaces y los demás atributos se descartan."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-excel": {
    name: "Tabla HTML a Excel",
    title: "Convertir tabla HTML a Excel, gratis online",
    h1: ["Convertir una tabla HTML", "a Excel."],
    description:
      "Convierte las tablas de un archivo HTML en un libro de Excel .xlsx en tu navegador. Cada tabla pasa a ser una hoja. Gratis, sin subir nada y sin registro.",
    lede: "Convierte las tablas de una página web guardada en un libro que puedes ordenar y analizar. Cada tabla recibe su propia hoja.",
    steps: convertSteps("HTML", "Excel"),
    points: [
      ["Una hoja por tabla", "Las páginas con varias tablas pasan a ser un libro con una hoja para cada una."],
      ["Los números, como números", "Las celdas numéricas se guardan como números, listas para fórmulas y gráficos."],
      ["Más limpio que copiar y pegar", "Evita el formato sobrante y las celdas combinadas que arrastra el pegado desde un navegador."],
    ],
    faqs: [
      ["¿Cómo exporto a Excel una tabla de una página web?", "Guarda la página como archivo HTML desde tu navegador, suelta ese archivo aquí y descarga el libro. Cada tabla de la página se coloca en su propia hoja."],
      ["¿Se conservan las celdas combinadas?", "No. Las celdas que abarcan varias columnas o filas aparecen una sola vez, en su primera posición, y la tabla se lee como una cuadrícula simple."],
      ["¿Funciona con tablas cargadas por JavaScript?", "Lee las tablas presentes en el archivo guardado. Si guardas la página desde tu navegador cuando ha terminado de cargarse, normalmente quedan recogidas."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-xml": {
    name: "CSV a XML",
    title: "Convertir CSV a XML online gratis, sin subir nada",
    h1: ["Convertir CSV", "a XML."],
    description:
      "Convierte CSV en XML bien formado en tu navegador. Cada fila pasa a ser un elemento row y cada columna, un elemento hijo con el nombre de su encabezado.",
    lede: "Genera XML para un feed o una importación antigua. Cada fila pasa a ser un elemento, con un elemento hijo por cada columna que lleva el nombre de tu encabezado.",
    steps: convertSteps("CSV", "XML"),
    points: [
      ["Salida bien formada", "Los caracteres especiales se escapan y los nombres de los elementos se hacen válidos automáticamente."],
      ["Los encabezados pasan a ser etiquetas", "Los encabezados de las columnas se usan como nombres de elemento, con los espacios sustituidos por guiones bajos."],
      ["UTF-8 con declaración", "El archivo empieza con una declaración XML estándar y está codificado en UTF-8."],
    ],
    faqs: [
      ["¿Qué aspecto tiene el XML?", "Un elemento raíz data que contiene un elemento row por cada fila de datos. Dentro de cada row hay un elemento por columna, con el nombre del encabezado, que contiene el valor de la celda."],
      ["¿Y si un encabezado no es un nombre XML válido?", "Los caracteres que no se permiten en los nombres de elemento se sustituyen por guiones bajos, y a los nombres que empiezan por un dígito se les antepone un guion bajo."],
      ["¿Se escapan los caracteres especiales?", "Sí. Los símbolos &, los signos de menor y mayor y las comillas se escriben como entidades XML para que el documento siempre se pueda analizar."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-xml": {
    name: "Excel a XML",
    title: "Convertir Excel a XML online gratis, sin subir nada",
    h1: ["Convertir Excel", "a XML."],
    description:
      "Convierte una hoja de Excel en XML limpio en tu navegador, sin definir un mapa XML. Las filas pasan a ser elementos con el nombre de tus encabezados.",
    lede: "La exportación XML de Excel necesita un esquema y un mapa XML. Esto se salta las dos cosas: tus encabezados pasan a ser los nombres de los elementos y cada fila pasa a ser un registro.",
    steps: convertSteps("Excel", "XML"),
    points: [
      ["Sin mapa XML", "Olvídate de la pestaña Programador, del archivo de esquema y del paso de asignación."],
      ["Estructura sencilla", "Una disposición plana y predecible de elementos row que es fácil de transformar o importar."],
      ["Varias hojas agrupadas", "Las filas de cada hoja van dentro de un elemento sheet que lleva el nombre de la hoja."],
    ],
    faqs: [
      ["¿Necesito un esquema o un mapa XML?", "No. La estructura se genera a partir de tus datos: un elemento por fila y un elemento hijo por columna, con el nombre del encabezado."],
      ["¿Cómo se representan varias hojas?", "Cada hoja va dentro de un elemento sheet con un atributo name, y sus filas se enumeran dentro."],
      ["¿Cómo se escriben las fechas?", "Como texto en formato año-mes-día, por ejemplo 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "change-csv-delimiter": {
    name: "Cambiar separador CSV",
    title: "Cambiar el separador de un CSV: punto y coma a coma",
    h1: ["Cambiar el delimitador", "de un CSV."],
    description:
      "Cambia el delimitador de un archivo CSV en tu navegador: de punto y coma a coma, de coma a punto y coma, tabulador o barra vertical. Sin subir nada.",
    lede: "Arregla el CSV que se abre en una sola columna. Convierte los archivos separados por punto y coma a comas, o al revés, con las comillas bien resueltas.",
    steps: [
      ["Suelta tu CSV", "El delimitador actual se detecta automáticamente, sea cual sea."],
      ["Elige el nuevo separador", "Elige coma, punto y coma, tabulador o barra vertical para el archivo de salida."],
      ["Descarga el archivo nuevo", "Guarda el CSV con el nuevo delimitador. Los valores que lo contienen se entrecomillan para que las columnas queden intactas."],
    ],
    points: [
      ["Soluciona el problema de la columna única", "Cuando Excel lo muestra todo en la columna A, el delimitador del archivo no coincide con tu configuración regional. Cambiarlo lo resuelve."],
      ["Análisis correcto del CSV", "No es un buscar y reemplazar a ciegas. Los separadores que están dentro de valores entrecomillados no se tocan."],
      ["Cuatro separadores", "Coma, punto y coma, tabulador y barra vertical cubren casi cualquier sistema."],
    ],
    faqs: [
      ["¿Por qué mi CSV se abre en una sola columna en Excel?", "Excel usa el separador de listas de tu configuración regional. En España y en muchos otros países es el punto y coma, así que un archivo separado por comas no se divide en columnas, y en otros lugares ocurre lo contrario. Convertir el archivo al separador que espera tu Excel lo soluciona."],
      ["¿Por qué no usar simplemente buscar y reemplazar?", "Reemplazar todas las comas cambiaría también las que están dentro de valores como direcciones o importes, y estropearía el archivo. Esta herramienta analiza el CSV correctamente y solo cambia los separadores entre columnas."],
      ["¿Qué delimitadores se admiten?", "El delimitador de entrada se detecta automáticamente. Para la salida puedes elegir coma, punto y coma, tabulador o barra vertical."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
