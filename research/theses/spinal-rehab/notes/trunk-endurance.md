# Chapter 5 research notes: trunk endurance testing (Q12-Q14)

Researcher notes behind `chapters/05-trunk-endurance.md` (to be written in step R5W). Step R5S of the
research queue, run 2026-12-10 by the scheduled research session, following [`../protocol.md`](../protocol.md)
sections 4-6 and [`../../../METHODS.md`](../../../METHODS.md) steps 2-4. The model is the scheduled
session's runtime-selected model; it is not named in the repository.

**How to read the tags.** Each finding carries `[@id]`, its grade, and the read level of the number:
**FT** = full text read, **ABS** = abstract only. Grades are record grades (one source each); the chapter
grade, set in R5W after verification, may differ where several records agree or conflict. Nothing here
has been verified yet: step R5V checks the load-bearing claims.

**What the plan uses these tests for** (`apps/spinal-tap/src/data/gates.yml`, `src/pages/plan.mdx`):
the McGill battery (trunk flexor hold, Biering-Sørensen extensor hold, left and right side bridge) once
in Phase 0, then three ratio gates at the Phase 1 exit (flexor/extensor below 1.0; side bridge/extensor
about 0.75; left and right side bridge within 5%), "ratios held at the monthly retest" at the Phase 2
exit, and a monthly retest in Phase 4. All four gates cite [@mcgill-1999-endurance-norms] alone.

**Thresholds used** (protocol section 3): reliability bands ICC < 0.5 poor, 0.5-0.75 moderate,
0.75-0.9 good, > 0.9 excellent. The protocol asked this step to record a source for them: they are Koo
and Li's [@koo-2016-icc-guideline], who apply the bands to the 95% CI of the ICC, not the point
estimate. A retest change smaller than the minimal detectable change (MDC) is noise. Prediction: AUC
under 0.7 is not useful for an individual decision.

**Full texts read (5):** Martínez-Romero 2020 (reliability meta-analysis, CC BY), Oliveira 2018
(reference values and MDCs), Juan-Recio 2022 (side bridge), Pairot de Fontenay 2023 (responsiveness,
CC BY) and Abdelraouf 2026 (the only lifter sample, CC BY-NC-ND), all from PMC. McGill 1999 itself
(Arch Phys Med Rehabil) has no open copy; its absolute times and the source of the plan's ratio
targets are still unread (see "For the owner").

---

## Search log (METHODS step 2)

All searches run 2026-12-10. PubMed sorted by relevance. "Screened" means titles (and abstracts where
the title was relevant) checked against protocol section 4.

