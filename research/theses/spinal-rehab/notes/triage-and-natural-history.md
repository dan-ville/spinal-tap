# Chapter 2 research notes: triage, natural history and imaging (Q1-Q4)

Researcher notes behind `chapters/02-triage-and-natural-history.md` (written in step R2W). Step R2S of
the research queue, run 2026-12-10 by the scheduled research session, following
[`../protocol.md`](../protocol.md) sections 4-6 and [`../../../METHODS.md`](../../../METHODS.md) steps
2-4. The model is the scheduled session's runtime-selected model; it is not named in the repository.

**How to read the tags.** Each finding carries `[@id]`, its grade, and the read level of the number:
**FT** = full text read, **ABS** = abstract only, **SEC** = quoted from another paper. Grades are record
grades (one source each); the chapter grade, set in R2W after verification, may be higher where several
records agree. Nothing here has been verified yet: step R2V checks the load-bearing claims.

**Full texts read (2):** Wallwork 2024 (methods, Tables 2-4) and Konstantinou 2018 (results,
discussion), both from Europe PMC. Everything else is abstract-only; see "For the owner" for copies that
would raise grades.

---

## Search log (METHODS step 2)

All searches run 2026-12-10. "Screened" means titles (and abstracts where the title was relevant)
checked against protocol section 4. PubMed results sorted by relevance; Europe PMC by citations.

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 1 | PubMed | `LBP AND ("red flag*"[tiab] OR "cauda equina"[tiab] OR "spinal fracture"[tiab] OR "spinal malignancy"[tiab]) AND ("sensitivity and specificity"[MeSH] OR "diagnostic accuracy"[tiab])` | `(systematic[sb] OR "meta-analysis"[pt] OR "review"[pt]) AND 2015:2026[dp] AND humans[mh]` | 15 | 15 |
| 2 | PubMed | `LBP AND ("red flag*"[tiab] OR "cauda equina"[tiab]) AND ("sensitivity and specificity"[MeSH] OR "diagnostic accuracy"[tiab] OR "likelihood ratio*"[tiab])` | 2015:2026, any design (to catch cohorts) | 46 | 40 |
| 3 | PubMed | `LBP AND ("natural history"[tiab] OR prognosis[MeSH] OR "inception cohort"[tiab] OR "clinical course"[tiab])` | as row 1 | 1,819 | 60 (too broad; replaced by row 4) |
| 4 | PubMed | `("low back pain"[ti] OR "back pain"[ti] OR sciatica[ti] OR radicul*[ti] OR "disc herniation"[ti] OR "disk herniation"[ti]) AND ("natural history"[ti] OR "clinical course"[ti] OR prognosis[ti] OR recurrence[ti] OR "inception cohort"[tiab]) AND (systematic[sb] OR "meta-analysis"[pt] OR cohort[tiab])` | 2015:2026 | 73 | 60 |
| 5 | PubMed | `"intervertebral disc displacement"[MeSH] AND (regression[tiab] OR resorption[tiab])` | 2015:2026 | 576 | 50 |
| 6 | PubMed | `LBP AND (asymptomatic[tiab] OR "routine imaging"[tiab]) AND (MRI[tiab] OR "magnetic resonance"[tiab])` | as row 1 | 56 | 50 (mostly case reports; replaced by row 7) |
| 7 | PubMed | `("low back pain"[ti] OR "back pain"[ti]) AND (imaging[ti] OR MRI[ti] OR radiograph*[ti]) AND outcome*[tiab] AND (systematic[sb] OR "meta-analysis"[pt] OR randomized controlled trial[pt])` | 2009:2026 (to reach the trial meta-analysis behind the guidelines) | 28 | 28 |
| 8 | PubMed | `(weightlift*[tiab] OR powerlift*[tiab] OR athletes[tiab]) AND lumbar[tiab] AND (MRI[tiab] OR "magnetic resonance"[tiab]) AND (asymptomatic[tiab] OR degenerat*[tiab])` | none | 59 | 30 |
| 9 | Europe PMC | `(TITLE_ABS:"low back pain" OR TITLE_ABS:"sciatica") AND (TITLE_ABS:"red flag*" OR TITLE_ABS:"cauda equina") AND (TITLE_ABS:"diagnostic accuracy" OR TITLE_ABS:"sensitivity") AND PUB_YEAR:[2015 TO 2026]` | — | 25 | 25 |
| 10 | Europe PMC | `(TITLE:"low back pain" OR TITLE:"sciatica") AND (TITLE:"clinical course" OR TITLE:"natural history" OR TITLE:"recurrence" OR TITLE:"prognosis") AND (TITLE_ABS:"systematic review" OR TITLE_ABS:"inception cohort") AND PUB_YEAR:[2015 TO 2026]` | — | 15 | 15 |
| 11 | Europe PMC | `(TITLE_ABS:"disc herniation" OR TITLE_ABS:"disk herniation") AND (TITLE:"regression" OR TITLE:"resorption") AND PUB_YEAR:[2015 TO 2026]` | — | 84 | 25 |
| 12 | Europe PMC | `(TITLE:"low back pain" OR TITLE:"back pain") AND (TITLE:"imaging" OR TITLE:"MRI" OR TITLE:"magnetic resonance") AND (TITLE_ABS:"systematic review" OR TITLE_ABS:"meta-analysis") AND PUB_YEAR:[2015 TO 2026]` | — | 28 | 25 |
| 13 | Europe PMC (preprints) | `SRC:PPR AND (TITLE_ABS:"low back pain" OR TITLE_ABS:"disc herniation" OR TITLE_ABS:"sciatica") AND (TITLE_ABS:"red flag*" OR TITLE_ABS:"natural history" OR TITLE_ABS:"clinical course" OR TITLE_ABS:"resorption" OR TITLE_ABS:"asymptomatic")` | — | 49 | 25 (none eligible: case reports, protocols, off-topic) |
| 14 | PubMed (known items) | Author and title lookups: Premkumar 2018, Finucane 2020, Jaeschke 1994, Whiting 2011 (QUADAS-2), Henschke 2009, el Barzouhi 2013, sciatica-course reviews | — | 9 lookups | — |

