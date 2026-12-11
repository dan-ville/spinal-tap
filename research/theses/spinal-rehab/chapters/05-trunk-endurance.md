# Chapter 5. Trunk endurance testing

*First draft, step R5W, 2026-12-10. Written from the search notes
([`../notes/trunk-endurance.md`](../notes/trunk-endurance.md), step R5S) and the verification report
([`../verification/trunk-endurance.md`](../verification/trunk-endurance.md), step R5V), under
[`../protocol.md`](../protocol.md) and [`../../../METHODS.md`](../../../METHODS.md).*

## Abstract

Spinal Tap's plan measures trunk endurance with McGill's battery of four timed holds (trunk flexor hold,
Biering-Sørensen extensor hold, left and right side bridge) in Phase 0, and turns the results into four
exit gates: at the end of Phase 1, a flexor/extensor ratio below 1.0, a side bridge/extensor ratio of
about 0.75 and left and right side bridges within 5% of each other; at the end of Phase 2, "ratios held
at the monthly retest". All four gates cite McGill's 1999 student norms. This chapter asks three
questions from the protocol. **Q12:** how reliable are the holds, and how large is their measurement
error? **Q13:** what are normal times and ratios in trained adults and lifters? **Q14:** do the times or
ratios separate people with and without low back pain (LBP), predict it, or track recovery?

The holds rank people consistently from one day to the next, but a single person's time moves a lot: in
healthy adults measured carefully, a change must exceed about 15 s on a side bridge and 21-26 s on the
flexor or extensor hold before it is more than noise, and more in people with LBP. A 5% left-right
difference and a small change in a ratio are inside that noise. The ratio targets are McGill's clinical
guidance, built on his 1999 sample, not findings that anyone has tested; in that guidance the side bridge
rule is an upper limit ("below 0.75"), not a target. McGill's students held the flexor test for less time
than the extensor test, but most samples since, including recreational lifters, hold it longer (ratios
about 1.2-1.5), so the "below 1.0" gate would fail most healthy, trained people. Whether a short extensor
hold predicts first-time LBP is contested; no study tests the McGill ratios as predictors of LBP, and the
one prospective cohort that tested a ratio (swimmers, any injury) found the opposite direction to the
plan's. Endurance gains during rehabilitation do not track improvement in pain or disability. The
evidence does not support the ratios as exit gates; the holds may still serve as a cheap, reliable
description of training capacity.

## How to read the numbers in this chapter

Citations are evidence-record keys such as [@oliveira-2018-lumbopelvic-reference-values]. **Unmarked
numbers** were read in the full text of the source. A **dagger (†)** marks a number read only in an
abstract. Grades follow METHODS.md: **established** (high or moderate certainty), **promising** (low),
**contested**, **speculative** (very low) and **convention** (no comparative evidence). Wording matches the
grade: "probably" for established, "may" or "the evidence suggests" for promising, "very uncertain" for
speculative. Ratios computed here from published group means are marked "computed here".

**Thresholds** (protocol section 3). Reliability bands are Koo and Li's: an intraclass correlation (ICC)
below 0.5 is poor, 0.5-0.75 moderate, 0.75-0.9 good and above 0.9 excellent, judged on the 95%
confidence interval of the ICC, not its point estimate [@koo-2016-icc-guideline]. The bands are a
convention; they describe how well a test ranks people, not how precisely it measures one person. For
one person, the measure is the minimal detectable change (MDC95, 1.96 × √2 × the standard error of
measurement, SEM): a retest change smaller than the MDC is noise. For prediction, an area under the
curve (AUC) below 0.7 is not useful for an individual decision.

**Three caveats apply throughout.**
- *The source behind the gates is closed.* McGill 1999's full text could not be reached; its absolute
  times and its own ratio table were not read. Its abstract gives side bridge times as percentages of the
  extensor and flexor times, from which the flexor/extensor ratios below are computed.
- *Indirectness.* Reliability and norms come mostly from students, healthy adults, athletes and patients.
  One sample of recreational lifters exists and has internal problems (section 5.2). No study was found
  in powerlifters or strongman athletes.
