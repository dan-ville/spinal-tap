# Chapter 4 research notes: exercise and other treatments for low back pain (Q8-Q11)

Researcher notes behind `chapters/04-treatment.md` (to be written in step R4W). Step R4S of the research
queue, run 2026-12-10 by the scheduled research session, following [`../protocol.md`](../protocol.md)
sections 4-6 and [`../../../METHODS.md`](../../../METHODS.md) steps 2-4. The model is the scheduled
session's runtime-selected model; it is not named in the repository.

**How to read the tags.** Each finding carries `[@id]`, its grade, and the read level of the number:
**FT** = full text read, **ABS** = abstract only. Grades are record grades (one source each); the chapter
grade, set in R4W after verification, may differ where several records agree or conflict. Nothing here
has been verified yet: step R4V checks the load-bearing claims.

**Thresholds used** (protocol section 3): pain MID 15 points on 0-100 (1.5 on 0-10), function MID 10
points. Two of the newest reviews use much smaller thresholds (Belavý 2026: 0.5 SD, 8.5 points pain and
5.2 disability; Arora 2026: 5 points), so "clinically meaningful" in their abstracts is not the
protocol's sense. The protocol asked this step to check Hayden 2021's 15/10 thresholds in its full text;
the Cochrane full text is not served here (PMC holds only the abstract), so that check moves to R4V.

**Full texts read (4):** the JOSPT 2021 guideline (PMC author manuscript), the WHO 2023 guideline (WHO
IRIS), Gianola 2022 (BJSM, PMC, CC BY) and Belavý 2026 (BMJ Med, PMC, CC BY-NC). The NICE NG59 evidence
reviews were not reachable (nice.org.uk returns 403 to this environment); see "For the owner".

---

## Search log (METHODS step 2)

All searches run 2026-12-10. "Screened" means titles (and abstracts where the title was relevant)
checked against protocol section 4. PubMed sorted by relevance; Europe PMC by citations.

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 1 | PubMed | `LBP AND ("exercise therapy"[MeSH] OR "resistance training"[MeSH] OR "motor control"[tiab] OR Pilates[tiab] OR "lumbar extension"[tiab] OR deadlift*[tiab])` | `("systematic review"[pt] OR "meta-analysis"[pt]) AND 2015:2026[dp]` | 349 | 60 |
| 2 | PubMed | `LBP AND (deadlift*[tiab] OR "resistance training"[tiab] OR "strength training"[tiab] OR "lumbar extension"[tiab] OR "high-load"[tiab] OR "progressive resistance"[tiab]) AND "back pain"[ti]` | `"randomized controlled trial"[pt] OR "meta-analysis"[pt] OR systematic[sb]` | 89 | 50 |
| 3 | PubMed | `"low back pain"[ti] AND (guideline[pt] OR "practice guideline"[pt] OR "clinical practice guideline"[ti] OR guidelines[ti])` | 2018:2026 | 128 | 40 |
| 4 | PubMed | `LBP AND ("spinal manipulation"[tiab] OR "manipulative therapy"[tiab] OR massage[tiab] OR TENS[tiab] OR "transcutaneous electrical"[tiab] OR "heat wrap"[tiab] OR "superficial heat"[tiab])` | `(Cochrane[ta] OR "meta-analysis"[pt] OR "systematic review"[pt]) AND 2015:2026[dp]` | 96 | 50 |
| 5 | PubMed | `LBP AND ("superficial heat"[tiab] OR "heat wrap"[tiab] OR "heat therapy"[tiab] OR thermotherapy[tiab] OR "superficial cold"[tiab])` | `"meta-analysis"[pt] OR systematic[sb] OR Cochrane[ta]`, no date limit | 13 | 13 |
| 6 | PubMed | `"back pain"[ti] AND exercise[tiab] AND "network meta-analysis"[tiab]` | 2021:2026 | 38 | 30 |
| 7 | PubMed (known items) | Aasa 2015 and Michaelson 2016 (high-load lifting vs motor control, passed on from R3S); `Michaelson P[au] AND "low back pain" AND (lifting OR "high-load")` | — | 13 + 4 | 14 |
| 8 | Europe PMC | `(TITLE_ABS:"low back pain") AND (TITLE:"deadlift" OR TITLE:"resistance training" OR TITLE:"strength training" OR TITLE:"powerlift" OR TITLE:"weightlift" OR TITLE:"lumbar extension") AND (PUB_TYPE:"randomized controlled trial" OR TITLE_ABS:"meta-analysis" OR TITLE_ABS:"randomised") AND PUB_YEAR:[2015 TO 2026]` | — | 25 | 25 |
| 9 | Europe PMC (preprints) | `SRC:PPR AND TITLE_ABS:"low back pain" AND (TITLE_ABS:"resistance training" OR TITLE_ABS:"deadlift" OR TITLE_ABS:"strength training" OR TITLE_ABS:"spinal manipulation" OR TITLE_ABS:"exercise therapy")` | — | 26 | 25 (none eligible: protocols, feasibility studies, a retrospective study, preprints of published work; a 2026 Bayesian manipulation NMA preprint is left for R4V) |
| 10 | Guideline sources | JOSPT 2021 full text (PMC10508241 via E-utilities); WHO 2023 guideline PDF (WHO IRIS DSpace API: `iris.who.int/server/api/discover/search/objects`, then `core/items/<uuid>/bundles?embed=bitstreams`); NICE NG59 evidence page | — | 3 lookups | — |

