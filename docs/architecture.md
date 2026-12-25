# Architecture and data flow

## Runtime flow

```text
content/book-intelligence/metadata/chapter-index.json
                    |
                    v
             lib/book-data.ts
          (server-side YAML loader)
                    |
          +---------+---------+
          |                   |
          v                   v
     lib/chapters.ts     app/chapters/[slug]
          |              generateStaticParams
          v                   |
     app/page.tsx             v
     ChapterCard         Chapter overview UI
          |
          v
   /chapters/{slug}
```

1. The chapter index is the single source for chapter IDs, route slugs, display titles, page ranges, subtitles, descriptions, and YAML file paths.
2. `lib/book-data.ts` reads the index and parses each referenced chapter YAML file on the server.
3. `lib/chapters.ts` is a compatibility re-export for components that need the chapter list.
4. The homepage renders cards from that same chapter array. Static route generation and chapter pages also use the same array, so navigation and page content cannot drift into separate hardcoded lists.
5. Chapter pages render the structured introduction, concepts, mechanisms, examples, sections, nested topics, and source page references.

## Repository boundaries

- `app/`: route entry points and global styles.
- `components/`: reusable UI and interactive playgrounds.
- `lib/`: server-side content loading and pure calculation logic.
- `content/book-intelligence/`: canonical structured source dataset.
- `scripts/`: validation and unit tests.
- `docs/`: architecture, data catalogue, and contributor guidance.

Do not copy source dataset files into a second `data/` directory. Add new chapter route metadata to the chapter index and keep its referenced YAML file in the chapter directory.

## Playground data flow

Playground pages import their interactive components. Components call pure functions from `lib/` where calculation logic exists. Unit tests exercise those pure functions. Playground estimates must label assumptions and avoid presenting simplified estimates as measured hardware performance.

## Validation

Run `npm run validate:content` to parse every YAML/JSON data file and check chapter-index references, IDs, titles, slugs, page ranges, and required route metadata. Run the full CI suite with `npm run verify`.