`E` = `("Biering-Sorensen"[tiab] OR "Biering-Sørensen"[tiab] OR "Sorensen test"[tiab] OR "Sørensen test"[tiab] OR "side bridge"[tiab] OR "side plank"[tiab] OR "trunk endurance"[tiab] OR "trunk muscle endurance"[tiab] OR "flexor endurance"[tiab] OR "extensor endurance"[tiab] OR "McGill torso"[tiab] OR "McGill endurance"[tiab] OR "core endurance"[tiab])`

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 1 | PubMed | The protocol's chapter 5 string as written (`"Biering-Sorensen" OR ... OR "McGill"[tiab]) AND (reliab* OR normative OR predict* OR "low back pain")`) | none | 1471 | 120 (mostly the McGill Pain Questionnaire and other off-topic "McGill" hits) |
| 2 | PubMed | `E AND (reliab*[tiab] OR reproducib*[tiab] OR "minimal detectable"[tiab] OR "standard error of measurement"[tiab]) NOT neck[ti]` | none | 88 | 80 |
| 3 | PubMed | `E AND ("low back pain"[tiab] OR "back pain"[tiab]) AND (prospective[tiab] OR predict*[tiab] OR "risk factor*"[tiab] OR cohort[tiab] OR incidence[tiab])` | none | 94 | 80 |
| 4 | PubMed | `("trunk muscle" OR "back muscle" OR "trunk extensor" OR "back extensor" OR "core")[tiab] AND endurance[tiab] AND "back pain"[tiab] AND (systematic review[pt] OR meta-analysis[pt] OR "systematic review"[ti] OR "meta-analysis"[ti])` | none | 18 | 18 |
| 5 | PubMed | `E AND (normative OR "reference values" OR athletes OR powerlift* OR weightlift* OR "resistance-trained" OR "strength athletes" OR military OR firefighters)[tiab]` | none | 161 | 80 |
| 6 | PubMed | `(powerlift* OR weightlift* OR "strength athlete*" OR "resistance-trained" OR CrossFit)[tiab] AND ("Sorensen" OR "Sørensen" OR "side bridge" OR "trunk endurance" OR "trunk muscle endurance" OR "core endurance" OR "flexor endurance")[tiab]` | none | 9 | 9 |
| 7 | PubMed | `("trunk muscle endurance" OR "back muscle endurance" OR "extensor endurance" OR "Sorensen" OR "Sørensen")[tiab] AND "back pain"[tiab] AND (prospective OR "follow-up")[tiab] AND (predict* OR risk)[tiab]` | none | 23 | 23 |
| 8 | PubMed | `("endurance ratio*" OR "flexor/extensor" OR "flexion/extension ratio" OR "flexor-extensor")[tiab] AND (trunk OR torso)[tiab] AND endurance[tiab]` | none | 28 | 28 |
| 9 | PubMed and Europe PMC (known items) | Biering-Sørensen 1984; Luoto / Alaranta 1995 (static back endurance and LBP risk); Alaranta 1994 (norms); McGill 2003 (history of LBP and ratios); Ito 1996 | — | 5 + 1 + 1 + 1 + 1 | 9 |
| 10 | Europe PMC | `(TITLE_ABS:"trunk muscle endurance" OR "back muscle endurance" OR "Sorensen" OR "Sørensen" OR "side bridge" OR "trunk endurance") AND TITLE_ABS:"low back pain" AND (TITLE:"systematic review" OR TITLE:"meta-analysis")`, sorted by citations | — | 16 | 16 |
| 11 | OpenAlex | Forward citations of [@mcgill-1999-endurance-norms] (1074 citing works) filtered by title or abstract `reliability | normative | ratio | predict | reference values`, sorted by citations | — | 240 | 60 |
| 12 | PubMed | `Koo TK` ICC guideline (the protocol's reliability-band source) | — | 1 | 1 |

**Departures from the planned query:** the protocol's string matches "McGill" anywhere, which returns
mostly the McGill Pain Questionnaire (row 1), so rows 2-8 replace "McGill"[tiab] with the test names
and split the three questions. No date limit, as the protocol sets for reliability and norms. Europe
PMC preprints (`SRC:PPR`) were not searched separately; the only preprint met (a medRxiv version of
Shaw 2024) was published.

### Step RB additions (2026-12-11)

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| RB-1 | Europe PMC preprints | `SRC:PPR AND (TITLE_ABS:"trunk muscle endurance" OR TITLE_ABS:"back muscle endurance" OR TITLE_ABS:"Sorensen" OR TITLE_ABS:"Sørensen" OR TITLE_ABS:"side bridge" OR TITLE_ABS:"side plank" OR TITLE_ABS:"trunk endurance" OR TITLE_ABS:"core endurance" OR TITLE_ABS:"flexor endurance" OR TITLE_ABS:"extensor endurance")` | none | 128 | 60 (mostly ecology hits on the Sørensen similarity index; replaced by RB-2) |
| RB-2 | Europe PMC preprints | RB-1 with `"Biering-Sorensen"`, `"Biering-Sørensen"`, `"Sorensen test"`, `"Sørensen test"`, `"endurance ratio"` in place of bare Sorensen, `AND (TITLE_ABS:"back pain" OR TITLE_ABS:"low back" OR TITLE_ABS:lumbar OR TITLE_ABS:reliability OR TITLE_ABS:normative OR TITLE_ABS:athletes)` | none | 21 | 21 |
| 
| RB-M | Europe PMC | Works citing McGill 2003 (`MED/12745684/citations`): 77; the 14 with open full text searched for sentences citing it | 2026-12-11 | 77 | 14 full texts |

**Result for chapter 5:** none kept. RB-2's relevant hits are the medRxiv version of Shaw 2024 (already met,
published), a narrative medRxiv review of the McGill approach (no new data) and an F1000 case-control study of
kinesiophobia and endurance in chronic LBP (`10.12688/f1000research.152751.1`), which adds one more
case-control comparison to Q14 and changes nothing. SportRxiv: no trunk-endurance reliability, norm or
prediction study. **McGill 2003's direction is still unchecked:** none of the 14 open citing papers states
which way the flexion-to-extension ratios differed; one says only that a past-LBP sample showed a
non-significant trend towards side-bridge asymmetry (PMC12621391, citing McGill 2003; secondary). The
record stays `speculative` with no direction.