`LBP` = `("low back pain"[MeSH] OR "low back pain"[tiab] OR "lumbar"[tiab] OR "sciatica"[MeSH] OR "radiculopathy"[tiab])`,
as the protocol defines it. **OpenAlex** was not searched in this run (forward citations of the key
reviews are left for R2V's search for newer or contradicting work). A sciatica natural-history review
was looked for (row 14) and none was found by title; ATLAS (Konstantinou 2018) stands in.

**Departures from the planned queries (protocol section 5):** rows 3 and 6 returned mostly off-topic
records (treatment reviews; case reports), so rows 4 and 7 narrowed them to titles. Row 7 starts in
2009 rather than 2015 so that the trial meta-analysis behind the guidelines (Chou 2009) is found. Three
pre-2015 primary studies (Henschke 2009, el Barzouhi 2013, Chou 2009) are included because the
included reviews rest on them; the protocol allows reference-list sources.

### Step RB additions (2026-12-11)

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 

**Result for chapter 2:** none kept. The only matches near chapter 2's questions were a single case study of
lumbar radiculopathy and a case report; no red-flag, natural-history or imaging study. Details in
`audit.md` section 7.

### PRISMA-style count

| Stage | n |
|---|---|
| Records identified (rows 1-13, with overlap) | 2,873 |
| Titles screened (top of each list) | 448 |
| Abstracts read | 38 |
| Excluded after abstract | 5 (below) |
| Full texts read | 2 |
| Included | 36 (32 new records, 4 existing) |

**Excluded after abstract:** Williams 2013/2023 Cochrane fracture review (CD008643; superseded by
Han 2023, noted in that record); Jenkins 2018 and Downie 2020 (how often imaging is used or
inappropriate, not its effect on outcomes); Djuric 2020 (histology of surgically removed discs; mechanism
only, noted under Q3); Rosenqvist 2023 (adolescents). **Main title-level exclusions:** surgical outcomes
and recurrence after discectomy, specific pathology as the population (spondylolisthesis, infection
case reports, tumours), cervical and thoracic pain, children, imaging technique papers.

---

## Q1. How accurate are red flags for serious spinal pathology?

**Answer in brief:** Serious pathology is rare in primary care back pain (about 1%) and somewhat more
common in emergency departments (about 2.5% to 5%). Most red flags, used alone, are poor at finding
it: many are common in people without serious pathology (false positives) and many people with
serious pathology have none (false negatives). A few flags raise the probability usefully: a history of
cancer (malignancy), significant trauma, age over 70 and long-term corticosteroids (fracture), and
combinations of flags do better than single ones. Cauda equina red flags are more specific than
sensitive, so their absence does not rule cauda equina compression out.

- **Prevalence.** Primary care: 11 of 1,172 (0.9%) had serious pathology, 8 of them fractures, yet
  80.4% had at least one red flag [@henschke-2009-serious-pathology] (promising, ABS). Malignancy in
  primary care LBP 0% to 0.7% [@verhagen-2017-malignancy-red-flags] (ABS); 0.1% to 1.6% across a
  scoping review [@notarangelo-2025-malignancy-red-flags] (ABS). Emergency departments: 2.5% to 5.1% in
  prospective studies, with cord or cauda equina compression 0.1% to 1.9%
  [@galliker-2020-ed-red-flags] (promising, ABS).
- **Fracture.** Han 2023 (Cochrane, 14 studies, no pooling): most red flags were not useful; in primary
  care trauma (+LR 1.93 to 12.85), age over 70 (+LR 11.19, 95% CI 5.33 to 23.51) and corticosteroid use
  (+LR 3.97 to 48.50, very wide CIs) were informative, each from single studies; combinations (older age
  and female sex, +LR 16.17) did better [@han-2023-red-flags-fracture] (promising, ABS). Henschke's
  cohort found the same three [@henschke-2009-serious-pathology].
- **Malignancy.** Only "history of malignancy" and "strong clinical suspicion" had evidence of useful
  accuracy across two or more studies [@verhagen-2017-malignancy-red-flags] (promising, ABS); a 2025
  scoping review agrees and reports a combination (history of cancer plus unexplained weight loss) at
  +LR 10.25 in one study [@notarangelo-2025-malignancy-red-flags] (promising, ABS).
- **Infection.** No accuracy estimate is possible: the evidence is case series. In cases, spinal pain
  (72%) and fever (55%) were commonest; immunosuppression, diabetes and IV drug use the commonest
  risk factors [@yusuf-2019-infection-red-flags] (speculative, ABS).
- **Cauda equina syndrome (CES).** Pooled across 7 studies (569 people referred for MRI): sensitivity
  0.19 to 0.43, specificity 0.62 to 0.88 for reduced anal tone, saddle anaesthesia, urinary retention or
  incontinence, bowel incontinence, leg and back pain [@dionne-2019-ces-red-flags] (promising, ABS).
  Anal tone on rectal examination has sensitivity 0.23 to 0.53 [@tabrah-2022-dre-ces] (promising, ABS;
  authors rate moderate). A 2026 six-item bedside score missed no confirmed CES in one unit
  (sensitivity 100% in 64 cases, specificity 37% to 54%) but needs a clinician and a bladder scan
  [@najjar-2026-sucess] (speculative, ABS).
- **Night pain.** In 9,940 spine-centre patients, night pain without fever or recent infection was a
  false positive for infection more than 96% of the time, and 64% of patients with spinal malignancy
  had no associated red flag [@premkumar-2018-red-flags] (promising, ABS).
- **How to use them.** An international physiotherapy framework says red flags should raise suspicion
  inside a clinical-reasoning pathway, not act as a checklist [@finucane-2020-red-flag-framework]
  (convention).

**Against the plan's list** (glossary `red-flags`: symptoms below the knee; numbness or weakness;
saddle anaesthesia; bladder or bowel change; night pain; fever; unexplained weight loss; trauma):

