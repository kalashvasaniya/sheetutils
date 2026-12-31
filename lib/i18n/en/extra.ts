// Copy for the showcase sections of the home page, the grouped navigation
// and the extra structure on tool pages.

export const extra = {
  "nav": {
    "combine": "Combine",
    "clean": "Clean",
    "convert": "Convert",
    "inspect": "Inspect",
    "seeAll": "See all {n} tools"
  },
  "hero": {
    "worksWith": "Works with",
    "orDrop": "Or drop a file below to start"
  },
  "launcher": {
    "pick": "Pick a job",
    "popular": "Popular right now"
  },
  "bento": {
    "title": [
      "From one annoying spreadsheet problem",
      "to a finished file."
    ],
    "sub": "Four kinds of job cover almost everything people need to do to a spreadsheet they have been sent.",
    "count": "{n} tools",
    "combine": [
      "Many files, one file",
      "Merge exports, split the oversized ones, and join two files on a shared column."
    ],
    "clean": [
      "Messy in, tidy out",
      "Remove duplicates, blanks and stray spaces. Sort, filter and reshape columns."
    ],
    "convert": [
      "Any format to any format",
      "CSV, Excel, JSON, Markdown, SQL, HTML and XML, in both directions."
    ],
    "inspect": [
      "See what is inside",
      "Compare two versions, open files Excel cannot, and count rows in seconds."
    ]
  },
  "stats": {
    "tools": "free tools",
    "uploads": "files uploaded, ever",
    "languages": "languages",
    "local": "runs in your browser"
  },
  "marquee": {
    "title": [
      "Every tool,",
      "one click away."
    ],
    "sub": "Each one does a single job and does it properly."
  },
  "rows": {
    "combine": {
      "eyebrow": "Combine",
      "title": "Ten monthly exports become one clean file.",
      "body": "Columns are matched by header name, so files with extra or reordered columns still line up. The header appears once, not ten times."
    },
    "clean": {
      "eyebrow": "Clean",
      "title": "The duplicates you cannot see get caught.",
      "body": "Ignore capital letters and stray spaces when comparing, choose which columns define a duplicate, and keep the first or the last copy."
    },
    "convert": {
      "eyebrow": "Convert",
      "title": "A spreadsheet becomes whatever the next step needs.",
      "body": "JSON for an API, SQL for a database, Markdown for a README. Leading zeros and long IDs survive the trip."
    },
    "inspect": {
      "eyebrow": "Inspect",
      "title": "Two versions, and exactly what changed between them.",
      "body": "Rows are matched by a key column, so a re-sorted file is not reported as completely different. Changed cells show the old and new value."
    },
    "cta": "Try it"
  },
  "mock": {
    "merged": "merged.csv",
    "rows": "{n} rows",
    "removed": "removed",
    "kept": "kept",
    "added": "added",
    "changed": "changed",
    "duplicate": "duplicate"
  },
  "how": {
    "title": [
      "Three steps.",
      "No account."
    ]
  },
  "toolPage": {
    "variants": "Related versions of this tool",
    "guides": [
      "Guides",
      "that go with this tool."
    ],
    "onThisPage": "On this page",
    "theTool": "The tool",
    "howTo": "How to use it",
    "details": "Details",
    "questions": "Questions"
  },
  "guide": {
    "label": "Guide",
    "minRead": "{n} min read",
    "onThisPage": "On this page",
    "inShort": "In short",
    "tip": "Tip",
    "top": "Back to top"
  },
  "toolsPage": {
    "jump": "Jump to"
  }
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };
export type Extra = Widen<typeof extra>;
