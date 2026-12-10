# Verification: Chapter 4, exercise and other treatments (Q8-Q11)

Step R4V of the research queue, run 2026-12-10 by a scheduled research session that did not write the
notes (METHODS.md step 5; protocol section 7). It checks the load-bearing claims in
[`../notes/treatment.md`](../notes/treatment.md) against their primary sources, tries to refute them,
and searches for newer or contradicting work. Records were fixed where this pass corrected them; each
one's `checked.notes` says what R4V read. The model is the scheduled session's runtime-selected model;
it is not named in the repository.

**What this pass read.**
- **Full text, newly reached:**
  - Michaelson 2016 (the deadlift trial's 24-month report): PDF from the journal site
    (`medicaljournalssweden.se/jrm/article/download/15412/19219`, CC BY 4.0). It describes the deadlift
    protocol, so the Aasa 2015 paper (paywalled) is no longer needed for the dose.
  - Ranzani 2025: PMC12680015 (CC BY-NC 4.0).
- **Full text, re-read:**
  - Belavý 2026 (PMC13331119).
  - JOSPT 2021 (PMC10508241).
  - WHO 2023: through the IRIS item's `TEXT` bundle (`9789240081789-eng.pdf.txt`, 580 kB). This is
    quicker than the 13.9 MB PDF.
- **Abstracts (PubMed):** Hayden 2021 (the PMC copy, PMC8477273, holds the full abstract and plain
  language summary, not the review), de Zoete 2026, Steffens 2016, de Campos 2021, Pocovi 2024
  (WalkBack), Ferreira 2021, Gibbs 2022, Berglund 2015, the 2026 Lancet Rheumatology guideline overview.
  Menke 2026 (preprint) through Europe PMC.
- **Not reachable:** the Lancet Rheumatology overview's full text (thelancet.com 403), the Hayden 2021
  and de Zoete 2026 Cochrane full texts, the NICE NG59 evidence reviews (unchanged from R4S).

## Verdict summary

| # | Claim (short) | Record(s) | Verdict | Grade after check |
|---|---|---|---|---|
| 1 | Exercise vs no exercise in chronic LBP: pain MD -15.2, function -6.8, moderate; thresholds 15 and 10 | `hayden-2021-cochrane` | confirmed (thresholds stated in the review's methods); "clinically important" holds for the point estimate only | established (direction); promising (at least the MID) |
| 2 | No exercise mode clearly beats another | three NMAs, `who-2023-clbp`, `jospt-2021-lbp-cpg` | confirmed | established |
| 3 | Deadlift training = low-load motor control for pain and disability to 24 months | `aasa-2015-hll-vs-lmc`, `michaelson-2016-hll-24-month` | confirmed (24-month full text); dose and progression now known | promising |
| 4 | Loaded vs unloaded: pain MD -0.52 on 0-10 | `ranzani-2025-loaded-vs-unloaded` | numbers confirmed; **certainty corrected**: the authors rate it very low | speculative |
| 5 | Manipulation vs sham MD -7.0 (very low); vs other care -4.7 (low) | `de-zoete-2026-cochrane-smt` | confirmed (abstract) | speculative / promising |
| 6 | No treatment beats true control by the MID in the long term | `belavy-2026-time-course-nma` | confirmed (full text) | speculative |
| 7 | WHO: exercise conditional, low certainty, no modality preferred | `who-2023-clbp` | confirmed (full text) | promising |
| 8 | JOSPT grade A lists trunk strengthening and endurance as one of six types | `jospt-2021-lbp-cpg` | confirmed (full text) | promising |
| 9 | Recurrence after exercise: nothing pooled | none | **corrected**: prevention reviews and two trials exist | see below |
| 10 | No trial in lifters | none | confirmed; a second barbell trial found (Gibbs 2022) | speculative |

No load-bearing claim was refuted. One certainty was overstated (claim 4), and one "nothing found" was
wrong (claim 9).

---

## Claim by claim

### 1. Hayden 2021: size and thresholds

**Verdict: confirmed, with a qualification.** The review's methods state that it "considered a
15-point difference in pain and a 10-point difference in functional limitations outcomes to be
clinically important for the primary comparison of exercise versus no treatment, usual care or
placebo". So the protocol's thresholds match the review's. Pain MD -15.2 (95% CI -18.3 to -12.2) and
function -6.8 (-8.3 to -5.3), both moderate, are as recorded. The downgrades differ by outcome: pain
mainly for heterogeneity, function mainly for publication bias. The record said "risk of bias,
heterogeneity and publication bias" for both, which is now corrected.

**What the chapter may say:** the point estimate for pain sits *on* the 15-point threshold and the CI
runs from 12.2 to 18.3. "Exercise reduces pain" is `established`; "by a clinically important amount" is
`promising` under rubric rule 1, because the interval crosses the threshold. The review itself calls it
clinically important, but only on the point estimate. Function is below the 10-point threshold across
the whole CI (`established` for "less than the MID").

### 2. No mode clearly beats another

**Verdict: confirmed.** WHO's text: "there is currently insufficient evidence to conclude that one
exercise modality is more or less beneficial and/or acceptable than another"; WHO considered 12
modalities, including muscle strength training and core strengthening. JOSPT's chronic LBP grade A
("should") lists trunk strengthening and endurance, multimodal, specific trunk activation, aerobic,
aquatic and general exercise without ranking them; movement control and trunk mobility exercise are
grade B ("may"). Belavý 2026's discussion goes further: "highly disparate treatment approaches gave
similar outcomes". The NMAs' Pilates rankings (abstract-only) do not survive as a superiority claim: a
rank from mostly indirect comparisons of small, high-risk trials, unconfirmed by WHO's own review of the
2018-2022 trials. The chapter can call "no mode clearly beats another" `established` because the
reviews and both guidelines agree in direction.

### 3. The deadlift trial (Aasa 2015, Michaelson 2016)

**Verdict: confirmed from the 24-month full text.** What it adds:

- **Population:** 70 adults (35 men) with recurrent mechanical LBP for over 3 months. People with
  central-sensitisation or neurogenic pain profiles were excluded. Mean age 42, mean pain duration
  about 6 years. Baseline pain was only 43-47 of 100 and RMDQ about 7 of 24, so these were mildly
  affected patients.
- **The deadlift dose:** 12 supervised sessions over 8 weeks in groups of 2-6, with Valsalva and
  bracing cues. Each started at 10 kg, held to a neutral spine. When pain had not increased, the
  load, reps or sets went up, with the aim of lifting a greater total weight each session. There was
  no 1RM test; the therapist estimated 70-85% 1RM. Top loads averaged 100 kg for men (55-200) and
  53 kg for women (15-102.5). **So this trial tests pain-guided, progressive heavy deadlifting**,
  which is close to the plan's RDL rule.
- **Results:** pain VAS 43 to 22, 24, 27 (lifting) and 47 to 30, 25, 30 (motor control) at 2, 12 and
  24 months; group-by-time p = 0.98 for pain and for RMDQ. Responders (30% improvement) were 52-70%
  for pain and 63-78% for RMDQ, similar between arms. The lifting arm attended 11.0 of 12 sessions,
  the motor control arm 6.1. Two adverse effects in the lifting arm (one dropout), none with motor
  control.
- **Precision:** the trial was powered to detect a 15-point VAS difference, so a difference of the
  MID or more is unlikely, but a smaller one is not excluded. Dropout reached 29% at 12 months.

**Grade:** `promising` for "heavy deadlift training works about as well as low-load motor control",
from one small trial with unblinded self-report. Berglund 2015 (same trial, deadlift arm only, found in
the re-screen) reports that baseline Biering-Sørensen endurance and lower pain predicted better
outcomes. This is exploratory, has no comparison arm and is `speculative`. It cannot support entry
gates for heavy hinging.

### 4. Ranzani 2025: loaded vs unloaded

**Verdict: numbers confirmed; certainty corrected.** Pain MD -0.52 on 0-10 (-0.92 to -0.08; 7 RCTs,
474; I² 67%; prediction interval -1.88 to 0.83) holds for programmes followed up at 7 weeks or more.
The split is by when the follow-up was taken, not "beyond seven weeks" after training. Short programmes
showed -0.48 (-1.15 to 0.18) and post-washout follow-up showed -0.36 (-1.18 to 0.47). Disability:
SMD -2.04 for short programmes (3 RCTs, I² 93%) and -0.40 (-1.00 to 0.20) for longer ones. **The
authors rate pain and disability very low**, for risk of bias and inconsistency. R4S graded the
abstract `promising`, so the record now goes to `speculative`. Back-extensor endurance improved more
with loaded training at moderate certainty, which is now a second finding (`established`, but an
indirect outcome). The 13 trials include Aasa 2015 and Gibbs 2022.

### 5. de Zoete 2026: manipulation

**Verdict: confirmed (abstract re-read).** Vs sham at one month: pain MD -7.01 (-12.48 to -1.53; I²
94%; 16 trials, 1,570), very low; function SMD -0.41, very low. Vs other conservative care: pain -4.72
(-8.26 to -1.17; 31 trials), low, "little to no difference"; function SMD -0.25, low. Additional
points:
- The review covers chronic LBP only: 76 trials, 11,866 people.
- Allocation was concealed in only 4 of the 17 sham trials.
- Against no treatment (4 trials, 325), pain MD -13.99 (-27.33 to -0.66), very low. This comparison
  is now a record finding.

The 2019 BMJ review and the 2011 review's "high" certainty are superseded as the notes say.

**Contradicting work:** Menke 2026, the Bayesian NMA preprint from search row 9 (133 analytic units,
not peer reviewed), models binary "recovery" against external natural-history estimates. It finds that
in chronic LBP, manipulation and exercise each add about 13 recoveries per 100 over sham. In acute
LBP, manipulation does no better than sham and worse than natural history. Its conclusion for chronic
LBP is more favourable than Cochrane's. But it is an unreviewed preprint with a novel design, its
"recovery" is derived from trials that measured continuous outcomes, and it does not change the grade.
It was not recorded; R4W may mention it as unreviewed.

### 6. Belavý 2026: long-term effects

**Verdict: confirmed (full text re-read).** In the long term, 2 of 14 treatments for back pain and 9 of
14 for disability were statistically better than no treatment, but none exceeded the review's 8.5-point
MID. GRADE certainty was low for 1.4% of estimates and very low for 98.6%. With trials of under 20
participants excluded, exercise, massage and multidisciplinary care were no longer clinically relevant
in the short term. Exercise's short-term estimate (-15.59, CrI -17.51 to -10.05) mostly sits below the
protocol's 15-point MID. Belavý's "clinically effective" is against 8.5 points, so the chapter should
not quote it as meeting the protocol's MID.

### 7-8. WHO and JOSPT

**Verdict: confirmed.** WHO: "A structured exercise therapy or programme may be offered … (conditional
recommendation in favour of use, low certainty evidence)". The guideline has 35 graded recommendations
(18 for, 17 against). 33 rest on low or very low certainty; the two at moderate are NSAIDs (for) and
opioids (against). JOSPT: as in claim 2. Its letter grades rate strength of evidence, not GRADE
certainty, as the notes say.

### 9. Recurrence (Q8 outcome): corrected

The notes found no pooled recurrence outcome. This pass searched PubMed (2026-12-10):

> `("low back pain"[tiab] OR "back pain"[ti]) AND (recurren*[tiab] OR prevent*[ti]) AND (exercise[tiab] OR walking[tiab] OR education[tiab]) AND ("systematic review"[pt] OR "meta-analysis"[pt] OR "randomized controlled trial"[pt]) AND 2015:2026[dp]`

The search found 67 hits; 40 titles were screened and 4 sources were recorded:

- **Steffens 2016** (21 RCTs, 30,850 people, primary and secondary prevention pooled). Exercise with
  education reduced the risk of an LBP episode within a year: RR 0.55 (0.41 to 0.74), moderate.
  Exercise alone gave RR 0.65, low to very low. Education alone, back belts and insoles did nothing
  [@steffens-2016-lbp-prevention] (established, ABS).
- **de Campos 2021**: small effects on future pain (MD -4.5 on 0-100) and disability (-6.3), moderate
  but far below the MIDs [@de-campos-2021-lbp-prevention] (promising, ABS).
- **WalkBack (Pocovi 2024, Lancet)**: 701 adults recently recovered from LBP. Progressive walking and
  education delayed activity-limiting recurrence compared with no treatment: HR 0.72 (0.60 to 0.85),
  median 208 vs 112 days. The walking arm had more lower-limb adverse events
  [@pocovi-2024-walkback] (promising, ABS).
- **Ferreira 2021**: 111 people, 12 weeks of exercise and education vs a booklet. No difference in
  recurrence (HR 1.09, 0.7 to 1.8); the trial missed its sample size
  [@ferreira-2021-exercise-recurrence] (speculative, ABS).

**For the chapter:** "continuing exercise after an episode probably lowers the short-term risk of
another" is `established` for exercise with education (Steffens), with WalkBack as the strongest single
trial. Not one of these studies tests resistance training or lifters. The Cochrane prevention review the
notes asked for (Choi 2010) predates the protocol's window and is superseded by Steffens; it was not
recorded.

### 10. Trials in lifters

**Search** (PubMed, 2026-12-10):

> `("back pain"[tiab] OR "back injur*"[tiab]) AND (powerlift*[tiab] OR weightlift*[tiab] OR "strength athlete*"[tiab] OR "resistance-trained"[tiab] OR CrossFit[tiab] OR bodybuild*[tiab]) AND (rehabilitation[tiab] OR treatment[tiab] OR "return to"[tiab] OR exercise[tiab]) AND 2010:2026[dp]`

The search found 39 hits, all screened. **No treatment trial recruited lifters for more than one
session.** A quasi-experimental study of single 30-minute sessions in 48 bodybuilders (Sci Rep 2024)
was excluded as a single session. The search did find a second trial of barbell training: **Gibbs
2022**, 64 adults with chronic LBP, 8 weeks of one-to-one powerlifting-style training vs bodyweight
exercise, both with pain education. It found no difference in pain or disability to 6 months
[@gibbs-2022-powerlifting-vs-bodyweight] (speculative, ABS). It agrees with the deadlift trial and is
pooled in Ranzani.

### Guideline overview (2026)

The Lancet Rheumatology review of guideline recommendations from 1994 to 2026 (Oliveira, Koes, Hayden,
Hartvigsen and others; PubMed 42203385, CC BY) is open access, but thelancet.com returns 403 here and
the abstract has no results. It is listed for the owner; the chapter's Q10 rests on the guidelines read
in full.

---

## Re-screen of excluded titles (protocol section 6)

Search row 2 (resistance training, 89 hits) was re-run. The 20 highest-ranked hits without a PubMed id
in the evidence base were re-screened by title and abstract.

- **Two were not exclusions:** Owen 2020 and Tataryn 2021 already have records, which lack a `pmid`.
- **Would have been kept (1 of 18):** Berglund 2015 (predictors of benefit from deadlift training).
  It is now recorded as `berglund-2015-deadlift-predictors`.
- **Marginal (3):** a 2024 Sci Rep trial of flexion vs extension exercise; a 2017 trial of yoga vs
  strength training vs advice; a 2025 J Physiother trial finding high- and low-intensity Pilates
  equal. Each is a single trial on a question the NMAs already pool. The last one bears on dose and is
  listed for R4W.
- **Correctly excluded (14):** pelvic floor, whole-body vibration, Mulligan glides, Feldenkrais,
  military home therapies, a military prevention trial, a wearable-feedback trial, lumbar-extension
  kinematics, pre-2015 lumbar-extension trials (covered by Trybulski 2025), the 2024 JOSPT trial
  (excluded after abstract in R4S) and a 2001 German meta-analysis.

## Spinal Tap text (for R4W and RC)

The notes' list stands. Additions from this pass:

- `rehab/exercise-modes-compared` and `rehab/mcgill-approach-and-critics` can describe the deadlift
  trial's actual protocol: pain-guided progression from 10 kg to about 70-85% 1RM, 12 sessions. Two
  limits belong beside it: participants were mildly affected, and it is a single trial.
- Any Spinal Tap text that calls loaded training *better* than unloaded exercise overstates Ranzani:
  very low certainty, and a third of the MID.
- If Spinal Tap's articles say exercise prevents recurrence, Steffens 2016 (moderate, exercise with
  education) and WalkBack support it. The evidence is for walking and general exercise, not lifting.