`LBP` = `("low back pain"[MeSH] OR "low back pain"[tiab] OR "lumbar"[tiab] OR "sciatica"[MeSH] OR "radiculopathy"[tiab])`,
as the protocol defines it. **OpenAlex** was used for metadata only.

**Departures from the planned queries (protocol section 5):** the protocol's exercise string returns
many off-topic reviews (pregnancy, stenosis, surgery), so rows 2 and 6 add title-restricted searches
for resistance training and for network meta-analyses. Heat (row 5) has no review after 2015, so its
date limit was dropped; French 2006 is included because nothing newer pools heat separately (Gianola
2022 pools the same trials inside a network). The 2015 date window excludes pre-2015 trials, but the
lifting trial passed on from R3S (Aasa 2015) falls inside it.

### Step RB additions (2026-12-11)

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 

**Result for chapter 4:** none kept. Matches near Q8-Q11: a stretching-based adapted physical activity
programme for firefighters with LBP (`10.51224/sportrxiv.974`; no results in the abstract), a machine-based
core-strengthening cohort reporting surface EMG fatigue, not pain or function (`10.51224/cik.2026.8539`), and a
narrative piece on deadlift training in older adults (`10.51224/sportrxiv.844`). None is a comparative trial
with a protocol outcome.

### PRISMA-style count

| Stage | n |
|---|---|
| Records identified (rows 1-9, with overlap) | 781 |
| Titles screened | 307 |
| Abstracts read | 32 |
| Excluded after abstract | 6 (below) |
| Full texts read | 4 (2 guidelines, 2 reviews) |
| Included | 34 (22 new records, 12 existing) |

**Excluded after abstract (6):** the manual therapy plus exercise review (2025, J Bodyw Mov Ther,
PMID 40325660; ten trials, vote-counting, no pooling); the manual-therapy umbrella review (2026, Ann Phys Rehabil Med;
pools reviews of overlapping trials, MD -10.5 short term); the 2026 Lancet Rheumatology guideline
overview (PMID 42203385; abstract has no results; full text CC BY, worth reading in R4V for Q10); the 2023
Front Public Health and 2025 Front Public Health exercise NMAs (overlap the larger NMAs, no certainty in
the abstract); the 2024 JOSPT trial adding neuromuscular control to resistance training (Q9-adjacent:
adding it gave no benefit, MD -4.4 on the ODI, but it does not compare load levels).
**Main title-level exclusions:** pregnancy-related pain, spinal stenosis, spondylolisthesis, post-surgical
rehabilitation, children, neck pain, bibliometric analyses, protocols, osteopathic and visceral
techniques, single-session studies.

