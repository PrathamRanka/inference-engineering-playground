# Content data catalogue

The canonical dataset lives in `content/book-intelligence/`.

| Area | Purpose | Runtime status |
|---|---|---|
| `metadata/chapter-index.json` | Chapter order, route metadata, page ranges, YAML paths | Loaded by chapter routes and homepage |
| `chapters/*.yaml` | Chapter introductions, sections, concepts, mechanisms, examples | Loaded by chapter routes |
| `metadata/concept-index.json` | Cross-chapter concept index | Source/reference data; not yet a UI feature |
| `metadata/topic-index.json` | Topic lookup index | Source/reference data; not yet a UI feature |
| `metadata/complete-toc.yaml` | Complete table of contents | Source/reference data |
| `appendices/` | Glossary and recommended reading | Source/reference data; no glossary/reading UI yet |
| `technical-reference/` | Definitions, terminology, equations, comparisons, trade-offs | Source/reference data; no reference browser yet |
| `learning-architecture/` | Inferred objectives, dependencies, examples, playground opportunities | Planning/reference data |
| `visual-inventory/` | Figure, table, diagram inventories and recreation plan | Planning/reference data; original assets not included |
| `validation/` | Extraction coverage, page index, missing content, manual review | Human-review evidence; not a claim of correctness |

## Known extraction limitations

The extraction status marks text as complete but visuals and equation images as pending manual review. Figure artwork and labels, selected code listings, and equation images are not included as verified assets. See `validation/missing-content.md` and `validation/manual-review.md` before using any affected material.

A successful automated parse confirms file structure only. It does not verify technical accuracy, source fidelity, or publication permission.