- *Read levels.* Of the 36 records cited, 7 were read in full text and 29 in abstract only. The reviews
  that carry the prediction and recovery conclusions (Hamberg-van Reenen 2007, Steiger 2012) were read in
  abstract only.

---

## 5.1 Reliability and measurement error (Q12)

### Relative reliability

The holds may rank people consistently between sessions (promising). Pooled over 27 cohorts, the
Biering-Sørensen hold has a between-session ICC of 0.88 (95% CI 0.80-0.92), with high heterogeneity (I²
89%); within a session 0.88 (0.83-0.92) and between testers 0.94 (0.84-0.98)
[@martinez-romero-2020-extension-reliability-meta]. On Koo's rule the between-session interval sits in
the "good" band. Familiarisation and positioning aids went with better reliability (speculative,
moderator analysis). In people with LBP, test-retest ICCs are 0.93-0.97† for the extensor hold and
0.90-0.97† for the flexor hold, but once study quality and protocol consistency are taken into account no
test reached good intra-rater reliability† [@denteneer-2018-lbp-test-reliability]. A review of 129
field-test studies rates the Sørensen and flexion holds highly reliable and the side bridge moderately†
[@cuenca-garcia-2022-field-test-reliability]. In healthy adults the four holds had ICCs of 0.84-0.96
[@oliveira-2018-lumbopelvic-reference-values], and the side bridge 0.81 a week apart
[@juan-recio-2022-side-bridge-validity].

McGill's own figure, reliability coefficients above 0.97† over five days and eight weeks in 75
students [@mcgill-1999-endurance-norms], is higher than any pooled estimate. The plan's
`rehab/return-to-sport-gates` article leans on it ("its day-to-day reliability was measured"); the later
literature agrees the holds are reliable in this relative sense, at a lower level.

### Absolute error

For one person, the error is large (promising). The table gives the between-session error of each hold in
the most careful healthy sample:

| Hold | SEM (s) | MDC95 (s) | Mean hold in that sample (s) |
|---|---|---|---|
| Side bridge, right | 5.5 | 15.1 | about 56 |
| Side bridge, left | 5.1 | 14.0 | about 56 |
| Trunk flexor | 9.4 | 26.0 | 154 |
| Biering-Sørensen | 7.7 | 21.4 | 119 |

[@oliveira-2018-lumbopelvic-reference-values]. Error is larger elsewhere. In people with current LBP the
Sørensen SEM was 11.6 s†, and 17.4-17.5 s† in people with past LBP and in pain-free controls, within one
session [@latimer-1999-sorensen-reliability], which gives an MDC95 of roughly 32-48 s (computed here).
Between days 5-10 apart, a person's Sørensen time had to change by 57%† (chronic LBP) or 54%† (healthy)
to exceed measurement error, even with ICCs of 0.93-0.98†
[@keller-2001-sorensen-critical-difference]. The side bridge's typical error was 11 s, and the mean time
fell by 6 s at the second session [@juan-recio-2022-side-bridge-validity]; Evans 2007 also reports
"relatively large" SEMs for the side bridge and flexor holds† [@evans-2007-trunk-endurance-athletes].
Pairot de Fontenay quotes a published MDC95 range of 29-138 s across the holds
[@pairot-de-fontenay-2023-endurance-responsiveness].

### What a hold measures

A hold time is not only trunk endurance. Side bridge time was predicted as much by deltoid fatigue as by
the obliques, and partly by body mass and trunk height [@juan-recio-2022-side-bridge-validity]
(speculative). In chronic LBP, psychological disturbance and negative back beliefs explained 22%† of the
gap between actual and EMG-predicted Sørensen time [@mannion-2011-psychology-sorensen] (promising). Both
add to the variability of a retest that the plan reads as a change in the trunk.

### What this means for the plan's gates

Worked from Oliveira's SEMs (R5V re-computed both):

