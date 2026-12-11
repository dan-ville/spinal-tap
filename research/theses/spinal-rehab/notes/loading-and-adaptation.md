# Chapter 6 research notes: spinal loading and tissue adaptation (Q15-Q19)

Researcher notes behind `chapters/06-loading-and-adaptation.md` (to be written in step R6W). Step R6S of the
research queue, run 2026-12-11 by the scheduled research session, following [`../protocol.md`](../protocol.md)
sections 4-6 and [`../../../METHODS.md`](../../../METHODS.md) steps 2-4. The model is the scheduled
session's runtime-selected model; it is not named in the repository.

**How to read the tags.** Each finding carries `[@id]`, its grade, and the read level of the number:
**FT** = full text read, **ABS** = abstract only. Grades are record grades (one source each); the chapter
grade, set in R6W after verification, may differ where several records agree or conflict. Nothing here
has been verified yet: step R6V checks the load-bearing claims.

**What the plan and articles use this chapter for** (`apps/spinal-tap/src/pages/plan.mdx`, articles in
`src/content/articles/biomechanics/` and `training-science/`):

- the regression ladder "range, then moment arm, then load, never the movement" (Q16: is loaded flexion
  the thing to cut first?);
- "loading as treatment" and the disc-nutrition article (Q17: do discs adapt to load?);
- the McGill big 3 "at least an hour after waking because the disc is at its stiffest early in the day",
  tagged `heuristic` (Q18);
- the spinal-loads, flexion-compression and diurnal articles (Q15, Q16, Q18);
- the whole route back to competition (Q19: how often do lifters hurt their backs, and why?).

**Grading mechanism claims** (METHODS.md worked examples 6 and 7): a claim about cadaveric or animal
tissue, or about what a model outputs, starts high and is graded as a mechanism or measurement claim. The
same data used for a claim about what happens to a lifter's spine starts low and is rated down for
indirectness, usually to `speculative`. Each record's caveats say which.

**Full texts read (4):** Tung 2024 (strength-sport injury review, CC BY-NC), Jentzsch 2020 (weight trainers'
diurnal disc T2, CC BY), Wahlström 2025 (construction-worker cohort, CC BY) and Strömbäck 2018 (powerlifting
injuries, CC BY-NC-ND), all through Europe PMC. Six more are open in PMC but were not read in this step
(von Arx 2021, Shoji 2025, Vadalà 2014, Steele 2020, Hincapié 2025, Newman 2026; the Hincapié download timed
out); R6V should read the load-bearing ones. Existing full-text records used: [@belavy-2017-running-disc],
[@samanna-2026-disc-meta].

---

## Search log (METHODS step 2)

All searches run 2026-12-11. PubMed sorted by relevance. "Screened" means titles (and abstracts where the
title was relevant) checked against protocol section 4.

