// Interface strings. `{name}` placeholders are filled in at runtime and must
// be kept as they are in every translation.

export const ui = {
  "nav": {
    "tools": "Tools",
    "guides": "Guides",
    "about": "About",
    "privacy": "Privacy",
    "allTools": "All tools",
    "menu": "Menu",
    "home": "Home",
    "skip": "Skip to content",
    "language": "Language",
    "contact": "Contact"
  },
  "groups": {
    "combine": "Combine & split",
    "clean": "Clean & edit",
    "convert": "Convert",
    "inspect": "Compare & inspect"
  },
  "kinds": {
    "merge": {
      "label": "Merge",
      "blurb": "Combine many Excel or CSV files into one, matching columns by name."
    },
    "split": {
      "label": "Split",
      "blurb": "Break a huge file into smaller ones by rows, by sheet or by a column's values."
    },
    "join": {
      "label": "Join",
      "blurb": "Look up rows from a second file by a shared key, like VLOOKUP without the formula."
    },
    "dedupe": {
      "label": "Dedupe",
      "blurb": "Remove duplicate rows, by the whole row or by the columns you pick."
    },
    "clean": {
      "label": "Clean",
      "blurb": "Trim stray spaces and drop empty rows and columns in one pass."
    },
    "replace": {
      "label": "Find & replace",
      "blurb": "Replace text across a whole file or one column, with optional regex."
    },
    "filter": {
      "label": "Filter",
      "blurb": "Keep only the rows that match a condition and save them as a new file."
    },
    "sort": {
      "label": "Sort",
      "blurb": "Order rows by one or two columns, with numbers sorted as numbers."
    },
    "columns": {
      "label": "Columns",
      "blurb": "Remove, reorder and rename columns without opening a spreadsheet app."
    },
    "transpose": {
      "label": "Transpose",
      "blurb": "Flip a table so rows become columns and columns become rows."
    },
    "sample": {
      "label": "Sample",
      "blurb": "Pull a random sample of rows, or shuffle the whole file."
    },
    "convert": {
      "label": "Convert",
      "blurb": "CSV, Excel, JSON, Markdown, SQL, HTML and XML, one file or a batch."
    },
    "compare": {
      "label": "Compare",
      "blurb": "See which rows were added, removed or changed between two sheets."
    },
    "view": {
      "label": "Open big files",
      "blurb": "Scroll through a CSV with millions of rows that Excel refuses to load."
    },
    "count": {
      "label": "Count rows",
      "blurb": "Count the rows and columns in files of any size, in seconds."
    }
  },
  "common": {
    "runsLocal": "Runs on your device",
    "nothingUploaded": "nothing is uploaded",
    "chips": [
      "No upload",
      "No sign-up",
      "Free forever"
    ],
    "sample": "No file handy? Try it with sample data",
    "addMore": "Add more files",
    "reading": "Reading file…",
    "working": "Working…",
    "rows": "{n} rows",
    "columns": "{n} columns",
    "sheets": "{n} sheets",
    "remove": "Remove {name}",
    "sheet": "Sheet",
    "saveAs": "Save as",
    "download": "Download {name}",
    "downloadAll": "Download all {n} files (.zip)",
    "zipping": "Zipping…",
    "previewCaption": "Showing {shown} of {total} rows",
    "previewCols": "and {shown} of {total} columns",
    "column": "column {n}",
    "allColumns": "All columns",
    "rowsBefore": "rows before",
    "rowsAfter": "rows after",
    "streamed": "streamed from disk",
    "copy": "Copy to clipboard",
    "copied": "Copied",
    "errorGeneric": "Something went wrong while reading that file.",
    "startOver": "Choose another file"
  },
  "drop": {
    "single": "Drop your file here",
    "singleHint": "CSV, TSV or Excel. The first row is treated as the header.",
    "merge": "Drop the files you want to merge",
    "mergeHint": "CSV, TSV or Excel. Add as many as you like, in any mix.",
    "mergeSheets": "Drop the workbook whose sheets you want to combine",
    "split": "Drop the file you want to split",
    "splitHint": "Any size. Large CSV files are read in chunks straight from your disk.",
    "convert": "Drop your {from} file here",
    "convertHint": "It is converted to {to} on your device. Add several files to convert them in one go.",
    "view": "Drop a file of any size",
    "viewHint": "Millions of rows are fine. A CSV is indexed on your disk and never loaded into memory in one piece.",
    "count": "Drop the files you want to count",
    "countHint": "CSV, TSV, Excel or JSON, in any number and of any size.",
    "tableHint": "CSV, TSV or Excel",
    "original": "Drop the original file",
    "newer": "Drop the new file",
    "main": "Drop the main file",
    "lookup": "Drop the lookup file"
  },
  "merge": {
    "byHeader": "Match columns by header name",
    "addSource": "Add a column with the source file name",
    "allSheets": "Include every sheet of each workbook",
    "separateSheets": "Put each file on its own sheet",
    "run": "Merge files",
    "done": "Merged {rows} rows and {cols} columns into one file.",
    "doneSheets": "Created one workbook with {n} sheets."
  },
  "split": {
    "by": "Split by",
    "rowsPer": "Rows per file",
    "files": "Number of files",
    "perSheet": "One file per sheet",
    "perValue": "Values in a column",
    "column": "Column",
    "keepHeader": "Keep the header row in every file",
    "run": "Split file",
    "running": "Splitting…",
    "scanning": "Scanning the file for row boundaries…",
    "dataRows": "data rows",
    "filesCreated": "files created",
    "none": "This file has no data rows to split.",
    "badNumber": "Enter a whole number of 1 or more.",
    "tooMany": "That column has {n} different values, which would create too many files. Choose a column with fewer distinct values."
  },
  "transform": {
    "run": {
      "dedupe": "Remove duplicates",
      "clean": "Clean file",
      "replace": "Replace all",
      "filter": "Filter rows",
      "sort": "Sort rows",
      "columns": "Apply changes",
      "transpose": "Transpose",
      "sample": "Take sample",
      "shuffle": "Shuffle rows"
    },
    "done": {
      "dedupe": "{n} duplicate rows removed.",
      "clean": "{n} cells, rows or columns cleaned up.",
      "replace": "{n} cells changed.",
      "filter": "{n} rows matched and were kept.",
      "sort": "{n} rows sorted.",
      "columns": "{n} columns kept.",
      "transpose": "Rows and columns swapped.",
      "sample": "{n} random rows picked.",
      "shuffle": "{n} rows shuffled."
    },
    "dedupe": {
      "define": "Columns that define a duplicate",
      "wholeRow": "Whole row",
      "trim": "Ignore spaces around values",
      "ignoreCase": "Ignore upper and lower case",
      "keep": "Keep",
      "first": "First occurrence",
      "last": "Last occurrence"
    },
    "clean": {
      "trim": "Trim spaces around values",
      "collapse": "Collapse repeated spaces inside values",
      "emptyRows": "Remove empty rows",
      "emptyCols": "Remove empty columns"
    },
    "replace": {
      "find": "Find",
      "replaceWith": "Replace with",
      "within": "Search in",
      "regex": "Use a regular expression",
      "caseSensitive": "Match case",
      "wholeCell": "Match the entire cell only",
      "badRegex": "That regular expression is not valid."
    },
    "filter": {
      "where": "Keep rows where",
      "anyColumn": "Any column",
      "value": "Value",
      "caseSensitive": "Match case",
      "ops": {
        "contains": "contains",
        "notContains": "does not contain",
        "equals": "is exactly",
        "notEquals": "is not",
        "startsWith": "starts with",
        "endsWith": "ends with",
        "empty": "is empty",
        "notEmpty": "is not empty",
        "greater": "is greater than",
        "less": "is less than",
        "regex": "matches regex"
      }
    },
    "sort": {
      "by": "Sort by",
      "thenBy": "Then by",
      "none": "(none)",
      "asc": "Ascending (A to Z, 1 to 9)",
      "desc": "Descending (Z to A, 9 to 1)"
    },
    "columns": {
      "hint": "Untick a column to remove it. Use the arrows to change the order, and type a new name to rename.",
      "moveUp": "Move {name} up",
      "moveDown": "Move {name} down",
      "needOne": "Keep at least one column."
    },
    "sample": {
      "size": "Rows in the sample"
    }
  },
  "compare": {
    "original": "Original file",
    "newer": "New file",
    "matchBy": "Match rows by",
    "columnOption": "Column: {name}",
    "position": "Row position",
    "hint": "Pick a column whose value is unique for each record, such as an ID. Rows are then matched even if the two files are sorted differently.",
    "run": "Compare files",
    "running": "Comparing…",
    "added": "rows added",
    "removed": "rows removed",
    "changed": "rows changed",
    "same": "rows identical",
    "duplicateKeys": "{n} rows share a key value with an earlier row and were skipped. Choose a column with unique values for an exact comparison.",
    "identical": "No differences. The two sheets contain the same data.",
    "status": "Status",
    "row": "Row",
    "empty": "(empty)",
    "more": "Showing the first {shown} of {total} differences. The downloaded report contains all of them.",
    "statusAdded": "added",
    "statusRemoved": "removed",
    "statusChanged": "changed"
  },
  "join": {
    "main": "Main file",
    "lookup": "Lookup file",
    "keyMain": "Key column in the main file",
    "keyLookup": "Key column in the lookup file",
    "matchedOnly": "Keep only rows that have a match",
    "ignoreCase": "Ignore upper and lower case in keys",
    "hint": "Every row of the main file is kept. Columns from the lookup file are added where the key matches.",
    "run": "Join files",
    "matched": "rows matched",
    "unmatched": "rows without a match"
  },
  "convert": {
    "converting": "Converting…",
    "to": "Convert to",
    "delimiter": "Separator",
    "delims": {
      "comma": "Comma ( , )",
      "semicolon": "Semicolon ( ; )",
      "tab": "Tab",
      "pipe": "Pipe ( | )"
    },
    "output": "Output"
  },
  "view": {
    "goTo": "Go to row",
    "jump": "Jump",
    "range": "Rows {from}–{to} of {total}",
    "cols": "{n} columns",
    "showing": "(showing {n})",
    "indexing": "Indexing rows… {pct}%",
    "aria": "Spreadsheet rows"
  },
  "count": {
    "file": "File",
    "size": "Size",
    "rows": "Rows",
    "columns": "Columns",
    "total": "Total",
    "counting": "Counting rows…",
    "note": "Row counts exclude the header row."
  },
  "toolPage": {
    "how": "How to {title}",
    "howLowercase": "yes",
    "howAccent": "in three steps.",
    "step": "Step {n}",
    "why": "Made for the job.",
    "whyAccent": "Private by design.",
    "faq": "Good",
    "faqAccent": "questions.",
    "more": "More tools",
    "moreAccent": "for your spreadsheets.",
    "facts": {
      "title": "Quick facts",
      "input": "Input",
      "output": "Output",
      "price": "Price",
      "priceValue": "Free, no account needed",
      "privacy": "Privacy",
      "privacyValue": "Processed in your browser, never uploaded",
      "limit": "File size",
      "limitStreamed": "No fixed limit. Large CSV files are streamed from disk",
      "limitMemory": "No fixed limit. Depends on your device's memory",
      "updated": "Last updated"
    }
  },
  "footer": {
    "blurb": "Free spreadsheet tools. Your files are processed in your browser and never leave your computer.",
    "license": "© {name}. Open source under the MIT licence. No cookies, no tracking of your files.",
    "tagline": "Made for people with one small, annoying spreadsheet problem.",
    "site": "SheetUtils",
    "languages": "Languages",
    "source": "Source code"
  }
};

type Widen<T> = T extends string ? string : T extends readonly string[] ? string[] : { [K in keyof T]: Widen<T[K]> };
export type Ui = Widen<typeof ui>;
