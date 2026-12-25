# Structured source dataset

This directory contains the structured study dataset used by the learning experience. It is the canonical source-data location for chapter records, metadata indexes, glossary and technical references, learning architecture, visual inventory, and extraction validation.

## Data conventions

- Page numbers are printed page numbers from the source.
- Summaries are paraphrased. Exact-quote and original-definition fields are intentionally empty.
- Learning objectives, prerequisites, dependency edges, and playground opportunities are inferred or proposed. They are not presented as statements by the author.
- Extraction flags such as `needs_manual_review`, `not_explicitly_covered`, and `text_complete_visuals_pending` must be preserved.
- A section's introduction and own notes can cover material before its first subsection. Shared page boundaries are expected.

## Publishing and attribution gate

The source book identifies its content as © 2026 and all rights reserved. Do not assume that the presence of paraphrases or this dataset grants redistribution rights. Confirm written permission and any attribution or redistribution conditions with the rights holder before publishing source-derived structure or data. Keep this dataset private until that permission is confirmed.

The website should publish independently authored explanations, examples, diagrams, and tools. Do not reproduce book prose, artwork, code listings, or equation images without permission.

## Data map

- `metadata/`: canonical chapter route index, topic/concept indexes, book metadata, and extraction status.
- `chapters/`: structured chapter summaries and topic records.
- `front-matter/` and `appendices/`: preface, glossary, and recommended reading.
- `technical-reference/`: equations, terminology, definitions, comparisons, and trade-offs.
- `learning-architecture/`: inferred learning objectives, dependencies, examples, and playground opportunities.
- `visual-inventory/`: figure, table, and diagram inventories and recreation planning.
- `validation/`: coverage, missing-content, page-index, and manual-review records.

The application currently reads the chapter index and chapter YAML files for chapter routes. Other indexes remain source/reference data and are validated for parseability; they are not silently presented as fully verified lesson content.
