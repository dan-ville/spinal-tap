# Verification: Chapter 6, spinal loading and tissue adaptation (Q15-Q19)

Step R6V of the research queue, run 2026-12-11 by a scheduled research session that did not write the
notes (METHODS.md step 5; protocol section 7). It checks the load-bearing claims in
[`../notes/loading-and-adaptation.md`](../notes/loading-and-adaptation.md) against their primary sources,
tries to refute them, and searches for newer or contradicting work. Records were fixed where this pass
corrected them; each one's `checked.notes` says what R6V read. The model is the scheduled session's
runtime-selected model; it is not named in the repository.

**What this pass read.**
- **Full text, newly read (6):** von Arx 2021 (PMC8599159), Hincapié 2025 (PMC11754359), Vadalà 2014
  (PMC5585866, author manuscript), Shoji 2025 (PMC12583097), Newman 2026 (PMC13454735); Tung 2024
  (PMC11624822) re-read for the injury-site shares.
- **Abstracts re-read (PubMed):** Cholewicki 1991, Ramirez 2023, Ramirez 2022 (`deadlift-loads-2022`),
  Potvin 1991, Arjmand 2005, Khoddam-Khorasani 2020, Wilke 1999, Dreischarf 2016, Parkinson 2009, Gooyers
  2015, Rajasekaran 2013, Saraceni 2020, Snook 1998, Tyrrell 1985, Steffens 2015, Winwood 2014, Wahlström
  2025, Samanna 2026 (ASTEROID).
- **New abstracts (records added, 6):** Bender 2024, Schmid 2024, Saraceni 2022, Mundt 1993, Suri 2025,
  Serafim 2023.
- **Not reachable:** Steele 2020's PMC copy is not open access and its XML holds only the abstract; Snook
  1998, Saraceni 2020, Cholewicki 1991 and the Adams papers remain closed.

## Verdict summary