### PRISMA-style count

| Stage | n |
|---|---|
| Records identified (rows 1-12, with overlap) | 2158 |
| Titles screened | 524 |
| Abstracts read | 42 |
| Excluded after abstract | 9 (below) |
| Full texts read | 5 |
| Included | 29 (28 new records, 1 existing) |

**Excluded after abstract (9):** Shaw 2024 (Biering-Sørensen repeated three times; young adults with
LBP history; mechanism of test time, not Q12-Q14 as asked; kept as a lead for R5V), Lanning 2006
(collegiate athletes, but a 60-second repetition test, not the holds), Reiman 2012 (clinician-held
stabilisation instead of a strap: method variant), Dekkers 2025 (field athletes, McGill ICC 0.80-0.89;
duplicates the meta-analysis and n = 23; listed for R5V), Yentür 2025 (CrossFit vs gym vs inactive;
hold times not in the abstract), Villafañe 2016 (EMG fatigue methods), Smeets 2006 (deconditioning,
not the tests), Berglund 2015 (already a record, [@berglund-2015-deadlift-predictors]; used under Q14),
Demoulin 2006 (narrative appraisal of the Sørensen test; used as background only, no record).
**Main title-level exclusions:** neck flexor and neck extensor tests, children and adolescents,
pregnancy, multiple sclerosis and other specific conditions, ACL and lower-limb injury prediction,
EMG-only studies, intervention trials using endurance only as an outcome, the McGill Pain Questionnaire.

**Existing record used:** [@mcgill-1999-endurance-norms] (abstract only), [@berglund-2015-deadlift-predictors].

---

## Q12. How reliable are the holds, and how big is their measurement error?

**Answer in brief:** Relative reliability (ICC) is good to excellent for all four holds, in people with
and without LBP. Absolute error is large: a change of about 15 s on a side bridge and 20-25 s on the
flexor or extensor hold is needed before a retest shows a real change, more in people with LBP, and one
study puts the between-day critical difference for the Sørensen test at over half the time held. Ratios
of two noisy times are noisier still. The plan's "within 5%" side bridge symmetry gate and "ratios held"
gate ask for precision the tests do not have.

- **Biering-Sørensen, pooled.** Inter-session ICC 0.88 (95% CI 0.80-0.92, I² 89%, 27 cohorts); intra-session
  0.88; inter-tester 0.94 [@martinez-romero-2020-extension-reliability-meta] (promising, FT). Familiarisation
  and positioning aids went with better reliability. In people with LBP, test-retest ICC 0.93-0.97 for
  the extensor hold and 0.90-0.97 for the flexor hold [@denteneer-2018-lbp-test-reliability] (promising,
  ABS); a review of 129 field-test studies rates the Sørensen and sustained flexion tests highly reliable
  and the side bridge moderately [@cuenca-garcia-2022-field-test-reliability] (promising, ABS).
