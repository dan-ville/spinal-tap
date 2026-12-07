# Contributing

Spinal Tap teaches; it does not diagnose. These rules come from `docs/plan.md` §8 and are not negotiable. Pull requests that break one will be sent back.

## Hard content rules

1. **No diagnosis.** Never tell the reader what is wrong with their tissue. Describe mechanisms, terminology and evidence; route red flags to a clinician via the plan page.
2. **No directional preference.** Do not recommend flexion over extension or the reverse, for anyone.
3. **No movement labelled categorically bad.** Loads and contexts can be discussed; a movement is never "dangerous" or "wrong" in itself. Mark mechanism-only claims `[contested]` where the evidence is.
4. **Every claim carries a source id or a tag.** A claim cites an evidence record id (`evidence/sources/<id>.yml` at the repository root) via `<Source id="…">`, or is tagged `[contested]` (evidence disagrees) or `[heuristic]` (practitioner convention, no study).
5. **Numbers are `[proposed]` until `[measured]`.** Any threshold, percentage or interval that was not measured in a cited study carries `[proposed]`.
6. **`reuse: link` sources (old tier C): link and annotate, never copy.** Cite them with `<Source id>` in a sentence that says what the reader will find there. Do not paraphrase their text at length. Text from `reuse: copy` sources (old tier A) may be adapted with attribution in `LICENSE-content.md`.

Every article has: frontmatter, a `<Lede>`, body, `## Key points`, at least one `<Check id="…">`, and sources listed in frontmatter. Start from `src/content/articles/_template.mdx`.

## Adding a source

Sources are records in the shared evidence base: one YAML file per source in `evidence/sources/` at the repository root. The format, and how to grade a finding, are in `evidence/README.md`. Extend an existing record rather than adding a duplicate. Set `licence: {spdx, reuse}` from the source's licence:

| `reuse` | Was | Meaning | Examples |
|---|---|---|---|
| `copy` | Tier A | Open licence; text may be copied and adapted with attribution | CC BY, public domain |
| `summarise` | Tier B | Open-access literature; summarise, cite, link | PMC articles, CC BY-NC journals |
| `link` | Tier C | Free to read but not open-licensed; link and annotate only | Radiopaedia, paywalled abstracts, unconfirmed licences |

If you cannot confirm the licence by fetching the source, use `link`. To show a finding as an evidence card, add `{id, finding, topic}` to `src/data/evidence-cards.yml` (`finding` is the 0-based index into the record's `findings`; `topic` is treatment, imaging, biomechanics, pain-science, training or return-to-sport) and use `<Evidence id="<record id>" />`. After citing a record, run `npx freeweights-evidence cite-index --write` from the repository root to update its `cited_in`.

## Before opening a PR

```sh
npm run build
npm test
node scripts/check-content.mjs
node scripts/check-links.mjs
node scripts/check-plan.mjs
(cd ../.. && npx freeweights-evidence check)
```

All six must exit 0. CI runs the same commands.