- **Side bridge symmetry (gate `p1-bridge-symmetry`, "within 5%").** The error of a left-minus-right
  difference is √(5.46² + 5.06²) = 7.4 s, so a difference must exceed about 14.6 s to be told from zero.
  That is 26% of Oliveira's 56-s mean hold and 16% of a 90-s hold, three to five times the gate's 5%. A
  lifter cannot reliably pass or fail this gate on one test.
- **Ratios (gates `p1-ratio-flex-ext`, `p1-ratio-bridge-ext`, `p2-ratios-held`).** A flexor/extensor ratio
  of 1.30 (154 s over 119 s) carries a relative SEM of √((9.38/154.2)² + (7.73/118.6)²) = 0.089, so an SEM
  of 0.12 and an MDC95 of about 0.32. A ratio of 0.9 and one of 1.1 cannot be told apart on a single
  retest, and "ratios held" cannot detect a change smaller than about a third of a unit. These are
  healthy adults tested by trained examiners; for a lifter with back pain testing alone, the error is
  larger.

That the symmetry and "ratios held" gates ask for more precision than the tests have is `promising`
(arithmetic on one full-text sample, consistent with the other error estimates). No source tests the
reliability of the ratios themselves.

---

## 5.2 Normal times and ratios (Q13)

### Where the plan's targets come from

The three ratio targets are McGill's clinical guidance (convention). McGill 1999's full text was not
reachable, but a narrative review read in full states the same three rules, "flexion/extension < 1.0 and
lateral/extensor < 0.75, and the lateral tests should be nearly symmetrical (< 0.05)", and cites McGill's
textbook *Low Back Disorders* (2nd ed., 2007) and the 1999 paper together
[@brumitt-2013-core-stabilization]. Three things follow:

- The rules are guidance built on normative data, offered as signs of "muscular imbalance"; no study
  found tests whether meeting them changes pain, injury or recovery.
- The side bridge rule is an upper limit, "< 0.75". The plan turned it into a target, "about 0.75". In
  McGill's own students the side bridge was 65%† of the extensor time in men and 39%† in women
  [@mcgill-1999-endurance-norms], both below 0.75, so "about 0.75" is not the 1999 mean either.
- The same percentages imply flexor/extensor ratios of 0.66 in men and 0.49 in women (computed here from
  the rounded abstract values) [@mcgill-1999-endurance-norms]. "Below 1.0" matches McGill's sample. It
  does not match most later ones.

### Later samples

The flexor/extensor ratio probably depends on the sample and on how the flexor test is done, and most
samples since 1999 sit above 1.0 (established, as a description):

| Sample | Flexor (s) | Extensor (s) | Side bridge (s) | Flexor/extensor | Side bridge/extensor | Source |
|---|---|---|---|---|---|---|
| McGill 1999, 75 students | full text | full text | full text | 0.66 men, 0.49 women (computed) | 0.65 men, 0.39 women† | [@mcgill-1999-endurance-norms] |
| Healthy adults, 8 groups by age, sex and activity | e.g. 284 (active men 18-40) | 195 | about 89 | 1.18-1.53 | 0.42-0.74 | [@oliveira-2018-lumbopelvic-reference-values] |
| Male rowers | 177† | 114† | 95-98† | 1.54† | 0.85† | [@chan-2005-rowers-trunk-endurance] |
| 170 competitive swimmers | 149 | 99 | — | 1.50 | — | [@zadeh-2026-swimmers-screening] |
| 70 recreational lifters, 2+ years' training | 190-196 | 140-146 | 84-90 | about 1.35 | about 0.61 | [@abdelraouf-2026-weightlifters-mcgill] |

