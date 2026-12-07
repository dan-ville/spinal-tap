# Evidence

One YAML file per source in `sources/`, named by its id: `<first-author>-<year>[-<topic>]`,
lowercase, e.g. `smith-2024.yml`, `smith-2024-volume.yml`. Records are shared: before
adding one, check whether it exists and extend it instead.

## Record format

```yaml
id: smith-2024-volume                  # matches the file name
title: "Full title as published"
authors: [Smith A, Jones B]
year: 2024
venue: "Journal name volume:pages"
doi: "10.xxxx/xxxxx"                    # or null
pmid: "12345678"                       # or null
url: https://pubmed.ncbi.nlm.nih.gov/12345678/
design: meta-analysis                  # meta-analysis | umbrella-review | systematic-review | rct | crossover | cohort | cross-sectional | mechanistic | narrative-review | consensus | preprint
                                       # not studies: guideline | textbook | dataset | media | other
population: "Who was studied, e.g. trained men and women, 18-35 y"
sample: {studies: 30, participants: 900}   # studies: null for a primary study
read_level: full-text                  # full-text | abstract | secondary
licence: {spdx: CC-BY-4.0, reuse: copy}   # optional; reuse: copy | summarise | link
findings:
  - claim: "One plain sentence stating what was found."
    effect: "Effect exactly as reported, e.g. SMD 0.31 (95% CI 0.04 to 0.57)"
    grade: promising                   # established | promising | contested | speculative | convention
    certainty: moderate                # optional: high | moderate | low | very-low, only as the source reports it
    caveats: "Optional: what limits this finding."
limitations:
  - "The limits that matter for using the finding."
topics: [strength/volume]
cited_in: [research/theses/<slug>/chapters/03-volume.md]   # generated: see below
checked: {date: 2026-11-24, by: "verification pass", notes: ""}
```

`findings[].effect` is the number exactly as the source reports it. `read_level` describes where
that number was read. `topics` use `<area>/<subtopic>` slugs so the web app can group records.

- **`licence`** says what an app may do with the source's own text and figures. `spdx` is the SPDX
  identifier where there is one (`CC-BY-4.0`, `CC-BY-NC-SA-3.0-IGO`), otherwise a short plain
  description (`publisher: free to read, all rights reserved`). `reuse` is `copy` (open licence:
  text and figures may be adapted, with attribution), `summarise` (free to read: summarise, cite and
  link, never copy) or `link` (paywalled or terms unconfirmed: link and annotate only). It replaces
  Spinal Tap's tiers A, B and C. Leave it out when nobody has checked.
- **`findings[].grade`** is set by the rubric in [`research/METHODS.md`](../research/METHODS.md#the-grading-rubric),
  which also says how to read sources (`read_level`) and verify their numbers.
- **`findings[].certainty`** is GRADE certainty **only when the source itself reports it**, as a
  guideline or Cochrane review does. `grade` is always this project's own verdict; a certainty this
  project worked out itself is a `grade`, never a `certainty`.
- **Non-study sources** (textbooks, image collections, 3D datasets, guidelines) use `design`
  `textbook`, `media`, `dataset` or `guideline`. Their findings say what the source is used for,
  usually with grade `convention` for settled anatomy.

Quote any text that contains a colon followed by a space (`"1RM: 11 of 20"`). Unquoted, YAML reads
it as a key and value, not as text.

## Tools

The record format is enforced by the `@freeweights/evidence` package (`packages/evidence/`). From the
repository root, after `npm ci`:

```sh
npx freeweights-evidence check                 # format, ids, duplicate DOIs/PMIDs, citations, cited_in
npx freeweights-evidence cite-index --write    # regenerate every record's cited_in
npx freeweights-evidence doi-audit --out r.json   # Crossref: wrong DOIs, retractions, corrections
npx freeweights-evidence oa-lookup --out r.json   # OpenAlex: open-access full texts for records not read in full
```

- **`check` runs in CI** and must pass. It works offline.
- **`cited_in` is generated, never edited by hand.** It lists every file under `research/` that cites
  the record, notes and verification reports included. After adding or removing citations, run
  `cite-index --write`; `check` fails while any list is out of date.
- **Citations:** in Markdown, `[@id]` or `[@a; @b]`; in MDX, `<Source id>` and `<Evidence id>` plus
  the frontmatter `sources` list. Anything inside backticks or a code block is ignored, so
  documentation can show the syntax.
- **`doi-audit` and `oa-lookup` read the network and never edit records.** `doi-audit` also runs
  weekly in GitHub Actions (`.github/workflows/evidence-audit.yml`). OpenAlex works without a key; a
  key, where the environment supplies one, raises the daily budget.