**Existing records used:** [@hayden-2021-cochrane], [@owen-2020-bjsm-nma], [@tataryn-2021],
[@steele-2014-lumbar-extension], [@foster-2018-lbp-treatment], [@nice-ng59], [@who-2023-clbp] (now
full text), [@jospt-2021-lbp-cpg] (now full text), [@rubinstein-2011-cochrane-smt],
[@furlan-2015-cochrane-massage], [@smith-2017-painful-exercise], [@niederer-2026-tailored-exercise-nma].

---

## Q8. Does exercise help LBP, and does one mode beat another?

**Answer in brief:** In chronic LBP exercise reduces pain more than no treatment by about the MID and
improves function by less than it (moderate certainty, Hayden 2021). Many modes work; none has been
shown clearly better than another. Networks rank Pilates first, but the rankings rest on indirect
comparisons of small, mostly high-risk trials and move with each new review. Effects shrink with time:
by 12 months no treatment beats no treatment by a clinically important amount (Belavý 2026). In acute
LBP the evidence for exercise is short-term and uncertain. Dose has no clear optimum.

- **Chronic LBP, exercise vs no exercise.** Pain MD -15.2 (95% CI -18.3 to -12.2), function -6.8
  (-8.3 to -5.3), moderate certainty [@hayden-2021-cochrane] (established, ABS). The WHO review of
  low-risk trials: pain SMD -0.33 (-0.58 to -0.08), function SMD -0.31 (-0.57 to -0.05), moderate
  [@verville-2023-who-exercise-review] (established, ABS); WHO's own synthesis of all 68 trials rates the
  recommendation low certainty [@who-2023-clbp] (promising, FT).
- **Against other treatments.** Small, not clinically important advantages: pain MD -9.1, low; function
  -4.1, moderate [@hayden-2021-cochrane] (promising, ABS).
- **Over time.** In 551 trials, exercise reduced back pain by 15.6 points short term (credible interval
  -17.5 to -10.1, very low), but no treatment exceeded the authors' small MID in the long term; with
  trials under 20 people removed, exercise lost short-term relevance too [@belavy-2026-time-course-nma]
  (speculative, FT). This matches the fading seen for pain education in chapter 3.
- **Between modes.** Pilates, McKenzie and functional restoration had the largest effects vs minimal
  treatment (pain -15 to -19, function -10 to -12) in 217 trials [@hayden-2021-exercise-nma]
  (promising, ABS); Pilates ranked first for pain and disability, strength and core-based exercise next
  for disability, stretching not better than control for pain [@fernandez-rodriguez-2022-exercise-nma]
  (promising, ABS); Owen 2020 ranked Pilates, resistance and motor control highest, low certainty
  [@owen-2020-bjsm-nma] (promising, ABS). Motor control exercise is not clinically better than other
  exercise at any time point [@saragiotto-2016-motor-control] (established, ABS). The McKenzie method in
  acute LBP gives at most a slight, unimportant pain gain (MD -7.3, low) [@almeida-2023-mckenzie-cochrane]
  (promising, ABS). WHO and JOSPT both say no mode has been shown superior [@who-2023-clbp]
  [@jospt-2021-lbp-cpg] (FT). **For the chapter:** the networks agree that Pilates ranks well, but a
  rank is not a demonstrated difference; "no mode clearly beats another" is the defensible summary, and
  it is what Spinal Tap's exercise-modes article already says.
- **Dose.** No single optimal dose; most doses' credible intervals overlap; low to moderate doses gave
  most of the short-term benefit (239 trials, very low to low) [@arora-2026-exercise-dose-nma]
  (speculative, ABS). A smaller network proposes a U-shaped curve peaking near 920 MET-minutes a week
  [@liang-2024-exercise-dose-nma] (speculative, ABS). WHO's remark that programmes reaching at least 20
  hours in total do better is ungraded [@who-2023-clbp] (FT).