`S` = `(powerlift*[tiab] OR weightlift*[tiab] OR strongman[tiab] OR "strength athlete*"[tiab] OR "Olympic lift*"[tiab] OR CrossFit[tiab])`

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 1 | PubMed | The protocol's first chapter 6 string as written: `(deadlift* OR squat* OR strongman OR "lifting")[tiab] AND lumbar[tiab] AND (compression OR shear OR flexion OR "spinal load*")[tiab]` | none | 444 | 120 (mostly exoskeletons and occupational handling) |
| 2 | PubMed | `(deadlift* OR "back squat*" OR powerlift* OR weightlift* OR strongman OR "Atlas stone" OR "good morning")[tiab] AND (lumbar OR spine OR spinal)[tiab] AND (compression OR shear OR flexion OR "spinal load*" OR kinematic* OR "lumbar curvature")[tiab]` | none | 82 | 82 |
| 3 | PubMed | `("lumbar flexion" OR "spine flexion" OR "spinal flexion" OR "lumbar posture" OR "neutral spine" OR lordotic)[tiab] AND (shear OR "anterior shear" OR "line of action" OR "passive tissue")[tiab] AND lift*[tiab]` | none | 15 | 15 |
| 4 | PubMed | `(flexion OR flexed OR round*)[tiab] AND lifting[tiab] AND ("low back pain" OR "back injur*")[tiab] AND (systematic review[pt] OR meta-analysis[pt] OR "systematic review"[tiab] OR prospective[tiab] OR cohort[tiab])` | none | 20 | 20 |
| 5 | PubMed | `"intervertebral disc"[tiab] AND (cyclic OR repetitive OR repeated OR fatigue)[tiab] AND flexion[tiab] AND (herniat* OR prolapse OR endplate OR failure)[tiab]` | none | 31 | 31 |
| 6 | PubMed (known items) | Adams MA prolapse and diurnal papers; Wade KR and Veres SP herniation papers ("how healthy discs herniate") | — | 15 | 15 |
| 7 | PubMed | `(lifting OR "manual handling" OR occupational OR "physical load*" OR posture*)[tiab] AND ("low back pain" OR "disc herniation" OR sciatica)[ti] AND (causal* OR "Bradford Hill")[tiab] AND (systematic review[pt] OR meta-analysis[pt] OR review[ti])` | none | 19 | 19 |
| 8 | PubMed | The protocol's second string: `"intervertebral disc"[MeSH or tiab] AND (exercise OR loading OR athletes OR training)[tiab] AND (T2 OR hydration OR "disc height" OR "T2 mapping" OR "T2 relaxation")[tiab]` | none | 363 | 120 (mostly segmentation, implants, hydrogels) |
| 9 | PubMed | `("intervertebral disc*" OR "disc degeneration" OR "disc height")[tiab] AND (weightlift* OR powerlift* OR "resistance training" OR "resistance exercise" OR "strength training" OR "weight training" OR "lifting exercise")[tiab] AND (MRI OR "magnetic resonance" OR T2 OR "disc height")[tiab]` | none | 16 | 16 |
| 10 | PubMed | The protocol's third string, widened: `(diurnal OR morning OR "time of day" OR "early morning" OR circadian)[tiab] AND ("intervertebral disc" OR "disc height" OR "spinal height" OR stature OR "lumbar flexion" OR "low back pain")[tiab] AND (flexion OR exercise OR stiffness OR mechanics OR "range of motion" OR "spinal shrinkage")[tiab]` | none | 141 | 100 (mostly spondyloarthritis morning stiffness) |
| 11 | PubMed | `("early morning" OR "morning flexion" OR "lumbar flexion"[ti]) AND "low back pain" AND (control* OR restrict* OR random*)`, plus `Snook SH[au] AND (flexion OR morning)` | none | 29 + 6 | 35 |
| 12 | PubMed | `"case-crossover"[tiab] AND "low back pain"[tiab] AND trigger*[tiab]` (time-of-day onset) | none | 9 | 9 |
| 13 | PubMed | The protocol's fourth string, widened: `S AND (injur* OR "back pain")[tiab] NOT (child* OR adolescen*)[ti]` | none | 562 | 150 |
| 14 | PubMed | `(powerlift* OR weightlift* OR strongman OR "weight-training" OR "resistance-trained")[tiab] AND ("low back" OR "lower back" OR lumbar)[tiab] AND (injur* OR pain OR prevalence OR incidence OR "risk factor*")[tiab] NOT (child* OR adolescen* OR youth)[ti]` | none | 128 | 120 |
| 15 | PubMed | `(powerlift* OR weightlift* OR strongman OR "weight train*")[tiab] AND injur*[tiab] AND (prospective OR "1000 h" OR "1000 hours" OR "training load" OR "risk factor*")[tiab]`, plus `Bengtsson V[au] AND powerlift*` | none | 92 + 4 | 44 |
| 16 | OpenAlex | Forward citations of [@snook-1998-morning-flexion-rct] (137), sorted by citations; then filtered to title/abstract "morning" (9) | — | 137 | 50 + 9 |
| 17 | OpenAlex | Forward citations of [@callaghan-2001-disc-herniation] (498) filtered to title/abstract "herniation" | — | 78 | 29 |
| 18 | OpenAlex | Forward citations of [@belavy-2017-running-disc] (141) filtered to "lifting OR resistance OR weightlifting" | — | 11 | 11 |

**Departures from the planned query:** rows 2-15 split and narrow the protocol's four strings, which
returned mostly exoskeleton, occupational and spondyloarthritis papers; the strength-sport string excludes
child and adolescent titles (protocol section 4). No date limit (mechanism and epidemiology both reach back
to the 1980s). Europe PMC preprints (`SRC:PPR`) and SportRxiv were **not** searched in this run; R6V should
run them for lifter-specific work. Questions about training dose in healthy lifters were not re-searched:
the strength and mobility thesis chapter 08 (connective tissue) already covers disc adaptation to exercise
([@samanna-2026-disc-meta], [@owen-2020-disc-rct], [@belavy-2017-running-disc]).

