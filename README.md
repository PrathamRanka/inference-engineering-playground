# Inference Engineering Playground

An independent, interactive learning project about the systems behind serving, optimising, and scaling AI models.

## Stack

- Next.js App Router, React 19, TypeScript
- Tailwind CSS 4 and Lucide icons
- YAML-backed chapter content
- Node.js built-in test runner

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```text
app/                         Next.js routes and global styles
components/                  Shared UI and interactive playgrounds
content/book-intelligence/   Canonical structured content dataset
  chapters/                  Chapter YAML records
  metadata/                  Chapter, topic, and concept indexes
  appendices/                Glossary and recommended reading
  technical-reference/       Equations, terminology, definitions, trade-offs
  learning-architecture/     Inferred objectives and learning relationships
  visual-inventory/          Figure, table, and diagram inventories
  validation/                Extraction coverage and manual-review notes
lib/                         Content loader and playground calculations
scripts/                     Data validation and unit tests
docs/                        Architecture, data catalogue, contribution guide
```

## How content reaches the website

`content/book-intelligence/metadata/chapter-index.json` is the canonical chapter and route index. `lib/book-data.ts` loads each referenced YAML chapter file and builds the shared chapter model. The homepage, static route generation, chapter navigation, and chapter pages all consume that same model.

The remaining source indexes are catalogued in [docs/content-catalogue.md](docs/content-catalogue.md). They are retained as structured reference data but are not all wired to UI features yet. The application does not claim otherwise.

## Interactive playgrounds

- KV cache memory calculator
- Inference systems lab: paging and prefix sharing, LoRA-aware routing, speculative decoding, continuous batching, and GPU memory/throughput intuition
- Quantisation memory and prefill/decode explorer

These are teaching models. Read each playground's assumptions and limitations before treating an estimate as a production measurement.

## Verification

```bash
npm run validate:content
npm run verify
```

The content validator parses all YAML/JSON source files and checks chapter-index links and metadata. The full verification command runs the unit tests, content validation, lint, typecheck, and production build.

## Content integrity and permissions

This is an independent educational project, not affiliated with or endorsed by the book's author or publisher. The structured source dataset includes paraphrased study notes and source-derived organization. Its source documentation identifies the book as all rights reserved and says permission must be confirmed before publishing a site that follows its chapter and section structure. Do not assume permission from repository ownership or from the existence of this dataset. Confirm written permission and comply with its conditions before making source-derived material public.

The website should use independently authored explanations, examples, diagrams, and tools. No book scans, full prose, original figure artwork, code listings, or equation images should be added without permission. Some visual and equation extraction items remain unverified; see [docs/content-catalogue.md](docs/content-catalogue.md) and the validation files.