- **Acute and subacute LBP.** Exercise (SMD -1.40, -2.41 to -0.40), heat wrap, manual therapy, NSAIDs
  and opioids beat inert treatment at one week; opioids, NSAIDs and steroids carried frequent mild to
  moderate adverse events [@gianola-2022-acute-lbp-nma] (promising, FT). Advice to stay active
  probably beats advice to rest a little (moderate) [@rizzo-2025-cochrane-overview] (established, ABS).
  JOSPT gives exercise for acute LBP only a grade C ("can") [@jospt-2021-lbp-cpg] (FT).
- **Athletes.** One review: 14 small trials, 541 athletes; exercise improved pain and function, nothing
  was shown better than anything else, and no exercise trial measured return to sport
  [@thornton-2021-athletes-lbp] (speculative, ABS). No trial recruited lifters as such.
- **Recurrence** (protocol outcome): no review found here reports recurrence after exercise
  treatment as a pooled outcome; R4V should search for the Cochrane prevention reviews (exercise for
  preventing recurrence) and the 2016 JAMA Intern Med prevention meta-analysis before R4W says nothing
  exists.

## Q9. Does heavy posterior-chain resistance training help as much as low-load motor control or endurance work?

**Answer in brief:** Yes, about as much, and no more. The one trial of deadlift training against
low-load motor control found equal pain relief to two years; loaded training is no better than unloaded
exercise by a clinically meaningful amount; motor control is no better than other exercise; and
posterior-chain training may be slightly better than general exercise or walking. There is no trial
evidence for "endurance over strength" in either direction, and none in lifters.

- **The lifting trial.** 70 adults with recurrent mechanical LBP, 12 sessions over 8 weeks of
  deadlift-based high-load lifting or individualised low-load motor control, both with pain education:
  no difference in pain (P = 0.505); motor control improved patient-specific activity more (4.2 vs 2.5
  points) [@aasa-2015-hll-vs-lmc] (promising, ABS); no differences in pain, disability or quality of
  life at 2, 12 and 24 months, 50-80% improved in both arms [@michaelson-2016-hll-24-month] (promising,
  ABS). Smith 2017 classes this trial as "pain allowed" exercise [@smith-2017-painful-exercise] (FT).
  One small trial, so "no difference" cannot exclude a moderate one.
- **Load vs no load.** 13 trials (778 people): externally loaded resistance training vs unloaded
  exercise, pain MD -0.52 on 0-10 beyond seven weeks (-0.92 to -0.08), nothing short term, disability
  inconsistent [@ranzani-2025-loaded-vs-unloaded] (promising, ABS). The difference is a third of the
  MID.
- **Posterior chain vs general exercise.** Pain SMD -0.61 (-1.21 to 0.00), disability -0.53, strength
  0.67 in 8 trials (408) [@tataryn-2021] (promising, ABS).
- **Resistance training vs anything.** Pain SMD -1.15, disability -2.76, authors "moderate"
  [@rodriguez-dominguez-2026-rt-meta] (promising, ABS); the disability SMD is implausibly large for 10
  small trials, so it is graded for direction only. Against minimal intervention, back-extensor
  strength work above 60% 1RM, even once a week, reduced pain by about 19 points (low to very low)
  [@mader-de-oliveira-2026-strength-dose] (speculative, ABS); isolated lumbar extension reduced pain
  (g -0.63) but not clearly disability or strength, very low [@trybulski-2025-ilex-meta] (speculative,
  ABS).
- **Motor control and endurance work.** Not clinically better than other exercise
  [@saragiotto-2016-motor-control] (established, ABS). No trial compares McGill-style endurance
  training with heavy strength training head-on; the nearest is the lifting trial above.
- **Guidelines.** JOSPT's grade A lists trunk strengthening and endurance as one of six exercise types
  for chronic LBP (with multimodal, specific trunk activation, aerobic, aquatic and general exercise),
  not as a preferred one [@jospt-2021-lbp-cpg] (FT).