| # | Claim (short) | Record(s) | Verdict | Grade after check |
|---|---|---|---|---|
| 1 | Heavy deadlift loads are model outputs: about 17 kN compression, 1-4 kN shear; lever arms move them by a third | `cholewicki-1991-powerlifter-loads`, `ramirez-2023-deadlift-model-sensitivity`, `deadlift-loads-2022` | confirmed; one range **corrected** (shear reaches 4.2 kN, above the review's 3.2) and a model inconsistency added | promising (as model outputs) |
| 2 | Whether lumbar flexion raises spinal load depends on the model | `potvin-1991-flexion-shear`, `arjmand-2005-lumbar-posture-lifting`, `khoddam-khorasani-2020-lumbar-posture`, `von-arx-2021-stoop-squat-loads`, `bender-2024-in-vivo-lifting-techniques`, `schmid-2024-bone-pin-disc-deformation` | confirmed; two newer in vivo studies do not break the tie | contested |
| 3 | Direct measurements: Wilke's disc pressures; implants 4% apart stoop vs squat | `wilke-1999-intradiscal-pressure`, `dreischarf-2016-in-vivo-lifting-loads`, `bender-2024-in-vivo-lifting-techniques` | confirmed | speculative (each); promising that load distance matters more than style |
| 4 | Animal and cadaveric thresholds; 65% endplate-junction failures in surgery | `parkinson-2009-flexion-load-injury-site`, `gooyers-2015-cyclic-microdamage`, `rajasekaran-2013-anatomy-of-failure` | confirmed; Gooyers' claim **corrected** (overstated) | promising (as mechanism) |
| 5 | Occupational lifting and bending go with disc herniation | `wahlstrom-2025-construction-disc-herniation`, `hincapie-2025-disc-herniation-risk-factors`, `mundt-1993-sports-weightlifting-herniation` | confirmed; Hincapié's load finding **narrowed** (one case-control study); recreational weight lifting not associated (Mundt 1993) | promising for workers; speculative for lifters |
| 6 | Low-quality evidence that lumbar flexion during lifting is not a risk factor | `saraceni-2020-lumbar-flexion-lifting`, `saraceni-2022-intralumbar-flexion-workers` | confirmed; no newer prospective study | promising for box lifting; speculative for lifters |
| 7 | Lifters' discs: Jentzsch (no T2 difference) and Vadalà (lower T1ρ) | `jentzsch-2020-diurnal-t2-weightlifting`, `vadala-2014-weightlifters-t1rho` | Vadalà **corrected** (13 lifters, not 26; recreational, under 2 years); the two do not conflict | speculative |
| 8 | Diurnal mechanism; Snook's trial | `tyrrell-1985-circadian-stature`, `newman-2026-in-vivo-disc-mechanics`, `snook-1998-morning-flexion-rct` | confirmed; Newman's age effect **corrected** (weak); Snook's completion count unchecked | promising (mechanism); promising (trial, unreplicated) |
| 9 | LBP onset peaks 7 a.m. to noon | `steffens-2015-lbp-triggers`, `suri-2025-activity-flares` | confirmed as the abstract gives it; unadjusted for activity timing; no replication of the time-of-day result | speculative (for the timing rule) |
| 10 | Strength-sport injury rates and the lower back's share; strongman 1.9 times | `tung-2024-weightlifting-powerlifting-injuries`, `winwood-2014-strongman-injuries`, `serafim-2023-resistance-training-injury-review` | confirmed | promising; strongman speculative |
| 11 | Lifting kinematics: upper lumbar flexion rises with load | `shoji-2025-deadlift-lumbar-kyphosis` | **corrected**: upper lumbar and lower thoracic only; lower lumbar showed no pairwise difference; participants were track athletes | speculative |

No load-bearing claim was refuted. Six were corrected or narrowed (1, 4, 5, 7, 8, 11), mostly details the
abstracts hid or the notes compressed.

---

## Claim by claim

### 1. Deadlift load numbers

**Verdict: confirmed, one range corrected.** Cholewicki 1991: 13 women and 44 men at a national
championship; average L4/L5 compression up to 17 192 N, moment 988 N·m, sumo −10% moment and −8% shear
[@cholewicki-1991-powerlifter-loads]. Ramirez 2023: one man, 68 kg, L5-S1 peaks 684 N·m, 17.2 kN
compression, 4.2 kN shear; +40% muscle lever arms −32% compression and −36% shear
[@ramirez-2023-deadlift-model-sensitivity]. Both as recorded.

**Refutation attempt.** Two things the notes did not say:

- **The review's shear range is not a bound.** `deadlift-loads-2022` gives 1.3-3.2 kN [@deadlift-loads-2022];
  Ramirez 2023, by the same group a year later, gives 4.2 kN. The range describes the models reviewed,
  not lifters. The record's limitations now say so.
- **The two models disagree on scale.** Ramirez's model gives 17.2 kN for 68 kg, about 0.7 times the
  volunteer's body mass; Cholewicki's gives the same compression for national-class competition lifts,
  several times heavier. Cholewicki's model also set the extensor line of action 5° oblique, which the
  authors say reduced shear. So absolute loads cannot be compared across models, which strengthens the
  notes' point: "a lifter's spinal load" is not a known number.

Grade: `promising` that heavy deadlifts produce large modelled loads that move by a third with model
assumptions; no grade for any specific number as a lifter's load.

### 2. Does lumbar flexion raise spinal load?

**Verdict: confirmed as contested; the tie stands.** Abstracts re-read: Potvin 1991 (15 people, shear
higher with more lumbar flexion, compression insensitive) [@potvin-1991-flexion-shear]; Arjmand 2005 and
Khoddam-Khorasani 2020 (lordotic posture raises compression and shear; both recommend a free posture, not
lordosis) [@arjmand-2005-lumbar-posture-lifting] [@khoddam-khorasani-2020-lumbar-posture]. Von Arx 2021,
now read in full, confirms its abstract numbers and lists the earlier models itself: stoop compression
lower in four, higher in three, no different in four, which the authors put down to task set-up and model
choices; it did not reproduce Potvin's 180% stoop-squat shear difference; peak L5/S1 shear was about
2.5 BW in every style [@von-arx-2021-stoop-squat-loads].

**Newer work.** Two in vivo studies since R6S's sources:

- Bender 2024: instrumented upper lumbar implants (four patients, 10 kg): no difference in force size or
  direction between stoop and squat [@bender-2024-in-vivo-lifting-techniques]. Probably the same patients
  as Dreischarf 2016, so not independent.
- Schmid 2024: bone pins in five healthy men: stoop lifting wedged L4/L5 more (up to 90%) and compressed
  the anterior annulus 10-40% more, but squat lifting also deformed the discs substantially
  [@schmid-2024-bone-pin-disc-deformation]. This is deformation, not force.

Neither breaks the tie, and both add a caution for the chapter: stoop against squat is a contrast of hip
and knee strategy, not of lumbar flexion, since people flex the lumbar spine in both (von Arx, Schmid).
Grade `contested` stands for "a flexed lumbar spine increases spinal load during lifting".

### 3. Direct measurements

**Verdict: confirmed.** Wilke 1999: one 45-year-old man, 70 kg; 20 kg lifted with a rounded back 2.3 MPa,
with bent knees 1.7, close to the body 1.1; overnight 0.1 to 0.24 MPa [@wilke-1999-intradiscal-pressure].
Dreischarf 2016: three implants at L1 and one at L3, 104 lifts in 17 sessions; stoop and squat 4% apart;
lifting to the side 14% less [@dreischarf-2016-in-vivo-lifting-loads]. A related paper from the same
programme (Damm 2020, PMID 31767284, not recorded) adds that implant force peaked at intermediate trunk
flexion, not at maximum. All three agree that the weight's horizontal distance matters more than the
technique's name. Each source is `speculative` alone (one to four people, patients, light loads); the
agreement across direct and modelled work supports `promising` for "keep the load close".

### 4. Animal and cadaveric thresholds

**Verdict: confirmed, one claim corrected.**

- Parkinson 2009: 50 porcine **cervical** units; no disc injury when peak load exceeded 30% of
  tolerance; disc-injured specimens took 9000 vs 930 cycles [@parkinson-2009-flexion-load-injury-site].
  Confirmed.
- Gooyers 2015: 80% of all specimens survived 5000 cycles; at 40% of tolerance survival was under 67%
  [@gooyers-2015-cyclic-microdamage]. The record's "usually caused fatigue failure" overstated this (the
  abstract gives only "under 67%" survival at 40%, and 80% survival overall); it now says failure "became
  more likely" above 30%. The 30% threshold
  is the authors' reading, consistent with Parkinson.
