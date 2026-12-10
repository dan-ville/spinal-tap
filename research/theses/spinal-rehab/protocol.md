# Protocol: Spinal rehabilitation for people who lift

| | |
|---|---|
| Round | `spinal-rehab` |
| Issue | #11 |
| Written | 2026-12-08, by the scheduled research session (step R1) |
| Approved by the owner | not yet: the owner's merge of the R1 pull request is the approval (searching starts only after this) |
| Method | `research/METHODS.md` as of `5216ea1` |

## 1. Why this round

Spinal Tap's return-to-lifting plan (`apps/spinal-tap/src/pages/plan.mdx`, gates in
`apps/spinal-tap/src/data/gates.yml`) and its 42 articles were written from `apps/spinal-tap/docs/plan.md`
with no research round behind them: no protocol, no search log, no verification and, until steps E1-E3
and G1, no graded records. Most of the plan's numbers are tagged `proposed` or `heuristic`, the
McGill-ratio gates rest on one 1999 sample of 75 healthy students [@mcgill-1999-endurance-norms], and G1
found article prose whose wording no longer matches its grade. The owner's own training program is
paused until this round says which of the plan's rules the evidence supports, which stay conventions,
and which should change. The round's answers are used for three things: the plan's phases, gates and
rules; the wording and grades of Spinal Tap's articles and cards; and the owner's rebuilt program
(rebuilt with the owner afterwards, not by this round).

## 2. Questions

Questions marked **plan** decide a rule, number or gate in the plan; the others decide article text.
"Lifters" means adults who train with barbells or strongman implements, recreational or competitive.
Where the evidence in lifters is missing, the general adult low back pain (LBP) population is the
fallback, and the indirectness is graded.

