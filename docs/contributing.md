# Contributing

## Add or update a chapter

1. Update the relevant YAML file under `content/book-intelligence/chapters/`.
2. Update `content/book-intelligence/metadata/chapter-index.json` if chapter route metadata, page ranges, or file paths change.
3. Keep IDs and titles consistent between the index and chapter YAML.
4. Do not add hardcoded chapter lists to UI components. Import the shared chapter data from `lib/book-data.ts` or `lib/chapters.ts`.
5. Run `npm run verify` before opening a pull request.

## Add a playground

- Put the route under `app/playgrounds/<name>/page.tsx`.
- Put interactive UI in `components/`.
- Put reusable calculation logic in `lib/` and test it in `scripts/`.
- Document approximations, excluded costs, and hardware assumptions in the UI and tests.

## Content integrity

Do not add unlicensed book text, scans, figure artwork, code listings, or equation images. Keep inferred learning objectives and proposed relationships clearly labelled as inferences. Automated checks do not replace manual review.