Ratios are computed here from group means where the source does not give them. The flexor test differs
between studies (McGill's 60° hold with the support removed, the Shirado test, sit-up holds), and a ratio
depends on it; that explains part of the gap, and it also means a ratio threshold set on one protocol
does not carry to another.

**Lifters.** The one lifter sample held the flexor test longer than the extensor test and each side
bridge for about 60% of the extensor time; raw hold times rose with absolute squat and bench one-rep
maximum (r = 0.71 for squat) [@abdelraouf-2026-weightlifters-mcgill]. It is very uncertain whether these
are typical lifter values (speculative): the participants were young (mean age about 20.5), the
coefficients of variation (13-17%) are far narrower than in any other sample (30-70%), and a group
defined as BMI above 28.2 reports a mean of 28.9 with SD 3.1, which a group cut at 28.2 cannot have
(R5V). On these numbers, a typical recreational lifter fails the plan's flexor/extensor gate and sits
well below its side bridge "target".

### Age, sex and population

Hold times may fall with age and differ by sex (promising). Older adults held about half as long as
younger adults on the flexor and extensor tests, and active adults longer than inactive
[@oliveira-2018-lumbopelvic-reference-values]. Sørensen means were 113 ± 46 s† in 561 Nigerian adults,
falling with age and longer in men [@adedoyin-2011-back-endurance-norms]; norms by age, sex and
occupation exist for 508 Finnish employees† [@alaranta-1994-trunk-performance-norms]; Chinese adults
gave values similar to other samples† [@liu-2018-chinese-trunk-endurance]. McGill's women held the
extensor test longer than his men† [@mcgill-1999-endurance-norms]; elite female athletes held the side
bridge for less time than male athletes but the extensor test as long†
[@evans-2007-trunk-endurance-athletes] (speculative). The direction of sex differences varies between
samples and tests.

**Left-right symmetry.** In 545 healthy cadets, left and right side plank times showed no clinically
relevant difference† [@lopes-2021-navy-cadets-norms] (speculative). Healthy people are near
symmetrical; how near, against the 15-s MDC, is not reported.

---

## 5.3 Do the holds separate, predict or track LBP? (Q14)

### People with and without LBP

People with chronic LBP may hold the extensor test for less time on average in clinical samples
(promising for the group difference), but the holds separate individuals only modestly outside small
case-control designs, and the evidence is very uncertain (speculative):

| Study | Design | Separation |
|---|---|---|
| [@latimer-1999-sorensen-reliability] | current, past and no LBP | pain-free group held longer than both LBP groups† |
| [@gruther-2009-clbp-endurance-accuracy] | small case-control, chronic LBP | AUC 0.93† |
| [@del-pozo-cruz-2014-office-worker-endurance] | office workers, subacute LBP | AUC about 0.70† |
| [@liu-2018-chinese-trunk-endurance] | summed four-hold time | AUC 0.72† |
| [@ansari-2025-athletes-sorensen] | university athletes, chronic LBP | shorter holds† |
| [@arab-2007-endurance-test-accuracy] | clinical sample | prone double leg raise beat the Sørensen test† |
| [@bayartai-2023-sorensen-radicular] | 3385 Finnish adults, population | associated with radicular pain (5% lower odds per 10 s), not clearly with non-specific LBP (OR 0.98-0.99 per 10 s) |

Case-control designs with extreme groups inflate AUCs; the largest and least selected sample found no
association with non-specific LBP. The only ratio finding is retrospective: workers with a past disabling
episode had "perturbed" flexion-to-extension endurance ratios† [@mcgill-2003-lbp-history-deficits]. The
abstract gives no direction or size and the full text was not reachable, so it cannot be cited for a
direction (speculative).

### Predicting first-time LBP

Whether a short extensor hold predicts first-time LBP is `contested`. For: good back endurance protected
men over a year† [@biering-sorensen-1984-risk-indicators]; poor static endurance went with an OR of 3.4
(1.2-10.0)† for first-time LBP in 126 adults [@alaranta-1995-back-endurance-risk]; low trunk fitness
combined with low aerobic or push-up fitness gave a hazard ratio of 2.8† in conscripts
[@taanila-2012-conscripts-lbp-fitness]. Against: no prediction in 43 men†
[@gibbons-1997-endurance-predictors] or 31 rowers† [@gonzalez-2018-rowers-lbp-screening]; a
seven-variable model in 53 police officers predicted back injury only modestly†
[@mcgill-2015-police-back-injury]. The one systematic review of prospective cohorts (24 LBP cohorts)
found "strong evidence" of no relationship between trunk muscle endurance and future LBP†, with a caution
about heterogeneity [@hamberg-van-reenen-2007-capacity-review] (promising). Which of its cohorts used the
holds is in the full text, which was not read. The positive cohorts are small, old and single; the
review's conclusion is a best-evidence synthesis, not GRADE, and its search ends around 2005.

### Do the ratios predict anything?

No study was found that tests whether the McGill ratios, or left-right side bridge asymmetry, predict
LBP. The one prospective test of a McGill-battery ratio is in 170 swimmers followed for nine months: a
*larger* flexor share of flexor-plus-extensor time went with fewer injuries (adjusted OR 0.957 per
percentage point, 95% CI 0.922-0.992); injured swimmers had a flexor/extensor ratio of about 1.21 and
uninjured swimmers about 1.63 (computed here) [@zadeh-2026-swimmers-screening]. The outcome was any
injury (57% shoulder, 8 lumbar), and the model was LASSO-selected and not validated, so it is very
uncertain (speculative). It does not support "flexor below extensor" as protective; if anything it
points the other way. That the ratios or symmetry predict LBP has no evidence for it (convention).

### Tracking recovery

Hold times may not track recovery (promising). Across exercise trials for chronic LBP, changes in back
muscle endurance did not correlate with changes in pain or disability in any of 7 studies that reported
it† [@steiger-2012-performance-outcome-review]. In 84 military patients after a six-week programme:

| Hold | Before (s) | After (s) | Gain against MDC | Correlation of gain with ODI change |
|---|---|---|---|---|
| Biering-Sørensen | 79 | 97 | below | r = 0.09-0.15 across the four holds, none significant |
| Trunk flexor | 81 | 123 | above Oliveira's 26 s | |
| Side bridges | 60 | 70 and 76 | below | |

No endurance threshold separated patients who improved from those who did not (AUC < 0.70)
[@pairot-de-fontenay-2023-endurance-responsiveness]. The authors say all four gains were below the MDC;
the flexor gain exceeds the lower published MDCs, so three of four is the accurate count (R5V). In 139
patients, bridge holds including the side bridges changed with treatment but separated improvers poorly
(AUC 0.56-0.61†; right side bridge cut-off 29.5 s, sensitivity 55%†, specificity 67%†)
[@vanti-2025-bridge-responsiveness]. A lifter whose pain has settled may still fail a ratio gate, and one
whose ratios pass may still be in pain; neither result says much about the back.

### Predicting response to lifting

In the one lifting trial, baseline Sørensen time entered every regression model for activity,
disability and pain after deadlift training† [@berglund-2015-deadlift-predictors]. It is very uncertain
(speculative): exploratory, single-arm, unvalidated. It is the only place an endurance test bears on the
plan's lifting progression, and it concerns the extensor time, not a ratio.

---

## 5.4 The plan's endurance rules, graded

| Rule (`gates.yml` id) | What the evidence says | Grade |
|---|---|---|
| McGill battery at Phase 0 as a baseline | Reliable in the relative sense (ICC good); cheap; describes capacity | promising (as measurement) |
| Flexor/extensor below 1.0 (`p1-ratio-flex-ext`) | McGill's guidance on one student sample; most healthy and trained samples, lifters included, sit at 1.2-1.5; one prospective ratio cohort points the other way; MDC of the ratio about 0.3 | convention |
| Side bridge/extensor about 0.75 (`p1-ratio-bridge-ext`) | The source rule is an upper limit (< 0.75), not a target; McGill's own means were below it | convention |
| Left and right side bridge within 5% (`p1-bridge-symmetry`) | No evidence asymmetry matters; the gate is three to five times finer than the test's error | convention, below measurement error |
| Ratios held at the monthly retest (`p2-ratios-held`) | Changes under about 0.3 cannot be detected; endurance change does not track recovery | convention, below measurement error |
| Monthly retest in Phase 4 | Same error; no evidence that monitoring the ratios changes outcomes | convention |

All four gates cite only [@mcgill-1999-endurance-norms]; the rules themselves come from McGill's textbook
via [@brumitt-2013-core-stabilization]. RS decides keep as convention, change or remove (protocol section
8).

---

## 5.5 Critical appraisal

**Risk of bias.** These are measurement and prognostic studies, so RoB 2 does not apply; the relevant
problems, by QUADAS-2 and prognostic-cohort domains as far as abstracts show them:
- *Selection:* the diagnostic studies with the highest AUCs are small case-control samples (spectrum
  bias). McGill's norms are 75 volunteers from one university. The lifter sample is a convenience
  sample of young adults.
- *Index test:* protocols differ (flexor test angle, Sørensen strap and arm position, side bridge on knees
  or feet, familiarisation trials), which matters both for norms and for ratios.
- *Outcome:* LBP definitions vary across the prediction cohorts; the swimmer cohort counts any injury.
- *Analysis:* the swimmer and police models were selected from many candidates without external
  validation; Berglund's predictors are exploratory.

**Inconsistency.** Between-session reliability is heterogeneous (I² 89%). Prediction findings point both
ways; that is why the extensor-hold claim is `contested`.

**Imprecision.** Most prediction cohorts are small (31-126 people) with wide intervals (Alaranta's OR
1.2-10.0). The MDC and ratio arithmetic rest on one careful sample; other samples suggest larger errors.

**Indirectness.** No study in powerlifters or strongman athletes; one questionable sample of recreational
lifters; most prognostic work in workers, conscripts and athletes of other sports.

**Read levels.** Of 36 records cited, 7 were read in full text (Oliveira 2018, Martínez-Romero 2020,
Juan-Recio 2022, Pairot de Fontenay 2023, Abdelraouf 2026, Brumitt 2013, Zadeh 2026) and 29 in abstract
only. McGill 1999, McGill 2003, Hamberg-van Reenen 2007 and Steiger 2012 were not reachable and would
change what can be said: McGill 1999's own ratio table, McGill 2003's direction, and which cohorts and
trials carry the two "no relationship" conclusions.

**Search.** R5S's planned query matched mostly the McGill Pain Questionnaire and was split into
test-name queries (notes, departures). R5V's re-screen of 20 excluded titles kept two (Vanti 2025,
Bayartai 2023), and its targeted searches found one prospective ratio study (Zadeh 2026) and none in
powerlifters.