### Step RB additions (2026-12-11): bone and endplate adaptation, SportRxiv

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| RB-1 | PubMed | `(powerlift*[tiab] OR weightlift*[tiab] OR "weight lifting"[tiab] OR "resistance training"[tiab] OR "resistance exercise"[tiab] OR "strength training"[tiab] OR "weight training"[tiab] OR strongman[tiab]) AND (vertebra*[tiab] OR "lumbar spine"[tiab] OR endplate*[tiab] OR "end plate"[tiab] OR "end-plate"[tiab]) AND ("bone mineral density"[tiab] OR BMD[tiab] OR "bone density"[tiab] OR "bone strength"[tiab] OR "Modic"[tiab] OR "Schmorl"[tiab] OR "endplate"[tiab] OR "bone adaptation"[tiab])` | none | 283 | 60 (almost all osteoporosis trials in older women, already covered by the strength thesis chapter 08) |
| RB-2 | PubMed | `(powerlifter*[tiab] OR weightlifter*[tiab] OR "weight lifters"[tiab] OR bodybuilder*[tiab] OR "strength athletes"[tiab] OR "resistance-trained"[tiab] OR strongman[tiab]) AND ("bone mineral density"[tiab] OR BMD[tiab] OR "bone density"[tiab] OR "bone mineral content"[tiab] OR "bone strength"[tiab]) AND (lumbar[tiab] OR spine[tiab] OR vertebra*[tiab])` | none | 25 | 25 |
| RB-3 | PubMed | `(powerlift*[tiab] OR weightlift*[tiab] OR "weight lifting"[tiab] OR "weight training"[tiab] OR "resistance training"[tiab] OR "strength training"[tiab] OR athlete*[tiab]) AND (endplate*[tiab] OR "end plate"[tiab] OR "end-plate"[tiab] OR "Schmorl"[tiab] OR "Modic"[tiab] OR "vertebral body"[tiab]) AND (lumbar[tiab] OR spine[tiab]) AND (MRI[tiab] OR "magnetic resonance"[tiab] OR radiograph*[tiab] OR adapt*[tiab])` | none | 50 | 50 |
| RB-4 | PubMed | `(powerlift*[tiab] OR weightlift*[tiab] OR "weight lifting"[tiab] OR "weight lifters"[tiab] OR "weight training"[tiab] OR "resistance training"[tiab] OR "strength training"[tiab]) AND (endplate*[tiab] OR "end plate"[tiab] OR "end-plate"[tiab] OR Schmorl*[tiab] OR Modic[tiab] OR "vertebral body"[tiab] OR "vertebral strength"[tiab] OR "vertebral size"[tiab] OR "cross-sectional area"[tiab] OR spondylolysis[tiab]) AND (lumbar[tiab] OR spine[tiab] OR vertebra*[tiab])` | none | 53 | 40 |
| RB-5 | Europe PMC preprints | `SRC:PPR AND (back pain, low back, lumbar or sciatica) AND (return to sport/play/training/lifting, powerlift*, weightlift*, "resistance training", strongman or CrossFit)` in `TITLE_ABS:` syntax (also logged for chapter 7) | none | 8 | 8 (found the preprint of Yoshimizu 2022) |
| 

**Kept (7 new records, plus `tsuzuku-1998-powerlifters` from the strength thesis):**

- **Lumbar bone density in lifters (all cross-sectional, abstract only, each `speculative`):** competitive
  weightlifters +13% lumbar BMD against matched non-lifters [@karlsson-1993-weightlifters-bmd]; elite
  weightlifters +23-24% on AP and lateral views, cyclists -8 to -10% [@sabo-1996-athletes-lumbar-bmd]; elite
  junior weightlifters above controls and adult norms, with strength explaining 30-65% of the variance
  [@conroy-1993-junior-weightlifters-bmd]; powerlifters above controls at the spine, tracking performance
  [@tsuzuku-1998-powerlifters]; adolescent boys graded elite > non-elite > untrained after adjusting for lean
  mass [@paillard-2022-adolescent-weightlifters-bmd]; masters weightlifters who began as adults above masters
  runners [@erickson-2020-masters-weightlifters-bmd]; former lifters' advantage gone after 65
  [@karlsson-1995-former-weightlifters-bmd]. Seven studies agree in direction. All share the same weakness:
  people with denser skeletons may select into lifting, and most were loaded during growth.
- **Trials in adults** were not re-searched: the strength thesis (chapter 08) already holds them. Resistance
  training raises lumbar BMD by about 1% in premenopausal women [@martyn-st-james-2006-rt-bmd] and slightly in
  men [@mages-2021-bmd-men]; no trial in trained lifters.
- **Endplate:** no study of endplate adaptation to lifting in living humans was found. Endplate studies in
  athletes (RB-3) are of skiers, gymnasts, footballers and climbers and describe abnormalities, not adaptation.
  The only longitudinal MRI study of lifters is 12 child and adolescent weightlifters followed 5 years: disc
  degeneration in all 12 by year 4, herniation findings in 4, early spondylolysis in 7, no control group, and
  endplates not assessed [@yoshimizu-2022-young-weightlifters-mri] (full text).
- **SportRxiv:** none kept (a deadlift-form linkage analysis, a cricket fast-bowling bone stress review and two
  soccer lumbar-extensor fatigue studies are outside Q15-Q19).

**What this means for Q17 (for RS):** "vertebral bone responds to habitual loading" in lifters has consistent
cross-sectional support and small trial effects in adults: `promising` for "lifters have denser lumbar
vertebrae, and adults who start lifting gain a little" (low certainty: observational and selection-prone,
trials small and not in lifters). "The endplate responds" has no human evidence (`speculative`). Yoshimizu 2022
adds to the side of Q17 that finds more disc degeneration in lifters (with Videman 1995), in children only.

### PRISMA-style count

| Stage | n |
|---|---|
| Records identified (rows 1-18, with overlap) | 2202 |
| Titles screened | 995 |
| Abstracts read | 66 |
| Excluded after abstract | 20 (below) |
| Full texts read | 4 |
| Included | 45 new records, plus 12 existing records used |

