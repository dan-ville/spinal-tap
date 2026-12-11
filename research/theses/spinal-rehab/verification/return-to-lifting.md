# Verification: Chapter 7, monitoring, load management and return to lifting (Q20-Q25)

Step R7V of the research queue, run 2026-12-11 by a scheduled research session that did not write the
notes (METHODS.md step 5; protocol section 7). It checks the load-bearing claims in
[`../notes/return-to-lifting.md`](../notes/return-to-lifting.md) against their primary sources, tries to
refute them, and searches for newer or contradicting work. Records were fixed where this pass corrected
them; each one's `checked.notes` says what R7V read. The model is the scheduled session's
runtime-selected model; it is not named in the repository.

**What this pass read.**
- **Full text, newly read (6):** Williams 2025 (accepted manuscript, UNSWorks, Word file without its
  tables), Ram 2023 (submitted version, UNSWorks), Suri 2025 activity flares (PMC12690428), Sedrak 2021
  (PMC8404721), Huang 2016 (PMC4702157), Naderi 2026 (PMC12966513).
- **Re-read in full:** Suri 2025 flare definition (PMC12252584), for the 37% figure.
- **Abstracts re-read (PubMed):** Wilson 2020, Costa 2021, Dahm 2010 (the PMC copy holds the abstract
  only).
- **New abstracts (records added, 3):** Whittaker 2025 (FAIR consensus review), Kongsted 2021 (weekly
  pain monitoring), Ganesh 2026 (commentary on pain increases during exercise).
- **Not reachable:** Wilson 2020 and 2021, Ardern 2016 (BJSM, closed); Costa 2021 (Eur Spine J, closed);
  Chiarotto 2019 (the VU repository copy is behind a bot challenge); Overley 2016 and Al-Saadi 2025
  (closed). Europe PMC still returned HTTP 503 for every query, so row 20 was run through OpenAlex
  instead (below).

## Verdict summary

