# Spinal Tap

A static learning site about the lumbar spine for people who lift: anatomy, biomechanics, pathology terminology, pain science, rehab evidence, training science and self-coaching. Articles are MDX with inline source citations, evidence cards summarising open-access studies, an embedded 3D human atlas, a worked return-to-lifting plan, and spaced-repetition review of each article's checks.

## Teaching, not diagnosing

This site teaches how the spine works and how the evidence reads. It does not diagnose, does not prescribe a direction of movement, and does not label any movement categorically bad. Nothing here is a verdict on your own tissue. If you have red-flag symptoms (listed on the [plan page](src/pages/plan.mdx)), see a clinician. See [CONTRIBUTING.md](CONTRIBUTING.md) for the hard content rules every article follows.

## Local setup

Node 22 or newer (see `engines` in package.json).

```sh
npm ci                  # Astro site
npm --prefix atlas ci   # human-atlas fork (iframe app under /atlas/)
npm run dev             # Astro dev server
npm run build           # atlas build -> public/atlas, astro build -> dist, pagefind index
```

The first `npm run build` takes about a minute because it builds the atlas. Later builds reuse `public/atlas/` and take about fifteen seconds.

## Verification

These commands define "done". CI runs all of them, with `npx freeweights-evidence check` from the repository root.

```sh
npm test                           # calc, recall and schedule unit tests
node scripts/check-content.mjs     # atlas ids resolve; Check ids unique
(cd ../.. && npx freeweights-evidence check)  # every cited id is an evidence record; cited_in up to date
node scripts/check-links.mjs       # every internal link in dist/ resolves (run after npm run build)
node scripts/check-plan.mjs        # gates and glossary are well-formed; every plan term and source id resolves
```

## Licences

| What | Licence | File |
|---|---|---|
| Code (Astro site, scripts, components) | MIT | [LICENSE](LICENSE) |
| Prose (articles, evidence cards, plan) | CC BY-SA 4.0 | [LICENSE-content.md](LICENSE-content.md) |
| Atlas data (`atlas/`, fork of human-atlas) | CC BY 4.0 | [ATTRIBUTION.md](ATTRIBUTION.md) |

Third-party sources keep their own licences; each one's evidence record (`evidence/sources/<id>.yml` at the repository root) records its licence and `licence.reuse` (`copy`, `summarise` or `link`, which replace tiers A, B and C).

## Layout

- `src/content/articles/<track>/` MDX articles. `src/content/articles/_template.mdx` is the starting shape.
- `src/data/evidence-cards.yml` the evidence cards: which finding of which evidence record each card shows, and its `/evidence/` topic. Records live in the shared evidence base, `evidence/sources/`, read through `@freeweights/evidence` (`src/lib/evidence.ts`).
- `src/pages/plan.mdx` the return-to-lifting plan (read-only); its exit gates live in `src/data/gates.yml` (each with a `plain` reading).
- `src/data/glossary.yml` the vocabulary. `<Term id>` marks a word in prose (popover + drawer via `Glossary.astro`), `<Tag>` renders a provenance label, and `/glossary/` lists every entry. `scripts/check-plan.mjs` validates the file.
- `src/pages/templates/` the downloads page and a printable weekly log sheet. The site stores nothing about readers; they keep their own log.
- `scripts/templates/build-tracker.py` builds `public/templates/spinal-tap-tracker.xlsx` (needs Python with openpyxl and PyYAML). Re-run it after changing `src/data/gates.yml`; the output is committed.
- `atlas/` the 3D atlas, built into `public/atlas/` and embedded as an iframe.
- `scripts/` build and verification scripts.
- `docs/plan.md` the design document.
