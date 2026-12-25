# Book intelligence data

This directory is the versioned data layer for the Inference Engineering Playground.

The source extraction bundle contains chapter records, the table of contents, concept and topic indexes, glossary, equations, definitions, practical examples, dependency maps, visual inventories, and validation reports. The manifest in `book-manifest.json` records the chapter order, page ranges, and inventory.

## Source and provenance

The dataset is derived from *Inference Engineering* by Philip Kiely. The project owner confirmed permission to publish the extracted dataset in this repository. Preserve source attribution and any conditions attached to that permission when redistributing.

## Validation status

The extraction reports 127/127 numbered TOC headings represented and 89/89 figure captions inventoried. This is not proof that every paraphrase is accurate. Figure artwork, labels, code listings, and equation images still need manual verification against the source. See the source bundle's validation reports before treating those items as complete.

## Data layout

The original bundle is organized into chapters, metadata, appendices, learning architecture, visual inventory, technical reference, and validation. The UI should consume this data layer without embedding source content directly in components.
