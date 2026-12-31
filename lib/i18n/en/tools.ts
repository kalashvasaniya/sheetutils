// Page copy for every tool, in English. This is the source that other
// languages are translated from. Headlines (h1) always start with a verb.

import type { Pair, ToolsCopy } from "../types.ts";

const PRIVATE: Pair = [
  "Is my file uploaded to a server?",
  "No. SheetUtils has no upload step at all. The file is read by JavaScript running in your own browser tab and the result is created on your device. You can check this yourself: open your browser's network panel while you use the tool and you will see that no request ever carries your data.",
];
const FREE: Pair = [
  "Is it really free?",
  "Yes. Every tool is free with no account, no file limit, no daily quota and no watermark.",
];
const VALUES_ONLY: Pair = [
  "Are formulas and formatting kept?",
  "The tool works with cell values. Formula results are kept as the values you see in Excel, but the formulas themselves, cell colours, charts and pivot tables are not carried over to the output file.",
];
const TSV_VS_CSV: Pair = [
  "What is the difference between TSV and CSV?",
  "Both are plain-text tables with one row per line. CSV separates columns with commas and TSV separates them with tab characters. TSV is common in exports from databases and scientific tools because tabs rarely appear inside the data itself.",
];
const WHICH_SHEET: Pair = [
  "Which sheet is used?",
  "The first sheet is selected by default. If the workbook has more than one sheet, choose the one you want from the sheet menu that appears after you add the file.",
];
const ORIGINAL_SAFE: Pair = [
  "Is my original file changed?",
  "No. The tool reads your file and creates a new one for you to download. The original on your disk is never modified.",
];

const convertSteps = (from: string, to: string): Pair[] => [
  [`Drop your ${from} file`, `Choose one ${from} file or a whole batch. They open instantly because nothing is sent over the network.`],
  ["Check the preview", "SheetUtils reads the rows and columns and shows the first rows so you can confirm the data was understood correctly."],
  [`Download the ${to} file`, `Save the converted ${to} file. With several files you get every result in one ZIP.`],
];

const editSteps = (file: string, optionTitle: string, optionBody: string): Pair[] => [
  [`Drop your ${file}`, "The file opens in your browser and its columns are listed. Nothing is uploaded."],
  [optionTitle, optionBody],
  ["Download the result", "Check the preview and save the new file as CSV or Excel. Your original file is left untouched."],
];