| Plan flag | What the evidence says (record grades) |
|---|---|
| Saddle anaesthesia, bladder or bowel change | Specific but insensitive for CES [@dionne-2019-ces-red-flags]: a reason to act the same day when present; absence does not reassure. |
| Numbness or weakness | Weakness is in the CES score [@najjar-2026-sucess]; no accuracy evidence for numbness alone was found. Radicular weakness itself usually recovers (Q2). |
| Symptoms below the knee | No accuracy study for serious pathology found. It marks radicular pain, not serious pathology; the plan uses it as a nerve-root signal. R2V should search once more before calling it `convention`. |
| Night pain | Mostly a false positive [@premkumar-2018-red-flags]. |
| Fever | A feature in most infection cases [@yusuf-2019-infection-red-flags]; no accuracy estimate. |
| Unexplained weight loss | Useful mainly combined with a cancer history [@notarangelo-2025-malignancy-red-flags]. |
| Trauma | Informative for fracture [@han-2023-red-flags-fracture; @henschke-2009-serious-pathology]. |
| Not on the plan's list | History of cancer (the best malignancy flag), age over 70, long-term corticosteroids, IV drug use or immunosuppression. |

**Thresholds.** The protocol's likelihood-ratio thresholds now cite
[@jaeschke-1994-diagnostic-lr] (convention, SEC: the paper was not reached; R2V to confirm).
Diagnostic studies are judged on QUADAS-2 [@whiting-2011-quadas2] (record added as the protocol asks).