- **Absolute error.** Sørensen SEM 11.6 s (current LBP) to 17.5 s (past LBP, asymptomatic), same session
  [@latimer-1999-sorensen-reliability] (promising, ABS), so an MDC95 of roughly 32-48 s (1.96 × √2 × SEM,
  computed here). Between days 5-10 apart, a critical difference of 57% in chronic LBP and 54% in healthy
  people [@keller-2001-sorensen-critical-difference] (promising, ABS). In healthy adults measured carefully,
  MDC 21 s (extensor), 26 s (flexor), 14-15 s (side bridges) [@oliveira-2018-lumbopelvic-reference-values]
  (promising, FT). Side bridge typical error 11 s with a 6-s drop at the second session
  [@juan-recio-2022-side-bridge-validity] (promising, FT). Evans 2007 also reports "relatively large" SEMs
  for the side bridge and flexor holds [@evans-2007-trunk-endurance-athletes] (promising, ABS); Pairot de
  Fontenay quotes a literature MDC95 range of 29-138 s [@pairot-de-fontenay-2023-endurance-responsiveness] (FT).
- **McGill 1999's own figure.** Reliability coefficients above 0.97 over five days and eight weeks in 75
  students [@mcgill-1999-endurance-norms] (promising, ABS); higher than the pooled estimates above.
- **What the side bridge measures.** Deltoid fatigue and body size explain much of side bridge time
  [@juan-recio-2022-side-bridge-validity] (speculative, FT); psychological factors explain about a fifth of
  "underperformance" on the Sørensen test in chronic LBP [@mannion-2011-psychology-sorensen] (promising, ABS).
- **For the plan (worked here, for R5V to check):** with an MDC of 14-15 s on a 90-s side bridge, a left-right
  difference must exceed about 15% (more on shorter holds: 27% at Oliveira's 55-s mean) before it is distinguishable from noise, three times the gate's 5%. A
  ratio of two holds carries both errors: with SEMs of 9.4 s and 7.7 s on 154-s and 119-s holds (Oliveira
  Table 2), the flexor/extensor ratio (about 1.3) has an SEM of about 0.12 and an MDC95 of about 0.3. "Ratios held at the monthly retest"
  cannot be told apart from noise for changes smaller than that. No source tests the reliability of the
  ratios themselves; none was found.

## Q13. What are normal hold times and ratios in trained adults and lifters?

**Answer in brief:** Healthy and trained samples other than McGill's 1999 students hold the flexor test
longer than the extensor test, giving flexor/extensor ratios of about 1.3-1.5, not below 1.0. Side
bridge/extensor ratios range from about 0.46 to 0.85 across samples. One sample of recreational lifters
(70 people) has flexor about 190 s, extensor about 143 s and side bridges about 87 s. Times fall with age,
differ by sex, and depend on protocol. Nothing ties any ratio to a lower risk or better outcome (Q14).

- **The 1999 students.** 31 men, 44 women; side bridge as a share of extensor/flexor time: men 65% / 99%,
  women 39% / 79%; women held extension longer than men [@mcgill-1999-endurance-norms] (promising, ABS).
  Absolute times and the plan's targets (flexor/extensor below 1.0, side bridge/extensor about 0.75,
  sides within 5%) are not in the abstract. The "below 1.0" and "0.75" targets look like McGill's book
  guidance rather than findings of the paper; R5V must find where they come from.
- **Recreational lifters.** 70 adults (40 men, 30 women) with at least 2 years of resistance training:
  flexor 190-196 s, extensor 140-146 s, side bridges 84-90 s (flexor/extensor about 1.35, side
  bridge/extensor about 0.61, computed from means); hold times rose with absolute squat and bench 1RM
  [@abdelraouf-2026-weightlifters-mcgill] (speculative, FT). The SDs are unusually narrow (R5V).