- **Mechanism.** Weaker, more fatigable lumbar extensors in LBP [@steele-2014-lumbar-extension]
  (contested, ABS); a cross-sectional association, not a reason to choose one mode.
- **For the plan (RS):** "RDL as the hinge driver" is consistent with the evidence (heavy hinging is as
  good as low-load work and safe in the trials), but it is not shown better; "big 3 daily" has no trial
  showing it adds anything to a loaded programme. Both read as `convention` choices within an
  evidence-supported range, not as evidence-driven rules.

## Q10. What do current guidelines recommend, and on what certainty?

**Answer in brief:** Guidelines agree on exercise, education and staying active as first-line care, and
mostly agree that manipulation and massage are optional add-ons and TENS, traction and braces are not
recommended. The certainty behind most recommendations is low or very low (WHO), or not rated by GRADE
at all (JOSPT, NICE's recommendation page).

- **WHO 2023 (full text).** All recommendations conditional. Structured exercise: may be offered, low
  certainty, no modality better than another. Education (very low), manipulation (very low), massage
  (very low), needling (low), operant therapy and CBT (very low), multidisciplinary biopsychosocial care
  (low), NSAIDs (moderate): may be offered. Traction (very low), ultrasound (low), TENS (very low),
  braces (very low), opioids (moderate) and several drug classes: not routinely [@who-2023-clbp]
  (promising, FT). Spinal Tap's card summary is confirmed.
- **JOSPT 2021 (full text).** Grades are strength of evidence, not GRADE: A "should", B "may", C "can",
  D "should not". Chronic LBP: exercise including trunk strengthening and endurance, grade A (confirmed);
  thrust or non-thrust mobilisation, grade A; massage with other treatment, B; traction with leg pain,
  D; pain neuroscience education alongside exercise, A [@jospt-2021-lbp-cpg] (promising, FT).
- **NICE NG59.** Recommendations page read in E1; the evidence reviews behind them are still unread
  (403 here), so its findings stay `promising` [@nice-ng59] (G1 note).
- **Comparisons.** 22 guidelines from 2017-2022 agree on exercise, NSAIDs and manipulation for chronic
  LBP but differ in detail [@zhou-2024-guideline-comparison] (promising, ABS); the Lancet series made the
  same point in 2018 [@foster-2018-lbp-treatment] (established, ABS).
- **Disagreement to flag:** JOSPT's grade A for mobilisation sits beside the 2026 Cochrane review's low
  to very low certainty and "little to no difference" against other treatments (Q11). Guideline
  strength and evidence certainty are different things; the chapter should say which it is quoting.

## Q11. Do passive therapies add to exercise or beat sham?

**Answer in brief:** Mostly small, short-lived effects on low or very low certainty evidence.
Manipulation beats sham by less than the MID; massage and heat help for days to weeks; TENS does not
help meaningfully; traction does nothing. None has been shown to add to exercise in a way that lasts.

- **Spinal manipulation (2026 Cochrane update, 76 trials).** Vs sham at one month: pain MD -7.0
  (-12.5 to -1.5), very low; function SMD -0.41, very low. Vs other conservative care: pain -4.7, low
  (little to no difference); function SMD -0.25, low [@de-zoete-2026-cochrane-smt] (speculative to
  promising, ABS). This supersedes [@rubinstein-2011-cochrane-smt], whose "high" certainty no longer
  stands, and agrees with the same team's 2019 BMJ review (similar to recommended therapies)
  [@rubinstein-2019-bmj-smt] (established, ABS). In acute LBP, manipulation probably makes no difference
  to function vs placebo (moderate) [@rizzo-2025-cochrane-overview] (established, ABS). Adverse events:
  soreness, stiffness, transient pain; serious events not registered but not excluded
  [@de-zoete-2026-cochrane-smt].
- **Massage.** Short-term pain and function gains vs inactive controls in subacute and chronic LBP;
  small pain gain vs active controls; low to very low [@furlan-2015-cochrane-massage] (speculative, ABS).
- **Heat.** Heat wrap reduces acute and subacute pain a little for days, and adding exercise to heat
  helps further (2 trials, pre-GRADE "moderate") [@french-2006-cochrane-heat] (promising, ABS); the
  network agrees at one week [@gianola-2022-acute-lbp-nma] (promising, FT).
- **TENS.** Pain vs sham at 2 weeks MD -0.9 on 0-10, very low [@verville-2023-who-tens-review]
  (speculative, ABS); WHO recommends against [@who-2023-clbp].
- **Traction.** Probably no difference vs sham in chronic LBP (moderate) [@rizzo-2025-cochrane-overview]
  (established, ABS).
- **Adding to exercise.** No pooled estimate found. Belavý 2026 found that a second treatment component
  in an arm did not change short-term effects [@belavy-2026-time-course-nma] (FT); NICE recommends
  manual therapy only within a package that includes exercise [@nice-ng59]. A narrative review that
  vote-counted 10 trials (8 positive) was excluded (above).

---

## For R4V (verification)

Load-bearing claims to check against the primary sources and try to refute:

1. Hayden 2021: pain MD -15.2 and function -6.8, moderate; and that the review's thresholds are 15 and
   10 (protocol section 3 asked for this; full text not reachable here).
2. "No exercise mode clearly beats another" against the three NMAs' Pilates rankings
   ([@hayden-2021-exercise-nma], [@fernandez-rodriguez-2022-exercise-nma], [@owen-2020-bjsm-nma]).
3. Aasa 2015 / Michaelson 2016: no pain difference between deadlift and motor control training; read
   the full text for the deadlift dose and progression (the plan's RDL rule leans on it).
4. Ranzani 2025: loaded vs unloaded, MD -0.52 on 0-10 (open full text PMC12680015).
5. de Zoete 2026: the sham and other-treatment estimates and their certainty.
6. Belavý 2026: no treatment beats true control by the MID in the long term (FT here; re-check Table).
7. WHO: exercise recommendation low certainty, no modality preferred (FT here).
8. JOSPT: grade A for trunk strengthening and endurance as one of six types (FT here).
9. Search for newer or contradicting work: exercise to prevent recurrence (Q8 outcome); any trial in
   lifters or strength athletes; the 2026 Lancet Rheumatology guideline overview; the 2026 Bayesian
   manipulation NMA preprint (Europe PMC row 9).

Re-screen sample: 20 excluded titles from rows 1, 2 and 4.

## For RC (Spinal Tap text this chapter changes)

- `rehab/passive-therapies` cites [@rubinstein-2011-cochrane-smt]; replace with
  [@de-zoete-2026-cochrane-smt] and drop any "high certainty" wording for manipulation.
- `rehab/exercise-modes-compared` and `rehab/mcgill-approach-and-critics`: their main claims (no mode
  wins; endurance-over-strength not supported by trials) agree with this chapter. They can now cite the
  direct lifting trial ([@aasa-2015-hll-vs-lmc], [@michaelson-2016-hll-24-month]) and
  [@ranzani-2025-loaded-vs-unloaded]. The JOSPT grade A sentence is correct but should say it lists six
  exercise types equally.
- `rehab/what-the-guidelines-say`: WHO's certainty per recommendation is now readable (mostly low or
  very low); JOSPT's grades are strength of evidence, not certainty.

## For the owner

Copies that would raise read levels (not reachable here):

- **NICE NG59 evidence reviews** (nice.org.uk/guidance/ng59/evidence, 403 here): needed to restore
  `established` on NICE's recommendations (G1) and for Q10.
- **Cochrane full texts** for [@hayden-2021-cochrane] (MID check), [@saragiotto-2016-motor-control] and
  [@de-zoete-2026-cochrane-smt] (PMC copies hold the abstract only).
- **Aasa 2015** (JOSPT, paywalled): the deadlift protocol behind Q9.
