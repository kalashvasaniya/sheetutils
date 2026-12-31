// Limpiar y editar.

import type { ToolCopy } from "../types.ts";
import { FREE, ORIGINAL_SAFE, PRIVATE, VALUES_ONLY, WHICH_SHEET, editSteps } from "./tools.shared.ts";

export const clean = {
  "remove-duplicates-csv": {
    name: "Quitar duplicados CSV",
    title: "Eliminar filas duplicadas de un CSV, gratis online",
    h1: ["Eliminar filas duplicadas", "de un CSV."],
    description:
      "Elimina las filas duplicadas de un archivo CSV en tu navegador. Compara filas enteras o solo las columnas que elijas, ignorando mayúsculas y espacios. Gratis.",
    lede: "Limpia una lista de correo o una exportación en un solo paso. Compara filas enteras o solo una columna, como el correo electrónico, y decide si conservas la primera copia o la última.",
    steps: editSteps("CSV", "Elige qué cuenta como duplicado", "Compara filas enteras o marca solo las columnas que identifican un registro. Si quieres, ignora las mayúsculas y los espacios de más."),
    points: [
      ["Duplicados por columna", "Trata las filas como duplicadas cuando coincide solo el correo, el ID o cualquier conjunto de columnas."],
      ["Comparación tolerante", "Puedes ignorar mayúsculas y minúsculas y los espacios al principio o al final, y así detectar los duplicados que se suelen escapar."],
      ["Se conserva el orden", "Las filas restantes mantienen su orden original. No se ordena ni se mezcla nada."],
    ],
    faqs: [
      ["¿Cómo decide que dos filas son duplicadas?", "Por defecto, dos filas son duplicadas cuando coinciden todas sus celdas. Si seleccionas columnas concretas, solo se comparan esas columnas y se ignora el resto de la fila."],
      ["¿Puedo quitar duplicados basándome en una sola columna, como el correo?", "Sí. Marca solo esa columna. Las filas que comparten el mismo valor en ella se reducen a una sola fila."],
      ["¿Qué copia se conserva, la primera o la última?", "Tú eliges. Conservar la primera mantiene la aparición más antigua y conservar la última mantiene la más reciente, lo que resulta útil cuando las filas posteriores contienen datos actualizados."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-duplicates-excel": {
    name: "Quitar duplicados Excel",
    title: "Quitar duplicados en Excel online, gratis",
    h1: ["Quitar duplicados", "de una hoja de Excel."],
    description:
      "Elimina las filas duplicadas de un archivo de Excel online, sin abrir Excel. Compara filas enteras o las columnas que elijas. En tu navegador, sin subir nada.",
    lede: "Suelta un libro, elige las columnas que definen un duplicado y descarga una copia limpia. Tu archivo original no se modifica nunca.",
    steps: editSteps("libro", "Elige qué cuenta como duplicado", "Compara filas enteras o solo las columnas clave. Si quieres, ignora las mayúsculas y los espacios alrededor."),
    points: [
      ["Tu original queda intacto", "El resultado es un archivo nuevo. No se sobrescribe nada, así que no hay riesgo de perder filas por error."],
      ["Detecta los casi duplicados", "Al recortar espacios e ignorar mayúsculas aparecen los duplicados que solo se diferencian por un espacio o una mayúscula accidental."],
      ["No hace falta Excel", "Funciona en cualquier equipo con navegador, incluidos los que no tienen Office instalado."],
    ],
    faqs: [
      ["¿En qué se diferencia de Quitar duplicados de Excel?", "El comando integrado de Excel edita tu hoja directamente y trata como distintas las celdas que solo difieren en un espacio final. Aquí el archivo original no se toca, puedes recortar los espacios antes de comparar y puedes elegir conservar la última copia en lugar de la primera."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "clean-csv": {
    name: "Limpiar CSV",
    title: "Limpiar un CSV online: quitar espacios y filas vacías",
    h1: ["Limpiar", "un CSV desordenado."],
    description:
      "Limpia un archivo CSV en tu navegador: recorta espacios sobrantes, reduce los espacios dobles y elimina filas y columnas vacías. Gratis y sin subir nada.",
    lede: "Arregla los pequeños problemas que estropean las importaciones y las búsquedas. Quita los espacios sobrantes de cada celda y elimina las filas y columnas vacías que dejan las exportaciones.",
    steps: editSteps("CSV", "Elige qué limpiar", "Recorta los espacios alrededor de los valores, reduce los espacios repetidos y elimina las filas o columnas que estén completamente vacías."),
    points: [
      ["Adiós a los espacios invisibles", "Los espacios al principio y al final son el motivo habitual de que dos valores que parecen iguales no coincidan."],
      ["Sin filas ni columnas vacías", "Las filas y columnas sin datos se eliminan para que la tabla sea un bloque compacto."],
      ["Seguro por defecto", "Solo se cambian los espacios en blanco. Tus valores quedan exactamente como estaban."],
    ],
    faqs: [
      ["¿Qué hace exactamente el recorte?", "Elimina espacios, tabuladores y espacios de no separación del principio y del final de cada celda. El texto del interior de un valor no se toca, salvo que también elijas reducir los espacios repetidos."],
      ["¿Cuándo se considera que una fila está vacía?", "Cuando todas sus celdas están en blanco o solo contienen espacios. Las filas con al menos un valor siempre se conservan."],
      ["¿Cambia mis números o mis fechas?", "No. Los valores se tratan como texto y solo se eliminan espacios en blanco, así que los números, las fechas y los códigos conservan exactamente sus caracteres."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-csv": {
    name: "Quitar filas vacías CSV",
    title: "Eliminar filas vacías de un CSV, gratis online",
    h1: ["Eliminar las filas vacías", "de un CSV."],
    description:
      "Elimina las filas en blanco de un archivo CSV en tu navegador. Se quitan las filas que solo contienen celdas vacías o espacios. Gratis y sin subir nada.",
    lede: "Las líneas en blanco estropean las importaciones y descuadran el recuento de filas. Suelta tu CSV y todas las filas sin datos se eliminan de una vez.",
    steps: editSteps("CSV", "Confirma qué quitar", "Las filas vacías ya vienen seleccionadas. En la misma pasada también puedes quitar las columnas vacías y recortar espacios."),
    points: [
      ["Encuentra filas que solo parecen vacías", "Las filas formadas solo por comas, o por celdas que no contienen más que espacios, también se tratan como vacías."],
      ["Se conserva el orden", "Las filas restantes mantienen su orden original."],
      ["Funciona con archivos grandes", "Cientos de miles de filas se limpian en un momento."],
    ],
    faqs: [
      ["¿Elimina las filas que solo están vacías en parte?", "No. Una fila se elimina solo cuando todas sus celdas están en blanco. Si quieres descartar las filas donde una columna concreta está vacía, usa la herramienta de filtrar con la condición no está vacío."],
      ["¿Se eliminan las filas que solo contienen espacios?", "Sí. Las celdas que no contienen más que espacios o tabuladores cuentan como vacías."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-excel": {
    name: "Quitar filas vacías Excel",
    title: "Eliminar filas vacías en Excel online, gratis",
    h1: ["Eliminar las filas en blanco", "de una hoja de Excel."],
    description:
      "Elimina las filas en blanco de una hoja de Excel online, sin Ir a Especial ni filtros. Funciona en tu navegador, conserva tu archivo original y no sube nada.",
    lede: "Olvídate del truco de Ir a Especial y del riesgo de borrar las celdas equivocadas. Suelta tu libro y descarga una copia sin ninguna fila en blanco.",
    steps: editSteps("libro", "Confirma qué quitar", "Las filas vacías ya vienen seleccionadas. Añade las columnas vacías o el recorte de espacios si quieres una limpieza más a fondo."),
    points: [
      ["Más seguro que Ir a Especial", "Seleccionar las celdas en blanco en Excel puede borrar filas que tienen datos en otras columnas. Aquí solo se eliminan las filas totalmente vacías."],
      ["También columnas en blanco", "Quita las columnas que ocupan un lugar en el encabezado pero no tienen ningún valor."],
      ["El original no se toca", "Recibes un archivo nuevo, así que siempre puedes volver al origen."],
    ],
    faqs: [
      ["¿Por qué no usar simplemente Ir a Especial en Excel?", "Ir a Especial selecciona todas las celdas en blanco, y al eliminar esas filas también se borran las que están vacías en una columna pero rellenas en otras. Esta herramienta elimina una fila solo cuando todas sus celdas están vacías."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-csv": {
    name: "Buscar y reemplazar CSV",
    title: "Buscar y reemplazar en un CSV online, gratis y con regex",
    h1: ["Buscar y reemplazar", "texto en un CSV."],
    description:
      "Busca y reemplaza texto en todo un CSV desde tu navegador. Elige una columna o todas, distingue mayúsculas, celdas completas o usa expresiones regulares.",
    lede: "Unifica una grafía, corrige un prefijo o vacía un valor de relleno en miles de filas. Limita el cambio a una columna para no tocar nada más por accidente.",
    steps: editSteps("CSV", "Indica qué buscar y con qué reemplazarlo", "Escribe el texto que quieres buscar y el texto que lo sustituye. Limítalo a una columna, haz que coincida solo con celdas completas o activa las expresiones regulares."),
    points: [
      ["Una columna o todas", "Restringe el reemplazo a una sola columna para que el mismo texto en otros sitios quede como está."],
      ["Coincidencia de celda completa", "Reemplaza NA solo cuando es el valor entero, no dentro de palabras como NASA."],
      ["Expresiones regulares", "Usa patrones y grupos de captura para los cambios que el texto simple no puede describir."],
    ],
    faqs: [
      ["¿Puedo reemplazar texto en una sola columna?", "Sí. Elige la columna en el menú Buscar en y las demás columnas no cambian, aunque contengan el mismo texto."],
      ["¿Admite expresiones regulares?", "Sí. Activa la opción de expresión regular para usar la sintaxis regex de JavaScript. En el reemplazo puedes referirte a los grupos de captura con $1, $2, etc."],
      ["¿Se modifica la fila de encabezado?", "No. Los reemplazos se aplican solo a las filas de datos, así que los nombres de tus columnas quedan como están. Para renombrar una columna, usa la herramienta de columnas."],
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-excel": {
    name: "Buscar y reemplazar Excel",
    title: "Buscar y reemplazar en archivos Excel online, gratis",
    h1: ["Buscar y reemplazar", "en toda una hoja de Excel."],
    description:
      "Busca y reemplaza valores en una hoja de Excel online. Limítalo a una columna, a celdas completas o usa regex, algo que Excel no tiene. Sin subir nada.",
    lede: "Haz los reemplazos que el cuadro de diálogo de Excel no permite: limitarlos a una sola columna por su nombre o usar una expresión regular para dar otra forma a los valores.",
    steps: editSteps("libro", "Indica qué buscar y con qué reemplazarlo", "Escribe el texto de búsqueda y su reemplazo. Elige una columna, haz que coincida solo con celdas completas o activa las expresiones regulares."),
    points: [
      ["Regex, que Excel no tiene", "Buscar y reemplazar de Excel solo ofrece comodines sencillos. Aquí tienes expresiones regulares completas con grupos de captura."],
      ["Recuento de cambios", "Mira cuántas celdas han cambiado antes de descargar nada."],
      ["El original no se toca", "El resultado es un libro nuevo. No hay nada que deshacer."],
    ],
    faqs: [
      ["¿Puedo usar comodines o expresiones regulares?", "Sí. Activa la opción de expresión regular para usar patrones como ^\\s+ o (\\d{3})-(\\d{4}), y refiérete a los grupos en el reemplazo con $1 y $2."],
      ["¿Busca dentro de las fórmulas?", "No. Trabaja con los valores que muestra cada celda. El archivo de salida contiene valores, no fórmulas."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "filter-csv": {
    name: "Filtrar CSV",
    title: "Filtrar filas de un CSV online gratis, sin subirlo",
    h1: ["Filtrar las filas", "de un CSV."],
    description:
      "Filtra un archivo CSV por una condición y descarga solo las filas que la cumplen: contiene, es igual, mayor que, vacío o regex. En tu navegador, sin subir nada.",
    lede: "Extrae de una exportación grande solo las filas que necesitas: un país, los pedidos por encima de un importe o los registros sin correo electrónico. Las filas que cumplen la condición se guardan en un archivo nuevo.",
    steps: editSteps("CSV", "Define la condición", "Elige una columna, una comparación como contiene o es mayor que, y el valor con el que comparar."),
    points: [
      ["Once tipos de condición", "Coincidencias de texto, comparaciones numéricas, comprobaciones de vacío y expresiones regulares cubren casi cualquier necesidad."],
      ["Busca en todas las columnas", "Elige cualquier columna para conservar las filas donde el valor aparece en algún punto de la fila."],
      ["Un archivo más pequeño", "Filtrar antes suele ser la forma más fácil de dejar un archivo enorme en un tamaño que Excel pueda abrir."],
    ],
    faqs: [
      ["¿Puedo filtrar por números, como importes superiores a 100?", "Sí. Usa es mayor que o es menor que. Los valores se comparan como números y las celdas en blanco quedan fuera."],
      ["¿Cómo conservo solo las filas donde una columna está rellena?", "Elige esa columna y la condición no está vacío. Las filas con un valor en blanco en ella se descartan."],
      ["¿Puedo combinar varias condiciones?", "Cada ejecución aplica una condición. Para combinar varias, filtra el archivo y vuelve a pasar el resultado por la herramienta con la siguiente condición."],
      PRIVATE,
      FREE,
    ],
  },
  "filter-excel": {
    name: "Filtrar Excel",
    title: "Filtrar filas de Excel y exportarlas, gratis online",
    h1: ["Filtrar una hoja de Excel", "y exportar las filas que coinciden."],
    description:
      "Filtra una hoja de Excel por una condición y guarda solo las filas que la cumplen en un archivo nuevo. En tu navegador, sin subir nada ni copiar y pegar.",
    lede: "En Excel, guardar las filas filtradas implica copiar las celdas visibles a un libro nuevo. Aquí defines una condición y descargas directamente las filas que la cumplen.",
    steps: editSteps("libro", "Define la condición", "Elige una columna, una comparación e introduce el valor. Los números se comparan como números."),
    points: [
      ["Las filas filtradas en un archivo real", "La descarga contiene solo las filas que cumplen la condición, sin nada oculto."],
      ["Sin copiar y pegar", "Evita la rutina de copiar solo las celdas visibles y los errores que la acompañan."],
      ["Salida en Excel o CSV", "Guarda el resultado como libro o como CSV."],
    ],
    faqs: [
      ["¿En qué se diferencia del Autofiltro de Excel?", "El Autofiltro solo oculta las filas que no cumplen la condición, así que siguen estando en el archivo. Esta herramienta escribe un archivo nuevo que contiene solo las filas que coinciden."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "sort-csv": {
    name: "Ordenar CSV",
    title: "Ordenar un archivo CSV por columna online, gratis",
    h1: ["Ordenar un CSV", "por cualquier columna."],
    description:
      "Ordena un archivo CSV por una o dos columnas en tu navegador. Los números se ordenan como números, el texto alfabéticamente y el encabezado se queda arriba.",
    lede: "Ordena un archivo por fecha, importe o nombre sin abrir una hoja de cálculo. Los números se ordenan como números, así que el 9 va antes que el 10, y la fila de encabezado se queda en su sitio.",
    steps: editSteps("CSV", "Elige la columna y el sentido", "Elige la columna por la que ordenar, en sentido ascendente o descendente. Añade una segunda columna para resolver los empates."),
    points: [
      ["Números ordenados como números", "Los valores se comparan numéricamente cuando son números, así que el 2 va antes que el 10 y no después."],
      ["Orden en dos niveles", "Ordena por una columna y luego por otra, por ejemplo por país y después por ciudad."],
      ["Las celdas vacías, al final", "Las filas con un valor vacío en la columna de ordenación se colocan al final en los dos sentidos."],
    ],
    faqs: [
      ["¿La fila de encabezado se queda arriba?", "Sí. La primera fila se trata como encabezado y nunca se ordena junto con los datos."],
      ["¿Cómo se ordenan las fechas?", "Las fechas escritas con el año primero, como 2026-03-14, se ordenan correctamente. Las fechas en otros formatos se ordenan como texto, así que conviértelas antes a año-mes-día para obtener un orden cronológico real."],
      ["¿La ordenación es estable?", "Sí. Las filas que son iguales en las columnas de ordenación conservan su orden relativo original."],
      PRIVATE,
      FREE,
    ],
  },
  "sort-excel": {
    name: "Ordenar Excel",
    title: "Ordenar una hoja de Excel por columna online, gratis",
    h1: ["Ordenar una hoja de Excel", "por cualquier columna."],
    description:
      "Ordena una hoja de Excel por una o dos columnas online y descarga el resultado. Las filas se mueven enteras y el encabezado se queda arriba. Sin subir nada.",
    lede: "Ordena un libro sin el riesgo de ordenar una columna y descolocar el resto. Las filas siempre se mueven enteras.",
    steps: editSteps("libro", "Elige la columna y el sentido", "Selecciona la columna de ordenación y si va en sentido ascendente o descendente. Añade una segunda columna si la necesitas."),
    points: [
      ["Las filas quedan intactas", "Cada fila se mueve como una unidad, así que los datos nunca pueden quedar desalineados entre columnas."],
      ["Orden en dos niveles", "Ordena por una columna principal y luego por una segunda para ordenar las filas dentro de cada grupo."],
      ["El original no se toca", "Descargas una copia ordenada. El libro de origen no cambia."],
    ],
    faqs: [
      ["¿Al ordenar se pueden mezclar mis filas?", "No. A diferencia de ordenar una sola columna seleccionada en Excel, aquí siempre se reordenan filas completas, así que los valores de cada fila siguen juntos."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-csv": {
    name: "Quitar columnas CSV",
    title: "Eliminar columnas de un CSV online, gratis",
    h1: ["Eliminar columnas", "de un CSV."],
    description:
      "Elimina, reordena y renombra columnas de un archivo CSV en tu navegador. Desmarca las columnas que no necesitas y descarga el resto. Gratis y sin subir nada.",
    lede: "Quita las columnas que no necesitas antes de compartir o importar un archivo. Desmárcalas y, si quieres, reordena o renombra las que conservas.",
    steps: editSteps("CSV", "Desmarca las columnas que quieres quitar", "Cada columna aparece con una casilla. Desmarca las que quieras descartar y usa las flechas o el cuadro de nombre para reordenar y renombrar."),
    points: [
      ["Quita columnas sensibles", "Elimina datos personales, como números de teléfono, antes de que un archivo salga de tus manos y sin subirlo a ningún sitio."],
      ["Reordena al mismo tiempo", "Sube o baja columnas para ajustarte a la disposición que espera otro sistema."],
      ["Renombra encabezados", "Escribe un nombre nuevo para cualquier columna y ajústalo a una plantilla de importación."],
    ],
    faqs: [
      ["¿Puedo quedarme solo con unas pocas columnas de un archivo ancho?", "Sí. Desmarca todo lo que no necesites. En el archivo nuevo solo se escriben las columnas marcadas."],
      ["¿También puedo renombrar columnas?", "Sí. Escribe un nombre nuevo en el cuadro que hay junto a una columna y el encabezado del archivo de salida lo usará."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-excel": {
    name: "Quitar columnas Excel",
    title: "Eliminar columnas de un Excel online, gratis",
    h1: ["Eliminar columnas", "de una hoja de Excel."],
    description:
      "Elimina, reordena y renombra columnas de una hoja de Excel online. Elige las columnas que quieres conservar y descarga un libro nuevo. Gratis y sin subir nada.",
    lede: "Prepara una copia más ligera de un libro para compartirla. Elige las columnas que conservas, ponlas en el orden que quieras y descarga el resultado.",
    steps: editSteps("libro", "Desmarca las columnas que quieres quitar", "Desmarca las columnas que quieras descartar. Reordena con las flechas y renombra con los cuadros de texto."),
    points: [
      ["Comparte solo lo necesario", "Quita las columnas internas o personales antes de enviar una hoja a otra persona."],
      ["Sin datos ocultos", "A diferencia de ocultar columnas en Excel, las columnas eliminadas desaparecen de verdad del archivo de salida."],
      ["Reordena y renombra", "Coloca y etiqueta las columnas restantes en el mismo paso."],
    ],
    faqs: [
      ["¿Es distinto de ocultar columnas en Excel?", "Sí. Las columnas ocultas siguen dentro del archivo y cualquiera puede volver a mostrarlas. Aquí las columnas que desmarcas no se escriben en el archivo nuevo."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "reorder-csv-columns": {
    name: "Reordenar columnas CSV",
    title: "Reordenar columnas de un CSV online gratis, sin subirlo",
    h1: ["Reordenar las columnas", "de un CSV."],
    description:
      "Cambia el orden de las columnas de un archivo CSV en tu navegador. Sube o baja columnas, renombra encabezados y descarga el archivo con el nuevo orden.",
    lede: "Ajústate al orden de columnas que exige una plantilla de importación. Coloca cada columna en su sitio, renombra los encabezados si hace falta y guarda el archivo reorganizado.",
    steps: editSteps("CSV", "Coloca las columnas en orden", "Usa las flechas de subir y bajar que hay junto a cada columna para fijar el nuevo orden. De paso, renombra o quita columnas."),
    points: [
      ["Se adapta a cualquier plantilla", "Pon las columnas exactamente en el orden que espera un CRM, una tienda o la carga de un banco."],
      ["Renombra sobre la marcha", "Cambia los nombres de los encabezados por los que exige el otro sistema."],
      ["Todas las filas siguen", "Los datos de cada columna se mueven con su encabezado, en todas las filas del archivo."],
    ],
    faqs: [
      ["¿Reordenar cambia los datos?", "No. Solo cambia la posición de las columnas. Cada valor sigue en su fila y bajo su encabezado."],
      ["¿Puedo mover una columna al principio?", "Sí. Pulsa la flecha de subir que hay junto a la columna hasta que llegue al principio de la lista, que es la primera posición del archivo."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "transpose-csv": {
    name: "Transponer CSV",
    title: "Transponer un CSV online: cambiar filas por columnas",
    h1: ["Transponer un CSV:", "cambiar filas por columnas."],
    description:
      "Transpone un archivo CSV en tu navegador y convierte las filas en columnas y las columnas en filas. Gratis, al instante, y tu archivo nunca se sube.",
    lede: "Gira una tabla de lado. La primera fila pasa a ser la primera columna, la segunda fila pasa a ser la segunda columna, y así sucesivamente.",
    steps: editSteps("CSV", "Pulsa transponer", "No hay nada que configurar. La tabla se gira para que las filas y las columnas intercambien su lugar."),
    points: [
      ["Un clic", "Sin opciones que aprender. Suelta el archivo, pulsa el botón y descarga."],
      ["Admite filas desiguales", "Las filas más cortas que la más ancha se rellenan con celdas vacías para que el resultado sea un rectángulo limpio."],
      ["Funciona en los dos sentidos", "Transpón de nuevo el resultado para recuperar la disposición original."],
    ],
    faqs: [
      ["¿Qué hace la transposición?", "Intercambia los dos ejes de una tabla. Un archivo con 3 columnas y 100 filas pasa a tener 100 columnas y 3 filas, con cada fila original convertida en una columna."],
      ["¿Cuándo es útil transponer?", "Cuando los datos llegan con un registro por columna en lugar de por fila, o cuando una herramienta espera los nombres de los campos en el lateral y no en la parte superior."],
      ["¿Hay un límite de columnas?", "CSV no tiene límite de columnas, pero las hojas de Excel terminan en la columna 16.384. Un archivo con más filas de datos que esa cifra no se puede guardar como Excel después de transponerlo, así que guárdalo como CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "transpose-excel": {
    name: "Transponer Excel",
    title: "Transponer una hoja de Excel online: filas a columnas",
    h1: ["Transponer una hoja de Excel:", "pasar filas a columnas."],
    description:
      "Transpone una hoja de Excel online y pasa las filas a columnas sin Pegado especial ni la función TRANSPONER. Gratis, en tu navegador y sin subir nada.",
    lede: "Gira una hoja entera sin seleccionar rangos ni escribir una fórmula matricial. Suelta el libro y descarga la copia transpuesta.",
    steps: editSteps("libro", "Pulsa transponer", "Elige la hoja si hay más de una y transpón. Las filas y las columnas intercambian su lugar."),
    points: [
      ["Sin Pegado especial", "Ahórrate copiar, elegir un destino y marcar la casilla Transponer."],
      ["Valores estáticos", "El resultado son valores sin fórmulas, no una fórmula TRANSPOSE (TRANSPONER) que depende del rango de origen."],
      ["Toda la hoja de una vez", "Todo el rango usado se gira en un solo paso."],
    ],
    faqs: [
      ["¿En qué se diferencia de Pegado especial, Transponer?", "El resultado es el mismo, pero no hay nada que seleccionar ni pegar. Recibes un libro nuevo con los valores girados."],
      ["¿Hay un límite de tamaño?", "Una hoja de Excel tiene como máximo 16.384 columnas, así que una hoja con más filas que esa cifra no se puede transponer a formato Excel. En ese caso, elige la salida en CSV."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "random-sample-csv": {
    name: "Muestra aleatoria",
    title: "Muestra aleatoria de filas de un CSV, gratis online",
    h1: ["Extraer una muestra aleatoria", "de filas de un CSV."],
    description:
      "Extrae una muestra aleatoria de filas de un archivo CSV o Excel en tu navegador. Elige cuántas filas quieres y conserva el encabezado. Gratis y sin subir nada.",
    lede: "Saca 100 o 10.000 filas al azar de un archivo grande para hacer pruebas, una auditoría o un vistazo rápido. Todas las filas tienen la misma probabilidad de salir elegidas.",
    steps: editSteps("CSV", "Indica el tamaño de la muestra", "Escribe cuántas filas quieres. Se eligen al azar y se mantienen en su orden original."),
    points: [
      ["Selección sin sesgo", "Las filas se eligen con una mezcla aleatoria correcta, así que todas tienen la misma probabilidad de entrar."],
      ["Se conserva el orden", "Las filas de la muestra aparecen en el mismo orden que en el archivo de origen."],
      ["Útil para datos de prueba", "Crea un archivo pequeño y realista para probar una importación o compartir un ejemplo sin enviarlo todo."],
    ],
    faqs: [
      ["¿La muestra es aleatoria de verdad?", "Las filas se seleccionan con una mezcla de Fisher-Yates que usa el generador de números aleatorios de tu navegador, lo que da a cada fila la misma probabilidad. Cada ejecución produce una muestra distinta."],
      ["¿Puede salir la misma fila dos veces?", "No. El muestreo se hace sin reemplazo, así que una fila aparece como mucho una vez."],
      ["¿Y si pido más filas de las que tiene el archivo?", "Recibes todas las filas. La muestra nunca puede ser mayor que el archivo."],
      PRIVATE,
      FREE,
    ],
  },
  "shuffle-csv": {
    name: "Mezclar CSV",
    title: "Mezclar filas de un CSV online en orden aleatorio",
    h1: ["Mezclar las filas", "de un CSV."],
    description:
      "Pon en orden aleatorio las filas de un archivo CSV o Excel en tu navegador. El encabezado se queda arriba. Gratis, al instante, y tus datos nunca se suben.",
    lede: "Pon las filas de un archivo en orden aleatorio para un sorteo, un reparto justo en grupos o para preparar datos de entrenamiento. La fila de encabezado se queda arriba.",
    steps: editSteps("CSV", "Pulsa mezclar", "No hay nada que ajustar. Las filas de datos se colocan en orden aleatorio y el encabezado sigue en primer lugar."),
    points: [
      ["Mezcla justa", "Todos los órdenes posibles son igual de probables y no queda ningún patrón del archivo original."],
      ["El encabezado no se mueve", "Solo se mueven las filas de datos. La primera fila sigue siendo el encabezado."],
      ["Repite para obtener otro orden", "Cada mezcla es independiente, así que al repetirla sale una disposición distinta."],
    ],
    faqs: [
      ["¿La mezcla es justa?", "Sí. Usa el algoritmo de Fisher-Yates, que genera todas las ordenaciones posibles con la misma probabilidad."],
      ["¿Se mueve la fila de encabezado?", "No. La primera fila se queda en su sitio y solo se mezclan las filas que hay debajo."],
      ["¿Puedo volver a obtener el mismo orden?", "No. La mezcla no usa semilla, así que cada ejecución es distinta. Guarda el archivo descargado si necesitas reutilizar un orden."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