| # | Claim (short) | Record(s) | Verdict | Grade after check |
|---|---|---|---|---|
| 1 | No study compares criteria- with time-based return; spine return-to-play guidance is expert opinion | `huang-2016-rtp-spine-review`, `backer-2024-discectomy-rts-survey`, `ardern-2016-rts-consensus` | confirmed (Huang read in full) | convention |
| 2 | About four in five elite athletes return after a disc herniation, with or without surgery, in about 4-6 months | `sedrak-2021`, `overley-2016`, `al-saadi-2025-disc-herniation-rts` | confirmed; population **narrowed** (98% men, team sports, no strength athletes) | promising |
| 3 | Lifting, bending and squatting slightly raise next-day flare odds; activity hours do not predict 1-year function | `suri-2025-activity-flares` | confirmed (read in full); sitting went with fewer flares | promising |
| 4 | Poor sleep and higher morning pain predict flares | `costa-2021-flare-risk-factors` | confirmed (abstract) | promising |
| 5 | 37% of self-reported flares are under 2 points above usual pain | `suri-2025-flare-definition-validity` | confirmed; post hoc, as the paper says; a 2-point rise is also the research definition of a pain-defined flare | promising |
| 6 | A 0-10 pain rating must change 1.6-2.8 points to exceed measurement error, so the plan's two-point threshold is at or inside the noise | `williams-2025-nrs-measurement-error`, `chiarotto-2019-pain-scales-measurement` | numbers confirmed (read in full); the inference **corrected**: against a 14-day average the error band is about 1.1-2.1 points, so two points is at its edge, not inside it | promising (measurement); convention (threshold) |
| 7 | The plan's verdict resembles the tendinopathy pain-monitoring model, tested only in tendons | `silbernagel-2007-pain-monitoring`, `sprague-2021-pain-guided-tendinopathy`, `ganesh-2026-pain-increase-commentary` | confirmed; a 2026 commentary says the same | speculative (model); convention (verdict) |
| 8 | No study of self-rated morning stiffness as a training signal | (searches) | confirmed by a second search; monitoring itself does no harm (Kongsted 2021) | convention |
| 9 | In athletes, previous LBP is the strongest risk factor; high volume and load increases are associated | `wilson-2020-back-pain-sports`, `naderi-2026-weight-trainers-cohort`, `whittaker-2025-fair-spine-prevention` | previous LBP confirmed; Naderi **corrected** (training frequency and hours did predict injury alone); volume is **mixed** (Whittaker: no difference in female athletes) | promising (previous LBP); speculative (volume, load increases) |
| 10 | Higher exercise intensity in chronic LBP may reduce disability slightly more, very low certainty | `ram-2023-exercise-intensity-meta` | confirmed (read in full); **narrowed**: one trial carries the effect, and "higher intensity" was never heavy barbell work | speculative |
| 11 | Spinal Tap says RIR tracks failure "poorly in untrained" lifters | `helms-rpe-rir`, `halperin-2022-rir-accuracy` | R7S's objection confirmed: Helms compares RPE-velocity correlation, not repetitions left | promising that training status does not moderate RIR accuracy |
| 12 | Staying active beats bed rest a little in acute LBP; no difference in sciatica | `dahm-2010-bed-rest-cochrane` | confirmed | established (source's moderate) |
| 13 | No study validates bodyweight-multiple strength gates or any return-to-lifting strength criterion | (searches) | confirmed by a 2023-2026 search | convention |

No load-bearing claim was refuted. Two were corrected (6, 9), two narrowed (2, 10), and one Spinal Tap
sentence confirmed as wrong (11).

---

## Claim by claim

### 1. Criteria- vs time-based return

**Verdict: confirmed.** Huang 2016, now read in full: return-to-play guidance after spine injury is
"almost exclusively derived from expert opinion and clinical experience"; the minimum is "a full and
pain-free range of motion with full strength and no neurologic findings"
[@huang-2016-rtp-spine-review]. For lumbar disc herniation it cites one case series of professional
athletes after discectomy: 50% back at 3 months, 72% at 6, 84% at 12, mean 5.3 months. No strength
number appears anywhere. The newer searches (below) found no study comparing criteria-based with
time-based return. The surgeon survey [@backer-2024-discectomy-rts-survey] and the return-to-sport
consensus [@ardern-2016-rts-consensus] were not re-read (abstract and closed); their use is as opinion.

### 2. Return rates and times after disc herniation

**Verdict: confirmed, population narrowed.** Sedrak 2021, now read in full: 663 of 799 (83.0%)
returned after surgery and 251 of 308 (81.5%) after nonoperative care, OR 1.39 (0.58 to 3.34), I2 71%;
mean time 5.19 vs 4.11 months [@sedrak-2021]. The 1,107 athletes were 98.2% men, mostly American
football, basketball, baseball and hockey players; no strength athletes. "Return to play" is any return,
and the comparison is confounded by severity (the authors call it Level 4). Overley 2016 and Al-Saadi 2025
were not reachable beyond their abstracts, which agree [@overley-2016] [@al-saadi-2025-disc-herniation-rts].
The Spinal Tap line "about four in five returned to play whether they were treated with surgery or without
it" stands; it should not imply lifters were studied.

### 3. Activities and next-day flares

**Verdict: confirmed.** Suri 2025, now read in full: 416 veterans (mean age 47.5, 75% men) completed 9,757
surveys; each extra hour that included lifting more than 10 lb raised flare odds (OR 1.05, 1.03 to
1.07), as did bending, pushing or pulling, twisting and squatting; sitting went with fewer flares (OR
0.96, 0.94 to 0.98); mean activity hours over the first 8 weeks did not predict 1-year RMDQ
[@suri-2025-activity-flares]. Two points the notes did not make:

- The ten activities come from work-restriction forms; exercise is not one of them, so "lifting" is
  carrying things above 10 lb, not training.
- The authors say people who believe activity causes flares may over-report activity before a flare, a
  bias that would inflate the short-term odds more than the long-term null.

The sitting result runs against the 30-person feasibility study [@suri-2018-flare-triggers], which found
only prolonged sitting associated with flares; the larger study should carry more weight.

### 4. Sleep and morning pain

**Verdict: confirmed as the abstract gives it.** Costa 2021: 126 people with LBP for more than 3 months,
28 days of smartphone records; poor sleep and morning pain raised the odds of both pain-defined and
self-reported flares; leisure physical activity and fear of activity raised only pain-defined flares
[@costa-2021-flare-risk-factors]. Effect sizes are not in the abstract; the full text is closed. The
notes' point for the plan stands: a bad morning reading may forecast the next days, not only reflect
yesterday's session.

### 5. What a flare is

**Verdict: confirmed, with one addition.** Suri 2025's flare paper, re-read: flare periods averaged 2.8
NRS points above non-flare periods (11,817 surveys); 37% of flare periods were less than 2 points above
the person's non-flare average, and 19% were rated "the same" intensity
[@suri-2025-flare-definition-validity]. Both figures are post hoc, as the paper says. Its Table 1 shows
that Costa 2021 defined a **pain-defined flare** as a day at least 2 NRS points above the person's
non-flare average. So the plan's two-point rule is not arbitrary: it matches the one research definition
of a pain-based flare, and Suri's data show that definition misses about a third of what people call a
flare.

### 6. Measurement error of a 0-10 rating

**Verdict: numbers confirmed; the inference corrected.** Williams 2025, now read in full (accepted
manuscript): smallest detectable change 1.47 to 2.74 of 10 in acute and 1.60 to 2.80 in chronic LBP, SEM
0.53 to 1.01, ICC 0.75 to 0.94; the largest values are for 7-day recall at the 24-hour retest
[@williams-2025-nrs-measurement-error]. The abstract's "1.6" is the chronic minimum. Three conditions
matter for the plan:

- The 24-hour estimates exclude the 77 people who said their pain had changed. They measure the error
  of the scale when nothing changes, not how much a back fluctuates from day to day, which is larger.
- Ratings were of average pain over the last 24 hours or 7 days, not of stiffness after a standard
  movement.
- **The SDC compares two single readings.** The plan compares one morning with a fourteen-day baseline.
  If daily errors were independent, the 95% error band for one reading against a 14-day mean is
  1.96 × SEM × √(1 + 1/14), about 2.03 × SEM: 1.1 to 2.1 points with Williams's SEMs (this pass's
  arithmetic, not the paper's). Two points therefore sits at the top of the band, not inside it.

So the R7S wording "at or inside the noise" should become: a two-point rise against a 14-day average is
at the edge of a 0-10 scale's measurement error, by indirect evidence from pain ratings; real day-to-day
variation in a painful back adds to that. The consensus minimal important change is also 2 points
[@ostelo-2008-lbp-mic]. Chiarotto 2019's systematic review (abstract only; repository copy blocked)
reached the same conclusion on measurement error [@chiarotto-2019-pain-scales-measurement].

### 7. The pain-monitoring model

**Verdict: confirmed.** As recorded: Silbernagel 2007 (abstract) and Sprague 2021 (full text) in
tendinopathy [@silbernagel-2007-pain-monitoring] [@sprague-2021-pain-guided-tendinopathy]. A 2026
commentary found in this pass's search says the same thing the notes do: no trial gives a universal
pain-increase rule, and the Achilles thresholds "have not been validated for other presentations and
should not be transferred by default", naming low back pain [@ganesh-2026-pain-increase-commentary].
The Smith 2017 review's trials differ in whether pain had to settle immediately, by the next session or
by the next day, and none compared those rules [@smith-2017-painful-exercise] (chapter 3, R3V). The
verdict rule stays `convention`.

### 8. Morning stiffness and next-day response as a signal

**Verdict: confirmed; nothing found.** Two PubMed searches (below) found no study of self-rated morning
stiffness reliability in mechanical LBP (the hits are axial spondyloarthritis drug trials) and no trial
that set the dose by next-day response. One relevant study was found: in 2,892 Danish chiropractic
patients, a year of weekly SMS pain ratings did not worsen outcomes; pain at 12 months was 0.40 points
lower (0.19 to 0.62), activity limitation no different; non-randomised
[@kongsted-2021-weekly-pain-monitoring]. That answers a worry about the plan's daily check-in (that
attending to pain makes it worse) for weekly monitoring only, at low certainty.