- **Other athletes.** Male rowers: flexor 177 s, extensor 114 s, side bridges 95-98 s (flexor/extensor
  1.54, side bridge/extensor 0.85) [@chan-2005-rowers-trunk-endurance] (promising, ABS). Elite athletes:
  men and women held the extensor test equally long, women held the side bridge for less time
  [@evans-2007-trunk-endurance-athletes] (speculative, ABS).
- **General adults.** Active men 18-40: flexor 284 s, extensor 195 s, side bridge 89 s; active men 41-65:
  133, 100, 63 s; women similar ratios [@oliveira-2018-lumbopelvic-reference-values] (promising, FT).
  Sørensen means 113 ± 46 s in 561 Nigerian adults, falling with age, longer in men
  [@adedoyin-2011-back-endurance-norms] (promising, ABS); norms by age, sex and occupation in 508 Finnish
  employees [@alaranta-1994-trunk-performance-norms] (promising, ABS); Chinese adults similar to
  non-Chinese samples [@liu-2018-chinese-trunk-endurance] (ABS).
- **For the plan:** the "flexor/extensor below 1.0" gate would fail most healthy and trained people in
  these samples, including the lifters. Whether the McGill 1999 men also had a ratio below 1.0 needs the
  full text.

## Q14. Do the times or ratios separate people with and without LBP, predict it, or track recovery?

**Answer in brief:** People with current or past LBP hold the extensor test for less time on average,
but the tests separate individuals only modestly outside case-control designs. Prospective cohorts
disagree on whether short extensor holds predict first-time LBP; the one systematic review of cohorts
found no relationship. No study was found that tests whether the McGill ratios predict LBP or recovery.
During rehabilitation, endurance gains do not track improvement in pain or disability, and the average
gain after six weeks was below the tests' MDC. This is the plan question that matters most: the evidence
does not support endurance ratios as exit gates.

- **Cross-sectional differences.** Shorter Sørensen times in current and past LBP
  [@latimer-1999-sorensen-reliability] (speculative, ABS); AUC 0.93 in a small case-control sample of
  chronic LBP [@gruther-2009-clbp-endurance-accuracy] (speculative, ABS); AUC about 0.70 in office workers
  with subacute LBP [@del-pozo-cruz-2014-office-worker-endurance] (speculative, ABS); summed four-test time
  AUC 0.72 [@liu-2018-chinese-trunk-endurance] (speculative, ABS); shorter holds in university athletes with
  chronic LBP [@ansari-2025-athletes-sorensen] (speculative, ABS); the prone double leg raise beat the
  Sørensen test [@arab-2007-endurance-test-accuracy] (speculative, ABS). Workers with a past disabling
  episode had "perturbed" flexion/extension endurance ratios [@mcgill-2003-lbp-history-deficits]
  (speculative, ABS); this is the only ratio finding, retrospective and cross-sectional.
- **Prediction of first-time LBP.** For: good back endurance protected men over a year
  [@biering-sorensen-1984-risk-indicators] (speculative, ABS); poor endurance OR 3.4 (1.2-10.0) in 126
  adults [@alaranta-1995-back-endurance-risk] (speculative, ABS); low dynamic trunk plus aerobic or push-up
  fitness HR 2.8 in conscripts [@taanila-2012-conscripts-lbp-fitness] (speculative, ABS). Against: no
  prediction in 43 men [@gibbons-1997-endurance-predictors] (speculative, ABS) or 31 rowers
  [@gonzalez-2018-rowers-lbp-screening] (speculative, ABS); a seven-variable model in 53 police officers
  predicted back injury only modestly [@mcgill-2015-police-back-injury] (speculative, ABS). The review of
  24 LBP cohorts: "strong evidence" of no relationship between trunk endurance and future LBP
  [@hamberg-van-reenen-2007-capacity-review] (promising, ABS). **Chapter grade expected:** prediction is
  `contested` at best for the extensor hold alone, and there is no evidence at all for the ratios.
