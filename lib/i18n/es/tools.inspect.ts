// Comparar e inspeccionar.

import type { ToolCopy } from "../types.ts";
import { FREE, PRIVATE } from "./tools.shared.ts";

export const inspect = {
  "compare-csv-files": {
    name: "Comparar CSV",
    title: "Comparar dos archivos CSV online, gratis",
    h1: ["Comparar dos archivos CSV", "y ver qué ha cambiado."],
    description:
      "Compara dos archivos CSV y mira las filas añadidas, eliminadas y modificadas, con las celdas cambiadas resaltadas. En tu navegador, sin subir tus datos.",
    lede: "Averigua exactamente en qué se diferencian la exportación de la semana pasada y la de hoy. Las filas se emparejan por una columna clave, así que un cambio de orden no aparece como ruido.",
    steps: [
      ["Añade los dos archivos", "Suelta el archivo original a la izquierda y el más reciente a la derecha."],
      ["Elige cómo se emparejan las filas", "Elige una columna clave, como un ID o un correo electrónico, o compara fila a fila en orden."],
      ["Revisa las diferencias", "Las filas añadidas, eliminadas y modificadas aparecen en una lista con las celdas cambiadas marcadas. Descarga el resultado como informe."],
    ],
    points: [
      ["Emparejadas por clave, no por línea", "Las filas se emparejan mediante una columna que tú eliges, así que un archivo reordenado no aparece como totalmente distinto."],
      ["Cambios a nivel de celda", "En las filas modificadas ves el valor antiguo y el nuevo, uno junto al otro, en la celda exacta."],
      ["Informe exportable", "Guarda todas las diferencias en un CSV para compartirlo o conservarlo como registro de auditoría."],
    ],
    faqs: [
      ["¿Cómo empareja las filas de los dos archivos?", "Elige una columna clave que identifique cada registro, como un ID. Las filas con la misma clave se comparan celda a celda. Si no hay una columna así, elige la posición de la fila y los archivos se comparan línea a línea."],
      ["¿Y si las filas están en otro orden?", "Usa una columna clave. Así las filas se emparejan por el valor de su clave estén donde estén, y el orden no importa."],
      ["¿Y si las columnas están en otro orden?", "Las columnas se emparejan por el nombre del encabezado, no por su posición. Una columna que solo existe en uno de los archivos se muestra como valores añadidos o eliminados."],
      PRIVATE,
      FREE,
    ],
  },
  "compare-excel-files": {
    name: "Comparar Excel",
    title: "Comparar dos archivos Excel y ver diferencias, gratis",
    h1: ["Comparar dos archivos Excel", "y encontrar las diferencias."],
    description:
      "Compara dos hojas de Excel y resalta las diferencias: filas añadidas, filas eliminadas y celdas modificadas. Gratis, en tu navegador y sin subir tus libros.",
    lede: "¿Dos versiones del mismo libro y ni idea de qué ha cambiado? Suelta las dos y obtén una lista clara de las filas nuevas, las que faltan y las editadas.",
    steps: [
      ["Añade los dos libros", "Suelta la versión antigua a la izquierda y la nueva a la derecha, y luego elige la hoja de cada una."],
      ["Elige cómo se emparejan las filas", "Empareja por una columna clave, como un número de factura, o compara por la posición de la fila."],
      ["Revisa las diferencias", "Se enumeran todas las filas añadidas, eliminadas y modificadas, con los valores antiguos y nuevos de las celdas editadas."],
    ],
    points: [
      ["Comparación de versiones sin complementos", "Sin el complemento Inquire, sin fórmulas y sin macros. Solo dos archivos y un resultado."],
      ["Elige las hojas", "Compara cualquier hoja del primer libro con cualquier hoja del segundo."],
      ["Informe de diferencias para compartir", "Descarga las diferencias en un archivo que puedes enviar a un compañero."],
    ],
    faqs: [
      ["¿Compara fórmulas o valores?", "Valores. La comparación mira lo que muestra cada celda, así que una fórmula que ahora da un resultado distinto aparece como un valor modificado."],
      ["¿Puedo comparar dos hojas del mismo libro?", "Sí. Añade el mismo libro en los dos lados y selecciona una hoja distinta en cada uno."],
      ["¿El formato cuenta como diferencia?", "No. Los colores, las fuentes y los anchos de columna se ignoran. Solo se compara el contenido de las celdas."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-viewer": {
    name: "Visor de CSV",
    title: "Visor de CSV grandes: abrir archivos CSV enormes online",
    h1: ["Abrir un CSV", "demasiado grande para Excel."],
    description:
      "Abre y recorre archivos CSV con millones de filas que Excel no puede cargar. Un visor online gratuito que funciona en tu navegador, sin subir el archivo.",
    lede: "Excel se detiene en 1.048.576 filas y se vuelve lento mucho antes. Este visor indexa el archivo en tu disco y muestra cualquier fila al instante, incluso en un archivo de varios gigabytes.",
    steps: [
      ["Suelta tu CSV", "Elige el archivo. Se queda en tu equipo y se lee en trozos pequeños."],
      ["Espera al índice", "SheetUtils recorre el archivo una vez para contar las filas. Un gigabyte suele llevar unos segundos."],
      ["Desplázate o salta a cualquier fila", "Recorre toda la tabla o escribe un número de fila para ir directamente a ella."],
    ],
    points: [
      ["Sin límite de filas", "Decenas de millones de filas no son un problema, porque en la memoria solo se cargan las filas que hay en pantalla."],
      ["Salto instantáneo a una fila", "Ve directamente a la fila 5.000.000 sin desplazarte por todo lo anterior."],
      ["También abre otros formatos", "Los archivos Excel, TSV y JSON se pueden previsualizar en la misma cuadrícula."],
    ],
    faqs: [
      ["¿Cómo puede abrir archivos que Excel no puede?", "Excel carga el archivo entero en la memoria y tiene un límite estricto de 1.048.576 filas. Este visor crea un índice ligero de dónde empieza cada fila y después lee solo las pocas filas que se ven en cada momento."],
      ["¿Qué tamaño de CSV puedo abrir?", "Los archivos de varios gigabytes con decenas de millones de filas funcionan en un portátil normal, porque el archivo en sí nunca se guarda en la memoria."],
      ["¿Puedo editar el archivo?", "No, el visor es de solo lectura. Para trabajar con un archivo enorme en Excel, usa la herramienta de dividir y córtalo en partes por debajo del límite de filas."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-viewer": {
    name: "Visor de Excel",
    title: "Visor de Excel online: abrir XLSX sin tener Excel",
    h1: ["Abrir un archivo de Excel", "sin tener Excel."],
    description:
      "Abre archivos .xlsx y .xls online sin Microsoft Excel. Un visor gratuito que funciona en tu navegador, así que tu libro nunca se sube a ningún servidor.",
    lede: "Te han enviado una hoja de cálculo y este equipo no tiene Office. Suelta el archivo para leer todas las hojas, sin instalar nada y sin subir nada.",
    steps: [
      ["Suelta tu libro", "Elige un archivo .xlsx, .xls, .xlsm, .xlsb o .ods. Se abre dentro de tu navegador."],
      ["Elige una hoja", "Cambia entre las hojas del libro desde el menú de hojas."],
      ["Recorre los datos", "Desplázate por las filas o salta a un número de fila."],
    ],
    points: [
      ["Sin licencia de Office", "Lee hojas de cálculo en cualquier dispositivo con navegador, incluidos los Chromebook y los equipos compartidos."],
      ["Privado por diseño", "A diferencia de los visores en la nube, el libro no se envía a los servidores de nadie para mostrarlo."],
      ["Todas las hojas disponibles", "Se puede abrir cualquier hoja del libro, no solo la primera."],
    ],
    faqs: [
      ["¿Puedo abrir un archivo .xlsx sin tener Excel instalado?", "Sí. El visor lee el libro directamente en tu navegador, así que no necesitas Excel, una cuenta de Microsoft ni ningún otro programa."],
      ["¿Qué formatos de Excel puede abrir?", "Abre archivos .xlsx, .xls, .xlsm, .xlsb y OpenDocument .ods, además de CSV, TSV y JSON."],
      ["¿Muestra el formato y los gráficos?", "No. Muestra los valores de cada celda en una cuadrícula sencilla. Los colores, los gráficos y las imágenes no se muestran."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-row-counter": {
    name: "Contador de filas CSV",
    title: "Contar las filas de un CSV online, de cualquier tamaño",
    h1: ["Contar las filas", "de un archivo CSV."],
    description:
      "Cuenta las filas y columnas de archivos CSV, Excel y JSON de cualquier tamaño en tu navegador. Funciona con archivos demasiado grandes para abrirlos. Gratis.",
    lede: "Averigua cuántos registros contiene un archivo sin abrirlo. Los CSV de varios gigabytes se cuentan en segundos y se pueden sumar varios archivos a la vez.",
    steps: [
      ["Suelta tus archivos", "Añade un archivo o muchos. Los CSV se recorren por fragmentos directamente desde tu disco."],
      ["Espera un momento", "Las filas se cuentan a medida que se lee el archivo. Incluso los archivos muy grandes terminan enseguida."],
      ["Lee los totales", "Mira el número de filas y columnas de cada archivo y el total de todos ellos."],
    ],
    points: [
      ["Cuenta registros, no líneas", "Los saltos de línea dentro de celdas entrecomilladas se tratan correctamente, así que el recuento coincide con el número de registros."],
      ["De cualquier tamaño", "Los archivos que superan con creces el límite de 1.048.576 filas de Excel se cuentan sin cargarlos en la memoria."],
      ["Varios archivos a la vez", "Suelta un lote entero para obtener el recuento de cada archivo y un total general."],
    ],
    faqs: [
      ["¿La fila de encabezado entra en el recuento?", "No. El recuento es el número de filas de datos, sin la fila de encabezado."],
      ["¿Por qué el recuento es distinto del número de líneas?", "Una celda puede contener saltos de línea cuando va entre comillas. Contar líneas contaría ese registro más de una vez. Esta herramienta cuenta registros, que es lo que vería una base de datos o Excel."],
      ["¿Cómo sé si mi archivo es demasiado grande para Excel?", "Si el recuento supera las 1.048.575 filas de datos, el archivo no cabe en una sola hoja de Excel. Usa la herramienta de dividir para partirlo o ábrelo con el visor."],
      PRIVATE,
      FREE,
    ],
  },
} satisfies Record<string, ToolCopy>;