### 9. Load and back pain in athletes

**Verdict: previous LBP confirmed; volume mixed; one record corrected.**

- **Wilson 2020** (abstract re-read): previous LBP pooled OR 3.5 (1.9 to 6.4); "statistically
  significant associations were reported for high training volume, periods of load increase and years
  of exposure" [@wilson-2020-back-pain-sports]. These were not pooled, and the full text (BJSM) was not
  reachable, so which studies and sports support "periods of load increase" is **unchecked**. Wilson's
  2014 rowing review (re-screen, not recorded) names ergometer volume as a risk factor in rowers.
- **Naderi 2026**, now read in full, **corrected**: R6S and R7S recorded that training variables were not
  predictors. In single-variable models, each extra session a week raised injury odds by 35% and each
  extra hour a week by 78%; previous injury (OR 2.92 alone, 3.74 in the final model) stayed after backward
  selection and the training variables did not [@naderi-2026-weight-trainers-cohort]. Backward selection
  does not show the dropped variables are unimportant. Injury was any complaint, not back pain alone.
- **Whittaker 2025** (re-screen, new): in female athletes, weekly training hours did not differ between
  those with and without LBP (g 0.15, -0.29 to 0.58), very low certainty
  [@whittaker-2025-fair-spine-prevention].

So "more training, more back pain" has mixed observational support and none in lifters' backs
specifically; previous LBP is the one consistent predictor. The spike guard and hard-set budget remain
`convention`. ACWR: nothing new; the SportRxiv ACWR preprints found are earlier versions of the
Impellizzeri papers already recorded.

