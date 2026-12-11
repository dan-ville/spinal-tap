# Chapter 7 research notes: monitoring, load management and return to lifting (Q20-Q25)

Researcher notes behind `chapters/07-return-to-lifting.md` (to be written in step R7W). Step R7S of the
research queue, run 2026-12-11 by the scheduled research session, following
[`../protocol.md`](../protocol.md) sections 4-6 and [`../../../METHODS.md`](../../../METHODS.md) steps
2-4. The model is the scheduled session's runtime-selected model; it is not named in the repository.

**How to read the tags.** Each finding carries `[@id]`, its grade, and the read level of the number:
**FT** = full text read, **ABS** = abstract only, **SEC** = quoted from another paper. Grades are record
grades (one source each); the chapter grade, set in R7W after verification, may differ where several
records agree or conflict. Nothing here has been verified yet: step R7V checks the load-bearing claims.

**Thresholds used** (protocol section 3): pain MID 15 points on 0-100 (1.5 on 0-10), function MID 10;
prediction AUC under 0.7 not useful for an individual; relative risk 1.25 or more as a "small" injury
increase; return to sport as a range.

**What this chapter expected** (protocol section 7): the plan's verdict thresholds, regression order,
40% cut, spike guard, hard-set budget and strength gates have no comparative evidence and are expected to
be `convention`. The searches below were run to check that expectation, not to assume it.

**Full texts read (2 new):** Suri 2025 flare validity (Pain, PMC) and Sprague 2021 (pain-monitoring
pilot, PMC). Qin 2025 (ACWR, PMC) was read in full and excluded (below). Records already read in full
and reused here: `helms-rpe-rir`, `halperin-2022-rir-accuracy`, `ding-2026-acwr-meta`,
`hrkac-2022-graded-activity-vs-set`, `michaelson-2016-hll-24-month`.

---

## Search log (METHODS step 2)