## For R4W

1. Grades:
   - Q8: exercise vs no exercise is `established` for direction and `promising` for "at least the
     MID". "No mode clearly beats another" is `established`. Long-term fading is `speculative` to
     `promising`. Recurrence prevention is `established` (exercise with education).
   - Q9: heavy deadlift training as good as motor control is `promising`. Loaded better than unloaded
     is `speculative`. The plan's RDL rule and "big 3 daily" are `convention` within an
     evidence-supported range.
   - Q10: WHO is low certainty for exercise; JOSPT's grades are strength of evidence, not certainty.
   - Q11: as the notes say.
2. Quote the deadlift protocol from the full text (claim 3); it is the nearest evidence for the plan.
3. Do not quote Belavý's or Arora's "clinically meaningful" as meeting the protocol's MID.
4. Mention Menke 2026 only as an unreviewed preprint, if at all.

## For the owner

- **Copies that would raise read levels:**
  - The 2026 Lancet Rheumatology guideline overview (CC BY, but thelancet.com blocks this
    environment).
  - The Hayden 2021 and de Zoete 2026 Cochrane full texts.
  - The NICE NG59 evidence reviews.
  - Aasa 2015 (JOSPT). Its protocol is now known from the 24-month report, so this matters less.
- **Small fix for a later step:** `owen-2020-bjsm-nma` and `tataryn-2021` lack PubMed ids (31666220
  and 33683497), so id-based searches miss them.
