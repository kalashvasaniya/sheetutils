# SheetUtils

Free, open-source spreadsheet tools that run entirely in the browser. Like iLovePDF, but for Excel and CSV files.

**[www.sheetutils.com](https://www.sheetutils.com)** · [All tools](https://www.sheetutils.com/tools) · [Guides](https://www.sheetutils.com/guides)

[![SheetUtils: free CSV and Excel tools that run in your browser](https://www.sheetutils.com/en/opengraph-image)](https://www.sheetutils.com)

[![MIT licence](https://img.shields.io/badge/licence-MIT-6e7447)](LICENSE)

Drop in a file, get the fixed file back. No sign-up and no upload: every file is processed on the visitor's own device, so the data never leaves their computer.

## Tools

| Group | Tools |
| --- | --- |
| Combine & split | Merge CSV or Excel files, merge sheets, CSVs to one workbook, split by rows, by sheet or by column value, join two files (VLOOKUP) |
| Clean & edit | Remove duplicates, clean whitespace and empty rows, find and replace (with regex), filter, sort, remove / reorder / rename columns, transpose, random sample, shuffle |
| Convert | CSV, TSV, Excel, JSON, Markdown, HTML, SQL and XML, one file or a batch, plus CSV delimiter changes |
| Compare & inspect | Diff two sheets, view huge CSV and Excel files, count rows |

57 tool pages in total, each published in every supported language.

## How it works

- `lib/sheet.ts` reads and writes the file formats (PapaParse, SheetJS, fflate).
- `lib/scan.ts` builds a byte-offset index of the rows in a delimited file. The viewer, row counter and CSV splitter use it to work on multi-gigabyte files with `File.slice()`, without loading them into memory.
- `lib/ops.ts` holds the pure table operations: merge, join, dedupe, diff, sort, filter and so on.
- `lib/tools.ts` is the registry of tool pages (structure only).
- `lib/i18n/<locale>/` holds all wording: interface strings (`ui.ts`), tool page copy (`tools.ts`), static pages (`pages.ts`) and guides (`guides.ts`).

### Adding a tool page

1. Add an entry to `TOOL_DEFS` in `lib/tools.ts`.
2. Add its copy to `lib/i18n/en/tools.ts`, and to each other language. TypeScript fails the build until every language has it.

Routing, the sitemap, hreflang tags, navigation, the footer, `llms.txt` and internal links all follow from the registry.

### Adding a language

1. Add the code to `LOCALES` in `lib/i18n/config.ts`.
2. Create `lib/i18n/<code>/` with the same four files as `lib/i18n/en/` and register it in `lib/i18n/index.ts`.
3. Run `node scripts/check-i18n.mjs <code>` to verify structure, placeholders and title lengths.

English is served at the root (`/merge-csv-files`); other languages under a prefix (`/es/merge-csv-files`). `proxy.ts` handles the mapping and returns a real 404 for unknown URLs.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests for the processing core
npm run test:i18n  # translation checks
npm run build
```

Browser tests drive every tool in headless Chrome with real files, and need no dependencies beyond a local Chrome:

```bash
npm run build && npx next start -p 4317 &
npm run test:e2e   # all tools, end to end
npm run shots      # screenshots at phone, tablet and desktop sizes, plus an overflow check
```

After a deploy:

```bash
BASE=https://www.sheetutils.com npm run audit:site   # every sitemap URL, link, social card and agent endpoint
npm run indexnow                                     # ask Bing and friends to recrawl
```

Built with Next.js, React and Tailwind CSS.

## Contributing

Bug reports, new tools and translation fixes are welcome. Open an issue or a pull request. Before sending one, run `npm test`, `npm run test:i18n` and `npx tsc --noEmit`.

## License

[MIT](LICENSE). Use it, fork it, run your own copy.

Third-party libraries keep their own licences.