**Excluded after abstract (20):** Hartmann 2013 (squat depth review, mostly knee forces; lead for R6V on
squat lumbar loads), Eltoukhy 2016 (model demonstration, 5 men), Soares 2024 (digital human simulation
compared against occupational thresholds), Hanen 2025 (conventional vs sumo, lower-limb kinetics only),
Cherni 2026 (narrative review of deadlift injury prevention; no new data; lead), Veres 2009 (ovine
pressurisation; duplicates the Wade mechanism), Wai 2010 bending or twisting (companion of the lifting
review, same verdict; noted in that record), Liu 2026 (workers, mostly ergonomics), McGill 2011 (letter, no
data), Videman 2006 (twin progression; no training exposure), Hakkaku 2025 (one minute of running), Adams 1990
(narrative; duplicates Adams 1987), Wing 1992 (12 students; duplicates Ensink and Tyrrell), Meadows 2023 (pilot
of Newman 2026), Costa 2021 and Suri 2018 (LBP flare triggers: chapter 7), Bengtsson 2018 (narrative, no data),
Huebner 2022 (Masters weightlifters, acute injuries of all sites), Larsson 2024 (movement control tests:
chapter 5 territory), Shabanliyski 2026 (pain prevalence survey; weaker than Tung's review).
**Main title-level exclusions:** exoskeletons and occupational ergonomics without a lifting-load result,
children and adolescents, surgery and implants, disc regeneration biology, spondyloarthritis morning
stiffness, CrossFit-only and emergency-department case series, single case reports.

**Existing records used (12):** [@deadlift-loads-2022], [@callaghan-2001-disc-herniation],
[@adams-2005-spine-biomechanics], [@belavy-2017-running-disc], [@owen-2020-disc-rct],
[@owen-2021-athletes-disc], [@samanna-2026-disc-meta], [@samanna-2026-asteroid-disc],
[@aasa-2017-weightlifting-injuries], [@videman-1995-athletes-spine], [@wasserman-2018-olympic-spine-mri],
[@hindle-2019-strongman-biomechanics].

---

## Q15. What loads do squats, deadlifts and strongman events put on the lumbar spine, and does lumbar flexion change them?

**Answer in brief:** Every number is a model output except two: an intradiscal pressure sensor in one man and
instrumented implants in four patients, both at light loads. Models put L4/L5 or L5-S1 compression in heavy
deadlifts at about 17 kN in national-class powerlifters and in one volunteer pulling 68 kg, and shear at about
1-4 kN. Reasonable changes to a model's muscle lever arms alone move these by a third, which is why published
ranges are so wide. Whether a flexed lumbar spine raises or lowers load depends on the model: the McGill
group's models find more shear with flexion; the Arjmand and Shirazi-Adl models find a lordotic posture raises
both compression and shear; a 30-person box-lifting model found stoop lifting had *lower* compression and
mostly higher shear. The one direct in vivo comparison found stoop and squat lifting 4% apart. Lifters do not
hold a fixed lumbar angle: lumbar flexion increases with load, and elite deadlifters stay a few degrees short
of end range. No study measures load across sets, sessions or blocks.

- **Heavy deadlifts and powerlifting.** National powerlifting championship: average L4/L5 compression up to
  17 192 N, L4/L5 moment 988 N·m; sumo style cut the moment by 10% and shear by 8%
  [@cholewicki-1991-powerlifter-loads] (promising, ABS). One volunteer, 68 kg: L5-S1 17.2 kN compression,
  4.2 kN shear; +40% muscle moment arms cut compression 32% and shear 36%
  [@ramirez-2023-deadlift-model-sensitivity] (promising, ABS). The existing review's 5-18 kN and 1.3-3.2 kN
  ranges [@deadlift-loads-2022] (promising, ABS) are therefore model-dependent ranges, not a lifter's load.
- **Strongman.** In an EMG-driven model of seven events, the super yoke gave the highest spinal load and the
  Atlas stone could not be lifted with a neutral spine [@mcgill-2009-strongman-events] (speculative, ABS); the
  strongman biomechanics review calls the field preliminary [@hindle-2019-strongman-biomechanics].
- **Sport in general.** Across more than 600 modelled tasks in 200 athletes, heavy lifting and weight training
  exceeded occupational guideline compression and jumping and landing exceeded 10 × body weight
  [@schafer-2023-sport-spinal-loading] (promising, ABS).
- **Flexion and load, model against model.** More lumbar flexion raised modelled L4-5 shear
  [@potvin-1991-flexion-shear] (promising, ABS). Lordotic vs kyphotic: higher compression and shear with
  lordosis [@arjmand-2005-lumbar-posture-lifting] (promising, ABS); compression +7.5-46%, shear +5-48%, facet
  force up to +80 N, disc fibre strain slightly *lower* [@khoddam-khorasani-2020-lumbar-posture] (promising,
  ABS). Stoop vs squat box lifting: stoop compression 0.3-1.0 BW lower, shear higher except at L5/S1
  [@von-arx-2021-stoop-squat-loads] (promising, ABS). **Expected chapter grade: `contested`** for "a flexed
  lumbar spine increases spinal load during lifting": the direction depends on modelling choices (extensor line
  of action), not on new data.
- **Direct measurements.** One man's L4-L5 disc pressure: 20 kg lifted with a rounded back 2.3 MPa, with bent
  knees 1.7, close to the body 1.1 [@wilke-1999-intradiscal-pressure] (speculative, ABS); four instrumented
  implants: stoop vs squat 4% apart [@dreischarf-2016-in-vivo-lifting-loads] (speculative, ABS). Both agree
  that the horizontal distance of the load matters more than the style.