## Q2. Natural history of non-specific LBP and radicular pain, and recurrence

**Answer in brief:** Acute and subacute low back pain improve a lot in the first 6 weeks and then
plateau at a low average level; persistent pain (over 12 weeks) changes little over the next year.
About half of people with sciatica in primary care improve meaningfully within a year. About two in
three people who recover from an episode have another within a year, and about two in five have one
that limits activity.

- **Acute and subacute LBP** (Wallwork 2024, 47 cohorts, 9,224 people in the meta-analysis): acute
  pain 56 to 26 at 6 weeks to 21 at 52 weeks (0-100), disability 43 to 22 to 17; subacute pain 63 to 29
  to 31, disability 44 to 29 to 25; authors' GRADE moderate [@wallwork-2024-lbp-clinical-course]
  (established, FT). Persistent LBP: pain 56 to 40, disability 57 to 59 at 52 weeks; very low
  certainty (speculative, FT).
- **Emergency department presenters:** pain 71 at presentation, 42 at 1 week, 13.5 at 26 weeks
  [@coombs-2021-ed-lbp-course] (promising, ABS; authors moderate).
- **Averages hide trajectories:** in one Swiss community cohort (176 people), 54% had a mild
  fluctuating course and 33% persistent moderate pain over a year
  [@pfeiffer-2024-acute-trajectories] (speculative, ABS).
- **Sciatica and back-related leg pain** (ATLAS, 609 UK primary care patients, 452 with sciatica): 55%
  improved by 30% or more on the RMDQ at 12 months, in both groups; believing the problem will last a
  long time (OR 0.27) predicted a worse outcome [@konstantinou-2018-atlas-sciatica] (promising, FT).
- **Radicular weakness:** of 40 people with weakness from a herniation, most of those managed without
  surgery regained full strength within a year, mostly in the first 3 months
  [@akuthota-2019-radicular-weakness] (speculative, ABS).
- **Recurrence:** 69% (95% CI 62 to 74) had a new episode within 12 months of recovery, 40% an
  activity-limiting one; median 139 days [@da-silva-2019-lbp-recurrence] (promising, ABS). The earlier
  review found no robust estimate; previous episodes were the only consistent predictor
  [@da-silva-2017-recurrence-review] (speculative, ABS).