| # | Question | Population | Intervention / exposure | Comparator | Outcomes | Used by |
|---|---|---|---|---|---|---|
| **Chapter 2: triage, natural history and imaging** | | | | | | |
| Q1 | How accurate are red-flag symptoms and signs for serious spinal pathology (cauda equina syndrome, fracture, malignancy, infection), alone and combined? | Adults with LBP in primary care or self-presenting | Each red flag in the plan's list (symptoms below the knee, numbness or weakness, saddle anaesthesia, bladder or bowel change, night pain, fever, unexplained weight loss, trauma) | Reference-standard diagnosis | Sensitivity, specificity, likelihood ratios; prevalence of serious pathology | **plan**: red-flag screen, "below the glute" field |
| Q2 | What is the natural history of acute and persistent non-specific LBP and of lumbar radicular pain with disc herniation, including recurrence? | Adults with an LBP episode or radicular pain, untreated or usual care | Time | — | Pain and function over 6 weeks to 1 year; recurrence within 1 year; share recovered | **plan**: gates not dates; articles: natural history, radiculopathy |
| Q3 | How often does a lumbar disc herniation regress on imaging, by type, and does regression track symptoms? | Adults with symptomatic herniation managed without surgery | Time | — | Proportion with regression or resorption; time course; association with clinical outcome | articles: resorption [@zhong-2017-resorption; @xie-2024-disc-resorption] |
| Q4 | How common are degenerative imaging findings in people without pain, and how strongly are they associated with pain? Does routine imaging change outcomes in non-specific LBP? | Asymptomatic adults and adults with LBP; lifters where reported | Imaging findings; early or routine imaging | No imaging or delayed imaging | Prevalence by age; odds of pain; pain, function, cost, surgery rates | articles: imaging, degeneration [@brinjikji-2015-degeneration; @brinjikji-2015-meta] |
| **Chapter 3: pain, beliefs and education** | | | | | | |
| Q5 | Does pain neuroscience education, alone or added to exercise, reduce pain, disability or fear of movement in chronic LBP? | Adults with chronic LBP | Pain neuroscience education | Usual care, other education, exercise alone | Pain and function (MID), fear-avoidance, kinesiophobia | articles: pain vs damage, sensitization [@louw-2016-pne; @moseley-butler-explain-pain] |
| Q6 | Does cognitive functional therapy, or a comparable combined physical and psychological approach, improve outcomes over usual care, and for how long? | Adults with chronic LBP | Cognitive functional therapy; graded activity or graded exposure | Usual care; exercise alone | Function and pain at 12 to 52 weeks; cost | articles: CFT, graded exposure [@kent-2023-restore] |
| Q7 | Is symptom-contingent (pain-guided) progression of activity better or worse than time-contingent (quota-based) progression in LBP? Does exercising into some pain change outcomes compared with pain-free exercise? | Adults with LBP or other musculoskeletal pain | Symptom-contingent or pain-allowed exercise | Time-contingent or pain-free exercise | Pain, function, adherence, flare-ups | **plan**: the verdict rule and the "pain-free RDL" gate |
| **Chapter 4: exercise and other treatments for LBP** | | | | | | |
| Q8 | Does exercise reduce pain and improve function in acute, subacute and chronic LBP, and does one mode (resistance, motor control, Pilates, aerobic, McKenzie, general) beat another? | Adults with LBP | Exercise by mode | Other modes, usual care, no treatment | Pain and function (MID), recurrence | **plan**: phase content; articles: exercise modes, guidelines [@hayden-2021-cochrane; @owen-2020-bjsm-nma] |
| Q9 | Does progressive resistance training of the posterior chain or lumbar extensors, at loads lifters use, help LBP as much as or more than low-load motor control or endurance work (the "endurance over strength" claim)? | Adults with chronic LBP; lifters with LBP where reported | Progressive resistance training, deadlifts, isolated lumbar extension | Motor control, McGill-style endurance work, general exercise | Pain, function, strength, return to lifting | **plan**: RDL as hinge driver, big 3 daily [@tataryn-2021; @steele-2014-lumbar-extension] |
| Q10 | What do current guidelines recommend, and on what certainty: NICE NG59 (with its evidence reviews and the 2026 surveillance changes), WHO 2023, the JOSPT 2021 guideline and any newer one? | Adults with LBP or sciatica | Each recommendation | — | Recommendation, strength, the certainty the guideline reports | articles: what the guidelines say [@nice-ng59; @who-2023-clbp; @jospt-2021-lbp-cpg] |
| Q11 | Do passive therapies (spinal manipulation, massage, TENS, heat) add to exercise or beat sham? | Adults with LBP | Passive therapy, alone or with exercise | Sham, exercise alone, usual care | Pain and function (MID), adverse events | articles: passive therapies (the 2026 Cochrane manipulation update supersedes [@rubinstein-2011-cochrane-smt]) |
| **Chapter 5: trunk endurance testing** | | | | | | |
| Q12 | How reliable are the trunk flexor hold, Biering-Sørensen hold and side bridge (test-retest, between days), and what is their measurement error? | Adults with and without LBP; lifters where reported | The McGill battery | Repeat testing | ICC, standard error of measurement, minimal detectable change | **plan**: monthly retest, ratio gates |
| Q13 | What are normal hold times and ratios in trained adults and lifters, by sex and age? | Healthy adults, athletes, lifters | — | The 1999 student norms | Hold times, flexor/extensor and side bridge/extensor ratios, left-right difference | **plan**: ratio gate values [@mcgill-1999-endurance-norms] |
| Q14 | Do the endurance times or ratios distinguish people with LBP from people without, predict first-time or recurrent LBP, or track recovery? | Adults with and without LBP; athletes in prospective cohorts | Hold times, ratios, asymmetry | — | Odds or risk of LBP; change with recovery | **plan**: whether ratio gates belong in Phase 1 and 2 exits at all |
| **Chapter 6: spinal loading and tissue adaptation** | | | | | | |
| Q15 | What compressive and shear loads do squats, deadlifts and strongman events place on the lumbar spine, and how does lumbar flexion during the lift change them? | Lifters (measured or modelled) | Lift, load, technique, lumbar flexion | Other lifts or techniques | Modelled L4-L5 or L5-S1 compression and shear; lumbar flexion angle | articles: spinal loads [@deadlift-loads-2022] |
| Q16 | Does repeated flexion under load injure living discs, and how far do cadaveric and animal results transfer to training humans? | Cadaveric and animal specimens; living humans | Cyclic flexion under compression | Neutral loading | Herniation or endplate failure; in humans, injury or LBP incidence | **plan**: regression ladder (range before load); articles: flexion-compression, McGill [@callaghan-2001-disc-herniation; @adams-2005-spine-biomechanics] |
| Q17 | Do intervertebral discs adapt to loading in living humans (hydration, height, composition), and at what dose? | Adults, athletes, runners, lifters | Habitual or trained loading | Sedentary or less-loaded people | MRI T2 time, disc height, longitudinal change | **plan**: loading as treatment; articles: disc nutrition [@belavy-2017-running-disc] |
| Q18 | Does the time of day change disc mechanics or injury risk enough to matter for exercise, and has any trial of morning flexion restriction shown a benefit? | Adults with LBP; cadaveric work on diurnal change | Morning flexion restriction; exercise timing | No restriction | Pain, function; disc height and stiffness | **plan**: big 3 "at least an hour after waking" |
| Q19 | How common is LBP in powerlifters, weightlifters and strongman athletes, and which training factors (volume, load, lift, technique, competition) are associated with it? | Strength athletes | Training exposure | Other athletes; other exposures | Injury incidence per 1000 h, LBP prevalence, time lost | **plan**: the whole route to competition |
| **Chapter 7: monitoring, load management and return to lifting** | | | | | | |
| Q20 | Are criteria-based return-to-sport decisions after LBP or disc herniation better than time-based ones, and what return rates and times do athletes reach with and without surgery? | Athletes with LBP or disc herniation | Criteria-based progression; conservative or surgical care | Time-based progression; the other care | Return-to-sport rate and time, recurrence, performance on return | **plan**: gates not dates [@sedrak-2021; @overley-2016] |
| Q21 | Do next-day symptoms or morning stiffness work as a monitoring signal for load tolerance in LBP (the plan's "verdict")? How reliable is morning stiffness self-rating? | Adults with LBP or tendinopathy-style pain-monitoring models | Next-day symptom response; morning stiffness rating | — | Reliability, association with flare-ups or outcome | **plan**: verdict rule, two-point threshold |
| Q22 | Do rapid rises in training load predict back pain or injury in lifters, and what does the ACWR critique leave in its place (session caps, weekly limits)? | Athletes, lifters | Load spikes, weekly load | Stable load | Injury or LBP incidence | **plan**: spike guard, weekly axial hard-set budget [@impellizzeri-2020-acwr] |
| Q23 | Is an effort cap (RPE 7 to 8, two to three reps in reserve) during a pain episode supported, and how accurate are RPE and RIR in people with LBP? | Lifters; adults with LBP | Effort-capped or autoregulated loading | Percentage-based or to-failure loading | Pain, function, flare-ups, strength; RIR accuracy | **plan**: RPE caps in Phases 1 and 2 [@helms-rpe-rir] |
| Q24 | Is there evidence for the plan's regression order (range, then moment arm, then load, never the movement), for keeping a provocative movement in modified form rather than removing it, and for cutting volume while holding intensity? | Adults with LBP or other musculoskeletal pain; lifters | Movement modification, load or volume reduction | Removing the movement; reducing intensity | Pain, function, adherence, strength kept | **plan**: regression ladder, 40% hard-set cut |
| Q25 | What strength, endurance or function levels are used as return-to-lifting criteria, and do bodyweight-multiple strength gates (RDL 1.0x for 8, deadlift and squat 1.5x for 5, suitcase carry 0.5x) have any validation? | Lifters and athletes after LBP | Strength or capacity criteria | — | Re-injury, return to performance | **plan**: Phase 1 and 2 load gates |

Questions about training dose, deloads, periodization and effort ratings in healthy lifters are already
answered by the strength and mobility thesis (chapters 03, 04 and 08). This round cites those chapters
and their records and does not re-search them; it searches only what is specific to a back that limits
training.

## 3. Outcomes and thresholds

| Outcome | Measure | Threshold (trivial / small / moderate / large, or MID) | Source of threshold |
|---|---|---|---|
| Pain intensity | 0-100 VAS or NRS (0-10 converted) | MID 15 points, as Hayden 2021 used [@hayden-2021-cochrane]; differences under 15 are "little to no difference" for the patient | To be checked against the review's full text in the chapter 4 search step; a source's own MID wins where it states one |
| Function | 0-100 (Oswestry, Roland-Morris converted) | MID 10 points [@hayden-2021-cochrane] | As above |
| Fear of movement | Tampa Scale, Fear-Avoidance Beliefs Questionnaire | The source's MID; otherwise direction only | Each source |
| Diagnostic accuracy | Sensitivity, specificity, LR+ and LR- | Useful to rule in: LR+ 10 or more; useful to rule out: LR- 0.1 or less; 5 to 10 and 0.1 to 0.2 moderate; 2 to 5 and 0.2 to 0.5 small | Common clinical convention [@jaeschke-1994-diagnostic-lr] (recorded in step R2S; confirmed against the paper in R2V) |
| Reliability | ICC, SEM, minimal detectable change | ICC under 0.5 poor, 0.5-0.75 moderate, 0.75-0.9 good, over 0.9 excellent | Common convention, this project's choice; the chapter 5 search step records a source for it. A retest change smaller than the MDC is noise |
| Prevalence and natural history | Proportion with 95% CI; time course | No threshold: the target is a range ("about two in three within a year") | — |
| Prediction (endurance tests, load spikes) | Odds or risk ratio; area under the curve | AUC under 0.7 is not useful for an individual decision | Common convention, this project's choice |
| Strength | 1RM or e1RM; within-group SMD | Swinton's strength thresholds for within-group change (0.25 / 0.60 / 1.0) [@swinton-2021-sc-thresholds-preprint]; between-arm effects by direction (METHODS.md Proposal C) | METHODS.md |
| Return to sport | Proportion returned; weeks to return; recurrence | No threshold: the target is a range | — |
| Spinal load | Modelled compression and shear in kN | No threshold for training; a measurement claim graded as a range (METHODS.md worked example 7) | — |
| Injury | Incidence per 1000 training hours; time lost | Relative risk 1.25 or more as a "small" increase | This project's choice |

## 4. Eligibility

**Include:**
- **Designs:** for treatment questions (Q5-Q11, Q23, Q24), systematic reviews and meta-analyses of
  randomised trials first, then randomised trials published after the newest review's search date;
  for diagnosis (Q1), diagnostic accuracy reviews and cohort studies with a reference standard; for
  natural history, prevalence and prediction (Q2-Q4, Q14, Q19, Q22), cohorts and their reviews;
  for reliability and norms (Q12, Q13), test-retest and cross-sectional studies; for mechanism (Q15-Q18),
  cadaveric, animal and modelling work, graded as mechanism only (METHODS.md worked example 6);
  clinical practice guidelines for Q10.
- **Population:** adults (18 and over). Non-specific LBP (acute under 6 weeks, subacute 6-12 weeks,
  chronic over 12 weeks) and lumbar radicular pain from disc herniation without red flags, plus
  lifters and strength athletes with or without LBP. Studies of the general LBP population are
  included and rated for indirectness when applied to lifters.
- **Interventions and dose:** exercise of any mode with at least 4 weeks of training for chronic
  outcomes; education and combined approaches; passive therapies only for Q11.
- **Languages and publication types:** English; journal articles, guidelines and their evidence
  reviews; preprints flagged as such (`design` and `checked.notes`); theses only where no
  published version exists.

**Exclude:**
- Specific spinal pathology as the population: fracture, infection, malignancy, inflammatory
  arthritis, cauda equina syndrome (except as the target condition in Q1), spondylolisthesis above
  grade 1, scoliosis, pregnancy-related LBP.
- Post-surgical rehabilitation, except return-to-sport outcomes after surgery in Q20.
- Children and adolescents, except where a review of athletes does not separate them (noted as
  indirectness).
- Neck and thoracic pain.
- Conference abstracts, opinion pieces (except as `convention` for practice claims), and studies
  under 4 weeks for chronic outcomes.
- Animal studies for any claim about training people (they stay for mechanism, Q16 and Q18).

## 5. Search

Queries below are the planned starting strings. Each search step adapts them to each database's syntax
and logs them as run, with date, limits, hits and number screened (METHODS.md, step 2). LBP blocks use
`"low back pain"[MeSH] OR "low back pain"[tiab] OR "lumbar"[tiab] OR "sciatica"[MeSH] OR "radiculopathy"[tiab]`,
written `LBP` below.

| Database | Planned query (PubMed form) | Limits |
|---|---|---|
| PubMed, chapter 2 | `LBP AND ("red flag*"[tiab] OR "cauda equina"[tiab] OR "spinal fracture"[tiab] OR "spinal malignancy"[tiab]) AND ("sensitivity and specificity"[MeSH] OR "diagnostic accuracy"[tiab])`; `LBP AND ("natural history"[tiab] OR prognosis[MeSH] OR "inception cohort"[tiab])`; `"intervertebral disc displacement"[MeSH] AND (regression[tiab] OR resorption[tiab])`; `LBP AND (asymptomatic[tiab] OR "routine imaging"[tiab]) AND (MRI[tiab] OR "magnetic resonance"[tiab])` | Humans, adults; reviews from 2015 |
| PubMed, chapter 3 | `LBP AND ("pain neuroscience education"[tiab] OR "pain education"[tiab] OR "explain pain"[tiab] OR "cognitive functional therapy"[tiab] OR "graded exposure"[tiab] OR "graded activity"[tiab] OR "pain-contingent"[tiab] OR "time-contingent"[tiab])`; `("painful exercise"[tiab] OR "exercising into pain"[tiab] OR "pain monitoring"[tiab]) AND (musculoskeletal[tiab] OR LBP)` | Humans, adults; systematic reviews and RCTs |
| PubMed, chapter 4 | `LBP AND (exercise therapy[MeSH] OR "resistance training"[MeSH] OR "motor control"[tiab] OR Pilates[tiab] OR "lumbar extension"[tiab] OR deadlift*[tiab]) AND (systematic review[pt] OR meta-analysis[pt] OR randomized controlled trial[pt])`; `LBP AND (guideline[pt] OR "practice guideline"[tiab])`; `LBP AND ("spinal manipulation"[tiab] OR massage[tiab] OR TENS[tiab]) AND (Cochrane[tiab] OR meta-analysis[pt])` | Reviews from 2015; RCTs after the newest review's search date |
| PubMed, chapter 5 | `("Biering-Sorensen"[tiab] OR "Sorensen test"[tiab] OR "side bridge"[tiab] OR "side plank"[tiab] OR "trunk endurance"[tiab] OR "flexor endurance"[tiab] OR "McGill"[tiab]) AND (reliab*[tiab] OR normative[tiab] OR predict*[tiab] OR "low back pain"[tiab])` | Humans; no date limit |
| PubMed, chapter 6 | `(deadlift*[tiab] OR squat*[tiab] OR strongman[tiab] OR "lifting"[tiab]) AND (lumbar[tiab]) AND (compression[tiab] OR shear[tiab] OR flexion[tiab] OR "spinal load*"[tiab])`; `"intervertebral disc"[MeSH] AND (exercise[tiab] OR loading[tiab] OR athletes[tiab]) AND (T2[tiab] OR hydration[tiab] OR "disc height"[tiab])`; `("diurnal"[tiab] OR "morning"[tiab]) AND "intervertebral disc"[tiab]`; `(powerlift*[tiab] OR weightlift*[tiab] OR strongman[tiab]) AND (injur*[tiab] OR "back pain"[tiab])` | No date limit for mechanism; reviews from 2010 |
| PubMed, chapter 7 | `LBP AND (athlete*[tiab] OR sport*[tiab]) AND ("return to sport"[tiab] OR "return to play"[tiab] OR "return to training"[tiab])`; `("acute:chronic"[tiab] OR "workload"[tiab] OR "training load"[tiab]) AND (injur*[tiab]) AND (review[pt] OR cohort[tiab])`; `LBP AND ("morning stiffness"[tiab] OR "24-hour"[tiab] OR "symptom response"[tiab] OR flare*[tiab])`; `LBP AND (autoregulat*[tiab] OR "rating of perceived exertion"[tiab] OR "repetitions in reserve"[tiab])` | Humans, adults |
| Europe PMC | The same concepts in Europe PMC syntax (`TITLE_ABS:`), adding preprints (`SRC:PPR`) | As PubMed |
| OpenAlex | Concept and title-abstract search for the same strings; forward citations of each chapter's key review | As PubMed |

- **Date window:** from database inception for mechanism, reliability and norms (the plan's endurance
  norms date from 1999); from 2015 for reviews of treatment, diagnosis and natural history, the year
  before the newest large reviews this round starts from (Brinjikji 2015, Hayden 2021, Owen 2020), whose
  reference lists cover earlier trials; to the date of each search.
- **Other sources:** NICE NG59 evidence reviews and its 2026 surveillance report; WHO 2023 and JOSPT 2021
  guideline full texts; reference lists of included reviews; forward citations of
  [@mcgill-1999-endurance-norms], [@callaghan-2001-disc-herniation], [@belavy-2017-running-disc] and
  [@kent-2023-restore]; SportRxiv and medRxiv for lifter-specific work.
- **Start from what exists:** the 43 records Spinal Tap already cites, the G1 notes
  ([`../../notes/g1-regrade.md`](../../notes/g1-regrade.md)) and the "card and article text that the
  sources do not support" list in the research queue's notes are each chapter's starting set and
  checklist.
- **Logging:** each run is recorded in the chapter's notes with date, query string, hits and number
  screened (METHODS.md, step 2).

## 6. Selection and reading

- **Screening:** the search step's session screens titles and abstracts against section 4 and logs
  the count and main exclusion reasons. Doubtful records are kept for full-text reading rather than
  dropped. The verification step re-screens a sample of 20 excluded titles per chapter and reports
  any it would have kept.
- **Full text:** look for a legal open-access copy before settling for the abstract (step 4),
  including the repository routes listed in the research queue's notes. Records that stay abstract-only
  are listed in the chapter notes for the owner to supply.
- **Records:** every included source gets or extends a record in `evidence/sources/` (step 3), with the
  population in detail (LBP duration, lifting status, sex, age) and the training dose where a claim
  depends on it.

## 7. Risk of bias, verification and grading

- **Risk of bias:** METHODS.md Proposal B (RoB 2 domains, one sentence each) for each trial that
  carries an estimate, per outcome (Proposal A). Most LBP trials cannot blind participants and measure
  self-reported pain and function, so Proposal A's one-level downgrade will apply often; the chapter
  says so once rather than per trial. Diagnostic accuracy studies are judged on QUADAS-2's four
  domains (patient selection, index test, reference standard, flow and timing) in one sentence each,
  without a score; the chapter 2 search step adds a record for QUADAS-2. Cohorts use ROBINS-I's
  confounding and selection questions [@schunemann-2019-grade-robins-i].
- **Verification:** load-bearing claims are every claim a **plan** question answers, every number a gate
  or rule uses, and every claim an article states as fact. A separate step (a fresh session) checks
  them against the primary source, tries to refute them and searches for newer or contradicting work,
  writing `verification/<chapter>.md` with a verdict per claim. A refuted claim is removed from the
  chapter or rewritten to what the source says, its record is fixed, and the plan or article that used
  it goes on the round's list of claims that change.
- **Grading:** METHODS.md rubric. Every load-bearing claim gets a grade, a target and named downgrade
  domains. Plan rules with no comparative evidence (the regression order, the 40% cut, the verdict
  thresholds) are expected to be `convention`; the chapter says so plainly rather than stretching
  indirect evidence to cover them.

## 8. Synthesis

- **Grouping:** by question, then by population (lifters, athletes, general LBP) and LBP duration, then
  by outcome. Effects are not pooled; where several reviews answer one question, the chapter uses the
  most recent, largest, lowest-risk one and reports where the others agree or differ (SWiM
  [@campbell-2020-swim]; narrative certainty [@murad-2017-grade-narrative]).
- **From answers to plan rules:** the synthesis chapter goes through the plan rule by rule (each phase,
  each of the 14 gates, the verdict, the regression ladder, the 40% cut, the axial hard-set budget, the
  spike guard, the RPE caps, the McGill ratios, the morning rule, the red-flag list) and gives each one
  of four outcomes: **keep** (supported, with its grade), **keep as convention** (no evidence either way;
  tag stays `heuristic` or `proposed`), **change** (evidence points elsewhere; the change and its
  grade), or **remove** (evidence against). A rule can cite a grade of `promising` or better as support;
  `speculative` and `convention` rules are kept only as labelled starting numbers the lifter's own log
  replaces, which is how the plan already frames them.
- **Synthesis never exceeds its evidence** (METHODS.md rule 5).

## 9. Chapter plan

| # | Chapter | Questions | Notes file |
|---|---|---|---|
| 1 | Introduction and methods (with the AI-use statement and the reporting checklist) | — | — |
| 2 | Triage, natural history and imaging | Q1-Q4 | `notes/triage-and-natural-history.md` |
| 3 | Pain, beliefs and education | Q5-Q7 | `notes/pain-and-education.md` |
| 4 | Exercise and other treatments for low back pain | Q8-Q11 | `notes/treatment.md` |
| 5 | Trunk endurance testing | Q12-Q14 | `notes/trunk-endurance.md` |
| 6 | Spinal loading and tissue adaptation | Q15-Q19 | `notes/loading-and-adaptation.md` |
| 7 | Monitoring, load management and return to lifting | Q20-Q25 | `notes/return-to-lifting.md` |
| 8 | Synthesis: the plan, rule by rule | all | — |

Files follow the strength thesis layout: `chapters/NN-<slug>.md`, `notes/<slug>.md`,
`verification/<slug>.md`, plus a `README.md` written with chapter 1.

## 10. Step plan

One session each. These rows are copied into the research queue in the R1 pull request, so they become
the queue once the owner merges it. Chapter 2 waits for that merge (R1's gate). A search step that
cannot finish its chapter in one run pushes what it has and leaves a `progress` line, as the runner
rules say. The evidence audit runs before the synthesis, as METHODS.md step 7 requires.

| id | Step | needs | gate |
|---|---|---|---|
| R2S | Chapter 2 search and notes (Q1-Q4) | R1 | ci |
| R2V | Chapter 2 verification | R2S | ci |
| R2W | Chapter 2 writing | R2V | ci |
| R3S | Chapter 3 search and notes (Q5-Q7) | R1 | ci |
| R3V | Chapter 3 verification | R3S | ci |
| R3W | Chapter 3 writing | R3V | ci |
| R4S | Chapter 4 search and notes (Q8-Q11), with the NG59 evidence reviews, WHO and JOSPT texts and the 2026 Cochrane manipulation update | R1 | ci |
| R4V | Chapter 4 verification | R4S | ci |
| R4W | Chapter 4 writing | R4V | ci |
| R5S | Chapter 5 search and notes (Q12-Q14) | R1 | ci |
| R5V | Chapter 5 verification | R5S | ci |
| R5W | Chapter 5 writing | R5V | ci |
| R6S | Chapter 6 search and notes (Q15-Q19) | R1 | ci |
| R6V | Chapter 6 verification | R6S | ci |
| R6W | Chapter 6 writing | R6V | ci |
| R7S | Chapter 7 search and notes (Q20-Q25) | R1 | ci |
| R7V | Chapter 7 verification | R7S | ci |
| R7W | Chapter 7 writing | R7V | ci |
| R1W | Chapter 1 (introduction, methods, AI-use statement, reporting checklist) and the round's README | R2W, R3W, R4W, R5W, R6W, R7W | ci |
| RA | Evidence audit: `check`, `doi-audit`, corrections read or listed, read levels counted | R1W | ci |

After the queue (owner's decision, 2026-12-10): the chapter 8 synthesis (section 8) and the list of Spinal Tap
plan rules, gates, articles and cards whose claims change are not scheduled steps. They are done after the
research, in sessions with the owner, once the owner has approved a plan for the synthesis (see
[`../../../.agents/workstreams/training-program/checkpoint.md`](../../../.agents/workstreams/training-program/checkpoint.md)).

## 11. AI use

- **Agents do:** searching, screening, full-text retrieval, extraction into records, risk-of-bias
  sentences, verification, grading and drafting, each in a scheduled session on its own branch and pull
  request. The model is whichever the scheduled session runs; each chapter's notes record it.
- **Steps that make or suggest a judgement:** screening (inclusion), risk of bias, grading, the
  verification verdicts, and the synthesis's keep / change / remove calls.
- **Human checks:** the owner approves this protocol, approves the synthesis (gate `owner`), and reviews
  any merged step at will. Gate-`ci` steps merge on green checks without a human reading them; the
  AI-use statement in chapter 1 says so, and says which steps nobody checked.
- **Owner's decision (2026-12-10):** RAISE says LLMs should not yet synthesise findings across studies [@thomas-2026-raise] (see [`../../method/m3-full-texts.md`](../../method/m3-full-texts.md)). The owner chose to have the AI do the chapter 8 synthesis, because it is what the owner's program is built from. It runs after the research, in a session with the owner, once the owner has approved a plan for how the synthesis and the program will be made; the owner then approves the synthesis itself. The AI-use statement in chapter 1 records the departure from RAISE.

## Change log

Changes after the protocol was approved. Never edit the sections above without a line here.

| Date | Section | Change | Reason |
|---|---|---|---|
| 2026-12-10 | 3 | Diagnostic accuracy thresholds now cite their source, Jaeschke 1994 | The protocol asked the chapter 2 search step (R2S) to record one; thresholds unchanged |
| 2026-12-10 | 3 | Diagnostic accuracy row names the moderate band (LR+ 5 to 10, LR- 0.1 to 0.2) | R2V found the protocol skipped it while several chapter 2 flags fall in it; the band is Jaeschke's, so nothing else changes (step R2W) |
| 2026-12-10 | 10, 11 | The synthesis (RS) and the change list (RC) leave the scheduled queue; they run after the research, in sessions with the owner. The AI does the synthesis once the owner approves a plan for it | Owner's decision |