- **What lifters actually do.** Elite deadlifters stopped 1.5-13° short of full lumbar flexion, so ligaments
  carried little [@cholewicki-1992-powerlifter-fluoroscopy] (speculative, ABS); competitive lifters' lumbar
  alignment moved in all three planes across three reps at 70% 1RM [@aasa-2022-lifter-spinal-alignment]
  (promising, ABS); upper-lumbar flexion rose with load from 60 to 90% 1RM [@shoji-2025-deadlift-lumbar-kyphosis]
  (speculative, ABS).
- **For the articles (R6V to check):** `biomechanics/deadlift-and-squat-spinal-loads` is broadly right that
  the numbers are model outputs; its "keep the bar close" advice has direct support (Wilke). Its sentence
  "Trained lifters pull at the upper end of it, repeatedly, for years, without their spines failing. The gap is
  adaptation" is not supported as written (see Q17 and Q19).

## Q16. Does repeated flexion under load injure living discs, and how far do cadaveric and animal results transfer?

**Answer in brief:** In the laboratory the mechanism is consistent: compression in a neutral posture breaks
the endplate first; flexion combined with compression, especially fast compression or many thousands of
cycles at modest load, drives the nucleus through the posterior annulus or tears it off the endplate. High
peak loads with flexion break the vertebra after few cycles; disc herniation appears only with low loads and
very many cycles. One in vivo surgical study shows living herniations mostly fail at the endplate junction, the
same site the fast-loading animal studies produce. Whether this happens in training people is untested: no
study follows lifters' lumbar flexion to injury. In workers, decades of heavy lifting or extreme trunk
postures go with modestly higher risk of surgery for disc herniation (RR about 1.6-1.8), but reviews applying
causal criteria find no consensus that load or posture causes LBP, and the one review of lumbar flexion during
lifting found low-quality evidence of *no* relationship.

- **Mechanism, cadaveric and animal (all graded as mechanism claims).** 6 of 52 human cadaveric discs
  prolapsed gradually under fatigue compression and bending, mostly young lower-lumbar discs
  [@adams-1985-gradual-prolapse] (promising, ABS); compression with flexion produces prolapse, neutral
  compression the endplate [@adams-2005-spine-biomechanics] (promising, ABS). Healthy ovine discs failed through
  the annulus only with flexion plus fast compression (about 50%; disc failure load 18% below endplate fracture)
  [@wade-2014-healthy-discs-herniate] (promising, ABS); at a "surprise" rate, 58% annulus-endplate junction
  rupture [@wade-2015-surprise-loading] (promising, ABS). Porcine: thousands of flexion cycles under modest
  compression herniate discs [@callaghan-2001-disc-herniation] (speculative as worded, ABS); no disc injury
  when peak load exceeded 30% of tolerance; disc-injured specimens took 9000 vs 930 cycles
  [@parkinson-2009-flexion-load-injury-site] (promising, ABS); above about 30% of tolerance, fatigue failure
  within 5000 cycles, with microdamage in survivors [@gooyers-2015-cyclic-microdamage] (promising, ABS).
- **Transfer to living humans.** 117 of 181 surgically treated herniations (65%) were endplate-junction
  failures [@rajasekaran-2013-anatomy-of-failure] (promising, ABS): the failure site matches the fast
  flexion-compression animal model, but the study has no loading history, so it does not show that flexed
  lifting caused them.
- **Epidemiology of lifting and posture.** Construction workers: often lifting > 25 kg RR 1.77 (1.06-2.94),
  extreme lumbar flexion or extension RR 1.60 (1.37-1.88) for surgery for disc herniation over 33 years
  [@wahlstrom-2025-construction-disc-herniation] (promising for workers, FT); a systematic review lists cumulative
  occupational load from forward bending and manual handling among risk factors, effect sizes 1.1-3.7
  [@hincapie-2025-disc-herniation-risk-factors] (promising, ABS); cumulative low-back moment, not peak load,
  was associated with LBP over 3 years (OR 3.0-3.5) [@coenen-2014-cumulative-low-back-load] (speculative, ABS).
  Against causation: conflicting evidence and no dose-response for occupational lifting
  [@wai-2010-occupational-lifting-causal] (promising, ABS); no consensus across 41 reviews
  [@swain-2020-posture-causality-umbrella] (promising, ABS); insufficient evidence that load is the primary
  cause of non-specific LBP, and 9 of 10 experiments did not show that relieving load helps
  [@de-bruin-2024-load-causality] (promising, ABS).
- **Flexion during lifting and LBP.** Low-quality evidence that greater lumbar flexion during lifting is not a
  risk factor and does not separate people with and without LBP; those with LBP flexed less
  [@saraceni-2020-lumbar-flexion-lifting] (promising for box lifting, certainty low; ABS).
- **For the plan:** the regression ladder's "range first" step has a mechanism behind it (fewer loaded flexion
  cycles near end range), but no study compares cutting range with cutting load or volume in people with LBP.
  **Expected chapter grade: `convention`** for the ladder's order; `speculative` for any claim that loaded
  flexion in training injures discs; `promising` for the cadaveric and animal mechanism as a mechanism.