**For the plan ("gates not dates"):** natural history gives a population time course (most
improvement in 6 weeks, plateau after) but no individual timeline, and recurrence within a year is the
norm. That supports progressing on how the back responds rather than on a calendar, and expecting
setbacks. It does not test gates against dates (that is Q20, chapter 7). No study was in lifters.

## Q3. Disc herniation regression and whether it tracks symptoms

**Answer in brief:** Roughly 60% to 75% of symptomatic lumbar disc herniations managed without surgery
get smaller on repeat imaging, strongly depending on type (sequestrations nearly always, extrusions about
70%, protrusions 40% to 50%, bulges about 13%), mostly within about 6 months. Whether a herniation has
regressed is only loosely linked to how the person feels: at one year, a visible herniation did not
distinguish people who had recovered from those who had not.

- **Overall rate:** 63% (95% CI 49% to 77%; 38 studies, 2,219 patients) [@wang-2020-regression-meta]
  (promising, ABS); 70.39% (31 studies, 2,233) [@zou-2024-resorption-meta] (promising, ABS); 76.6%
  (34 studies, simple pooling) [@xie-2024-disc-resorption] (promising, ABS); 66.66% (11 studies; CI
  printed as 51% to 69%) [@zhong-2017-resorption] (promising, ABS). The studies overlap heavily.
- **By type:** sequestration 96%, extrusion 70%, protrusion 41%, bulge 13% [@chiu-2015-disc-regression];
  sequestered 93.0%, extruded 70.4%, protruded 52.5%, bulging 13.3% [@rashed-2023-regression-predictors];
  87.77%, 66.91%, 37.53%, 13.33% [@zou-2024-resorption-meta] (all promising, ABS).
- **Timing:** "mainly within 6 months of conservative treatment" [@zou-2024-resorption-meta] (ABS).
  This supports the Spinal Tap article's "most within about six months", which E2 could not find in
  Xie's abstract.
- **Symptoms vs images:** herniation visible at 1 year in 35% with a favourable and 33% with an
  unfavourable outcome (P = 0.70; AUC 0.48) [@el-barzouhi-2013-mri-sciatica] (promising, ABS); the only
  study in a review of repeat MRI that tested the association found none
  [@panagopoulos-2017-mri-change] (promising, ABS).
- **Mechanism (not graded for people):** macrophage infiltration of extruded material is the proposed
  mechanism; a histology study of surgically removed discs found more infiltration in extrusions and
  more size reduction where infiltration was high (Djuric 2020, PubMed 31802274, not recorded) and
  [@xie-2024-disc-resorption] finding 1.

## Q4. Imaging findings without pain, and whether routine imaging changes outcomes

**Answer in brief:** Degenerative findings are common in pain-free people and rise with age; some
(bulge, extrusion, Modic 1, degeneration) are more common in people under 50 with pain, but most
findings predict future pain weakly or not at all. Routine imaging in back pain without red flags does
not improve pain or function, and is followed by more healthcare use and cost.

- **Without pain:** disc degeneration 37% at 20 to 96% at 80 [@brinjikji-2015-degeneration]
  (promising, ABS). **With vs without pain (50 and under):** bulge OR 7.54, extrusion 4.38, Modic 1
  4.01, degeneration 2.24 [@brinjikji-2015-meta] (promising, ABS).
- **Prediction:** most MRI findings do not clearly predict future pain; Modic 1 and degeneration have
  weak associations; herniation, stenosis and nerve root compression did not predict outcomes in people
  with current pain [@han-2023-mri-predict-lbp] (promising, ABS).
- **Routine imaging and outcomes:** no difference in pain or function short or long term (6 trials,
  1,804 people; long-term pain SMD -0.04, 95% CI -0.15 to 0.07) [@chou-2009-imaging-strategies]
  (promising, ABS); slightly worse pain with routine imaging, too small to matter (SMD 0.13 to 0.17)
  [@karel-2015-routine-imaging] (promising, ABS; authors moderate).