All searches run 2026-12-11. "Screened" means titles (and abstracts where the title was relevant)
checked against protocol section 4. PubMed results sorted by relevance.

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 1 | PubMed | `LBP AND (athlete*[tiab] OR sport*[tiab]) AND ("return to sport"[tiab] OR "return to play"[tiab] OR "return to training"[tiab])` | none | 193 | 40 |
| 2 | PubMed | `LBP AND ("return to sport"[tiab] OR "return to play"[tiab] OR "return to work"[tiab] OR "return to activity"[tiab]) AND (criteria[tiab] OR criterion[tiab] OR "time-based"[tiab] OR "criteria-based"[tiab])` | none | 304 | 25 |
| 3 | PubMed | `(powerlift*[tiab] OR weightlift*[tiab] OR "weight lifting"[tiab] OR "resistance training"[tiab] OR strongman[tiab] OR CrossFit[tiab]) AND ("back pain"[tiab] OR lumbar[tiab]) AND ("return"[tiab] OR rehabilitation[tiab])` | none | 75 | 30 |
| 4 | PubMed | `LBP AND ("morning stiffness"[tiab] OR "24-hour"[tiab] OR "symptom response"[tiab] OR flare*[tiab])` (protocol string) | none | 633 | 40 (mostly off-topic: rheumatology, bone density; replaced by rows 5-7) |
| 5 | PubMed | `"back pain"[tiab] AND (flare*[tiab] OR exacerbation*[tiab] OR "transient risk"[tiab] OR trigger*[tiab]) AND ("case-crossover"[tiab] OR "physical activity"[tiab] OR lifting[tiab])` | none | 48 | 25 |
| 6 | PubMed | `("morning stiffness"[tiab] OR "stiffness"[ti]) AND "back pain"[tiab] AND (reliab*[tiab] OR measurement[tiab] OR validity[tiab] OR "minimal clinically"[tiab])` | none | 60 | 20 (none on self-rated morning stiffness reliability) |
| 7 | PubMed | `"back pain"[tiab] AND ("numeric rating scale"[tiab] OR "numerical rating scale"[tiab]) AND ("minimal detectable change"[tiab] OR "measurement error"[tiab] OR "smallest detectable"[tiab] OR "minimal important change"[tiab])` | none | 29 | 20 |
| 8 | PubMed | `("acute:chronic"[tiab] OR "acute chronic workload"[tiab] OR "training load"[tiab] OR "workload"[tiab]) AND injur*[tiab] AND ("systematic review"[tiab] OR "meta-analysis"[pt])` | none | 156 | 30 |
| 9 | PubMed | `("training load"[tiab] OR workload[tiab] OR "load spike*"[tiab] OR "training volume"[tiab]) AND ("back pain"[tiab] OR "low back"[tiab] OR lumbar[tiab]) AND (athlete*[tiab] OR lifter*[tiab] OR rowers[tiab] OR sport*[tiab])` | none | 104 | 25 |
| 10 | PubMed | `LBP AND (autoregulat*[tiab] OR "rating of perceived exertion"[tiab] OR "perceived exertion"[tiab] OR "repetitions in reserve"[tiab] OR RPE[tiab])` (LBP without `lumbar`) | none | 71 | 30 |
| 11 | PubMed | `("repetitions in reserve"[tiab] OR "repetitions to failure"[tiab] OR "repetitions to task failure"[tiab]) AND (accuracy[tiab] OR "predicting"[tiab])` | none | 51 | 15 (all covered by the strength thesis, chapter 04) |
| 12 | PubMed | `("low back pain"[MeSH] OR "low back pain"[tiab]) AND ("high intensity"[ti] OR "high-intensity"[ti] OR intensity[ti] OR dose[ti] OR "dose-response"[tiab]) AND (exercise[ti] OR training[ti])` | `randomized controlled trial[pt] OR meta-analysis[pt] OR systematic review[pt]` | 32 | 25 |
| 13 | PubMed | `LBP AND ("activity modification"[tiab] OR "load modification"[tiab] OR "exercise modification"[tiab] OR "relative rest"[tiab] OR "stay active"[tiab] OR "advice to stay active"[tiab] OR "bed rest"[tiab])` | `systematic review[pt] OR meta-analysis[pt] OR randomized controlled trial[pt]` | 89 | 20 |
| 14 | PubMed | `("load management"[tiab] OR "activity modification"[tiab] OR "exercise modification"[tiab] OR "relative rest"[tiab]) AND (tendinopathy[tiab] OR "back pain"[tiab] OR musculoskeletal[tiab])` | `randomized controlled trial[pt] OR systematic review[pt]` | 16 | 16 |
| 15 | PubMed | `("reduced volume"[tiab] OR "volume reduction"[tiab] OR "reduced training"[tiab] OR detraining[tiab] OR "maintenance"[ti]) AND strength[tiab] AND intensity[tiab] AND maintain*[tiab] AND ("systematic review"[tiab] OR meta-analysis[pt])` | none | 2 | 2 (strength thesis records already cover this) |
| 16 | PubMed | `("back pain"[tiab] OR lumbar[tiab]) AND (athlete*[tiab] OR lifter*[tiab] OR powerlift*[tiab]) AND ("return to sport"[tiab] OR "return to play"[tiab] OR "return to training"[tiab] OR discharge[tiab]) AND (strength[tiab] OR endurance[tiab] OR "functional test*"[tiab] OR "performance test*"[tiab] OR criteria[tiab])` | none | 48 | 20 |
| 17 | PubMed | `("bodyweight"[tiab] OR "body weight"[tiab] OR "relative strength"[tiab]) AND (deadlift*[tiab] OR squat*[tiab]) AND ("back pain"[tiab] OR "low back"[tiab])` | none | 17 | 17 (none sets or tests a strength gate) |
| 18 | PubMed | `"pain-monitoring model"[tiab] OR "pain monitoring model"[tiab]` | none | 8 | 8 |
| 19 | PubMed (known items) | Ardern 2016 return-to-sport consensus; Dahm 2010 (Cochrane, bed rest vs staying active); Silbernagel and Crossley 2015 | — | 3 lookups | — |
| 20 | Europe PMC | Return-to-sport, flare and preprint (`SRC:PPR`) strings in `TITLE_ABS:` syntax | — | — | not run: the search service returned HTTP 503 ("temporarily unavailable") for every query on 2026-12-11 |

