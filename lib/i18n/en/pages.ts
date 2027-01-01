// Copy for the home page and the static pages. Arrays of two strings are
// [title, body] pairs unless noted.

export const pages = {
  "home": {
    "metaTitle": "SheetUtils - Free Excel & CSV Tools That Run in Your Browser",
    "description": "Free tools for Excel and CSV files. Merge, split, clean, compare, convert and open huge spreadsheets in your browser. No sign-up, no upload.",
    "h1": [
      "Fix your spreadsheet",
      "in seconds."
    ],
    "sub": "Free tools for Excel and CSV files that run",
    "subStrong": "entirely in your browser.",
    "cta": "Pick a tool",
    "promise": "No sign-up. No upload. No limits.",
    "launcher": "What do you need to do?",
    "filesStay": "Files stay on your device",
    "dropTitle": "Drop a spreadsheet to get started",
    "dropHint": "CSV, Excel, TSV or JSON. It opens on your device and is never uploaded.",
    "dropChoose": "What would you like to do with {name}?",
    "how": [
      "From annoying spreadsheet chore",
      "to finished file."
    ],
    "howSub": "You arrive with one small problem. You leave with the fixed file. There is nothing to install and nothing to learn.",
    "steps": [
      [
        "Drop your file",
        "Drag in a CSV or Excel file. It opens straight from your disk, so even big files are ready at once."
      ],
      [
        "Choose what to fix",
        "Merge, split, clean, compare or convert. Each tool has a couple of clear options and a live preview."
      ],
      [
        "Download the result",
        "Save the finished file to your computer. Close the tab and nothing is left behind anywhere."
      ]
    ],
    "privacy": {
      "title": [
        "Your file never leaves",
        "your computer."
      ],
      "body": "Most online converters upload your spreadsheet to their servers. SheetUtils does the opposite: the tools are downloaded to you, and your data stays put. That makes it safe for customer lists, payroll exports and anything else you would not email to a stranger.",
      "points": [
        "No upload, so nothing to intercept, store or leak",
        "No account, email address or payment details",
        "Nothing to take on trust: your browser's network panel shows no file being sent"
      ],
      "diagram": "What happens to your file",
      "yourFile": "Your file",
      "onDisk": "on your disk",
      "yourTab": "Your browser tab",
      "doesWork": "does all the work",
      "servers": "Our servers never see the file. They only send you the page."
    },
    "every": [
      "Every tool,",
      "one click away."
    ],
    "everySub": "{n} focused tools for the formats people actually get sent: CSV, Excel, TSV and JSON.",
    "guides": [
      "Short guides",
      "to common spreadsheet problems."
    ],
    "guidesAll": "All guides",
    "faqs": [
      [
        "Are my files uploaded to a server?",
        "No. SheetUtils has no upload step. Your spreadsheet is opened by JavaScript running inside your own browser tab, the work is done on your device, and the finished file is saved straight from your browser. Nothing about the contents of your file is sent anywhere."
      ],
      [
        "Is SheetUtils really free?",
        "Yes. Every tool is free to use, with no account, no limit on the number of files, and no watermark."
      ],
      [
        "Which file types can I use?",
        "CSV, TSV and other delimited text files, Excel workbooks (.xlsx, .xls, .xlsm, .xlsb), OpenDocument spreadsheets (.ods), JSON, Markdown tables and HTML tables. Comma, semicolon, tab and pipe separators are detected automatically."
      ],
      [
        "Is there a file size limit?",
        "There is no fixed limit. The CSV splitter, row counter and large-file viewer read the file in chunks, so files of several gigabytes work. The other tools hold the data in your browser's memory, so their ceiling depends on your device."
      ],
      [
        "Do I need to install anything?",
        "No. SheetUtils works in any modern browser on Windows, macOS, Linux and ChromeOS. You do not need Excel or any other software installed."
      ],
      [
        "Can I use it for confidential or work data?",
        "Because files never leave your computer, there is no copy on someone else's server to worry about. You can confirm this yourself by watching your browser's network panel while a tool runs."
      ]
    ],
    "ctaTitle": "Got a spreadsheet problem? Fix it now."
  },
  "tools": {
    "title": "All Spreadsheet Tools - Free Excel & CSV Utilities",
    "description": "The full list of free SheetUtils tools for Excel, CSV, TSV and JSON files: merge, split, join, clean, sort, filter, convert, compare and view. No upload.",
    "h1": [
      "Every spreadsheet tool,",
      "in one place."
    ],
    "lede": "{n} free tools for Excel, CSV, TSV and JSON files. Each one runs in your browser, so your data is never uploaded."
  },
  "guides": {
    "title": "Spreadsheet Guides - Excel and CSV How-Tos",
    "description": "Clear, practical answers to common Excel and CSV problems: row limits, files too large to open, merging, duplicates, leading zeros and comparing files.",
    "h1": [
      "Guides",
      "for everyday spreadsheet problems."
    ],
    "lede": "Short, practical answers, each with the manual method and the quick one.",
    "read": "Read the guide",
    "related": "Tools for this job",
    "more": [
      "More",
      "guides."
    ],
    "updated": "Updated {date}",
    "by": "By the {name} team"
  },
  "about": {
    "title": "About SheetUtils",
    "description": "SheetUtils is a free collection of spreadsheet tools that run entirely in your browser, so Excel and CSV files never leave your computer.",
    "h1": [
      "Small tools",
      "for annoying spreadsheet problems."
    ],
    "sections": [
      [
        "What SheetUtils is",
        "SheetUtils is a collection of free tools for Excel, CSV, TSV and JSON files. Each tool does one job: merging files, splitting a file that is too big, removing duplicates, comparing two versions, converting between formats, or opening a file that Excel cannot. You drop a file in and get the fixed file back."
      ],
      [
        "How it works",
        "Every tool runs inside your web browser. When you choose a file, it is read by code running on your own device, processed in your browser's memory, and the result is saved directly to your computer. Your file is not sent to a server at any point, which is why there is no upload progress bar and why the tools keep working on large files."
      ],
      [
        "Why it is free",
        "Spreadsheet chores are small problems that should not need an account, a subscription or trust in an unknown server. Because the work happens on your own device, running the tools costs very little, which is what lets them stay free."
      ],
      [
        "Technology",
        "Files are parsed with the SheetJS and Papa Parse libraries, and compressed with fflate. Large CSV files are handled by indexing row positions on disk and reading only the parts that are needed, which is how files of several gigabytes can be split, counted and viewed."
      ],
      [
        "Open source",
        "The whole site is open source under the MIT licence. You can read exactly what happens to a file when you drop it in, check that nothing is uploaded, run your own copy, report a bug or send an improvement."
      ]
    ],
    "sourceCta": "View on GitHub"
  },
  "privacy": {
    "title": "Privacy - Your Files Stay on Your Device",
    "description": "SheetUtils processes spreadsheets entirely in your browser. Files are never uploaded, there are no accounts and no tracking cookies. Read exactly what is collected.",
    "h1": [
      "Privacy,",
      "in plain words."
    ],
    "sections": [
      [
        "Your files",
        "Files you open in SheetUtils are processed in your browser and are never uploaded, transmitted or stored on any server. We cannot see their names, their contents or the results you download. When you close or reload the tab, the data is gone from memory."
      ],
      [
        "Accounts and personal data",
        "There are no accounts. We do not ask for your name, email address or payment details, and we do not use tracking or advertising cookies."
      ],
      [
        "What the server sees",
        "Like any website, the hosting provider that delivers these pages receives standard request information such as your IP address, browser type and the page requested. This is used to serve the site and keep it secure. It contains nothing about the files you process. We also count page views with Vercel Web Analytics, which uses no cookies and does not identify or follow individual visitors. It records which page was opened, never what you do with a file."
      ],
      [
        "Verify it yourself",
        "Open your browser's developer tools, watch the network panel while using a tool, and confirm that no request contains your data."
      ]
    ]
  },
  "notFound": {
    "title": "Page not found",
    "h1": [
      "That page is",
      "not in this sheet."
    ],
    "text": "The link may be old or mistyped. Every tool is listed below."
  },
  "contact": {
    "title": "Contact SheetUtils",
    "description": "Get in touch with SheetUtils: report a bug, suggest a tool or ask how your files are handled. Every message is read by a person.",
    "h1": [
      "Get in touch",
      "with SheetUtils."
    ],
    "cta": "Email us",
    "sections": [
      [
        "Email",
        "The quickest way to reach us is by email at {email}. Bug reports, ideas for new tools, corrections to a guide and questions about the site are all welcome. Every message is read by a person."
      ],
      [
        "Reporting a problem",
        "Tell us which tool you were using, your browser, the kind of file (CSV or Excel, and roughly how large) and what happened compared with what you expected. Please do not attach confidential files. A small made-up example that shows the same problem is more useful and keeps your data private."
      ],
      [
        "Suggesting a tool",
        "Many of the tools here started as a request. If there is a spreadsheet chore you do again and again, describe the file you start with and the file you want to end up with, and we will see whether it fits."
      ],
      [
        "Privacy questions",
        "Files you open in SheetUtils are processed in your browser and are never sent to us, so we cannot look up, recover or delete a file on your behalf. For how the site handles data, see the privacy page, or write to us if something there is unclear."
      ]
    ]
  }
};