- **Consequences:** more healthcare use after MRI or CT and higher costs after X-ray (moderate, per the
  authors) [@lemmers-2019-imaging-costs] (promising, ABS); early MRI associated with 9 to 14 more days
  of work disability in workers' compensation cohorts [@shraim-2021-early-mri-disability] (speculative,
  ABS; confounded by indication).
- **Lifters:** half of the Olympic athletes scanned for spinal complaints in Rio 2016 had moderate to
  severe disease, weightlifters among the highest rates [@wasserman-2018-olympic-spine-mri]
  (speculative, ABS); no study compared lifters with and without pain. Videman 1995 (former athletes,
  weightlifters included) is already a record [@videman-1995-athletes-spine] and belongs to chapter 6.

---

## Spinal Tap text checked against these notes (for R2V and the round's change list)

- `pathology/natural-history-and-resorption`: "most within about six months" is supported by
  [@zou-2024-resorption-meta] (ABS), not by Xie. "Symptoms usually improve before the picture does"
  goes beyond the evidence found: el Barzouhi and Panagopoulos show the two are loosely linked, not
  which comes first. The "two thirds to three quarters" range holds; Wang 2020 (63%) sits just below it.
- `pathology/red-flags`: "the window ... is measured in hours" for cauda equina decompression was not
  searched here (timing of surgery is outside Q1). R2V should check it or chapter 7 should take it.
  The article's list follows the plan's; see the table under Q1 for flags with poor evidence (night
  pain) and good flags it lacks (history of cancer, age over 70, corticosteroids).
- `pathology/degeneration-and-asymptomatic-findings`: numbers match the Brinjikji abstracts.
- `pathology/when-imaging-is-warranted`: its position matches Chou 2009 and Karel 2015; it cites only
  guidelines and Brinjikji, so these two trial meta-analyses could be added.

## For R2V (verification)

1. Load-bearing for the plan: the CES accuracy figures [@dionne-2019-ces-red-flags], the
   night-pain false-positive figure [@premkumar-2018-red-flags], the fracture flags
   [@han-2023-red-flags-fracture], the natural-history means [@wallwork-2024-lbp-clinical-course] and
   the recurrence figures [@da-silva-2019-lbp-recurrence].
2. Read full texts where possible: Han 2023 (PMC10448864; Europe PMC did not serve it), Wang 2020
   (PMC7419225, open), Notarangelo 2025 (PMC12565147, open), Yusuf 2019 (open; check whether its licence
   is CC BY or CC BY-NC), Shraim 2021 (PMC8614033, open), Brinjikji 2015 author manuscripts
   (PMC4464797, PMC7964277; Europe PMC did not serve them).
3. Confirm the Jaeschke 1994 thresholds against the paper.
4. Search for a study of "symptoms below the knee" as a red flag, and run OpenAlex forward citations of
   Wallwork 2024, Han 2023 and Dionne 2019 for newer work.
5. Premkumar 2018's title says prospective, its abstract describes a retrospective review; settle it.
6. Re-screen a sample of 20 excluded titles (protocol section 6).

## For the owner

- **Method gap:** METHODS.md says non-randomised studies start low, but GRADE starts cross-sectional
  diagnostic accuracy studies and prognostic inception cohorts high (Wallwork used the prognostic
  adaptation). This run graded accuracy and natural-history records as if they could start high, and
  most still landed at `promising` because of abstract-only reading, imprecision or risk of bias. A line
  in METHODS.md would settle it.
- **The plan's red-flag list** mixes flags with useful evidence (trauma, saddle anaesthesia, bladder or
  bowel change) with flags that are mostly false alarms (night pain) and omits the best malignancy and
  fracture flags (history of cancer, age over 70, long-term corticosteroids). Whether that changes the
  plan is the synthesis step's call (RS), not this one's.
- **Copies that would raise grades:** Dionne 2019 (Elsevier), Premkumar 2018 (JBJS), Verhagen 2017
  (Pain), el Barzouhi 2013 (NEJM), Chou 2009 (Lancet), Zou 2024 (Clin Spine Surg), Rashed 2023 (J
  Neurosurg Spine). None has an open copy listed by Europe PMC.