### 10. Exercise intensity in chronic LBP

**Verdict: confirmed, narrowed.** Ram 2023, now read in full (submitted version): 4 trials in 5 reports,
214 people, 84% men; disability SMD -0.39 (-0.56 to -0.22) at end of treatment, -0.20 (-0.53 to 0.13) at
6 months, both very low certainty; adverse events reported by two trials, none serious
[@ram-2023-exercise-intensity-meta]. Two things the abstract hid:

- **One trial carries the effect.** Verbrugghe 2019 (38 people) shows ODI -8.6 (-13.8 to -3.2); the two
  lumbar-extension trials show about zero (RMDQ -1.7, ODI +0.7).
- **"Higher intensity" was never heavy lifting:** 50% vs 20% of maximal isometric strength on a lumbar
  extension machine, one set of 15-20 (two trials); cycling above 90% vs 40-59% of heart rate reserve;
  and 80% vs 60% 1RM for one set of 10-12 on machines, with intervals and core work.

The notes' conclusion holds: no evidence says an effort cap protects a painful back, and the weak
evidence points the other way, but none of it tests barbell work near failure during a flare.
`speculative`.

### 11. RIR accuracy and training status

**Verdict: R7S's objection confirmed.** Helms 2016's experienced-novice comparison is RPE-velocity
correlation (-0.88 vs -0.77) and RPE at 1RM (9.80 vs 8.96), from Zourdos 2016 [@helms-rpe-rir]. Neither
is the accuracy of predicted repetitions left. Halperin 2022's meta-analysis of repetitions-left
accuracy found training status did not moderate it (β -0.006, -0.02 to 0.007)
[@halperin-2022-rir-accuracy]. The two do not conflict once the measures are named, and neither supports
"poorly in untrained ones". This goes to RC.

### 12. Staying active vs bed rest

**Verdict: confirmed.** Dahm 2010 (abstract; PMC holds only the abstract): acute LBP, two trials (401
people), pain SMD 0.22 (0.02 to 0.41), function 0.29 (0.09 to 0.49), moderate; sciatica little or no
difference, moderate [@dahm-2010-bed-rest-cochrane]. Low-quality evidence finds little difference
between staying active, exercise and physiotherapy. `established` stands for the source's moderate
certainty (METHODS rule 3), for "small" benefit.

### 13. Strength gates

**Verdict: confirmed; nothing found.** The 2023-2026 search below found no study that sets or validates
a strength or bodyweight-multiple criterion for return to lifting. Lifter-specific studies found are
cross-sectional (lumbopelvic control in powerlifters with and without LBP; thoracolumbar fascia in
weightlifters) and say nothing about gates.

---

## Newer and contradicting work

Searches run 2026-12-11.

| # | Database | Query | Hits | Kept |
|---|---|---|---|---|
| 1 | Europe PMC (row 20 of the notes) | return-to-sport, flare and preprint strings | — | not run: HTTP 503 again all session |
| 2 | OpenAlex, `type:preprint` (substitute for row 20) | `low back pain return to sport lifting`; `low back pain flare physical activity` (2020+); `powerlifting back pain` | 196; 143; 13 | 0 (a smartwatch study of episodic LBP subgroups, not training; the rest off-topic) |
| 3 | OpenAlex, SportRxiv DOIs (10.51224, 10.31236) among preprint results for `back pain`, `lumbar`, `spine injury lifting`, `return to training injury` | — | 14 SportRxiv | 0 (a lumbar radiculopathy case study, soccer lumbar fatigue, ACL return to sport, ACWR critiques already recorded) |
| 4 | PubMed | `"back pain" AND ("next day" OR "next-day" OR "following day" OR "24 hours after" OR "24-hour response" OR "delayed response") AND (exercise OR training)` | 2 | 0 (case reports) |
| 5 | PubMed | `(morning stiffness OR stiffness) AND "back pain" AND (test-retest OR ecological momentary OR diary OR day-to-day OR daily)` | 108 | 0 (spondyloarthritis drug trials, device stiffness) |
| 6 | PubMed | `(powerlift* OR weightlift* OR "weight training" OR "resistance training" OR "strength athletes") AND ("back pain" OR "back injur*")`, 2023-2026 | 66 | 0 (resistance-training trials for chronic LBP belong to chapter 4; cross-sectional lifter studies) |
| 7 | PubMed | `("pain monitoring" OR "pain-guided" OR "symptom-guided" OR "symptom-contingent") AND ("back pain" OR lumbar)` | 24 | 2 (Kongsted 2021, Ganesh 2026) |