- **For the articles:** `biomechanics/flexion-compression` says "the human studies that follow lifters over time
  do not show that lumbar flexion during lifting predicts injury"; no such studies of lifters exist (Saraceni's
  are box-lifting workers and adults). Its "Repetition does the same thing with less load" matches Parkinson
  and Gooyers, which add that high loads break bone, not discs. Its `[contested]` tag on "any loaded flexion is
  dangerous" and on "irrelevant" can stay, but the reason is no human data, not conflicting data (R6W to word).

## Q17. Do discs adapt to loading in living humans, and at what dose?

**Answer in brief:** Some evidence that walking and running associate with better disc hydration and height
(cross-sectional), none that resistance training does. Runners have higher disc T2 than non-athletes; a
meta-analysis finds a small association for upright loading (mostly running) at very low certainty, no pooled
difference for "explosive end-range" sports including weightlifting, and null prospective data. The only
trials (six months of progressive loading in chronic LBP; 12 weeks of isolated lumbar extension) found no
change in disc T2 or spinal height. In lifters: long-term weight trainers had the same disc T2 and the same
daily T2 loss as non-trainers; young weightlifters had lower T1ρ (earlier proteoglycan loss) without more
conventional degeneration; former elite weightlifters had the most degeneration on MRI but no more back pain.
"Loading as treatment" for the disc is a hypothesis.

- **Running and upright loading.** Runners' disc T2 +9-11% and relative disc height higher than non-athletes,
  best at about 2 m/s accelerations [@belavy-2017-running-disc] (promising, FT, existing). Pooled: upright
  bipedal loading g 0.31 (0.12-0.50), very low; explosive end-range sports including weightlifting g -0.10
  (-1.03 to 0.83); prospective data null [@samanna-2026-disc-meta] (speculative to contested, FT, existing).
  Team-sport players showed some disc hypertrophy, with training volume explaining < 1% of hydration variance
  [@owen-2021-athletes-disc] (speculative, ABS, existing).
- **Trials.** Six months of progressive loading did not change whole-disc T2 in chronic LBP [@owen-2020-disc-rct]
  (promising, ABS, existing); 12 weeks of isolated lumbar extension improved strength, pain and disability but
  not seated stadiometry, in 9 people [@steele-2020-ilex-disc-height] (speculative, ABS); a 2026 trial of
  loading for the disc exists [@samanna-2026-asteroid-disc] (existing; R6V to check what it found). Animal work
  suggests a dose-response window, with high loads, volumes or frequencies harmful [@steele-2015-disc-loading-review]
  (speculative, ABS).
- **Lifters.** Weight trainers (≥ 4 sessions a week for ≥ 5 years) vs non-trainers: no difference in morning
  disc T2 (P = 0.635) or diurnal change (P = 0.681), n = 25 [@jentzsch-2020-diurnal-t2-weightlifting]
  (speculative, FT). 26 young weightlifters: lower lumbar T1ρ than sedentary controls, same Pfirrmann grade
  [@vadala-2014-weightlifters-t1rho] (speculative, ABS). Former elite weightlifters had the most lumbar disc
  degeneration but athletes overall reported less back pain [@videman-1995-athletes-spine] (promising, ABS,
  existing); Olympic weightlifters scanned at Rio had high rates of moderate to severe findings
  [@wasserman-2018-olympic-spine-mri] (speculative, ABS, existing).
- **Expected chapter grades:** "running and walking are associated with better disc composition" `speculative`
  to `promising` (cross-sectional, one strong study); "resistance training improves the disc" `speculative`
  with evidence leaning against; "heavy lifting harms the disc" `contested` (more degeneration in some lifter
  samples, none in others, and degeneration is weakly linked to pain, chapter 2).
- **For the articles:** `anatomy/disc-nutrition` and the deadlift-loads article's "Vertebral bone, the endplate
  and the disc respond to habitual loading" need checking: bone was not searched in this chapter; for the disc
  the human evidence is running, not lifting.

## Q18. Does time of day change disc mechanics or injury risk enough to matter, and has morning flexion restriction been tested?

**Answer in brief:** The diurnal mechanism is solid. People lose about 19 mm of height over a day, 54% of it in
the first hour after rising; living discs compress through the day, more in the young; disc T2 falls through
the day in lifters and non-lifters alike; lumbar flexion range grows by about 5° by afternoon, and in
cadaveric creep studies that is the change that lowers bending stress on the disc (an estimated 300% higher in
the early morning). One RCT (85 people with chronic LBP, 1998) found that teaching people to avoid early-morning
lumbar flexion reduced pain against sham exercises; it has never been replicated. New LBP episodes start most
often between 7 a.m. and noon. Nothing tests the plan's specific rule, which is about timing endurance holds
done near a neutral spine, not about avoiding flexion.