export const tools: ToolsCopy = {
  // ------------------------------------------------------------- combine
  "merge-csv-files": {
    name: "Merge CSV",
    title: "Merge CSV Files Online - Free, No Upload",
    h1: ["Merge CSV files", "into one."],
    description:
      "Combine multiple CSV files into a single file in your browser. Columns are matched by header name, the header is written once, and nothing is uploaded.",
    lede: "Drop in ten monthly exports and get one clean CSV back. Columns are lined up by header name, so files with extra or reordered columns still merge correctly.",
    steps: [
      ["Add your CSV files", "Drop as many files as you need. Each one is read on your device and listed with its row count."],
      ["Choose how to combine", "Match columns by header name, or simply stack the rows. Optionally add a column recording which file each row came from."],
      ["Download the merged file", "Save the result as one CSV, or as an Excel workbook if that is where it is headed next."],
    ],
    points: [
      ["Headers written once", "The header row appears a single time at the top, not repeated in the middle of your data for every file."],
      ["Columns matched by name", "Files with different column orders, or a column that only some files have, are aligned instead of shifted."],
      ["Source file column", "Turn on the source column to keep track of which original file each row belongs to."],
    ],
    faqs: [
      ["What happens if my CSV files have different columns?", "With column matching on, the merged file contains every column that appears in any input file. Rows from a file that lacks a column get an empty cell there. Matching ignores upper and lower case and stray spaces around header names."],
      ["Will the header row be repeated for every file?", "No. The first row of each file is treated as its header, and the merged file gets one header row at the top."],
      ["Can I merge CSV files into one Excel file?", "Yes. Pick Excel as the output format and the merged rows are saved as a single .xlsx sheet. You can also mix CSV and Excel files as inputs."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-files": {
    name: "Merge Excel",
    title: "Merge Excel Files Into One - Free, No Upload",
    h1: ["Merge Excel files", "into one sheet."],
    description:
      "Combine multiple Excel workbooks into one sheet, right in your browser. Works with .xlsx and .xls, matches columns by header, and never uploads your data.",
    lede: "Stop copying and pasting between workbooks. Add your .xlsx or .xls files and SheetUtils stacks every sheet into one, lining up columns by their headers.",
    steps: [
      ["Add your workbooks", "Drop your Excel files. Each workbook is opened locally and its sheets and row counts are listed."],
      ["Choose how to combine", "Stack every sheet from every workbook, or only the first sheet of each. Match columns by header name so nothing shifts."],
      ["Download one workbook", "Save a single .xlsx with all rows in one sheet, or export CSV instead."],
    ],
    points: [
      ["Every sheet, every workbook", "Combine all sheets across all files in one pass, without opening Excel or writing a macro."],
      ["Numbers stay numbers", "Numeric cells remain numeric, while IDs with leading zeros and long account numbers are kept as text."],
      ["Works with old formats", "Reads .xlsx, .xls, .xlsm, .xlsb and .ods, and you can mix CSV files in too."],
    ],
    faqs: [
      ["Does it merge all the sheets in each workbook?", "By default yes: every sheet in every workbook is stacked into one sheet. Turn off the all-sheets option to use only the first sheet of each file."],
      VALUES_ONLY,
      ["Can I combine Excel and CSV files together?", "Yes. Inputs can be any mix of Excel, CSV and TSV files. They are all read as tables and merged the same way."],
      PRIVATE,
      FREE,
    ],
  },
  "merge-excel-sheets": {
    name: "Merge Excel sheets",
    title: "Merge Excel Sheets Into One Sheet - Free",
    h1: ["Combine Excel sheets", "into one sheet."],
    description:
      "Combine all the sheets in an Excel workbook into a single sheet, in your browser. Columns are matched by header. Free, with no upload and no macro to write.",
    lede: "A workbook with a tab for every month, region or team becomes one long table. Drop it in and every sheet is stacked into a single sheet, with columns lined up by name.",
    steps: [
      ["Drop your workbook", "Add the Excel file that holds the sheets. All its tabs are detected and counted."],
      ["Choose how to combine", "Keep the all-sheets option on, match columns by header, and optionally add a column that records the sheet each row came from."],
      ["Download one sheet", "Save a workbook with every row in one sheet, or export it as CSV."],
    ],
    points: [
      ["No VBA, no Power Query", "The usual answers involve a macro or a query. Here it is one drop and one click."],
      ["Remembers the source tab", "The source column stores the file and sheet name, so you can still tell January from February."],
      ["Handles uneven tabs", "Sheets with extra or missing columns are aligned by header instead of producing shifted data."],
    ],
    faqs: [
      ["Can I combine sheets from several workbooks at once?", "Yes. Add more than one workbook and every sheet from all of them is combined into the same single sheet."],
      ["What if the sheets have different columns?", "The result contains every column found in any sheet. Rows from a sheet that lacks a column are left blank in that column."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "csv-files-to-excel-sheets": {
    name: "CSVs to Excel sheets",
    title: "Combine CSV Files Into One Excel Workbook",
    h1: ["Combine CSV files", "into one Excel workbook."],
    description:
      "Put multiple CSV files into a single Excel workbook, each on its own sheet. Runs in your browser, keeps leading zeros, and never uploads your files.",
    lede: "Turn a folder of CSV exports into one tidy .xlsx file with a separate tab for each. Sheet names come from the file names.",
    steps: [
      ["Add your CSV files", "Drop all the CSV files that belong together. Each is read locally."],
      ["Keep each file on its own sheet", "The separate-sheets option is on by default. Turn it off if you would rather stack everything into one sheet."],
      ["Download the workbook", "Save a single .xlsx file containing one sheet per CSV."],
    ],
    points: [
      ["One tab per file", "Each CSV becomes a sheet named after its file, so the workbook is easy to navigate."],
      ["Leading zeros preserved", "Codes such as 00123 are stored as text and long IDs are not turned into scientific notation."],
      ["Any delimiter", "Comma, semicolon, tab and pipe separated files are detected automatically."],
    ],
    faqs: [
      ["How are the sheets named?", "Each sheet takes the name of its CSV file without the extension, shortened to Excel's limit of 31 characters. Duplicate names get a number added."],
      ["Can the files have different columns?", "Yes. Because each file goes on its own sheet, the files do not need to share any structure."],
      ["Is there a limit on rows per sheet?", "An Excel sheet holds at most 1,048,576 rows. A CSV with more rows than that needs to be split first."],
      PRIVATE,
      FREE,
    ],
  },
  "split-csv": {
    name: "Split CSV",
    title: "Split CSV File Online - Free, Any Size",
    h1: ["Split a large CSV", "into smaller files."],
    description:
      "Split a big CSV into smaller files by row count or number of parts. Handles multi-gigabyte files in your browser, keeps the header, and uploads nothing.",
    lede: "When a CSV is too large for Excel or for an import form, cut it into pieces. Set the rows per file, keep the header on each part, and download the lot.",
    steps: [
      ["Drop your CSV", "Pick the file you want to split. It is read straight from your disk in small chunks, so even very large files open."],
      ["Set the size of each part", "Choose a number of rows per file, or a number of equal files. Keep the header row on every part if you need it."],
      ["Download the parts", "Save each part individually or grab all of them in a single ZIP."],
    ],
    points: [
      ["Built for huge files", "The file is never loaded into memory in one piece, so multi-gigabyte CSVs can be split on an ordinary laptop."],
      ["Header on every part", "Each output file can start with the original header row, ready to import on its own."],
      ["Rows are never cut in half", "Quoted cells that contain line breaks are recognised, so a record always stays whole."],
    ],
    faqs: [
      ["How do I split a CSV that is too big for Excel?", "Excel can show at most 1,048,576 rows per sheet. Set the rows per file to 1,000,000 and each part will open in Excel with room for its header."],
      ["Does each split file keep the header row?", "Yes, when the keep-header option is on, which is the default. Every part begins with the header from the original file."],
      ["How large a CSV can it split?", "Files of several gigabytes work. The splitter scans the file in chunks and cuts it at row boundaries without loading it all, so memory use stays low."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel": {
    name: "Split Excel",
    title: "Split Excel File Into Multiple Files - Free",
    h1: ["Split an Excel sheet", "into multiple files."],
    description:
      "Split an Excel sheet into several smaller workbooks by row count, in your browser. Keep the header row on each file. Free, with no upload and no sign-up.",
    lede: "Turn one long worksheet into several smaller workbooks. Choose how many rows go in each file and every part keeps the header row.",
    steps: [
      ["Drop your workbook", "Add an .xlsx or .xls file and pick the sheet you want to split."],
      ["Set the size of each part", "Enter the rows per file, or how many files you want."],
      ["Download the parts", "Each part is saved as its own workbook. Download them one by one or together as a ZIP."],
    ],
    points: [
      ["Pick the sheet", "Workbooks with several sheets let you choose which one to split."],
      ["Excel or CSV output", "Parts are written as .xlsx by default, or as CSV if you are feeding another system."],
      ["Header on every part", "Each file starts with the original header row so it makes sense on its own."],
    ],
    faqs: [
      WHICH_SHEET,
      ["Can I split an Excel file into equal parts?", "Yes. Switch from rows per file to number of files and the rows are divided as evenly as possible."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-sheets": {
    name: "Split Excel sheets",
    title: "Split Excel Sheets Into Separate Files - Free",
    h1: ["Split Excel sheets", "into separate files."],
    description:
      "Save every sheet of an Excel workbook as its own file, in your browser. Export each tab as a separate .xlsx or CSV. Free, with no upload and no macro.",
    lede: "One workbook, many tabs, and you need each as its own file. Drop it in and every sheet is saved separately, named after its tab.",
    steps: [
      ["Drop your workbook", "Add the Excel file. All of its sheets are detected."],
      ["Choose one file per sheet", "This mode is selected for you. Pick whether each sheet should be saved as Excel or CSV."],
      ["Download the files", "Get one file per sheet, individually or bundled in a ZIP."],
    ],
    points: [
      ["Named after the tabs", "Each output file carries the workbook name and the sheet name, so nothing has to be renamed by hand."],
      ["Excel or CSV", "Keep the sheets as .xlsx workbooks or turn each one into a CSV for import elsewhere."],
      ["No macro required", "The classic solution is a VBA script. This does the same job without enabling macros."],
    ],
    faqs: [
      ["How are the files named?", "Each file is named after the original workbook followed by the sheet name, for example budget-January.xlsx."],
      ["Can I export every sheet as CSV?", "Yes. Choose CSV as the output format and each sheet becomes its own UTF-8 CSV file."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "split-csv-by-column": {
    name: "Split CSV by column",
    title: "Split CSV by Column Value - Free Online Tool",
    h1: ["Split a CSV", "by the values in a column."],
    description:
      "Split a CSV into separate files based on a column's values: one file per country, customer or category. Runs in your browser with no upload.",
    lede: "Get one file for each region, client or status. Choose a column and every distinct value in it becomes its own CSV, complete with the header row.",
    steps: [
      ["Drop your CSV", "The file is opened on your device and its columns are listed."],
      ["Pick the column to split on", "Choose the column whose values define the groups, such as country or department."],
      ["Download one file per value", "Each group is saved as its own file named after the value. Download them together as a ZIP."],
    ],
    points: [
      ["One file per value", "Rows that share the same value in the chosen column end up together in the same file."],
      ["Files named for you", "Each file is named after the value it contains, so you can see at a glance which is which."],
      ["Header kept everywhere", "Every output file starts with the original header row."],
    ],
    faqs: [
      ["What happens to rows where the column is empty?", "They are grouped together in one file of their own, so no rows are lost."],
      ["How many files can it create?", "Up to 2,000. If the column has more distinct values than that, it is probably an ID column rather than a category, and the tool asks you to pick another."],
      ["Are values matched exactly?", "Yes. Values are compared as they are written, so Paris and paris are treated as two groups. Run the file through the clean or find and replace tool first if you need to standardise them."],
      PRIVATE,
      FREE,
    ],
  },
  "split-excel-by-column": {
    name: "Split Excel by column",
    title: "Split Excel Into Files by Column Value - Free",
    h1: ["Split an Excel sheet", "by the values in a column."],
    description:
      "Split an Excel sheet into multiple files based on a column's values, one workbook per group. Free, in your browser, with no upload and no VBA.",
    lede: "Send each manager only their own rows. Pick a column and the sheet is divided into one workbook per distinct value.",
    steps: [
      ["Drop your workbook", "Add an .xlsx or .xls file and choose the sheet to work on."],
      ["Pick the column to split on", "Select the column that defines the groups, such as region, owner or month."],
      ["Download one file per value", "Each group becomes its own workbook, named after the value. Download them as a ZIP."],
    ],
    points: [
      ["Replaces a VBA macro", "This is the task people usually solve with a script. Here it takes a few seconds and no code."],
      ["Excel or CSV output", "Save each group as an .xlsx workbook or as a CSV file."],
      ["Header on every file", "Each output starts with the header row from the original sheet."],
    ],
    faqs: [
      WHICH_SHEET,
      ["How many files can it create?", "Up to 2,000, one for each distinct value in the column you choose."],
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "join-csv-files": {
    name: "Join CSV",
    title: "Join Two CSV Files on a Column - Free Online",
    h1: ["Join two CSV files", "on a common column."],
    description:
      "Join two CSV files on a shared key column, like a VLOOKUP or SQL join, in your browser. Add columns from one file to the other. Free, with no upload.",
    lede: "Bring the customer name into the orders file, or prices into a product list. Choose the key column in each file and the matching columns are added to every row.",
    steps: [
      ["Add both files", "Drop the main file on the left and the file to look values up in on the right."],
      ["Choose the key columns", "Pick the column in each file that holds the shared value, such as an ID, SKU or email."],
      ["Download the joined file", "Each row of the main file gains the matching columns from the lookup file. Save it as CSV or Excel."],
    ],
    points: [
      ["VLOOKUP without the formula", "No ranges, no column index numbers and no #N/A errors to chase."],
      ["Keys can have different names", "The key column does not need the same header in both files. You pick each one."],
      ["See what did not match", "The result reports how many rows found a match and how many did not."],
    ],
    faqs: [
      ["Is this a left join or an inner join?", "By default it is a left join: every row of the main file is kept, and the added columns are blank where no match exists. Tick the matched-only option to drop rows without a match, which gives an inner join."],
      ["What if a key appears more than once in the lookup file?", "The first matching row is used, which is the same behaviour as VLOOKUP."],
      ["Do the key columns need the same name?", "No. You select the key column in each file separately, so customer_id in one file can be matched with id in the other."],
      PRIVATE,
      FREE,
    ],
  },
  "join-excel-files": {
    name: "Join Excel (VLOOKUP)",
    title: "VLOOKUP Between Two Excel Files Online - Free",
    h1: ["Join two Excel files", "without a VLOOKUP formula."],
    description:
      "Look up values between two Excel files and add the matching columns, without writing VLOOKUP or XLOOKUP. Runs in your browser with no upload.",
    lede: "Skip the formula, the absolute references and the #N/A errors. Drop two workbooks, choose the column they share, and the matching data is merged into one sheet.",
    steps: [
      ["Add both workbooks", "Drop the main workbook on the left and the lookup workbook on the right, then choose the sheet in each."],
      ["Choose the key columns", "Select the column in each sheet that contains the shared value."],
      ["Download the joined sheet", "The main sheet is saved with the lookup columns added to every matching row."],
    ],
    points: [
      ["All columns at once", "A VLOOKUP returns one column per formula. This brings across every column from the lookup sheet in one step."],
      ["No broken references", "The result is plain values, so nothing breaks when the other workbook is moved or closed."],
      ["Forgiving matches", "Optionally ignore upper and lower case, and surrounding spaces are always ignored."],
    ],
    faqs: [
      ["How is this different from VLOOKUP?", "It gives the same result as looking up every column with VLOOKUP and then pasting as values. You do not write a formula, the key column can be anywhere in the sheet, and the output does not depend on the other workbook staying open."],
      ["What happens to rows with no match?", "They are kept with the added columns left blank, unless you tick the option to keep only rows that have a match."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  // --------------------------------------------------------------- clean
  "remove-duplicates-csv": {
    name: "Dedupe CSV",
    title: "Remove Duplicate Rows From CSV - Free Online",
    h1: ["Remove duplicate rows", "from a CSV."],
    description:
      "Delete duplicate rows from a CSV file in your browser. Compare whole rows or just the columns you choose, ignore case and spaces. Free and nothing is uploaded.",
    lede: "Clean a mailing list or an export in one step. Compare entire rows or only a column such as email, and decide whether to keep the first or the last copy.",
    steps: editSteps("CSV", "Choose what counts as a duplicate", "Compare whole rows, or tick only the columns that identify a record. Ignore capital letters and extra spaces if you like."),
    points: [
      ["Dedupe by column", "Treat rows as duplicates when just the email, ID or any set of columns matches."],
      ["Forgiving comparison", "Optionally ignore upper and lower case and leading or trailing spaces, which catches the duplicates people miss."],
      ["Order preserved", "The remaining rows stay in their original order. Nothing is sorted or shuffled."],
    ],
    faqs: [
      ["How does it decide that two rows are duplicates?", "By default two rows are duplicates when every cell matches. If you select specific columns, only those columns are compared and the rest of the row is ignored."],
      ["Can I remove duplicates based on one column, like email?", "Yes. Tick just that column. Rows sharing the same value in it are reduced to a single row."],
      ["Which copy is kept, the first or the last?", "You choose. Keep first retains the earliest occurrence, and keep last retains the most recent one, which is useful when later rows hold updated data."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-duplicates-excel": {
    name: "Dedupe Excel",
    title: "Remove Duplicates From Excel Online - Free",
    h1: ["Remove duplicates", "from an Excel sheet."],
    description:
      "Remove duplicate rows from an Excel file online without opening Excel. Match on whole rows or selected columns. Runs in your browser, with no upload.",
    lede: "Drop in a workbook, choose the columns that define a duplicate, and download a clean copy. Your original file is never modified.",
    steps: editSteps("workbook", "Choose what counts as a duplicate", "Compare whole rows or just the key columns. Optionally ignore case and surrounding spaces."),
    points: [
      ["Your original stays intact", "The result is a new file. Nothing is overwritten, so there is no risk of losing rows by mistake."],
      ["Catches near-duplicates", "Trimming spaces and ignoring case finds duplicates that differ only by an accidental space or capital letter."],
      ["No Excel needed", "Works on any computer with a browser, including ones without Office installed."],
    ],
    faqs: [
      ["How is this different from Remove Duplicates in Excel?", "Excel's built-in command edits your sheet in place and treats cells that differ by a trailing space as different. Here the original file is untouched, you can trim spaces before comparing, and you can choose to keep the last copy instead of the first."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "clean-csv": {
    name: "Clean CSV",
    title: "Clean CSV File Online - Trim Spaces, Remove Blanks",
    h1: ["Clean up", "a messy CSV."],
    description:
      "Clean a CSV file in your browser: trim extra spaces, collapse double spaces, and remove empty rows and columns. Free, private, and nothing is uploaded.",
    lede: "Fix the small problems that break imports and lookups. Strip stray spaces from every cell and drop the blank rows and columns that exports leave behind.",
    steps: editSteps("CSV", "Choose what to clean", "Trim spaces around values, collapse repeated spaces, and remove rows or columns that are completely empty."),
    points: [
      ["Invisible spaces removed", "Leading and trailing spaces are the usual reason two values that look the same fail to match."],
      ["Blank rows and columns gone", "Rows and columns with no data are removed so the table is one solid block."],
      ["Safe by default", "Only whitespace is changed. Your actual values are left exactly as they were."],
    ],
    faqs: [
      ["What exactly does trimming do?", "It removes spaces, tabs and non-breaking spaces from the start and end of each cell. Text in the middle of a value is not touched unless you also choose to collapse repeated spaces."],
      ["When is a row considered empty?", "When every cell in it is blank or contains only spaces. Rows with at least one value are always kept."],
      ["Will it change my numbers or dates?", "No. Values are treated as text and only whitespace is removed, so numbers, dates and codes keep their exact characters."],
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-csv": {
    name: "Remove empty rows (CSV)",
    title: "Remove Empty Rows From CSV - Free Online Tool",
    h1: ["Remove empty rows", "from a CSV."],
    description:
      "Delete blank rows from a CSV file in your browser. Rows that contain only empty cells or spaces are removed. Free, instant, and nothing is uploaded.",
    lede: "Blank lines break imports and throw off row counts. Drop your CSV and every row with no data is removed in one go.",
    steps: editSteps("CSV", "Confirm what to remove", "Empty rows are selected for you. You can also remove empty columns and trim spaces in the same pass."),
    points: [
      ["Finds rows that only look empty", "Rows made of commas alone, or of cells holding nothing but spaces, are treated as empty too."],
      ["Order preserved", "The remaining rows keep their original order."],
      ["Works on large files", "Hundreds of thousands of rows are cleaned in a moment."],
    ],
    faqs: [
      ["Does it remove rows that are only partly empty?", "No. A row is removed only when all of its cells are blank. If you want to drop rows where one particular column is empty, use the filter tool with the is not empty condition."],
      ["Are rows containing only spaces removed?", "Yes. Cells that contain nothing but spaces or tabs count as blank."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-empty-rows-excel": {
    name: "Remove empty rows (Excel)",
    title: "Remove Blank Rows in Excel Online - Free",
    h1: ["Remove blank rows", "from an Excel sheet."],
    description:
      "Delete blank rows from an Excel sheet online, without Go To Special or filters. Runs in your browser, keeps your original file, and uploads nothing.",
    lede: "Skip the Go To Special trick and the risk of deleting the wrong cells. Drop your workbook and download a copy with every blank row removed.",
    steps: editSteps("workbook", "Confirm what to remove", "Empty rows are selected for you. Add empty columns or space trimming if you want a deeper clean."),
    points: [
      ["Safer than Go To Special", "Selecting blanks in Excel can delete rows that have data in other columns. Here only fully empty rows are removed."],
      ["Blank columns too", "Remove columns that have a header position but no values at all."],
      ["Original untouched", "You get a new file, so you can always go back to the source."],
    ],
    faqs: [
      ["Why not just use Go To Special in Excel?", "Go To Special selects every blank cell, and deleting those rows also removes rows that are blank in one column but filled in others. This tool removes a row only when every cell in it is empty."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-csv": {
    name: "Find & replace (CSV)",
    title: "Find and Replace in CSV Online - Free, With Regex",
    h1: ["Find and replace", "text in a CSV."],
    description:
      "Find and replace text across a CSV file in your browser. Target one column or all of them, match case or whole cells, or use regular expressions. No upload.",
    lede: "Standardise a spelling, fix a prefix or blank out a placeholder across thousands of rows. Limit the change to one column so nothing else is touched by accident.",
    steps: editSteps("CSV", "Enter what to find and replace", "Type the text to find and what to replace it with. Narrow it to one column, match whole cells only, or switch on regular expressions."),
    points: [
      ["One column or all", "Restrict the replacement to a single column so the same text elsewhere is left alone."],
      ["Whole-cell matching", "Replace NA only where it is the entire value, not inside words such as NASA."],
      ["Regular expressions", "Use patterns and capture groups for changes that plain text cannot describe."],
    ],
    faqs: [
      ["Can I replace text in only one column?", "Yes. Choose the column from the search-in menu and other columns are not changed, even if they contain the same text."],
      ["Does it support regular expressions?", "Yes. Turn on the regular expression option to use JavaScript regex syntax. In the replacement you can refer to capture groups with $1, $2 and so on."],
      ["Is the header row changed?", "No. Replacements apply to data rows only, so your column names stay as they are. To rename a column, use the columns tool."],
      PRIVATE,
      FREE,
    ],
  },
  "find-and-replace-excel": {
    name: "Find & replace (Excel)",
    title: "Find and Replace in Excel Files Online - Free",
    h1: ["Find and replace", "across an Excel sheet."],
    description:
      "Find and replace values in an Excel sheet online. Limit it to one column, match whole cells, or use regex, which Excel itself lacks. No upload needed.",
    lede: "Do the replacements Excel's own dialog cannot: restrict them to a single column by name, or use a regular expression to reshape values.",
    steps: editSteps("workbook", "Enter what to find and replace", "Type the search text and its replacement. Pick a column, match whole cells only, or enable regular expressions."),
    points: [
      ["Regex, which Excel lacks", "Excel's Find and Replace has only simple wildcards. Here you get full regular expressions with capture groups."],
      ["Count of changes", "See how many cells were changed before you download anything."],
      ["Original untouched", "The result is a new workbook. There is nothing to undo."],
    ],
    faqs: [
      ["Can I use wildcards or regular expressions?", "Yes. Enable the regular expression option to use patterns such as ^\\s+ or (\\d{3})-(\\d{4}), and refer to groups in the replacement with $1 and $2."],
      ["Does it search inside formulas?", "No. It works on the values each cell displays. The output file contains values, not formulas."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "filter-csv": {
    name: "Filter CSV",
    title: "Filter CSV Rows Online - Free, No Upload",
    h1: ["Filter the rows", "of a CSV."],
    description:
      "Filter a CSV file by a condition and download only the matching rows. Contains, equals, greater than, empty, or regex. Runs in your browser with no upload.",
    lede: "Extract just the rows you need from a big export: one country, orders above an amount, or records with a missing email. The matching rows are saved as a new file.",
    steps: editSteps("CSV", "Set the condition", "Choose a column, a comparison such as contains or is greater than, and the value to test against."),
    points: [
      ["Eleven kinds of condition", "Text matches, numeric comparisons, empty checks and regular expressions cover most needs."],
      ["Search every column", "Choose any column to keep rows where the value appears anywhere in the row."],
      ["A smaller file to work with", "Filtering first is often the easiest way to make a huge file small enough for Excel."],
    ],
    faqs: [
      ["Can I filter on numbers, such as amounts over 100?", "Yes. Use is greater than or is less than. The values are compared as numbers, and cells that are blank are left out."],
      ["How do I keep only rows where a column is filled in?", "Choose that column and the condition is not empty. Rows with a blank value there are dropped."],
      ["Can I combine several conditions?", "Each run applies one condition. To combine conditions, filter the file, then run the result through the tool again with the next condition."],
      PRIVATE,
      FREE,
    ],
  },
  "filter-excel": {
    name: "Filter Excel",
    title: "Filter Excel Rows and Export Them - Free Online",
    h1: ["Filter an Excel sheet", "and export the matching rows."],
    description:
      "Filter an Excel sheet by a condition and save only the matching rows as a new file. Free, in your browser, with no upload and no copy-pasting.",
    lede: "In Excel, saving filtered rows means copying visible cells into a new workbook. Here you set a condition and download the matching rows directly.",
    steps: editSteps("workbook", "Set the condition", "Pick a column, choose a comparison and enter the value. Numbers are compared as numbers."),
    points: [
      ["Filtered rows as a real file", "The download contains only the rows that matched, with nothing hidden."],
      ["No copy and paste", "Avoid the visible-cells-only routine and the mistakes that come with it."],
      ["Excel or CSV output", "Save the result as a workbook or as CSV."],
    ],
    faqs: [
      ["How is this different from Excel's AutoFilter?", "AutoFilter only hides the rows that do not match, so they are still in the file. This tool writes a new file that contains just the matching rows."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "sort-csv": {
    name: "Sort CSV",
    title: "Sort CSV File by Column Online - Free",
    h1: ["Sort a CSV", "by any column."],
    description:
      "Sort a CSV file by one or two columns in your browser. Numbers sort numerically, text alphabetically, and the header stays on top. Free, with no upload.",
    lede: "Order a file by date, amount or name without opening a spreadsheet. Numbers are sorted as numbers, so 9 comes before 10, and the header row stays where it belongs.",
    steps: editSteps("CSV", "Choose the column and direction", "Pick the column to sort by, ascending or descending. Add a second column to break ties."),
    points: [
      ["Numbers sorted as numbers", "Values are compared numerically when they are numbers, so 2 comes before 10 rather than after it."],
      ["Two-level sort", "Sort by one column and then by another, for example by country and then by city."],
      ["Blank cells last", "Rows with an empty value in the sort column are placed at the end in both directions."],
    ],
    faqs: [
      ["Does the header row stay at the top?", "Yes. The first row is treated as the header and is never sorted with the data."],
      ["How are dates sorted?", "Dates written year first, such as 2026-03-14, sort correctly in order. Dates in other layouts are sorted as text, so convert them to year-month-day first for a true chronological order."],
      ["Is the sort stable?", "Yes. Rows that are equal in the sort columns keep their original relative order."],
      PRIVATE,
      FREE,
    ],
  },
  "sort-excel": {
    name: "Sort Excel",
    title: "Sort Excel Sheet by Column Online - Free",
    h1: ["Sort an Excel sheet", "by any column."],
    description:
      "Sort an Excel sheet by one or two columns online and download the result. Whole rows stay together and the header stays on top. Free, with no upload.",
    lede: "Sort a workbook without the risk of sorting one column and scrambling the rest. Whole rows always move together.",
    steps: editSteps("workbook", "Choose the column and direction", "Select the sort column and whether it runs ascending or descending. Add a second column if you need one."),
    points: [
      ["Rows stay intact", "Every row moves as a unit, so data can never become misaligned between columns."],
      ["Two-level sort", "Sort by a main column and then by a second one to order rows within each group."],
      ["Original untouched", "You download a sorted copy. The source workbook is not changed."],
    ],
    faqs: [
      ["Can sorting mix up my rows?", "No. Unlike sorting a single selected column in Excel, this always reorders complete rows, so each row's values stay together."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-csv": {
    name: "Remove CSV columns",
    title: "Remove Columns From CSV Online - Free",
    h1: ["Remove columns", "from a CSV."],
    description:
      "Delete, reorder and rename columns in a CSV file in your browser. Untick the columns you do not need and download the rest. Free, with no upload.",
    lede: "Strip out the columns you do not need before sharing or importing a file. Untick them, and optionally reorder or rename the ones you keep.",
    steps: editSteps("CSV", "Untick the columns to remove", "Every column is listed with a checkbox. Untick the ones to drop, and use the arrows or the name box to reorder and rename."),
    points: [
      ["Remove sensitive columns", "Drop personal data such as phone numbers before a file leaves your hands, without uploading it anywhere."],
      ["Reorder at the same time", "Move columns up or down to match the layout another system expects."],
      ["Rename headers", "Type a new name for any column to match an import template."],
    ],
    faqs: [
      ["Can I keep only a few columns from a wide file?", "Yes. Untick everything you do not need. Only the ticked columns are written to the new file."],
      ["Can I rename columns as well?", "Yes. Type a new name in the box next to a column and the header in the output file uses it."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "remove-columns-excel": {
    name: "Remove Excel columns",
    title: "Remove Columns From Excel Online - Free",
    h1: ["Remove columns", "from an Excel sheet."],
    description:
      "Delete, reorder and rename columns in an Excel sheet online. Choose the columns to keep and download a new workbook. Free, with no upload.",
    lede: "Make a slimmer copy of a workbook to share. Choose the columns to keep, put them in the order you want, and download the result.",
    steps: editSteps("workbook", "Untick the columns to remove", "Untick the columns to drop. Reorder with the arrows and rename using the text boxes."),
    points: [
      ["Share only what is needed", "Remove internal or personal columns before sending a sheet to someone else."],
      ["No hidden data", "Unlike hiding columns in Excel, removed columns are really gone from the output file."],
      ["Reorder and rename", "Arrange and label the remaining columns in the same step."],
    ],
    faqs: [
      ["Is this different from hiding columns in Excel?", "Yes. Hidden columns are still inside the file and anyone can unhide them. Here the columns you untick are not written to the new file at all."],
      WHICH_SHEET,
      VALUES_ONLY,
      PRIVATE,
      FREE,
    ],
  },
  "reorder-csv-columns": {
    name: "Reorder CSV columns",
    title: "Reorder CSV Columns Online - Free, No Upload",
    h1: ["Reorder the columns", "of a CSV."],
    description:
      "Rearrange the columns of a CSV file in your browser. Move columns up or down, rename headers, and download the file in the new order. No upload.",
    lede: "Match the column order an import template demands. Move each column into place, rename headers if needed, and save the rearranged file.",
    steps: editSteps("CSV", "Move the columns into order", "Use the up and down arrows beside each column to set the new order. Rename or remove columns while you are there."),
    points: [
      ["Fits any import template", "Put columns in exactly the order a CRM, shop or bank upload expects."],
      ["Rename as you go", "Change header names to the ones the other system requires."],
      ["Every row follows", "The data in each column moves with its header, for every row in the file."],
    ],
    faqs: [
      ["Does reordering change the data?", "No. Only the position of the columns changes. Every value stays in its own row and under its own header."],
      ["Can I move a column to the front?", "Yes. Press the up arrow next to the column until it reaches the top of the list, which is the first position in the file."],
      ORIGINAL_SAFE,
      PRIVATE,
      FREE,
    ],
  },
  "transpose-csv": {
    name: "Transpose CSV",
    title: "Transpose CSV Online - Swap Rows and Columns",
    h1: ["Transpose a CSV:", "swap rows and columns."],
    description:
      "Transpose a CSV file in your browser, turning rows into columns and columns into rows. Free, instant, and your file is never uploaded.",
    lede: "Flip a table on its side. The first row becomes the first column, the second row becomes the second column, and so on.",
    steps: editSteps("CSV", "Press transpose", "There is nothing to configure. The table is rotated so that rows and columns change places."),
    points: [
      ["One click", "No options to learn. Drop the file, press the button, download."],
      ["Uneven rows handled", "Rows shorter than the widest row are padded with blanks so the result is a clean rectangle."],
      ["Works both ways", "Transpose the result again to get back the original layout."],
    ],
    faqs: [
      ["What does transposing do?", "It swaps the two axes of a table. A file with 3 columns and 100 rows becomes one with 100 columns and 3 rows, with each original row turned into a column."],
      ["When is transposing useful?", "When data arrives with one record per column instead of per row, or when a tool expects field names down the side rather than across the top."],
      ["Is there a limit on columns?", "CSV has no column limit, but Excel sheets stop at 16,384 columns. A file with more data rows than that cannot be saved as Excel after transposing, so save it as CSV."],
      PRIVATE,
      FREE,
    ],
  },
  "transpose-excel": {
    name: "Transpose Excel",
    title: "Transpose Excel Sheet Online - Rows to Columns",
    h1: ["Transpose an Excel sheet:", "rows to columns."],
    description:
      "Transpose an Excel sheet online, converting rows to columns without Paste Special or the TRANSPOSE function. Free, in your browser, with no upload.",
    lede: "Rotate a whole sheet without selecting ranges or entering an array formula. Drop the workbook and download the transposed copy.",
    steps: editSteps("workbook", "Press transpose", "Choose the sheet if there is more than one, then transpose. Rows and columns change places."),
    points: [
      ["No Paste Special", "Skip copying, picking a destination and ticking the transpose box."],
      ["Static values", "The result is plain values, not a TRANSPOSE formula that depends on the source range."],
      ["Whole sheet at once", "The entire used range is rotated in a single step."],
    ],
    faqs: [
      ["How is this different from Paste Special, Transpose?", "The result is the same, but there is nothing to select or paste. You get a new workbook containing the rotated values."],
      ["Is there a size limit?", "An Excel sheet has at most 16,384 columns, so a sheet with more rows than that cannot be transposed into Excel format. Choose CSV output in that case."],
      WHICH_SHEET,
      PRIVATE,
      FREE,
    ],
  },
  "random-sample-csv": {
    name: "Random sample",
    title: "Random Sample of CSV Rows - Free Online Tool",
    h1: ["Take a random sample", "of rows from a CSV."],
    description:
      "Extract a random sample of rows from a CSV or Excel file in your browser. Choose how many rows you want and keep the header. Free, with no upload.",
    lede: "Pull 100 or 10,000 random rows from a large file for testing, auditing or a quick look. Every row has the same chance of being picked.",
    steps: editSteps("CSV", "Enter the sample size", "Type how many rows you want. They are picked at random and kept in their original order."),
    points: [
      ["Unbiased selection", "Rows are chosen with a proper shuffle, so each one is equally likely to be included."],
      ["Order preserved", "The sampled rows appear in the same order as in the source file."],
      ["Good for test data", "Make a small, realistic file to try an import or share an example without sending everything."],
    ],
    faqs: [
      ["Is the sample truly random?", "Rows are selected with a Fisher-Yates shuffle using your browser's random number generator, which gives every row an equal chance. Each run produces a different sample."],
      ["Can the same row be picked twice?", "No. Sampling is done without replacement, so a row appears at most once."],
      ["What if I ask for more rows than the file has?", "You get all the rows. The sample can never be larger than the file."],
      PRIVATE,
      FREE,
    ],
  },
  "shuffle-csv": {
    name: "Shuffle CSV",
    title: "Shuffle CSV Rows Online - Randomize Row Order",
    h1: ["Shuffle the rows", "of a CSV."],
    description:
      "Randomize the order of rows in a CSV or Excel file in your browser. The header stays on top. Free, instant, and your data is never uploaded.",
    lede: "Put the rows of a file in random order, for a prize draw, a fair split into groups or to prepare training data. The header row stays at the top.",
    steps: editSteps("CSV", "Press shuffle", "There is nothing to set. The data rows are put into a random order while the header stays first."),
    points: [
      ["Fair shuffle", "Every possible order is equally likely, with no pattern left from the original file."],
      ["Header stays put", "Only data rows move. The first row remains the header."],
      ["Run it again for a new order", "Each shuffle is independent, so repeating it gives a different arrangement."],
    ],
    faqs: [
      ["Is the shuffle fair?", "Yes. It uses the Fisher-Yates algorithm, which produces every possible ordering with equal probability."],
      ["Does the header row move?", "No. The first row is kept in place and only the rows below it are shuffled."],
      ["Can I get the same order again?", "No. The shuffle is not seeded, so each run is different. Keep the downloaded file if you need to reuse an order."],
      PRIVATE,
      FREE,
    ],
  },
  // ------------------------------------------------------------- convert
  "csv-to-excel": {
    name: "CSV to Excel",
    title: "Convert CSV to Excel (XLSX) - Free, No Upload",
    h1: ["Convert CSV", "to Excel."],
    description:
      "Convert CSV to Excel (.xlsx) in your browser. Keeps leading zeros and long numbers intact, detects the delimiter automatically, and never uploads your file.",
    lede: "Get a real .xlsx file from any CSV without Excel's import wizard. ZIP codes keep their leading zeros and long IDs are not turned into scientific notation.",
    steps: convertSteps("CSV", "Excel"),
    points: [
      ["Leading zeros survive", "Values such as 00123 are stored as text, so ZIP codes, phone numbers and product codes look the way they should."],
      ["Delimiter detected for you", "Comma, semicolon, tab and pipe separated files are all recognised automatically."],
      ["Batch conversion", "Convert many CSV files in one go and download them together."],
    ],
    faqs: [
      ["Will leading zeros be kept?", "Yes. A value that starts with a zero, like 00123, is written as text rather than a number, so Excel does not strip the zeros."],
      ["Will long numbers turn into scientific notation?", "No. Numbers longer than 15 digits, such as card or tracking numbers, are kept as text because Excel cannot store them precisely as numbers."],
      ["Does it work with semicolon-separated CSV files?", "Yes. The separator is detected automatically, which covers the semicolon CSVs produced by Excel in many European locales."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-csv": {
    name: "Excel to CSV",
    title: "Convert Excel to CSV Online - Free, No Upload",
    h1: ["Convert Excel", "to CSV."],
    description:
      "Convert Excel (.xlsx, .xls) to CSV in your browser. Every sheet becomes its own UTF-8 CSV file. Free, with no sign-up and no upload of your workbook.",
    lede: "Turn a workbook into clean UTF-8 CSV that any database, script or import form will accept. Workbooks with several sheets give you one CSV per sheet.",
    steps: convertSteps("Excel", "CSV"),
    points: [
      ["One CSV per sheet", "Multi-sheet workbooks are exported sheet by sheet, each named after its sheet."],
      ["UTF-8 that Excel reopens correctly", "Accents and non-Latin characters are preserved, and stay readable if you open the CSV in Excel again."],
      ["Reads older formats", "Works with .xlsx, .xls, .xlsm, .xlsb and OpenDocument .ods files."],
    ],
    faqs: [
      ["What happens with a workbook that has several sheets?", "A CSV file holds one table, so each sheet is saved as a separate CSV named after the workbook and the sheet. They are bundled in a ZIP for download."],
      ["Which encoding is the CSV saved in?", "UTF-8. When the data contains accented or non-Latin characters a byte order mark is added so that Excel displays them correctly."],
      ["How are dates exported?", "Dates are written in year-month-day form, for example 2026-03-14, which sorts correctly and is understood by most systems."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-json": {
    name: "CSV to JSON",
    title: "Convert CSV to JSON Online - Free, No Upload",
    h1: ["Convert CSV", "to JSON."],
    description:
      "Convert CSV to a JSON array of objects in your browser. Header names become keys and numbers are typed. Free, private, and nothing leaves your computer.",
    lede: "Turn rows into an array of objects ready for an API or a script. The header row supplies the keys and plain numbers are written as JSON numbers.",
    steps: convertSteps("CSV", "JSON"),
    points: [
      ["Array of objects", "Each row becomes one object whose keys are your column headers."],
      ["Sensible types", "Plain numbers become JSON numbers. Codes with leading zeros stay strings so they are not corrupted."],
      ["Readable output", "The JSON is indented and ready to paste into code or a request body."],
    ],
    faqs: [
      ["What does the JSON output look like?", "An array with one object per row. Each object uses the header row for its keys, for example [{\"id\": 1, \"name\": \"Ann\"}]."],
      ["Are numbers converted to JSON numbers?", "Plain numeric values are. Values with leading zeros, and numbers longer than 15 digits, are kept as strings to avoid losing information."],
      ["What if a header is empty or repeated?", "Empty headers are named column_1, column_2 and so on, and repeated headers get a numeric suffix, so every key in an object is unique."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-csv": {
    name: "JSON to CSV",
    title: "Convert JSON to CSV Online - Free, No Upload",
    h1: ["Convert JSON", "to CSV."],
    description:
      "Convert a JSON array to CSV in your browser. Nested objects are flattened into columns with dot notation. Free, private, and nothing is uploaded.",
    lede: "Turn an API response into a spreadsheet. Nested objects are flattened into columns such as address.city, and records with missing keys simply get blank cells.",
    steps: convertSteps("JSON", "CSV"),
    points: [
      ["Nested data flattened", "Objects inside objects become columns named with dot notation, so nothing is lost in an unreadable blob."],
      ["Uneven records handled", "The columns are the union of all keys across the records. Missing values become empty cells."],
      ["Understands API envelopes", "A response shaped like {\"data\": [...]} is recognised and the list inside is used."],
    ],
    faqs: [
      ["How are nested objects handled?", "They are flattened. A record like {\"user\": {\"name\": \"Ann\"}} produces a column called user.name. Arrays inside a record are kept as JSON text in a single cell."],
      ["What JSON structure is supported?", "An array of objects is the usual case. An array of arrays also works, as does an object that wraps a single array, such as {\"data\": [...]}."],
      ["What if records have different keys?", "Every key that appears in any record becomes a column, in the order first seen. Records that lack a key get an empty cell."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-json": {
    name: "Excel to JSON",
    title: "Convert Excel to JSON Online - Free, No Upload",
    h1: ["Convert Excel", "to JSON."],
    description:
      "Convert an Excel sheet to JSON in your browser. Each row becomes an object keyed by its column header. Free, with no upload and no account needed.",
    lede: "Export a worksheet as JSON for a web app, a config file or a script. Rows become objects, headers become keys, and multiple sheets are grouped by sheet name.",
    steps: convertSteps("Excel", "JSON"),
    points: [
      ["Rows become objects", "The first row of the sheet provides the keys for every object."],
      ["Multi-sheet aware", "A workbook with several sheets produces one JSON object with an array for each sheet."],
      ["Typed values", "Numeric cells are written as numbers and text stays text."],
    ],
    faqs: [
      ["What happens with multiple sheets?", "A single-sheet workbook becomes a JSON array. With more than one sheet, the output is an object whose keys are the sheet names and whose values are arrays of rows."],
      ["How are dates written?", "Dates are exported as text in year-month-day form, such as 2026-03-14."],
      ["Does the first row need to be a header?", "Yes. The first row is used for the object keys. Blank headers are given names like column_3."],
      PRIVATE,
      FREE,
    ],
  },
  "json-to-excel": {
    name: "JSON to Excel",
    title: "Convert JSON to Excel (XLSX) - Free, No Upload",
    h1: ["Convert JSON", "to Excel."],
    description:
      "Convert JSON to an Excel .xlsx file in your browser. Nested fields are flattened into columns. Free, private, with no sign-up and no file upload.",
    lede: "Open an API export in Excel without writing a script. Each record becomes a row and nested fields become their own columns.",
    steps: convertSteps("JSON", "Excel"),
    points: [
      ["Straight to .xlsx", "Skip the intermediate CSV and get a workbook that opens with correct columns."],
      ["Nested fields as columns", "Objects within records are flattened with dot notation, like customer.email."],
      ["Sheets from keys", "A JSON object made of several named arrays becomes a workbook with one sheet per array."],
    ],
    faqs: [
      ["How are nested objects shown in Excel?", "Each nested field gets its own column, named with dot notation. For example {\"address\": {\"city\": \"Pune\"}} becomes a column called address.city."],
      ["Can one JSON file create several sheets?", "Yes. If the file is an object whose values are all arrays, such as {\"orders\": [...], \"customers\": [...]}, each array becomes its own sheet."],
      ["Is there a row limit?", "An Excel sheet can hold 1,048,576 rows. If your JSON has more records than that, convert it to CSV instead."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-csv": {
    name: "TSV to CSV",
    title: "Convert TSV to CSV Online - Free, No Upload",
    h1: ["Convert TSV", "to CSV."],
    description:
      "Convert tab-separated TSV files to comma-separated CSV in your browser. Values containing commas are quoted correctly. Free, and nothing is uploaded.",
    lede: "Switch a tab-delimited export to standard comma-separated CSV. Cells that contain commas or quotes are escaped properly so the columns stay aligned.",
    steps: convertSteps("TSV", "CSV"),
    points: [
      ["Correct quoting", "Values with commas, quotes or line breaks are wrapped and escaped according to the CSV standard."],
      ["Works with .txt exports", "Tab-delimited .txt and .tab files are accepted as well as .tsv."],
      ["Batch conversion", "Convert a folder's worth of files at once."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["What happens to values that contain commas?", "They are wrapped in double quotes in the CSV, which is the standard way to keep a comma inside a single cell."],
      ["Can I convert a tab-delimited .txt file?", "Yes. Tab-separated text files with a .txt or .tab extension are handled the same way as .tsv files."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-tsv": {
    name: "CSV to TSV",
    title: "Convert CSV to TSV Online - Free, No Upload",
    h1: ["Convert CSV", "to TSV."],
    description:
      "Convert comma-separated CSV to tab-separated TSV in your browser. Free and private, with no upload. Ideal for database imports and bioinformatics tools.",
    lede: "Some databases and command-line tools want tabs, not commas. Convert a CSV to tab-separated values in a click.",
    steps: convertSteps("CSV", "TSV"),
    points: [
      ["Ready for bulk loaders", "Produces the tab-delimited layout expected by many database import commands and data pipelines."],
      ["Delimiter detected", "Comma and semicolon separated inputs are both recognised automatically."],
      ["Safe with awkward values", "Cells containing tabs or line breaks are quoted so each record stays on its own row."],
    ],
    faqs: [
      TSV_VS_CSV,
      ["When should I use TSV instead of CSV?", "Use TSV when your data is full of commas, such as addresses or free text, or when the tool you are importing into asks for tab-delimited input."],
      ["What if a cell already contains a tab?", "That cell is wrapped in double quotes in the output so the tab is not mistaken for a column separator."],
      PRIVATE,
      FREE,
    ],
  },
  "tsv-to-excel": {
    name: "TSV to Excel",
    title: "Convert TSV to Excel (XLSX) - Free, No Upload",
    h1: ["Convert TSV", "to Excel."],
    description:
      "Convert tab-separated TSV or TXT files to Excel .xlsx in your browser. Leading zeros are preserved. Free, with no sign-up and no upload.",
    lede: "Turn a tab-delimited export into a proper Excel workbook, with identifiers and codes kept exactly as they were written.",
    steps: convertSteps("TSV", "Excel"),
    points: [
      ["No import wizard", "Skip Excel's text import steps and get a workbook with the columns already split."],
      ["Codes kept as text", "Leading zeros and long identifiers are preserved instead of being reformatted as numbers."],
      ["Accepts .txt and .tab", "Any tab-delimited text file works, whatever its extension."],
    ],
    faqs: [
      ["Will Excel change my IDs or gene names?", "Values with leading zeros and numbers longer than 15 digits are stored as text. Other text is written exactly as it appears, with no automatic date conversion applied by the converter."],
      TSV_VS_CSV,
      ["Can I convert several TSV files at once?", "Yes. Each file becomes its own workbook and you can download them all as a ZIP."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-tsv": {
    name: "Excel to TSV",
    title: "Convert Excel to TSV Online - Free, No Upload",
    h1: ["Convert Excel", "to TSV."],
    description:
      "Convert Excel (.xlsx, .xls) to tab-separated TSV in your browser. One TSV per sheet, UTF-8 encoded. Free, private, and nothing is uploaded.",
    lede: "Export a workbook as tab-separated text for a database load or an analysis pipeline. Each sheet is written to its own UTF-8 file.",
    steps: convertSteps("Excel", "TSV"),
    points: [
      ["One file per sheet", "Every sheet in the workbook is exported separately and named after the sheet."],
      ["UTF-8 output", "Special characters are preserved in an encoding that modern tools read by default."],
      ["Reads older formats", "Accepts .xlsx, .xls, .xlsm, .xlsb and .ods."],
    ],
    faqs: [
      ["What happens with several sheets?", "Each sheet becomes its own .tsv file. With more than one sheet the files are offered together as a ZIP."],
      TSV_VS_CSV,
      ["How are dates exported?", "As text in year-month-day form, for example 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-markdown": {
    name: "CSV to Markdown",
    title: "Convert CSV to Markdown Table - Free Online",
    h1: ["Convert CSV", "to a Markdown table."],
    description:
      "Convert CSV to a Markdown table in your browser and copy it straight into a README, GitHub issue or docs page. Free, instant, and nothing is uploaded.",
    lede: "Paste data into a README, a pull request or a wiki as a proper table. The first row becomes the header and pipe characters are escaped for you.",
    steps: convertSteps("CSV", "Markdown"),
    points: [
      ["GitHub-flavoured tables", "Output uses the pipe table syntax understood by GitHub, GitLab, Notion, Obsidian and most Markdown tools."],
      ["Copy with one click", "Copy the table to your clipboard instead of downloading a file."],
      ["Special characters escaped", "Pipes inside cells are escaped and line breaks become <br>, so the table does not break."],
    ],
    faqs: [
      ["Which Markdown flavour is produced?", "GitHub Flavored Markdown pipe tables: a header row, a divider row of dashes, then one line per data row. This renders on GitHub, GitLab, Bitbucket and in most documentation tools."],
      ["What happens to cells that contain a pipe character?", "The pipe is escaped with a backslash so it is shown as text instead of starting a new column."],
      ["Is there a size limit for Markdown tables?", "The converter has no limit, but very long tables are hard to read in Markdown. For more than a few hundred rows, linking to a CSV file is usually better."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-markdown": {
    name: "Excel to Markdown",
    title: "Convert Excel to Markdown Table - Free Online",
    h1: ["Convert Excel", "to a Markdown table."],
    description:
      "Convert an Excel sheet to a Markdown table in your browser. Copy it into a README, wiki or issue. Free, with no upload and no add-in to install.",
    lede: "Move a table from a spreadsheet into documentation without retyping it. Each sheet becomes a Markdown pipe table you can copy and paste.",
    steps: convertSteps("Excel", "Markdown"),
    points: [
      ["No add-in required", "Nothing to install in Excel. Drop the workbook and copy the result."],
      ["One table per sheet", "Workbooks with several sheets produce a separate Markdown file for each."],
      ["Ready for docs", "The output drops straight into READMEs, wikis, issues and static site pages."],
    ],
    faqs: [
      ["Is cell formatting such as bold kept?", "No. The values are converted, not their formatting. Add Markdown emphasis by hand where you need it."],
      ["What about merged cells?", "Markdown tables cannot express merged cells. The value appears in the first cell of the merged area and the others are left empty."],
      ["Can I convert only part of a sheet?", "The whole sheet is converted. To export a selection, copy it into a new workbook first, or remove the columns you do not need with the columns tool."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-csv": {
    name: "Markdown to CSV",
    title: "Convert Markdown Table to CSV - Free Online",
    h1: ["Convert a Markdown table", "to CSV."],
    description:
      "Extract tables from a Markdown file and convert them to CSV in your browser. Works with GitHub-style pipe tables. Free, with nothing uploaded.",
    lede: "Pull the data back out of a README or a wiki page. Every pipe table in the Markdown file is found and saved as a CSV.",
    steps: convertSteps("Markdown", "CSV"),
    points: [
      ["Finds every table", "All pipe tables in the document are detected, and each is exported to its own CSV."],
      ["Ignores the rest", "Headings, paragraphs and code around the tables are skipped."],
      ["Unescapes cells", "Escaped pipes and <br> line breaks are turned back into normal characters."],
    ],
    faqs: [
      ["Which Markdown tables are recognised?", "Pipe tables, the kind used by GitHub, GitLab and most editors, where columns are separated by the | character and the header is followed by a row of dashes."],
      ["What if the file contains several tables?", "Each table is exported as a separate CSV file, numbered in the order they appear, and you can download them together as a ZIP."],
      ["Is inline formatting removed?", "No. Markdown such as **bold** or links inside a cell is kept as written, so you can decide how to handle it."],
      PRIVATE,
      FREE,
    ],
  },
  "markdown-to-excel": {
    name: "Markdown to Excel",
    title: "Convert Markdown Table to Excel - Free Online",
    h1: ["Convert a Markdown table", "to Excel."],
    description:
      "Convert Markdown tables to an Excel .xlsx workbook in your browser. Each table becomes its own sheet. Free, with no sign-up and no upload.",
    lede: "Take a table from documentation into a spreadsheet for sorting and calculations. Each table in the Markdown file becomes a sheet in one workbook.",
    steps: convertSteps("Markdown", "Excel"),
    points: [
      ["One sheet per table", "A document with several tables becomes one workbook with a sheet for each."],
      ["Numbers ready to use", "Numeric cells are stored as numbers so you can total and chart them straight away."],
      ["Works with any .md file", "READMEs, changelogs, wiki exports and notes are all fine."],
    ],
    faqs: [
      ["How are multiple tables handled?", "Each table found in the file is placed on its own sheet, named Table 1, Table 2 and so on."],
      ["Do I need to clean the Markdown first?", "No. Text that is not part of a table is ignored, so you can drop in a complete document."],
      ["Are column alignments kept?", "No. The alignment markers in the divider row are read but not applied, since they describe presentation rather than data."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-sql": {
    name: "CSV to SQL",
    title: "Convert CSV to SQL INSERT Statements - Free",
    h1: ["Convert CSV", "to SQL INSERT statements."],
    description:
      "Convert CSV to SQL in your browser: a CREATE TABLE statement plus INSERT statements with correct quoting and inferred column types. Nothing is uploaded.",
    lede: "Load a CSV into a database without an import wizard. You get a CREATE TABLE statement with inferred column types and batched INSERT statements ready to run.",
    steps: convertSteps("CSV", "SQL"),
    points: [
      ["Types inferred", "Columns that hold only whole numbers become INTEGER, decimals become REAL and everything else TEXT."],
      ["Safe quoting", "Single quotes inside values are escaped and empty cells are written as NULL."],
      ["Runs almost anywhere", "The statements use standard SQL that works in PostgreSQL, MySQL, MariaDB and SQLite."],
    ],
    faqs: [
      ["Which databases does the SQL work with?", "The output is standard SQL with multi-row INSERT statements, which PostgreSQL, MySQL, MariaDB and SQLite all accept. For SQL Server, note that a single INSERT is limited to 1,000 rows, which the 500-row batches stay under."],
      ["How are the table and column names chosen?", "The table is named after the file, and columns after the header row. Names are lower-cased and anything other than letters, digits and underscores is replaced with an underscore."],
      ["How are empty cells handled?", "Empty cells are written as NULL rather than as an empty string."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-sql": {
    name: "Excel to SQL",
    title: "Convert Excel to SQL INSERT Statements - Free",
    h1: ["Convert Excel", "to SQL."],
    description:
      "Convert an Excel sheet to SQL CREATE TABLE and INSERT statements in your browser. Each sheet becomes a table. Free, with no upload of your workbook.",
    lede: "Move spreadsheet data into a database. Every sheet becomes a table, with column types worked out from the values and INSERT statements ready to run.",
    steps: convertSteps("Excel", "SQL"),
    points: [
      ["A table per sheet", "Workbooks with several sheets produce one CREATE TABLE and its inserts for each sheet."],
      ["Column types inferred", "Numeric columns are declared INTEGER or REAL, and the rest TEXT."],
      ["One script to run", "Everything is written to a single .sql file you can execute in your database client."],
    ],
    faqs: [
      ["How are sheets mapped to tables?", "With one sheet, the table takes the workbook's file name. With several, each table is named after its sheet."],
      ["How are dates stored?", "Dates are written as text in year-month-day form, such as 2026-03-14, which every major database can cast to a date type."],
      ["Which databases are supported?", "The SQL is standard and runs on PostgreSQL, MySQL, MariaDB and SQLite without changes."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-html": {
    name: "CSV to HTML",
    title: "Convert CSV to HTML Table - Free Online",
    h1: ["Convert CSV", "to an HTML table."],
    description:
      "Convert CSV to clean HTML table markup in your browser. Copy the code into a web page, email or CMS. Free, with no upload and no inline styling.",
    lede: "Turn a CSV into table markup you can paste into a page, an email template or a CMS. The output is plain semantic HTML with a header row and a body.",
    steps: convertSteps("CSV", "HTML"),
    points: [
      ["Semantic markup", "A proper table with thead, tbody, th and td elements, which is good for accessibility and easy to style."],
      ["No inline styles", "The markup is clean, so it picks up the styling of the page you paste it into."],
      ["Safely escaped", "Characters such as < and & in your data are escaped so they show as text."],
    ],
    faqs: [
      ["What does the HTML look like?", "A single table element containing a thead with one row of th cells for the header, and a tbody with one tr per data row. There are no classes or inline styles."],
      ["Can I copy the code instead of downloading it?", "Yes. Use the copy button to put the markup on your clipboard."],
      ["Are special characters escaped?", "Yes. Ampersands, angle brackets and quotes are converted to HTML entities, so data cannot break the markup."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-html": {
    name: "Excel to HTML",
    title: "Convert Excel to HTML Table - Free Online",
    h1: ["Convert Excel", "to an HTML table."],
    description:
      "Convert an Excel sheet to clean HTML table code in your browser, without the bloated markup Excel's own export produces. Free, with no upload.",
    lede: "Excel's Save as Web Page produces pages of unusable markup. This gives you a small, clean table you can actually paste into a site.",
    steps: convertSteps("Excel", "HTML"),
    points: [
      ["Clean, not bloated", "No Office-specific attributes, no embedded styles. Just thead, tbody, rows and cells."],
      ["All sheets included", "Each sheet in the workbook is written as its own table."],
      ["Ready for a CMS", "Paste the markup into WordPress, an email builder or any HTML editor."],
    ],
    faqs: [
      ["Why not use Excel's Save as Web Page?", "That export wraps your data in a full document with hundreds of lines of Office-specific styles. This converter outputs only the table itself, which is far easier to paste and style."],
      ["Is formatting such as colours kept?", "No. The output contains the values in plain table markup, so the table takes on the styling of your own site."],
      ["What about several sheets?", "Every sheet becomes a separate table in the same file, in the order the sheets appear in the workbook."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-csv": {
    name: "HTML table to CSV",
    title: "Convert HTML Table to CSV - Free Online",
    h1: ["Convert an HTML table", "to CSV."],
    description:
      "Extract tables from an HTML file and convert them to CSV in your browser. Save a web page, drop it in, and download the data. Nothing is uploaded.",
    lede: "Get the data out of a web page. Save the page as HTML, drop the file here, and every table in it is converted to CSV.",
    steps: convertSteps("HTML", "CSV"),
    points: [
      ["Every table found", "All table elements in the file are detected and exported separately."],
      ["Text only", "Tags inside cells, such as links and bold text, are reduced to their visible text."],
      ["Works with saved pages", "Use your browser's Save Page As, then drop the .html file in."],
    ],
    faqs: [
      ["How do I get a table from a website?", "Open the page, choose Save Page As in your browser and save it as HTML. Then drop the saved .html file into the tool. Each table on the page becomes a CSV."],
      ["What if the page has several tables?", "Each table is exported as its own CSV file and they are offered together in a ZIP. Small layout tables may be included, so check the row counts to find the one you want."],
      ["Are links inside cells kept?", "Only the visible text of each cell is kept. Link addresses and other attributes are dropped."],
      PRIVATE,
      FREE,
    ],
  },
  "html-to-excel": {
    name: "HTML table to Excel",
    title: "Convert HTML Table to Excel - Free Online",
    h1: ["Convert an HTML table", "to Excel."],
    description:
      "Convert the tables in an HTML file to an Excel .xlsx workbook in your browser. Each table becomes a sheet. Free, with no upload and no sign-up.",
    lede: "Turn the tables on a saved web page into a workbook you can sort and analyse. Each table gets its own sheet.",
    steps: convertSteps("HTML", "Excel"),
    points: [
      ["A sheet per table", "Pages with several tables become one workbook with a sheet for each."],
      ["Numbers as numbers", "Numeric cells are stored as numbers, ready for formulas and charts."],
      ["Cleaner than copy and paste", "Avoid the stray formatting and merged cells that pasting from a browser brings along."],
    ],
    faqs: [
      ["How do I export a table from a web page to Excel?", "Save the page as an HTML file from your browser, drop that file here, and download the workbook. Each table on the page is placed on its own sheet."],
      ["Are merged cells preserved?", "No. Cells that span several columns or rows appear once, in their first position, and the table is read as a simple grid."],
      ["Does it work with tables loaded by JavaScript?", "It reads the tables present in the saved file. Saving the page from your browser after it has finished loading usually captures them."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-to-xml": {
    name: "CSV to XML",
    title: "Convert CSV to XML Online - Free, No Upload",
    h1: ["Convert CSV", "to XML."],
    description:
      "Convert CSV to well-formed XML in your browser. Each row becomes a row element and each column a child element named after its header. No upload.",
    lede: "Produce XML for a feed or a legacy import. Every row becomes an element, with a child element for each column named after your header.",
    steps: convertSteps("CSV", "XML"),
    points: [
      ["Well-formed output", "Special characters are escaped and element names are made valid automatically."],
      ["Headers become tags", "Column headers are used as element names, with spaces replaced by underscores."],
      ["UTF-8 with declaration", "The file starts with a standard XML declaration and is encoded as UTF-8."],
    ],
    faqs: [
      ["What does the XML look like?", "A root data element containing one row element per data row. Inside each row there is one element per column, named after the header, holding the cell's value."],
      ["What if a header is not a valid XML name?", "Characters that are not allowed in element names are replaced with underscores, and names that start with a digit are given a leading underscore."],
      ["Are special characters escaped?", "Yes. Ampersands, angle brackets and quotes are written as XML entities so the document always parses."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-to-xml": {
    name: "Excel to XML",
    title: "Convert Excel to XML Online - Free, No Upload",
    h1: ["Convert Excel", "to XML."],
    description:
      "Convert an Excel sheet to clean XML in your browser, without defining an XML map. Rows become elements named after your headers. No upload.",
    lede: "Excel's own XML export needs a schema and an XML map. This skips both: your headers become the element names and each row becomes a record.",
    steps: convertSteps("Excel", "XML"),
    points: [
      ["No XML map needed", "Skip the Developer tab, the schema file and the mapping step."],
      ["Simple structure", "A flat, predictable layout of row elements that is easy to transform or import."],
      ["Multiple sheets grouped", "Each sheet's rows are wrapped in a sheet element carrying the sheet name."],
    ],
    faqs: [
      ["Do I need an XML schema or map?", "No. The structure is generated from your data: one element per row and one child element per column, named after the header."],
      ["How are several sheets represented?", "Each sheet is wrapped in a sheet element with a name attribute, and its rows are listed inside."],
      ["How are dates written?", "As text in year-month-day form, for example 2026-03-14."],
      PRIVATE,
      FREE,
    ],
  },
  "change-csv-delimiter": {
    name: "Change CSV delimiter",
    title: "Change CSV Delimiter Online - Semicolon to Comma",
    h1: ["Change the delimiter", "of a CSV."],
    description:
      "Change a CSV file's delimiter in your browser: semicolon to comma, comma to semicolon, tab or pipe. Quoting is handled correctly. Nothing is uploaded.",
    lede: "Fix the CSV that opens in a single column. Convert semicolon-separated files to commas, or the other way round, with quoting handled properly.",
    steps: [
      ["Drop your CSV", "The current delimiter is detected automatically, whatever it is."],
      ["Choose the new separator", "Pick comma, semicolon, tab or pipe for the output file."],
      ["Download the new file", "Save the CSV with the new delimiter. Values that contain it are quoted so the columns stay intact."],
    ],
    points: [
      ["Fixes the one-column problem", "When Excel shows everything in column A, the file's delimiter does not match your regional settings. Switching it solves that."],
      ["Proper CSV parsing", "This is not a blind search and replace. Separators inside quoted values are left alone."],
      ["Four separators", "Comma, semicolon, tab and pipe cover nearly every system."],
    ],
    faqs: [
      ["Why does my CSV open in one column in Excel?", "Excel uses the list separator from your regional settings. In many European locales that is a semicolon, so a comma-separated file is not split into columns, and the reverse happens elsewhere. Converting the file to the separator your Excel expects fixes it."],
      ["Why not just use find and replace?", "Replacing every comma would also change commas inside values such as addresses or amounts, corrupting the file. This tool parses the CSV properly and only changes the separators between columns."],
      ["Which delimiters are supported?", "The input delimiter is detected automatically. For the output you can choose comma, semicolon, tab or pipe."],
      PRIVATE,
      FREE,
    ],
  },
  // ------------------------------------------------------------- inspect
  "compare-csv-files": {
    name: "Compare CSV",
    title: "Compare Two CSV Files Online - Free Diff Tool",
    h1: ["Compare two CSV files", "and see what changed."],
    description:
      "Compare two CSV files and see added, removed and changed rows, with the changed cells highlighted. Runs in your browser, so your data is never uploaded.",
    lede: "Find out exactly what is different between last week's export and today's. Rows are matched by a key column, so reordering does not show up as noise.",
    steps: [
      ["Add both files", "Drop the original file on the left and the newer file on the right."],
      ["Pick how rows are matched", "Choose a key column such as an ID or email, or compare row by row in order."],
      ["Review the differences", "Added, removed and changed rows are listed with the changed cells marked. Download the result as a report."],
    ],
    points: [
      ["Matched by key, not by line", "Rows are paired using a column you choose, so a re-sorted file is not reported as entirely different."],
      ["Cell-level changes", "For changed rows you see the old value and the new value side by side in the exact cell."],
      ["Exportable report", "Save every difference as a CSV to share or keep as an audit trail."],
    ],
    faqs: [
      ["How does it match rows between the two files?", "Pick a key column that identifies each record, such as an ID. Rows with the same key are compared cell by cell. If there is no such column, choose row position and the files are compared line by line."],
      ["What if the rows are in a different order?", "Use a key column. Rows are then matched by their key value wherever they appear, so order does not matter."],
      ["What if the columns are in a different order?", "Columns are matched by header name, not position. A column that exists in only one file is shown as added or removed values."],
      PRIVATE,
      FREE,
    ],
  },
  "compare-excel-files": {
    name: "Compare Excel",
    title: "Compare Two Excel Files for Differences - Free",
    h1: ["Compare two Excel files", "for differences."],
    description:
      "Compare two Excel sheets and highlight the differences: added rows, removed rows and changed cells. Free, in your browser, with no upload of your workbooks.",
    lede: "Two versions of the same workbook and no idea what changed? Drop both in and get a clear list of new, missing and edited rows.",
    steps: [
      ["Add both workbooks", "Drop the older version on the left and the newer one on the right, then choose the sheet in each."],
      ["Pick how rows are matched", "Match on a key column such as an invoice number, or compare by row position."],
      ["Review the differences", "Every added, removed and changed row is listed, with old and new values shown for edited cells."],
    ],
    points: [
      ["Version comparison without add-ins", "No Inquire add-in, no formulas, no macro. Just two files and a result."],
      ["Choose the sheets", "Compare any sheet in the first workbook against any sheet in the second."],
      ["Shareable diff report", "Download the differences as a file you can send to a colleague."],
    ],
    faqs: [
      ["Does it compare formulas or values?", "Values. The comparison looks at what each cell displays, so a formula that now produces a different result is reported as a changed value."],
      ["Can I compare two sheets in the same workbook?", "Yes. Add the same workbook on both sides and select a different sheet on each."],
      ["Does formatting count as a difference?", "No. Colours, fonts and column widths are ignored. Only the cell contents are compared."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-viewer": {
    name: "CSV Viewer",
    title: "Large CSV Viewer - Open Huge CSV Files Online",
    h1: ["Open a CSV", "too big for Excel."],
    description:
      "Open and browse CSV files with millions of rows that Excel cannot load. A free online viewer that runs in your browser, so the file is never uploaded.",
    lede: "Excel stops at 1,048,576 rows and slows down long before that. This viewer indexes the file on your disk and shows any row instantly, even in a file of several gigabytes.",
    steps: [
      ["Drop your CSV", "Choose the file. It stays on your computer and is read in small pieces."],
      ["Wait for the index", "SheetUtils scans the file once to count the rows. A gigabyte usually takes a few seconds."],
      ["Scroll or jump to any row", "Browse the whole table, or type a row number to jump straight to it."],
    ],
    points: [
      ["No row limit", "Tens of millions of rows are fine, because only the rows on screen are ever read into memory."],
      ["Instant jump to row", "Go directly to row 5,000,000 without scrolling through everything before it."],
      ["Opens other formats too", "Excel, TSV and JSON files can be previewed in the same grid."],
    ],
    faqs: [
      ["How can it open files that Excel cannot?", "Excel loads an entire file into memory and has a hard limit of 1,048,576 rows. This viewer builds a lightweight index of where each row starts, then reads only the handful of rows currently visible."],
      ["How big a CSV can I open?", "Files of several gigabytes with tens of millions of rows work on an ordinary laptop, since the file itself is never held in memory."],
      ["Can I edit the file?", "No, the viewer is read-only. To work on a huge file in Excel, use the split tool to cut it into parts under the row limit."],
      PRIVATE,
      FREE,
    ],
  },
  "excel-viewer": {
    name: "Excel Viewer",
    title: "Excel Viewer Online - Open XLSX Without Excel",
    h1: ["Open an Excel file", "without Excel."],
    description:
      "View .xlsx and .xls files online without Microsoft Excel. A free viewer that runs in your browser, so your workbook is never uploaded to a server.",
    lede: "Someone sent a spreadsheet and this computer has no Office. Drop the file in to read every sheet, with nothing to install and nothing uploaded.",
    steps: [
      ["Drop your workbook", "Choose an .xlsx, .xls, .xlsm, .xlsb or .ods file. It is opened inside your browser."],
      ["Pick a sheet", "Switch between the sheets in the workbook from the sheet menu."],
      ["Browse the data", "Scroll through the rows or jump to a row number."],
    ],
    points: [
      ["No Office licence needed", "Read spreadsheets on any device with a browser, including Chromebooks and shared computers."],
      ["Private by design", "Unlike cloud viewers, the workbook is not sent to anyone's servers to be displayed."],
      ["All sheets available", "Every sheet in the workbook can be opened, not just the first."],
    ],
    faqs: [
      ["Can I open an .xlsx file without Excel installed?", "Yes. The viewer reads the workbook directly in your browser, so you do not need Excel, a Microsoft account or any other software."],
      ["Which Excel formats can it open?", "It opens .xlsx, .xls, .xlsm, .xlsb and OpenDocument .ods files, as well as CSV, TSV and JSON."],
      ["Does it show formatting and charts?", "No. It shows the values in each cell as a plain grid. Colours, charts and images are not displayed."],
      PRIVATE,
      FREE,
    ],
  },
  "csv-row-counter": {
    name: "CSV row counter",
    title: "Count Rows in a CSV File Online - Any Size",
    h1: ["Count the rows", "in a CSV file."],
    description:
      "Count the rows and columns in CSV, Excel and JSON files of any size, in your browser. Works on files too large to open. Free, with nothing uploaded.",
    lede: "Find out how many records a file holds without opening it. Multi-gigabyte CSV files are counted in seconds, and several files can be totalled at once.",
    steps: [
      ["Drop your files", "Add one file or many. CSV files are scanned in chunks straight from your disk."],
      ["Wait a moment", "Rows are counted as the file is read. Even very large files finish quickly."],
      ["Read the totals", "See the number of rows and columns for each file, and the total across all of them."],
    ],
    points: [
      ["Counts records, not lines", "Line breaks inside quoted cells are handled correctly, so the count matches the number of records."],
      ["Any size", "Files far beyond Excel's 1,048,576 row limit are counted without loading them into memory."],
      ["Several files at once", "Drop a whole batch to get per-file counts and a grand total."],
    ],
    faqs: [
      ["Is the header row included in the count?", "No. The count is the number of data rows, with the header row left out."],
      ["Why is the count different from the number of lines?", "A cell can contain line breaks when it is wrapped in quotes. Counting lines would count such a record more than once. This tool counts records, which is what a database or Excel would see."],
      ["How do I know if my file is too big for Excel?", "If the row count is above 1,048,575 data rows, the file will not fit in one Excel sheet. Use the split tool to break it into parts, or open it with the viewer."],
      PRIVATE,
      FREE,
    ],
  },
};