`LBP` = `("low back pain"[MeSH] OR "low back pain"[tiab] OR "lumbar"[tiab] OR "sciatica"[MeSH] OR "radiculopathy"[tiab])`,
as the protocol defines it. **OpenAlex** was used for open-access status only.

**Departures from the planned queries (protocol section 5):** the protocol's flare string (row 4) is
dominated by `lumbar` hits on bone density and rheumatology, so rows 5-7 narrowed it. Questions about
effort ratings, maintenance dose and the ACWR in healthy athletes are already answered in the strength
and mobility thesis (chapters 04 and 08); per protocol section 2 they were not re-searched, and their
records are cited. **Europe PMC (including preprints) and SportRxiv were not searched** because Europe PMC
was down; R7V should run row 20.

### Step RB additions (2026-12-11): row 20 run

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| RB-1 | Europe PMC preprints | `SRC:PPR AND (TITLE_ABS:"back pain" OR TITLE_ABS:"low back" OR TITLE_ABS:lumbar OR TITLE_ABS:sciatica) AND (TITLE_ABS:"return to sport" OR TITLE_ABS:"return to play" OR TITLE_ABS:"return to training" OR TITLE_ABS:"return to lifting" OR TITLE_ABS:powerlift* OR TITLE_ABS:weightlift* OR TITLE_ABS:"resistance training" OR TITLE_ABS:strongman OR TITLE_ABS:CrossFit)` | none | 8 | 8 |
| RB-2 | Europe PMC preprints | same back-pain block `AND (TITLE_ABS:flare* OR TITLE_ABS:exacerbation* OR TITLE_ABS:"morning stiffness" OR TITLE_ABS:"symptom response" OR TITLE_ABS:"pain monitoring")` | none | 26 | 26 |
| RB-3 | Europe PMC preprints | same back-pain block `AND (TITLE_ABS:"training load" OR TITLE_ABS:workload OR TITLE_ABS:"perceived exertion" OR TITLE_ABS:"repetitions in reserve" OR TITLE_ABS:"load management")` | none | 28 | 28 (first attempts returned 500, 503 and 504; the retry ran). All occupational "workload" or prevalence studies; none on training load, effort ratings or lifting |
| RB-4 | PubMed | `("back pain"[tiab] OR "low back"[tiab] OR lumbar[tiab]) AND (athlete*[tiab] OR sport*[tiab] OR rowers[tiab] OR cricket*[tiab] OR gymnast*[tiab]) AND ("increase in training"[tiab] OR "training load increase"[tiab] OR "load increase"[tiab] OR "increased training"[tiab] OR "increase in volume"[tiab] OR "change in training"[tiab] OR "spike"[tiab] OR "acute:chronic"[tiab] OR "workload"[tiab]) AND (prospective[tiab] OR cohort[tiab] OR "case-control"[tiab] OR longitudinal[tiab])` (in place of Wilson 2020's closed full text) | none | 13 | 13 |
| RB-W | Repositories (known item) | Wilson 2020 (`wilson-2020-back-pain-sports`): OpenAlex lists SDU, UTAS figshare and Surrey copies | 2026-12-11 | 3 | none holds a file (figshare record has no files; Unpaywall: not open) |

**Result for chapter 7:** none kept. RB-1 and RB-2's relevant hits were the preprint of
`suri-2025-flare-definition-validity` (already a record, published in Pain) and a medRxiv smartwatch study
of episodic-pain phenotypes (`10.64898/2026.09.02.26362006`) that does not test a next-day rule. **Wilson
2020's "periods of load increase" studies are still unchecked**; RB-4 suggests where they come from: the
prospective load-and-back-injury studies found are in adolescent cricket fast bowlers, where bowling workload
and step-ups to senior teams go with lumbar bone stress injuries, not with non-specific LBP in lifters. That
fits chapter 7's `speculative` grade for load spikes in lifters and changes nothing.

### PRISMA-style count

| Stage | n |
|---|---|
| Records identified (rows 1-18, with overlap) | 1,936 |
| Titles screened (top of each list) | 408 |
| Abstracts read | 41 |
| Excluded after abstract or full text | 9 (below) |
| Full texts read | 3 (2 included, 1 excluded) |
| Included | 43 (23 new records, 20 existing) |

**Excluded after abstract or full text:** Qin 2025 (ACWR meta-analysis, 22 cohorts; read in full: it pools
the proportion injured within single ACWR categories, so it cannot estimate an association between ACWR and
injury); O'Connor 2023 and Vatsia 2026 (narrative reviews of disc herniation in athletes, no new data beyond
Sedrak 2021 and Overley 2016); Nair 2015 (discectomy only, covered by Overley 2016); McKee 2026 (load
management in tactical recruits, very low certainty, no back outcome; noted for R7V); Neason 2024 (secondary
analysis of 20 people; higher session RPE associated with lower pain, confounded by who could train hard);
Dawes 2005 (RPE verbal anchors, not accuracy); Tan 2026 and Liang 2024's dose curve (aerobic MET dose, not
effort per set; Liang already recorded). **Main title-level exclusions:** cervical and post-fusion
return-to-play studies, spondylolysis in adolescents, bone stress injury in cricket bowlers (pars fractures,
outside the protocol's population), ergonomic and exoskeleton RPE studies, and rheumatology "morning
stiffness".

---

## Q20. Criteria-based vs time-based return; return rates and times

**Answer in brief:** No study compares criteria-based with time-based return after LBP or disc
herniation, in athletes or anyone else. Return-to-sport guidance for the spine is expert opinion; the
experts agree only on pain-free, neurologically intact, full strength and range of motion, and give no
numbers. Elite athletes with a disc herniation mostly return (about four in five) whether treated with or
without surgery, typically in 4 to 6 months. No study is in lifters. The plan's "gates not dates" is
`convention`, consistent with return-to-sport consensus.

- **No comparative evidence.** Return-to-play guidelines for spine injury are "almost exclusively derived
  from expert opinion and clinical experience"; universal agreement only that athletes be pain-free,
  neurologically intact and have full strength and range of motion [@huang-2016-rtp-spine-review]
  (convention, ABS). Australian spine surgeons have no consensus on return after discectomy; 35.7% advise
  avoiding weightlifting, often permanently, and 48.4% recommend 3 months before high-level activity
  [@backer-2024-discectomy-rts-survey] (convention, ABS). The general return-to-sport consensus treats
  return as a continuum decided by risk and risk tolerance, and says the evidence for specific criteria is
  limited [@ardern-2016-rts-consensus] (convention, ABS).
- **Rates and times, disc herniation, elite athletes:** RTP 83.0% surgical vs 81.5% nonoperative, OR 1.39
  (0.58 to 3.34), mean 5.2 vs 4.1 months [@sedrak-2021]; 83.5% after microdiscectomy, operative vs
  nonoperative OR 1.13 [@overley-2016]; 78.9% to 97% across 16 studies of about 2,500 athletes,
  conservative care about 4.7 months, surgery 5.2 to 5.8 [@al-saadi-2025-disc-herniation-rts] (all
  promising, ABS). All are cohorts and case series in professional team sports, with treatment chosen by
  severity.
- **Non-specific LBP in athletes:** 14 RCTs (541 athletes); exercise reduced pain and disability, but no
  exercise trial reported return to sport [@thornton-2021-athletes-lbp] (speculative, ABS). A rowing
  consensus recommends early unloading from aggravating activities, then load management and progression
  to full training [@wilson-2021-rowers-lbp-consensus] (convention, ABS).
- **Recurrence on return:** not reported by any return-to-sport source found. Chapter 4's recurrence
  evidence (exercise with education, RR 0.55 [@steffens-2016-lbp-prevention]) is the nearest.

**Lifters:** none. The surgeon survey is the only source that names weightlifting, and only as opinion.

## Q21. Next-day symptoms and morning stiffness as a monitoring signal

**Answer in brief:** No study tests next-morning stiffness, or any next-day symptom rule, as a guide for
loading in LBP, and no study of the reliability of a self-rated morning stiffness score was found. The
nearest evidence is of three kinds. (1) **Flare research:** in chronic and acute LBP, some activities
(heavy lifting, bending, moderate or vigorous activity) slightly raise the odds of a flare in the next
hours or day, but how much people do them does not predict function a year later; poor sleep and
higher morning pain predict flares more consistently than activity. (2) **Measurement error:** a single
person's 0-10 pain rating has to change by about 2 to 3 points to exceed measurement error, so the plan's
two-point stiffness threshold sits at or inside the noise of the closest comparable scale. (3) **The
pain-monitoring model from tendinopathy** (pain up to 5/10 allowed if it settles by the next morning),
which the plan's verdict resembles, has one small trial showing no harm and a pilot showing good
adherence, in tendons, not backs. The verdict rule is `convention`; its two-point threshold should be
read as a starting number below the measurement error of the nearest scale.

- **Activity and flares:** each extra hour lifting > 10 lb raised next-day flare odds slightly (OR 1.05,
  1.03 to 1.07), as did bending, twisting and squatting, while activity hours over 8 weeks did not predict
  1-year function [@suri-2025-activity-flares] (promising, ABS). Heavy loads, awkward postures and moderate
  or vigorous activity raised the odds of a new acute episode in the hours before onset
  [@steffens-2015-lbp-triggers] (promising, ABS). In a 30-person feasibility study, only prolonged sitting
  was associated with flares [@suri-2018-flare-triggers] (speculative, ABS). Measured daily activity was not
  associated with pain-defined flares; more sedentary time raised the odds of self-reported flares
  [@costa-2022-objective-flares] (promising, ABS).
- **Sleep and morning pain:** poor sleep and higher morning pain raised flare odds over the next 1-3 days;
  leisure activity and fear of activity raised only pain-defined flares [@costa-2021-flare-risk-factors]
  (promising, ABS). This is relevant to the plan's check-in, which logs sleep: the morning reading carries
  information about the next days, not only about yesterday's session.
- **What a flare is:** consensus definition, "a worsening ... that lasts from hours to weeks that is
  difficult to tolerate and generally impacts your usual activities and/or emotions"
  [@costa-2019-flare-definition] (convention, ABS). Self-reported flares average +2.8 NRS points over
  non-flare periods (2.7 to 2.9), but 37% of reported flares were less than 2 points above the person's
  usual pain and 19% were rated "the same" intensity [@suri-2025-flare-definition-validity] (promising,
  FT). A pain-only threshold of 2 points would miss over a third of what people call a flare.
- **Measurement error of a 0-10 rating:** NRS smallest detectable change 1.6 to 2.8 of 10 over 24 hours or
  7 days, ICC 0.75 to 0.94 [@williams-2025-nrs-measurement-error] (promising, ABS); high-quality evidence
  that the NRS's measurement error is insufficient in LBP [@chiarotto-2019-pain-scales-measurement]
  (established, ABS; source's own rating). The consensus minimal important change is 2 points (or 30%)
  for improvement [@ostelo-2008-lbp-mic] (convention, ABS). The plan's "two points on a 0-10 scale above
  a fourteen-day baseline" is at the bottom of that error band; indirect, because it rates stiffness after a
  standard movement, not pain.
- **Morning stiffness itself:** in 675 older adults with back pain, morning stiffness severity was
  associated with multilevel disc narrowing, not with CRP [@feller-2024-morning-stiffness] (speculative,
  ABS). No study of day-to-day morning stiffness as a response to training was found.
- **Pain-monitoring model:** pain up to 5/10 during or right after activity, back to the pre-activity level
  by the next morning (Thomeé's model, as described in [@sprague-2021-pain-guided-tendinopathy], FT).
  Continuing activity under it matched 6 weeks of active rest in Achilles tendinopathy at 12 months
  [@silbernagel-2007-pain-monitoring] (speculative, ABS); in a 15-person patellar tendinopathy pilot,
  compliance was 86% with pain-guided vs 67% with pain-free activity
  [@sprague-2021-pain-guided-tendinopathy] (speculative, FT). The plan's verdict is stricter than the
  model during exercise (it does not allow 5/10) but uses the same next-morning test.
- **Time- vs pain-contingent progression** (from chapter 3): graded activity beat the same exercises
  progressed by pain slightly at 3-6 months, confounded [@hrkac-2022-graded-activity-vs-set] (speculative,
  FT). Allowing pain during exercise makes no clear difference (chapter 3, Q7).

**Not found:** reliability of a self-rated morning stiffness score; any trial using next-day response to
set the dose in LBP; any validation of "two bad days in a week" or "four clean weeks".

## Q22. Load spikes, ACWR and what replaces it

**Answer in brief:** In athletes, LBP is associated with a previous episode (strongest), high training
volume and periods of load increase, but the load findings come from single observational studies and
none is in lifters. The ACWR critique stands: the ratio's association with injury is an artefact of acute
load and coupling, its thresholds were never validated, and the newest meta-analysis finds a small,
extremely heterogeneous association (chapter 08 of the strength thesis covers this; nothing new changes
it). No study tests any replacement rule, including session caps or weekly hard-set budgets. The plan's
spike guard and axial hard-set budget are `convention`; the direction (avoid sudden large increases) has
indirect observational support.

- **Back pain in athletes:** previous LBP pooled OR 3.5 (1.9 to 6.4); high training volume, periods of
  load increase and years in the sport reported as associated, not pooled; 12-month prevalence 51%
  [@wilson-2020-back-pain-sports] (promising, ABS). In recreational weight trainers, previous injury was the
  strongest predictor of new injury (OR 3.74) and the lower back the most common site; training variables
  were not predictors [@naderi-2026-weight-trainers-cohort] (promising, ABS).
- **Load and injury generally:** 47 of 57 prospective studies found some relationship, strongest for
  subjective internal load, direction depending on measure and window [@eckard-2018-load-injury-review]
  (promising, ABS).
- **ACWR:** no evidence supports it for load management [@impellizzeri-2020-acwr] (established, ABS);
  random chronic loads reproduce its association [@impellizzeri-2021-chronic-workload] (promising, ABS);
  coupling [@lolli-2019-coupling] (established, SEC); pooled g 0.35 (0.16 to 0.54), I2 95.8%, not
  significant for time-loss injuries [@ding-2026-acwr-meta] (contested, FT); the original "sweet spot"
  [@gabbett-2016-paradox] (contested, FT). Internal load metrics are too far from tissue mechanics to
  predict injury [@kalkhoven-2021-load-causal] (promising, ABS).
- **Replacements:** none tested. Spinal Tap's own article already says the plan "refuses ratios rather than
  adjusting them"; the spike guard (no session above the trailing-30-day maximum by more than one step)
  and the weekly axial hard-set budget have no study behind them.

## Q23. Effort caps during a pain episode; RPE and RIR accuracy with LBP

**Answer in brief:** No trial compares an effort cap (RPE 7-8) with uncapped or percentage-based loading
in people with LBP. The nearest trials compare higher with lower exercise intensity in chronic LBP: higher
intensity may reduce disability slightly more at the end of treatment, not at 6 months, with no more
adverse events, at very low certainty. That argues against a cap being needed for safety, but the trials
are of general or circuit training, not heavy barbell work during a flare. The one heavy-deadlift trial
(chapter 4) progressed load by pain, up to about 70-85% 1RM, with outcomes matching motor control.
Repetitions-in-reserve accuracy has not been studied in people with LBP; in healthy lifters, people
underpredict by about one rep, and training status did not moderate accuracy in the meta-analysis. The
RPE caps are `convention`.

- **Intensity trials:** higher vs lower intensity, disability SMD -0.39 (-0.56 to -0.22) at end of
  treatment, -0.20 (-0.53 to 0.13) at 6 months, both very low certainty; pain not reliably different;
  adverse events no different; 4 trials, 214 people, 84% men [@ram-2023-exercise-intensity-meta]
  (speculative, ABS). The largest single trial: 12 weeks high- vs moderate-intensity combined training,
  disability -64% vs -33% [@verbrugghe-2019-hit-clbp] (speculative, ABS).
- **Heavy lifting with a painful back:** pain-guided deadlift progression from 10 kg up to about 70-85%
  1RM matched low-load motor control to 24 months [@michaelson-2016-hll-24-month] (chapter 4, FT).
- **RPE accuracy with LBP:** in 40 military inpatients, aerobic RPE accuracy was linked to pain and
  disability at the start of a 3-week programme but not at the end [@conway-2022-rpe-clbp] (speculative,
  ABS). No study of RIR accuracy in lifting with LBP was found.
- **RIR accuracy in healthy lifters** (strength thesis, chapter 04): underprediction 0.95 reps (0.17 to
  1.73), better near failure and in sets of 12 or fewer; training status did not moderate accuracy
  [@halperin-2022-rir-accuracy] (promising, FT). [@helms-rpe-rir] (promising, FT) reports higher
  RPE-velocity correlation in experienced than novice squatters.

**For the plan:** the caps are a reasonable convention (they keep repetitions in reserve, where accuracy is
best) but no evidence says a cap protects a painful back, and the intensity trials point, weakly, the other
way.

## Q24. Regression order, modifying vs removing a movement, cutting volume and keeping intensity

**Answer in brief:** No study compares the plan's regression order (range, then moment arm, then load), and
no trial compares modifying a provocative movement with removing it in LBP. The general principle that
staying active beats rest is moderate-certainty for acute LBP (small effect) and shows little difference
in sciatica. Cutting volume while keeping intensity is well supported for **maintaining strength** in
healthy people (strength thesis), not for symptoms. The order and the 40% cut are `convention`; "never
remove the movement" is consistent with the stay-active evidence but not tested.

- **Stay active vs rest:** acute LBP, pain SMD 0.22 (0.02 to 0.41) and function 0.29 (0.09 to 0.49)
  favouring staying active, moderate; sciatica, little or no difference, moderate
  [@dahm-2010-bed-rest-cochrane] (established, ABS; source rating). In sciatica, structured exercise beat
  advice to stay active on short-term leg pain by 11.4 points on 0-100 (0.7 to 22.2), low, with no
  difference later [@fernandez-2015-stay-active-sciatica] (promising, ABS).
- **Pain-guided vs pain-free activity** (tendinopathy only): see Q21
  [@silbernagel-2007-pain-monitoring; @sprague-2021-pain-guided-tendinopathy].
- **Volume down, intensity kept:** strength and size maintained with 1 session and 1 set a week if relative
  load is kept [@spiering-2021-maintenance]; one-ninth of the dose kept hypertrophy in young adults
  [@bickel-2011-maintenance] (both promising, ABS). This supports the 40% cut's claim that strength will not
  be lost; it says nothing about whether the cut settles symptoms.
- **Moment arm** (from chapter 6): keeping the load close is the best-supported mechanical lever on spinal
  load; that supports the rung's mechanism, not its place in the order.

## Q25. Return-to-lifting strength criteria; bodyweight-multiple gates

**Answer in brief:** Nothing found. No study uses or validates bodyweight-multiple strength gates (RDL
1.0x for 8, deadlift and squat 1.5x for 5, suitcase carry 0.5x) or any strength or capacity level as a
return-to-lifting criterion after LBP. The expert-opinion criterion is "full strength", undefined
[@huang-2016-rtp-spine-review]. All Phase 1 and 2 load gates are `convention` (they are already tagged
`proposed`).

- Searches 16 and 17 returned no return-to-lifting criteria study; the deadlift trial's patients reached
  about 70-85% 1RM, with no bodyweight target [@michaelson-2016-hll-24-month].
- If RS drops the endurance-ratio gates (chapter 5), the Phase 1 and 2 exits rest on these load gates and
  the clean-week counts, all `convention`.

---

## Spinal Tap text checked against these notes (for R7V and the round's change list)

- `rehab/return-to-sport-gates` line 63: "Repetitions in reserve tracks actual proximity to failure well in
  trained lifters and poorly in untrained ones" (cites `helms-rpe-rir`). Helms's review says ratings are
  more accurate in experienced lifters, but the later meta-analysis found training status did not moderate
  accuracy [@halperin-2022-rir-accuracy]. The two conflict; "poorly in untrained ones" overstates either.
  R7V should check what Helms's experienced-novice comparison measured (RPE-velocity correlation or
  repetitions left).
- `rehab/return-to-sport-gates` line 17: "about four in five returned to play whether they were treated with
  surgery or without it": matches Sedrak 2021, Overley 2016 and Al-Saadi 2025.
- `rehab/return-to-sport-gates` table: lists the 1.5x gates as `[heuristic]` while `gates.yml` tags them
  `proposed`; the article's own rule 3 says the labels mean the same. No evidence either way.
- `self-coaching/daily-decision-tree` line 23: "a `[heuristic]` that has served is two points on a 0-10
  scale" and "the disc's early-morning state makes stiffness most legible then" (cites
  `adams-2005-spine-biomechanics`). The two points is at or below the measurement error of a 0-10 pain
  rating (1.6-2.8); the "most legible" claim is a mechanism inference; no study of morning stiffness as a
  training signal.
- `training-science/workload-spikes-and-acwr`: the ACWR critique matches the records. The hard-set budget
  and trailing-30-day guard are described as the plan's choices; correct, and they should stay labelled as
  conventions.

## For R7V (verification)

1. Run row 20 (Europe PMC, with preprints) and a SportRxiv search for lifter-specific return-to-lifting or
   flare studies; if Europe PMC is still down, say so.
2. Load-bearing for the plan: [@williams-2025-nrs-measurement-error] (read the full text if reachable:
   SDC by acute vs chronic and by 24-hour vs 7-day recall); [@suri-2025-flare-definition-validity] (the 37%
   figure is post hoc); [@ram-2023-exercise-intensity-meta] (what "higher intensity" meant in each of the 4
   trials; Wiley PDF blocked here); [@wilson-2020-back-pain-sports] (which studies support "periods of load
   increase", and whether any is in strength sports).
3. Try once more for a study of self-rated morning stiffness reliability or of next-day symptom response
   in LBP exercise trials (Smith 2017's list of trials that required pain to settle by the next day,
   [@smith-2017-painful-exercise], FT, is a starting point).
4. The R2W note asks whether the red-flags article's cauda equina "window measured in hours" (StatPearls)
   belongs here; it was not searched in R7S (outside Q20-Q25). Leave it to RS unless R7V finds time.
5. Re-screen 20 excluded titles (protocol section 6), including McKee 2026 and Neason 2024.

## For the owner

- **Copies that would raise read levels:** Williams 2025 (J Pain; Elsevier, blocked), Ram 2023
  (Musculoskeletal Care; Wiley open access, blocked by a bot challenge here), Wilson 2020 and 2021 (BJSM),
  Ardern 2016 (BJSM), Silbernagel 2007 (AJSM, closed), Costa 2021 (Eur Spine J, closed). Feller 2024 is
  open in PMC and can be read later.
- **The verdict and the gates** will come out of this chapter as conventions: there is no evidence for or
  against them. The chapter will frame them as starting numbers the lifter's own log replaces, which is how
  the plan already labels them.