- Rajasekaran 2013: 117 of 181 (65%) endplate-junction failures in consecutive surgical patients
  [@rajasekaran-2013-anatomy-of-failure]. Confirmed; no loading history.

### 5. Occupational load and disc herniation

**Verdict: confirmed, one source narrowed.** Wahlström 2025: 262 850 men, 2451 surgical cases; often
lifting > 25 kg RR 1.77 (1.06-2.94), extreme lumbar flexion or extension RR 1.60 (1.37-1.88), exposures
from a job exposure matrix [@wahlstrom-2025-construction-disc-herniation]. Hincapié 2025, now read in
full: the occupational-load effect sizes (1.6, 1.1-2.7 to 3.7, 2.3-6.0) come from two reports of one
German case-control study (EPILIFT), rated low risk of bias; only 12 of 59 studies were low risk overall
[@hincapie-2025-disc-herniation-risk-factors]. "A systematic review lists cumulative load among risk
factors" is true but rests on one study.

**Refutation attempt.** Hincapié includes Mundt 1993, the only controlled study found of lifting
exercise and disc herniation: use of weight-lifting equipment was not associated with lumbar or cervical
herniation (287 lumbar cases, 1980s recreational exercisers; abstract only)
[@mundt-1993-sports-weightlifting-herniation]. Hincapié also lists sport 4-5 times a week vs never
(HR 2.7, 1.1-6.3) as phase II evidence. The occupational data therefore do not transfer to training
without loss: work exposure is hours a day for decades, and the one study of lifting exercise found
nothing. `promising` for workers; `speculative` for lifters.

### 6. Lumbar flexion during lifting and LBP

**Verdict: confirmed.** Saraceni 2020: four studies with intralumbar angles (one longitudinal, three
cross-sectional) found no difference (1.5°, −0.7 to 3.7; −0.9°, −2.5 to 0.7); seven cross-sectional
studies with thoracopelvic angles found people with LBP flexed 6.0° less (−11.2 to −0.9); 9 of 11 found no
difference; low quality [@saraceni-2020-lumbar-flexion-lifting]. The authors' newer laboratory study agrees:
42 manual workers, LBP history −3.7° (−6.9 to −0.6) less peak intralumbar flexion
[@saraceni-2022-intralumbar-flexion-workers]. No newer prospective study of lumbar flexion during lifting
was found (search below). The notes' wording for the Spinal Tap article stands: there are no studies that
follow lifters, and the worker studies are mostly cross-sectional.

### 7. Lifters' discs: Jentzsch and Vadalà

