# Domain docs

Single-context layout. These are read by the engineering skills before they explore the code.

- **`GLOSSARY.md`** (repo root): the project's language. Use its terms in issue titles, test names, identifiers and hypotheses, and never the synonyms it marks `_Avoid_`. Missing terms are a signal for the `domain-modeling` skill. The glossary is in English, like the code; it may list the Romanian word the owner uses beside each term.
- **`docs/adr/NNNN-slug.md`:** architecture decision records. Read the ones that touch your area. If your output contradicts one, say so explicitly ("Contradicts ADR-0003, but worth reopening because…").
- **Missing files:** if either doesn't exist, proceed silently. `domain-modeling` creates them lazily, when a term or a decision is actually resolved.
- **Parallel branches** may both create the next ADR number. On merge, renumber yours (`/ship` step 2).