Not found: any study of lifters returning after back pain; any comparison of return criteria; any
reliability study of morning stiffness ratings; any trial that set training load by next-day symptoms
in LBP.

## Re-screen

Twenty titles screened out at title level in R7S's search rows 9 (training load and back pain in athletes)
and 5 (flares and triggers) were re-screened (PubMed ids 25257230, 40889819, 27503263, 31291377,
33550235, 42815600, 27428532, 21221663, 38340613, 26039901, 34063226, 26365510, 28879571, 39728895,
38610079, 35911375, 36913632, 29781908, 33362956, 35635278). One kept: Whittaker 2025 (claim 9).
Machado 2016 (27503263) is a secondary analysis of the TRIGGERS cohort already recorded as Steffens 2015
and adds nothing for the plan; Wilson 2014 (25257230) is a narrative rowing review covered by Wilson 2020;
Pozzobon 2019 (31291377) found pre-episode activity did not predict recovery from acute LBP (relevant to
chapter 2, not recorded). The other 16 stay excluded (cricket bowlers' bone stress, equestrians, speed
skating, adolescents, esports, protocols). McKee 2026 and Neason 2024, excluded after abstract in R7S,
stay excluded for the reasons given there. Kept 1 of 20, as in R6V.

## Grades for R7W

- **Q20.** Criteria-based vs time-based return: no evidence (`convention` for "gates not dates").
  Elite athletes with a disc herniation mostly return, about four in five, in about 4-6 months, with or
  without surgery (`promising`; team-sport men, confounded by severity). No lifter data.
- **Q21.** Some activities slightly raise next-day flare odds without predicting 1-year function
  (`promising`); poor sleep and morning pain predict flares (`promising`). A 0-10 rating's measurement
  error is about 1.5-2.8 points between two single readings (`promising`); against a 14-day average a
  two-point rise is at the edge of that error (this pass's arithmetic, indirect). Two points is the
  research definition of a pain-defined flare, which misses about a third of self-reported flares. The
  verdict rule, its thresholds and the clean-week counts: `convention`. Weekly pain monitoring does no
  harm (`speculative`).
- **Q22.** Previous LBP predicts LBP in athletes (`promising`). Training volume and load increases:
  `speculative` (reported associations, univariable in the one weight-trainer cohort, null in female
  athletes). ACWR: unchanged from the strength thesis. Spike guard and hard-set budget: `convention`.
- **Q23.** Higher vs lower intensity in chronic LBP: `speculative`, one trial driving the effect, none
  with heavy barbell work. RIR accuracy is not moderated by training status (`promising`); no data in
  people with LBP. RPE caps: `convention`.
- **Q24.** Staying active beats bed rest slightly in acute LBP (`established`, small). Volume cuts with
  intensity kept maintain strength (`promising`, strength thesis). Regression order, 40% cut and "modify,
  don't remove": `convention`.
- **Q25.** Strength and bodyweight gates: `convention`; nothing found.

## For R7W

- Use the corrected wording for the two-point threshold (claim 6) and say it is also Costa's
  pain-defined flare threshold (claim 5).
- Naderi 2026: say training frequency and hours predicted injury alone and dropped out of the final
  model; do not write that training variables were not predictors.
- Ram 2023: name what "higher intensity" was and that one trial drives the disability effect.
- Sedrak 2021: team-sport men; no lifters.

## For RC

- `rehab/return-to-sport-gates` line 63 ("poorly in untrained ones"): change; Helms compares
  RPE-velocity correlation, and Halperin finds no moderation by training status.
- `self-coaching/daily-decision-tree` line 23: the two points is at the edge of a 0-10 scale's error
  against a fourteen-day baseline, and matches the research definition of a pain-defined flare; it is a
  `[heuristic]`, as labelled. "Most legible" in the morning remains a mechanism inference.

## For the owner

- **Copies that would raise read levels:** Wilson 2020 (BJSM; would show which studies support "periods
  of load increase"), Costa 2021 (Eur Spine J; effect sizes), Chiarotto 2019 (J Pain; the VU repository
  copy is behind a bot challenge here), Overley 2016 (Spine), Al-Saadi 2025, Silbernagel 2007 (AJSM).
  Williams 2025's tables (the Word manuscript omits them) would give the SDC for 24-hour recall at the
  24-hour retest, the number closest to the plan's use.
- **Europe PMC** returned 503 in both R7S and R7V; OpenAlex was used instead for preprints. RA can retry.