- **Tracking recovery.** Across 16 exercise trials, changes in back endurance did not correlate with
  changes in pain or disability in any of 7 studies [@steiger-2012-performance-outcome-review] (promising,
  ABS). In 84 military patients, endurance gains after 6 weeks did not correlate with ODI change (r ≤ 0.15),
  no MCID could be set (AUC < 0.70), and mean gains were below the MDC
  [@pairot-de-fontenay-2023-endurance-responsiveness] (promising, FT).
- **Predicting response to deadlift training.** Baseline Sørensen time entered every prediction model in
  the deadlift arm of the one lifting trial [@berglund-2015-deadlift-predictors] (existing record, ABS).
  This is the one place an endurance test bears on the plan's lifting progression, and it is exploratory,
  single-arm and unvalidated.

---

## For R5V (verification)

Load-bearing claims to check against the primary sources and try to refute:

1. McGill 1999: the absolute hold times, the ratios, and the reliability (> 0.97); and whether the
   plan's targets (flexor/extensor below 1.0, side bridge/extensor about 0.75, sides within 5%) are in
   the paper or come from McGill's books (Low Back Disorders, Ultimate Back Fitness). If the latter, the
   gates' `source:` is wrong.
2. That other healthy and trained samples have flexor/extensor ratios above 1.0 (Oliveira Table 3,
   Chan 2005, Abdelraouf 2026; check Abdelraouf's narrow SDs and whether its numbers are plausible).
3. The MDC values (Oliveira Table 2; Latimer's SEMs; Keller's 54-57% critical difference) and the
   arithmetic in Q12 "For the plan" (side bridge symmetry MDC about 15%; ratio MDC about 0.3).
4. Hamberg-van Reenen 2007: the "strong evidence of no relationship" for endurance, which cohorts it
   rests on, and whether newer cohorts change it.
5. Steiger 2012 and Pairot de Fontenay 2023: endurance change does not track outcome.
6. McGill 2003: the direction and size of the "perturbed" ratios in workers with past LBP.
7. Search for newer or contradicting work: any prospective study of the McGill ratios (or of
   left-right side bridge asymmetry) as a predictor of LBP; any study in powerlifters or strongman
   athletes; Dekkers 2025 and Shaw 2024 (excluded above).

Re-screen sample: 20 excluded titles from rows 2, 3 and 5.

## For RC (Spinal Tap text this chapter changes)

- `apps/spinal-tap/src/data/gates.yml`: gates `p1-ratio-flex-ext`, `p1-ratio-bridge-ext`,
  `p1-bridge-symmetry` and `p2-ratios-held` cite only [@mcgill-1999-endurance-norms]; the chapter is
  likely to mark them `convention` at best (no evidence the ratios predict or track recovery) and the
  symmetry and "held" gates as below the tests' measurement error. RS decides keep, change or remove.
- `rehab/return-to-sport-gates`, `self-coaching/the-log`, `self-coaching/weekly-and-block-reviews`,
  `rehab/mcgill-approach-and-critics` and the other articles that cite [@mcgill-1999-endurance-norms]
  (its `cited_in` list): check any wording that treats the ratios as targets or as risk markers.

## For the owner

Copies that would raise read levels (not reachable here):

- **McGill 1999** (Arch Phys Med Rehabil, Elsevier, no open copy): the source of the plan's four
  endurance gates; its absolute times and ratios are needed for R5V.
- **McGill 2003** (Ergonomics, Taylor & Francis): the ratio differences in workers with past LBP.
- **Hamberg-van Reenen 2007** (Pain): which cohorts carry the "no relationship" conclusion.
- **Latimer 1999, Evans 2007, Keller 2001** (measurement error), **Biering-Sørensen 1984** (Spine).