**Verdict: Vadalà corrected; no conflict.** Vadalà 2014 compared **13** recreational weightlifters with 13
sedentary men, not 26 lifters; the lifters had trained for 17.7 months on average, 3-4 times a week, and
could lift 1.5 times body weight. T1ρ was lower at L2-L3 to L5-S1 (L4-L5 74.3 vs 108.9 ms), Pfirrmann
grades did not differ, and the authors call the study preliminary (65% of the planned sample)
[@vadala-2014-weightlifters-t1rho]. Jentzsch 2020 compared 12 people who had weight-trained at least four
times a week for at least five years with 13 who had not, by T2: no difference
[@jentzsch-2020-diurnal-t2-weightlifting]. Different measures (T1ρ, proteoglycan; T2, water and
collagen), different lifters, both tiny: they do not contradict each other, and together they say almost
nothing. `speculative` for any claim that lifting harms or helps the disc.

ASTEROID (re-read) is a moderator analysis of a running trial; it adds nothing on resistance training
[@samanna-2026-asteroid-disc]. Steele 2020 could not be read beyond its abstract
[@steele-2020-ilex-disc-height]. Q17's answer stands: no evidence that resistance training adapts the disc.

### 8. Diurnal mechanism and the morning-flexion trial

**Verdict: confirmed, one nuance corrected, one detail unchecked.** Tyrrell 1985: eight young adults;
19.3 mm daily variation, 54% lost in the first hour after rising [@tyrrell-1985-circadian-stature].
Newman 2026, now read in full: about 10 h of daily activity reduced mid-sagittal disc height by 6%, area
6%, volume 5% [@newman-2026-in-vivo-disc-mechanics]. "Larger height loss in the young" holds for absolute
height; normalised strain was only weakly related to age (r = 0.18 pooled, 0.35 at L5-S1). The morning scan
followed 45 minutes lying down, so it measures something close to, not at, waking.

Snook 1998: 85 randomised, 18 months with partial crossover; pain intensity reduced, point estimate 33%
(11-55%); controls responded similarly after crossing over [@snook-1998-morning-flexion-rct]. The
completion count (60 of 85, in the notes) and the pain scale are not in the abstract and stay unchecked.
Still no replication: Europe PMC and the R6S citation search found none.

### 9. Time of day of LBP onset

**Verdict: confirmed as given; adjustment unknown.** Steffens 2015: 999 people, risk greatest 7 a.m. to
noon [@steffens-2015-lbp-triggers]. The abstract does not say the timing result is adjusted for when
people lift or bend, and no replication of the time-of-day finding was found (the "Silva 2021" the notes
mention was not located). Suri 2025, a case-crossover study of 416 people with LBP, replicates the
activity triggers in flares (lifting > 10 lb OR 1.05 per hour; bending, twisting, squatting) and adds
that activity hours were not associated with function a year later [@suri-2025-activity-flares]. It does
not report time of day. For the plan's timing rule this remains `speculative` support.

### 10. Strength-sport injury

**Verdict: confirmed.** Tung 2024 (full text re-read): 17 reports, 3062 lifters; powerlifting 1.0-4.4 and
weightlifting 2.4-3.3 injuries/1000 h; lower back 30.8% of powerlifting injuries (highest) and 19% of
weightlifting injuries (second to the knee, 21%) [@tung-2024-weightlifting-powerlifting-injuries]. The
notes' "most or second most common site in every strength sport" holds. Winwood 2014: 213 strongman
athletes, 82% injured, 5.5/1000 h, lower back 24%, implement training 1.9 times per exposure
[@winwood-2014-strongman-injuries]. Serafim 2023 (re-screen) agrees that strongman has the highest rates
of the resistance-training styles reviewed, on one strongman study [@serafim-2023-resistance-training-injury-review].

### 11. Load and lifting kinematics

**Verdict: corrected.** Shoji 2025, now read in full: 13 male university track and field athletes
(deadlift 1RM 138 kg); upper lumbar and lower thoracic flexion rose with load (90% vs 60% 1RM), but the
lower lumbar region showed no significant pairwise difference after correction
[@shoji-2025-deadlift-lumbar-kyphosis]. The notes' "upper-lumbar flexion rose with load" is right; the
chapter should not generalise it to the lower lumbar spine or to strength athletes.

---

## Newer and contradicting work

Searches run 2026-12-11.