- **Mechanism (direct and cadaveric).** Stature: 19.3 mm daily variation, 54% lost in the first hour after rising
  [@tyrrell-1985-circadian-stature] (promising, ABS). Living lumbar flexion +5° over the day; cadaveric creep
  +12.5°; early-morning bending stress about 300% higher on discs, 80% higher on ligaments
  [@adams-1987-diurnal-stresses] (promising as mechanism, ABS). In chronic LBP, total lumbar ROM increases from
  morning to afternoon, extension does not [@ensink-1996-lumbar-rom-time-of-day] (promising, ABS). 84 adults:
  diurnal compression in all disc regions, larger height loss in the young [@newman-2026-in-vivo-disc-mechanics]
  (promising, ABS). Disc T2 falls morning to evening, lumbar 117.0 to 107.5 ms, the same in weight trainers
  [@jentzsch-2020-diurnal-t2-weightlifting] (speculative for the group comparison, FT). Disc pressure in one man
  rose overnight from 0.1 to 0.24 MPa [@wilke-1999-intradiscal-pressure] (speculative, ABS).
- **The trial.** Instruction to control early-morning lumbar flexion vs sham exercises: pain intensity reduced,
  point estimate 33% (95% CI 11-55%), controls improved similarly after crossing over
  [@snook-1998-morning-flexion-rct] (promising, ABS); at 3 years, those who kept restricting reported fewer pain
  days, but so did some who stopped [@snook-2002-morning-flexion-follow-up] (speculative, ABS). OpenAlex lists
  137 citing works and no replication.
- **Onset.** In 999 people with a new acute LBP episode, risk was greatest between 7 a.m. and noon; heavy loads
  OR 6.0 at age 40 [@steffens-2015-lbp-triggers] (promising, ABS). Not adjusted for when people lift.
- **For the plan:** the big 3 timing rule (`heuristic`) rests on a mechanism graded `promising` as a mechanism
  and on indirect clinical evidence (one unreplicated trial of avoiding flexion, which is a different
  intervention). **Expected chapter grade: `convention`** for "do the big 3 at least an hour after waking";
  `speculative` for any claim that it prevents injury; `promising` for "most of the overnight swelling is lost in
  the first hour or so upright". The curl-up, side bridge and bird dog are near-neutral; the rule matters more,
  if at all, for loaded flexion (Jefferson curls, rounded-back strongman work) early in the day.
