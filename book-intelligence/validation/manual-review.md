# Manual review queue

| Kind | Pages | Item |
|---|---|---|
| source_wording | 53, 67 | Attention with a KV cache is called linear; that is the cost per decode step, not of the whole generation. |
| visual | all | Source is a text-only export: no images. Every figure, code listing and equation image needs checking against the PDF. |
| missing_page | 1 | Page 1 could not be read (note in the upload); likely the cover. |
| numbering | 75-86 | Figure number 3.1 is used twice (p.75 MMA, p.78 architecture names). Kept as printed; ids fig-03-001a/b. |
| source_inconsistency | 82, 229 | Text and glossary say 'Grace GPUs' where the Grace CPU appears to be meant. |
| source_inconsistency | 121, 175 | p.175 says MXFP8 is available on Hopper and Blackwell; p.79-81 and p.121 tie it to Blackwell. |
| source_inconsistency | 81, 139 | B200 VRAM is 192 GB on p.81 but the KV example on p.139 uses 180 GB (possibly usable memory). |
| source_wording | 122-124 | 'Granularity' is defined as number of values per scale factor, yet 'more granular' means fewer values per factor. |
| source_wording | 124 | 'Dynamic quantization' is used for mixed precision across components, not the common runtime-activation sense. |
| source_wording | 142 | Minimum-GPU estimate says to multiply precision, parameter count and KV allocation; check Figure 5.11. |
| source_wording | 143 | Parallelism table mentions a backward pass for PP; inference has none. |
| source_inconsistency | 143, 147 | PP described as multi-node only on p.143, but p.80 gives it as the Lovelace multi-GPU fallback; TP is called unsuited to multi-node while TP8PP2 uses TP inside each node. |
| source_arithmetic | 164 | An hour in 'less than four seconds' is given as RTF 1000X; 1000X needs 3.6 s or less. |
| external_check | 84 | Ethernet stated to max out at 100 Gb/s per NIC; faster Ethernet NICs exist. Verify before teaching. |
| external_check | 57 | Diffusion transformer patches described as overlapping; verify against the DiT paper. |
| external_check | 253 | Appendix B title for TeaCache (arXiv 2411.19108) does not appear to match that paper. |
| time_sensitive | 79-91,105-112 | GPU specs, roadmap, engine support and prices date to January 2026 (stated knowledge cutoff of the book). |
| vendor_claim | 10-13,106-112,208 | Performance, uptime and cost claims are the author's/vendor's; present them as such. |
| table_extraction | 79-81 | GPU tables lost the VRAM column header in the text export. |
