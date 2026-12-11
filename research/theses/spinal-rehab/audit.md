# Spinal rehab round: evidence audit (step RA)

**Date:** 2026-12-11. **Step:** RA (issue #11), METHODS.md step 7, run before the chapter 8 synthesis.
**Scope:** every evidence record the round's chapters cite: 244 in chapters 2-7, plus 11 method records
cited only in chapter 1 (255 in all). Record ids were taken from the `[@id]` citations in
`chapters/*.md` and `README.md`.

## Summary

| Check | Result |
|---|---|
| `npx freeweights-evidence check` | passes: 942 records, 2,186 citations in 90 files, 0 problems |
| `doi-audit`: DOIs pointing to another paper | none (247 ok; 7 records have no DOI) |
| `doi-audit`: retractions, withdrawals, expressions of concern | none |
| `doi-audit`: DOI not found | 1, `thomas-2026-raise` (an OSF DataCite DOI that Crossref does not hold; it resolves to osf.io/fwaud, the right record) |
| Published corrections or new versions | 9 records; 6 read, 3 listed as unread with the reason (below) |
| Read levels, chapters 2-7 | 53 full text, 189 abstract, 2 secondary (of 244); matches chapter 1 table 1.3 |
| Open full texts for abstract-only records | 96 of 191 open by OpenAlex, 36 with a PubMed Central copy |
| PubMed id | every cited record has one |

No record cited by the round points to the wrong paper, and none is retracted. One correction changes a
result inside a review the round cites (Eckard 2018) without changing the claim used; no chapter claim
or grade changes.

## 1. `check`

`npx freeweights-evidence check` on `main` plus this step's record edits: 942 records; 2,186
citations in 90 files; 11 records cited nowhere; 0 problems. It also runs in CI on this pull request.

## 2. `doi-audit`

Run on 2026-12-11 against Crossref for the 255 records (`--ids` from the chapters' citations).

- **ok:** 247. Every DOI's Crossref title matched the record.
- **No DOI (7):** `alaranta-1994-trunk-performance-norms`, `calhoon-1999-elite-weightlifter-injuries`,
  `cholewicki-1991-powerlifter-loads`, `gibbons-1997-endurance-predictors`, `nice-ng59`, `who-2023-clbp`,
  `zhong-2017-resorption`. All have a PubMed id or an official URL. OpenAlex lists DOIs for three of them
  (Alaranta `10.2340/1650197794211215`, Gibbons `10.2340/165019771997187191`, Zhong
  `10.36076/ppj.2017.1.e45`); step X2 recorded the older ones as having none, so a later step should
  check those three against Crossref before adding them.
- **Not found (1):** `thomas-2026-raise`, DOI `10.17605/OSF.IO/FWAUD`. OSF registers DOIs with DataCite,
  not Crossref; the DOI resolves to osf.io/fwaud, the RAISE page. Not an error.
- **Retracted, withdrawn or under an expression of concern:** none.

## 3. Published corrections

Crossref lists an update for 9 of the 255 records. Each was read, or is listed as unread with the reason.

| Record | Notice | Status | Effect on the round |
|---|---|---|---|
| `hindle-2019-strongman-biomechanics` | Correction, Sports Med Open 2020;6:8 | read (X1) | A table symbol did not display; no numbers change. |
| `rubinstein-2011-cochrane-smt` | New version, CD008112.pub3 (2026) | read (R4S, as `de-zoete-2026-cochrane-smt`) | Chapter 4 uses the 2026 update; Spinal Tap's citation of the 2011 version is already listed for RC. |
| `cuenca-garcia-2022-field-test-reliability` | Correction, Sports Med 2022;52:1981-1982 | read (RA) | The wrong Fig. 2 was printed. The corrected figure puts the Sørensen, flexor and bridge holds at the strong level of evidence, as the abstract says. No change. |
| `eckard-2018-load-injury-review` | Correction, Sports Med 2020;50:1223 | read (RA) | One Table 1 row (a handball shoulder-injury cohort) changes from "no difference" to injury rate nearly twice as high after a 60% or greater weekly load increase (HR 1.91, 95% CI 1.00-3.70). The review's 47-of-57 count may be one study low. The record's claim (most studies find some relationship) and chapter 7's `speculative` claim 13 stand; if anything the correction strengthens the load-spike signal slightly, in shoulders, not backs. |
| `wasserman-2018-olympic-spine-mri` | Correction, PMC5884335 | read (RA) | Fifth author's surname is Abdalkader; record fixed. No number changes. |
| `koo-2016-icc-guideline` | Erratum, J Chiropr Med 2017;16(4):346 | **unread** | PubMed Central serves it as a PDF only (blocked by a bot check here); Europe PMC and Crossref hold no text. Koo is the source of the protocol's ICC bands (chapter 5), so whether the erratum touches the bands matters. |
| `kent-2023-restore` | Two Lancet Department of Error notices (2023;401:2040 and 2023;402:964) | **unread** | No text in PubMed or Crossref; thelancet.com is blocked here. R3V read the accepted manuscript, which predates both notices, so a 13- or 52-week number used in chapter 3 may differ from the corrected version of record. |
| `dionne-2019-ces-red-flags` | Two corrigenda (msksp 2019.07.001 and 2021.102355) | **unread** | Elsevier; no text in Crossref or Europe PMC (already listed by R2V). Chapter 2's cauda equina red-flag claims rest partly on this review. |

The owner can close the three unread items by supplying the notices as PDFs in
`research/corrections/<record>.pdf`, as for X1b.

## 4. Read levels

Chapters 2-7 cite 244 unique records: 53 read in full text, 189 in abstract only, 2 second-hand
(`jaeschke-1994-diagnostic-lr`, `lolli-2019-coupling`). This matches chapter 1's table 1.3.

| Chapter | Full text | Abstract | Secondary |
|---|---|---|---|
| 2 Triage and natural history | 9 | 32 | 1 |
| 3 Pain and education | 7 | 24 | 0 |
| 4 Treatment | 7 | 31 | 0 |
| 5 Trunk endurance | 7 | 29 | 0 |
| 6 Loading and adaptation | 13 | 50 | 0 |
| 7 Return to lifting | 15 | 31 | 1 |

(Records cited in more than one chapter are counted in each.) With the 11 method records cited in
chapter 1 the round cites 255: 56 full text, 197 abstract, 2 secondary.

**Open copies not yet read.** `oa-lookup` (OpenAlex, 2026-12-11) finds an open full text for 96 of the
191 records not read in full; 36 have a PubMed Central copy. Some are load-bearing and were reported as
closed by the chapter steps:

- `hayden-2021-cochrane` (PMC8477273): chapter 1 section 1.6 item 5 says its Cochrane full text could not
  be read; R4V checked its MIDs another way.
- `de-zoete-2026-cochrane-smt` (Erasmus repository copy).
- `owen-2020-bjsm-nma` (PMC7588406), `tataryn-2021` (PMC7940464), `saragiotto-2016-motor-control`
  (PMC8761501), `almeida-2023-mckenzie-cochrane` (PMC10076480), `furlan-2015-cochrane-massage`
  (PMC8734598): chapter 4.
- `koo-2016-icc-guideline` (PMC4913118): the ICC bands.
- `cuenca-garcia-2022-field-test-reliability` (University of Extremadura repository): chapter 5.
- `steffens-2016-lbp-prevention`, `pocovi-2024-walkback`, `whittaker-2025-fair-spine-prevention`:
  recurrence prevention.
- `wood-2019-pne-meta` (Nottingham repository): one of the two verification claims left unchecked.

Step RF (added to the queue) reads the load-bearing ones. The full `oa-lookup` list is not committed; RF
re-runs it with the same `--ids`.

## 5. Items left by earlier steps

These were addressed to RA in the queue's notes. RA is an audit, so it lists them and hands the
searches and reading to follow-on steps rather than doing them.

| Item | From | Status |
|---|---|---|
| Europe PMC preprint searches for chapters 5 and 7 | R1W, R7S, R7V | Not run. Europe PMC answered searches on 2026-12-11. Step RB. |
| SportRxiv for chapters 2-6 | R1W, R6V | Not run (no search API; OpenAlex by DOI prefix works). Step RB. |
| Bone and endplate adaptation to lifting | R6W | Never searched. Step RB. |
| Wood 2019 (chapter 3) and McGill 2003's direction (chapter 5) unchecked | R1W | Wood 2019 has an open repository copy. Step RB. |
| Snook 1998's completion count | R6V | Unchecked. Step RB. |
| Wilson 2020's "periods of load increase" studies | R7V | Unchecked (BJSM closed). Step RB. |
| `owen-2020-bjsm-nma`, `tataryn-2021` lack PubMed ids | R4V | Already fixed: both records have them. |
| Dionne 2019 corrigenda | R2V | Still unread (section 3). |

## 6. Effect on the synthesis

Nothing in this audit changes a chapter claim or grade. Two points for RS:

- Chapter 3's RESTORE numbers and chapter 5's ICC bands each rest on a source with an unread notice
  (section 3). Neither is likely to change a grade, but RS should not call those numbers verified until
  the notices are read.
- 189 of 244 records are abstract only, and 36 have a PubMed Central copy. RF raises the read level of
  the load-bearing ones; RS can run before it, but any RF correction then goes to RC.

## 7. Step RB: searches and checks left by the round

**Date:** 2026-12-11. **Step:** RB (issue #11). Each search is logged in the chapter's notes under "Step RB
additions", with the query as run, hits and the number screened.

| Item (section 5) | What was done | Result | Claim or grade that changes |
|---|---|---|---|
| Europe PMC preprints, chapter 5 | Two `SRC:PPR` searches (128 and 21 hits) | Nothing new: Shaw 2024's preprint (already met), a narrative review, one more case-control study | None |
| Europe PMC preprints, chapter 7 | Three `SRC:PPR` searches: return to lifting (8 hits), flares and monitoring (26) and training load and effort (28; ran after several 500, 503 and 504 errors) | Nothing new: the flare-definition preprint is `suri-2025-flare-definition-validity`, already a record; the load hits are occupational | None |
| SportRxiv, chapters 2-6 | All 573 works under SportRxiv's DOI prefix taken from OpenAlex and screened by keyword (42 topic matches) | None meets protocol section 4: a qualitative study (ch. 3), a feasibility programme without results and an EMG cohort (ch. 4), no endurance-test study (ch. 5), nothing on loading or adaptation (ch. 6) | None |
| Bone and endplate adaptation to lifting (chapter 6) | Four PubMed searches (283, 25, 50 and 53 hits) | 7 new records: six cross-sectional bone density studies in weightlifters and powerlifters, one 5-year MRI cohort of young weightlifters (full text) | **New claims for RS and RC (below).** |
| Wood 2019 (chapter 3) | The two repository copies OpenAlex lists | Both returned 403 here | None: still unchecked, and chapter 3 already does not use its numbers |
| McGill 2003's direction (chapter 5) | Full texts of the 14 open papers that cite it (of 77) | None says which way the ratios differed; one reports a non-significant side-bridge asymmetry trend (secondary) | None: still `speculative`, no direction |
| Snook 1998's completion count | The 2002 follow-up's abstract (same authors) | Confirmed second-hand: 60 of 85 completed (71%). The per-arm split and the pain scale need the closed 1998 full text | None: chapter 6 can stop calling the count unchecked and call the attrition (29%) unexplained by arm |
| Wilson 2020's "periods of load increase" | Repository copies (none holds a file); a PubMed search for prospective load-and-back-injury studies in athletes (13 hits) | Still unchecked. The prospective studies found are in adolescent cricket fast bowlers (bowling workload and lumbar bone stress injury) | None: chapter 7's `speculative` grade for load spikes in lifters stands |

### New claims from the bone and endplate search (for RS and RC)

- **Lifters have denser lumbar vertebrae than non-lifters, and adults who start resistance training gain a
  little: `promising`.** Seven cross-sectional studies agree in direction (+13% in Swedish competitive
  weightlifters [@karlsson-1993-weightlifters-bmd], +23-24% in elite weightlifters
  [@sabo-1996-athletes-lumbar-bmd], higher in junior weightlifters [@conroy-1993-junior-weightlifters-bmd],
  powerlifters [@tsuzuku-1998-powerlifters], and adolescent boys graded by training level
  [@paillard-2022-adolescent-weightlifters-bmd], masters weightlifters above masters runners
  [@erickson-2020-masters-weightlifters-bmd]; the advantage is gone after 65 in former lifters
  [@karlsson-1995-former-weightlifters-bmd]). Each is `speculative` alone: selection, loading during growth,
  abstract only. Trials in adults show small lumbar gains, about 1% [@martyn-st-james-2006-rt-bmd;
  @mages-2021-bmd-men]. Low certainty overall, so "may".
- **The vertebral endplate adapts to lifting: `speculative`** (no study in living humans found).
- **Young competitive weightlifters show frequent disc degeneration on MRI** (12 of 12 by year 4; no control
  group) [@yoshimizu-2022-young-weightlifters-mri]: `speculative`, and on the side of chapter 6's Q17 that finds
  more degeneration in lifters (with Videman 1995). It concerns training during growth.
- **For RC:** `biomechanics/deadlift-and-squat-spinal-loads` says "Vertebral bone, the endplate and the disc
  respond to habitual loading". The bone part now has `promising` support (worded "may", with the size: small
  in adults who start lifting, larger differences in those who trained young); the endplate and disc parts have
  none for lifting. Chapter 6 section 6.8 already lists the disc part.
- **For RS:** chapter 6's open question "Do the vertebral endplate and bone adapt to lifting?" is now answered
  as above.

### Still open after RB

Wood 2019's numbers, McGill 2003's direction, Snook 1998's per-arm attrition and Wilson 2020's load-increase
studies all need closed full texts (the owner could supply them as PDFs).