- **For the articles:** `biomechanics/diurnal-disc-changes` matches the sources on the mechanism (and its "first
  hour or two" is Tyrrell's 54% in the first hour). It cites only `adams-2005-spine-biomechanics`, OpenStax and
  Physiopedia; it should cite [@adams-1987-diurnal-stresses] and [@tyrrell-1985-circadian-stature], and could
  mention the Snook trial as the only clinical test.

## Q19. How common is LBP in powerlifters, weightlifters and strongman athletes, and which training factors go with it?

**Answer in brief:** Time-loss injury rates are low: about 1-4.4 per 1000 training hours in powerlifting,
2.4-3.3 in weightlifting, 4.5-6.1 in strongman, lower than team sports. The lower back is the most or second
most common site in every strength sport (about 19-31% of injuries). With a pain-based definition, 70% of
subelite powerlifters were training with a current injury, and few stopped training. Elite weightlifters' back
injuries were mostly strains costing a day or less. No training factor (volume, load, lift, technique,
competition) has been established as a risk factor: the data are mostly retrospective surveys, and the few
associations found are confounded or reversed (belt users report more lumbar injuries; injured powerlifters
squat less often). The only prospective cohort of weight trainers found previous injury, not training
variables, the strongest predictor. Strongman implement training carried about twice the injury rate per hour
of traditional training.

- **Reviews.** Updated systematic review, 17 reports and 3062 lifters: powerlifting 1.0-4.4 and weightlifting
  2.4-3.3 injuries/1000 h; lower back 30.8% (powerlifting) and 19% (weightlifting) of injuries; risk factors
  examined in three powerlifting reports, none established [@tung-2024-weightlifting-powerlifting-injuries]
  (promising, FT), updating [@aasa-2017-weightlifting-injuries]. Across weight-training sports: bodybuilding
  0.24-1, strongman 4.5-6.1, Highland Games 7.5 per 1000 h; lower back among the most common sites
  [@keogh-2017-weight-training-sports-injuries] (promising, ABS).
- **Powerlifting.** 70% currently injured, 87% in the past year, lumbopelvic region most common, 16% of the
  injured stopped training; injured lifters squatted less often (OR 0.62, 0.39-0.99)
  [@stromback-2018-powerlifting-injuries] (promising for prevalence, speculative for the association, FT).
  1 injury per 1000 h; belt use associated with more lumbar injuries [@siewe-2011-powerlifting-injuries]
  (speculative, ABS).
- **Weightlifting.** US Olympic Training Center records: back, knees and shoulders 64.8% of injuries, back
  injuries 74.6% strains, 90.5% cost ≤ 1 day, 3.3/1000 h [@calhoon-1999-elite-weightlifter-injuries] (promising,
  ABS).
- **Strongman.** 82% injured in a year, 5.5/1000 h, lower back 24%; implement training 1.9 times the rate of
  traditional training per hour [@winwood-2014-strongman-injuries] (speculative, ABS).
- **Recreational weight trainers, prospective.** 381 followed 9 months: 1.86/1000 h, lower back 24.2% of
  injuries, previous injury OR 3.74 [@naderi-2026-weight-trainers-cohort] (promising, ABS).
- **Load and back pain in athletes generally.** A scoping review found little direct evidence linking training
  load or ACWR to back pain [@zemkova-2020-workload-back-pain-athletes] (speculative, ABS); this belongs with
  chapter 7's Q22 as well.
- **For the plan:** the route to competition is not contradicted: lifting sports injure backs often but mildly
  and at low rates per hour. Nothing supports a specific training variable as the cause, so the plan's load
  rules remain `convention` (chapter 7 grades them). **Expected chapter grades:** injury rates and the lower
  back's share `promising` (consistent, retrospective); "no training risk factor established" `promising`;
  strongman implements riskier per hour `speculative`.

---

## For R6V (verification)

Load-bearing claims to check against the primary sources and try to refute:

1. The deadlift load numbers: Cholewicki 1991 (17 192 N; sumo -10% moment, -8% shear) and Ramirez 2023
   (17.2 kN, 4.2 kN; lever-arm sensitivity). Check whether the existing `deadlift-loads-2022` range (5-18 kN,
   1.3-3.2 kN shear) still holds against Ramirez's 4.2 kN shear.
2. The flexion-and-load disagreement: Potvin 1991 vs Arjmand 2005, Khoddam-Khorasani 2020 and von Arx 2021
   (read von Arx in full, PMC8599159). Is it really model-driven, and does any newer in vivo or EMG study break
   the tie?
3. Wilke 1999's lifting pressures and Dreischarf 2016's 4% stoop-squat difference.
4. The animal thresholds: Parkinson 2009 (no disc injury above 30% of tolerance) and Gooyers 2015; Rajasekaran
   2013's 65% endplate-junction failure.
5. Wahlström 2025 RRs (read) and Hincapié 2025 (read in full, PMC11754359): is "cumulative occupational load
   from forward bending" a risk factor with low risk of bias, and what effect sizes go with it?
6. Saraceni 2020: the study count, the certainty wording, and whether any newer prospective study of lumbar
   flexion during lifting exists (Saraceni's own later work, PLoS One 2021 and Ergonomics 2022, was seen in
   search 1).
7. Jentzsch 2020 (read) and Vadalà 2014 (read in full, PMC5585866): what "weightlifting" means in each, and
   whether the two disagree.
8. Snook 1998: whether the full text gives pain on a 0-100 scale (to compare with the MID), the drop-out
   (60 of 85 completed), and any replication. Tyrrell 1985's 54% in the first hour.
9. Steffens 2015's 7 a.m.-to-noon finding: is it adjusted for activity timing? Did the Silva 2021 replication
   report?
10. Tung 2024 (read): incidence ranges and the lower back's share; Winwood 2014's 1.9 ratio.
11. Search not run here: Europe PMC preprints and SportRxiv for lifter-specific loading or injury work;
    `samanna-2026-asteroid-disc` results.

Re-screen sample: 20 excluded titles from rows 1, 8 and 13.

## For RC (Spinal Tap text this chapter changes)

- `biomechanics/deadlift-and-squat-spinal-loads`: "Trained lifters pull at the upper end of it, repeatedly,
  for years, without their spines failing. The gap is adaptation." No study shows spinal tissue adaptation in
  lifters (Q17), and lifters' backs are the most commonly injured site (Q19). Key point 4 ("Trained tissue
  adapts") needs the same check. The 5-18 kN range is model-dependent (Ramirez 2023).
- `biomechanics/flexion-compression`: "The human studies that follow lifters over time do not show that lumbar
  flexion during lifting predicts injury" overstates what exists (no lifter studies; Saraceni's workers and
  adults). The "trained lifters tolerate them routinely" sentence has the same problem as above.
- `biomechanics/diurnal-disc-changes`: sources should add `adams-1987-diurnal-stresses` and
  `tyrrell-1985-circadian-stature`; the plan's rule stays tagged `heuristic`.
- `training-science/strongman-loading`: check against `mcgill-2009-strongman-events` and
  `winwood-2014-strongman-injuries`.

## For R7S (from R6S)

- Flare triggers (Costa 2021, ISSLS prize, smartphone case-crossover: poor sleep and morning pain raise flare
  odds; Suri 2018: prolonged sitting and stress) belong to Q21; they were excluded here.
- No training factor predicts back injury in lifters (Q19), so the spike guard and weekly axial budget have no
  lifter-specific evidence from this chapter; `zemkova-2020-workload-back-pain-athletes` and
  `naderi-2026-weight-trainers-cohort` are the nearest.

## For the owner

Copies that would raise read levels (not reachable or not read here):

- **Snook 1998** (Spine, Wolters Kluwer): the only trial behind morning flexion restriction.
- **Saraceni 2020** (JOSPT): the only review of lumbar flexion during lifting and LBP.
- **Cholewicki 1991** (MSSE, 1991; no DOI found) and **McGill 2009** (JSCR): the powerlifting and strongman load
  numbers.
- **Adams 1985, Adams 1987, Tyrrell 1985** (Spine): the diurnal and gradual-prolapse mechanism.