| # | Database | Query | Hits | Kept |
|---|---|---|---|---|
| 1 | Europe PMC preprints | `SRC:PPR AND (powerlift* OR weightlift* OR deadlift* OR strongman OR "resistance-trained") AND (lumbar OR "low back" OR spine OR spinal OR disc)` | 12 | 0 (an OpenSim deadlift model validated against EMG, Golafzani 2025, gives no load values; a cohort of child weightlifters is outside the protocol) |
| 2 | Europe PMC | `("case-crossover" OR "case crossover") AND "low back pain" AND ("time of day" OR morning OR "7 am" OR circadian)` | 34 | 1 (Suri 2025) |
| 3 | PubMed | `Saraceni N[au] AND (lifting OR flexion)` | 10 | 1 (Saraceni 2022; the PLoS One 2021 companion noted in its record) |
| 4 | PubMed | lumbar flexion or posture AND lifting or deadlift AND LBP or injury AND prospective or cohort, 2020-2026 | 4 | 0 (all cross-sectional or narrative) |
| 5 | PubMed | in vivo, telemetry, intradiscal pressure, biplane or fluoroscopy AND lumbar AND lifting AND flexion or stoop, 2016-2026 | 24 | 2 (Bender 2024, Schmid 2024) |
| 6 | Hincapié 2025 reference list | weight lifting studies | 1 | 1 (Mundt 1993) |

SportRxiv was not searched (its search is not available through an API here); RA or a later step can.
Not found: any prospective study of lifters' lumbar flexion and injury; any trial of resistance training
on disc composition with an MRI outcome other than Owen 2020 and Steele 2020.

## Re-screen

Twenty titles screened out at title level in R6S's search rows 13 (strength-sport injury), 1 (lifting
loads) and 8 (disc and exercise) were re-screened (PubMed ids 29484512, 30844981, 37155727, 33322981,
37046275, 36174660, 34684155, 31797219, 23821469, 7209680, 27034189, 1411851, 35024210, 41041615,
38310495, 34340051, 34939453, 38955536, 34864399, 40544133). One kept: Serafim 2023 (claim 10). Hartmann
2013 was already excluded after abstract in R6S (knee forces; no lumbar load values). The other 18 stay
excluded (CrossFit-only reviews, performance reviews, occupational or nursing tasks, segmentation and
biomaterials). Kept 1 of 20, lower than R2V-R5V's 2-3.

## Grades for R6W

- **Q15.** Heavy lifts produce large modelled loads that move by about a third with model assumptions
  (`promising`); no number is a lifter's actual load. Whether lumbar flexion raises load: `contested`
  (model-dependent; in vivo studies small and split on force vs deformation). Keeping the load close lowers
  spinal load (`promising`: direct and modelled studies agree). Lumbar flexion rises with load in the upper
  lumbar spine (`speculative`).
- **Q16.** Flexion-compression herniation in animal and cadaveric tissue, with bone failing first at high
  loads (`promising` as mechanism; Gooyers worded as "more likely"). Living herniations are mostly
  endplate-junction failures (`promising`, no loading history). Occupational lifting and bending go with
  surgery for herniation (`promising` for workers); for training, `speculative`, and the one controlled
  study of recreational weight lifting found no association. Lumbar flexion during lifting is not shown to
  predict LBP (`promising` for box lifting, low certainty by the source; no lifter studies). The ladder's
  order: `convention`.
- **Q17.** Resistance training adapts the disc: no evidence (`speculative`, leaning against). Lifting
  harms the disc: `speculative` (two tiny cross-sectional studies, different measures, no conflict);
  R6S's `contested` rested partly on Videman 1995's former elite weightlifters, which still stands, so
  R6W should weigh Videman against Jentzsch and Vadalà and say why it picks one grade.
- **Q18.** Diurnal fluid loss, mostly in the first hour (`promising`, mechanism). Morning flexion
  restriction reduced pain in one unreplicated trial (`promising` for that intervention). The big 3 timing
  rule: `convention`.
- **Q19.** Injury rates per hour and the lower back's share (`promising`); no training risk factor
  established (`promising`); strongman implements riskier per hour (`speculative`, one survey, one review
  agreeing).

## For R6W

- Say "stoop vs squat" is not "flexed vs neutral": von Arx and Schmid show lumbar flexion in both.
- Cite Mundt 1993 when moving from occupational to training exposure, and Suri 2025 for "lifting and
  bending raise short-term flare odds but not long-term disability" (also chapter 7).
- Vadalà: 13 lifters, recreational, under two years.

## For the owner

- Snook 1998 (Spine) is the only trial behind morning-flexion restriction; its completion count and pain
  scale need the full text.
- Steele 2020's PDF (Cartilage, PMC7097984) is listed in PMC but not served through the API here.