## 5.6 Spinal Tap text this chapter changes (for RC)

Listed for the round's change list; nothing in the app is edited by this step.

- **`apps/spinal-tap/src/data/gates.yml`:**
  - `p1-ratio-flex-ext`, `p1-ratio-bridge-ext`, `p1-bridge-symmetry`, `p2-ratios-held`: tag `convention`
    (or whatever RS decides), and cite `brumitt-2013-core-stabilization` (McGill's textbook rule) as well
    as `mcgill-1999-endurance-norms`.
  - `p1-ratio-bridge-ext` says "about 0.75" and its plain text "about three-quarters as long"; the source
    says below 0.75.
  - `p1-bridge-symmetry` and `p2-ratios-held` ask for differences smaller than the tests can detect
    (section 5.1).
- **`rehab/return-to-sport-gates`:**
  - "The McGill battery is used in the plan precisely because its day-to-day reliability was measured":
    reliability was measured, and later work confirms good ICCs, but the absolute error is large; say so.
  - The worked example's ratio rising from 0.8 to 1.1 is a change of 0.3, about the ratio's MDC: the
    example reads noise as a failed gate. "Add extensor endurance work" to restore a ratio has no evidence
    behind it.
  - Line 75 already says the ratio is not a danger signal; it can add that the ratio does not track
    recovery either.
- **`rehab/mcgill-approach-and-critics`:**
  - Part one should say where the targets come from (McGill's textbook, on the 1999 data), that later
    samples, lifters included, have flexor/extensor ratios of 1.2-1.5, and that the one prospective ratio
    study points the other way.
  - Key point 2, "Flexor/extensor below 1.0, bridge/extensor about 0.75, sides within 5%: repeatable":
    the times are repeatable in rank; the ratios and the 5% are not measurable at that precision.
  - The quiz answers that treat a flexor/extensor ratio of 190/160 as "missed" and the side bridge's 0.55
    as "well below the 0.75 target" should treat 0.75 as an upper limit, and say a ratio of 1.19 is
    typical of trained people.
- **`anatomy/deep-vs-global-muscles`** and **`biomechanics/intra-abdominal-pressure-and-bracing`:** "the
  ratios ... give a useful picture of balance" and "whether the flexors, extensors and side walls are in
  balance": no evidence ties the ratios to balance in any functional sense; say they describe relative
  hold times.
- **`self-coaching/weekly-and-block-reviews`** (block question 3, "Did the monthly McGill retest hold the
  ratios?") and **`self-coaching/the-log`:** if the gates change, these follow. The-log's advice to test
  at the same time of day is consistent with the reliability literature (familiarisation and standard
  conditions help).
- **`training-science/strongman-loading`** and **`biomechanics/neutral-zone`:** check that "the endurance
  norms the plan uses" are not presented as targets.

## 5.7 Open questions

- What are McGill 1999's absolute times and ratio table? The full text would settle whether the plan
  copied its numbers correctly.
- Does a lifter's flexor/extensor or side bridge ratio predict LBP, recurrence or return to lifting? No
  study tests it.
- How reliable are the ratios themselves, and the holds when self-timed at home?
- Do powerlifters and strongman athletes differ from the one recreational-lifter sample?
- Which cohorts carry Hamberg-van Reenen's "no relationship", and do any newer cohorts in lifters change
  it?

## 5.8 Practical implications

For the synthesis (RS), not yet decisions:

- The battery is a reasonable, cheap description of trunk endurance, and the holds rank people reliably.
  It can stay as a Phase 0 baseline and an occasional retest, read with the MDCs in section 5.1 (about
  15 s for a side bridge, 20-26 s for the flexor and extensor holds, more with pain).
- As exit gates, the ratios have no support: they are guidance from one student sample, most trained
  people (lifters included) fail the flexor/extensor rule, nothing shows they predict or track recovery,
  and two of the four gates are finer than the tests can measure. If kept, they belong in the plan as
  labelled conventions that never block progression, or replaced by tolerance and load gates the
  evidence in chapters 4 and 7 can speak to.
- If a ratio is kept, the side bridge rule should read "below 0.75", and a change should count only when
  it exceeds about 0.3.
- Retests should be standardised (time of day, familiarisation trial, same protocol), as the reliability
  literature and the-log article already say.

## 5.9 Summary

McGill's battery gives reliable rankings but imprecise individual times: a change needs about 15 s on a
side bridge and 21-26 s on the flexor or extensor hold to exceed noise in healthy adults, more with pain.
The plan's three ratio targets are McGill's textbook guidance on 75 students; the side bridge rule there
is an upper limit, and later samples, lifters included, mostly have flexor/extensor ratios of 1.2-1.5.
Short extensor holds are seen on average in clinical LBP samples, but whether they predict first-time
LBP is contested, no study tests the ratios as predictors of LBP, and the one prospective ratio cohort
points the other way. Endurance gains do not track recovery. The four endurance gates are conventions,
and two of them ask for more precision than the tests have.

## Key claims

| # | Claim | Grade | Sources |
|---|---|---|---|
| 1 | The holds have good relative reliability between sessions (ICC) | promising | [@martinez-romero-2020-extension-reliability-meta] [@denteneer-2018-lbp-test-reliability] [@cuenca-garcia-2022-field-test-reliability] [@oliveira-2018-lumbopelvic-reference-values] [@juan-recio-2022-side-bridge-validity] [@mcgill-1999-endurance-norms] |
| 2 | Absolute error is large: MDC about 15 s (side bridge) and 21-26 s (flexor, extensor) in healthy adults, larger with LBP | promising | [@oliveira-2018-lumbopelvic-reference-values] [@latimer-1999-sorensen-reliability] [@keller-2001-sorensen-critical-difference] [@juan-recio-2022-side-bridge-validity] [@evans-2007-trunk-endurance-athletes] |
| 3 | The 5% symmetry gate and "ratios held" are inside the tests' measurement error | promising | [@oliveira-2018-lumbopelvic-reference-values] |
| 4 | Side bridge time depends partly on the shoulder and body size | speculative | [@juan-recio-2022-side-bridge-validity] |
| 5 | Psychological factors explain part of a short Sørensen time in chronic LBP | promising | [@mannion-2011-psychology-sorensen] |
| 6 | The plan's ratio targets are McGill's textbook guidance on the 1999 data; the side bridge rule is an upper limit | convention | [@brumitt-2013-core-stabilization] [@mcgill-1999-endurance-norms] |
| 7 | The flexor/extensor ratio depends on sample and protocol; most samples since 1999 are 1.2-1.5 | established (description) | [@oliveira-2018-lumbopelvic-reference-values] [@chan-2005-rowers-trunk-endurance] [@zadeh-2026-swimmers-screening] [@abdelraouf-2026-weightlifters-mcgill] [@mcgill-1999-endurance-norms] |
| 8 | Typical recreational-lifter times (flexor about 190 s, extensor about 143 s, side bridges about 87 s) | speculative | [@abdelraouf-2026-weightlifters-mcgill] |
| 9 | Hold times fall with age and differ by sex and activity | promising | [@oliveira-2018-lumbopelvic-reference-values] [@adedoyin-2011-back-endurance-norms] [@alaranta-1994-trunk-performance-norms] [@liu-2018-chinese-trunk-endurance] [@evans-2007-trunk-endurance-athletes] |
| 10 | Healthy people's side bridges are near symmetrical | speculative | [@lopes-2021-navy-cadets-norms] |
| 11 | People with chronic LBP hold the extensor test for less time on average (clinical samples) | promising | [@latimer-1999-sorensen-reliability] [@gruther-2009-clbp-endurance-accuracy] [@del-pozo-cruz-2014-office-worker-endurance] [@liu-2018-chinese-trunk-endurance] [@ansari-2025-athletes-sorensen] [@arab-2007-endurance-test-accuracy] [@bayartai-2023-sorensen-radicular] |
| 12 | The holds separate individuals with and without LBP well enough for a decision | speculative | same as 11 |
| 13 | People with past LBP have altered flexion/extension ratios | speculative (direction unknown) | [@mcgill-2003-lbp-history-deficits] |
| 14 | A short extensor hold predicts first-time LBP | contested | [@biering-sorensen-1984-risk-indicators] [@alaranta-1995-back-endurance-risk] [@taanila-2012-conscripts-lbp-fitness] [@gibbons-1997-endurance-predictors] [@gonzalez-2018-rowers-lbp-screening] [@mcgill-2015-police-back-injury] [@hamberg-van-reenen-2007-capacity-review] |
| 15 | The McGill ratios or side bridge asymmetry predict LBP | convention (untested) | none found |
| 16 | A larger flexor share predicts fewer injuries in swimmers | speculative | [@zadeh-2026-swimmers-screening] |
| 17 | Endurance gains during rehabilitation do not track improvement in pain or disability | promising | [@steiger-2012-performance-outcome-review] [@pairot-de-fontenay-2023-endurance-responsiveness] [@vanti-2025-bridge-responsiveness] |
| 18 | Baseline Sørensen time predicts response to deadlift training | speculative | [@berglund-2015-deadlift-predictors] |
| 19 | The plan's four endurance gates and the monthly ratio retest | convention | [@mcgill-1999-endurance-norms] [@brumitt-2013-core-stabilization] |
| 20 | ICC bands (poor, moderate, good, excellent) as used here | convention | [@koo-2016-icc-guideline] |
