# Verification: Chapter 3, pain, beliefs and education (Q5-Q7)

Step R3V of the research queue, run 2026-12-10 by a scheduled research session that did not write the
notes (METHODS.md step 5; protocol section 7). It checks the load-bearing claims in
[`../notes/pain-and-education.md`](../notes/pain-and-education.md) against their primary sources, tries
to refute them, and searches for newer or contradicting work. Records were fixed where this pass
corrected them; each one's `checked.notes` says what R3V read. The model is the scheduled session's
runtime-selected model; it is not named in the repository.

**What this pass read.**
- **Full text, newly reached:**
  - Tran 2025 and Devonshire 2023: accepted manuscripts (Word files) from the UNSW repository, fetched
    through its DSpace REST API (`/server/api/pid/find?id=hdl:1959.4/<handle>`, then the item's
    bundles). This route is worth noting for later steps: the UNSW landing pages are a JavaScript app
    and return no text.
  - Kent 2023 (RESTORE): accepted manuscript from the University of Southern Denmark repository.
  - Hrkać 2022: PMC (PMC9641911, CC BY).
- **Full text, re-read:** Ho 2022 (PMC8965745), Thiveos 2024 (PMC11649759, Table 3), Smith 2017
  (PMC5739826, GRADE table).
- **Abstracts (PubMed):** Marelli 2025, Jenkins 2025, Hochheim 2023, Shin 2023, Rabiei 2025, Belavý
  2026, the two Cochrane graded-activity entries.
- **Not reachable:** Wood 2019 (Nottingham repository 403, Keele copy 404); the supplementary files
  of Ho 2022 (trial list per node), Thiveos 2024 (risk-of-bias table) and Tran 2025 (forest plots by
  body region, on OSF).

## Verdict summary

Load-bearing claims are those the notes list for R3V plus every claim that a plan rule or a Spinal
Tap article relies on (the RESTORE figures, the "pain-free" gate and next-day rule, the PNE claims in
`pain-vs-damage` and `sensitization`).

| # | Claim (short) | Record(s) | Verdict | Grade after check |
|---|---|---|---|---|
| 1 | Painful vs pain-free exercise: no difference (Tran 2025); Smith 2017's small short-term pain benefit | `tran-2025-painful-exercise-update`, `smith-2017-painful-exercise` | confirmed (full text); Tran's LBP trials identified; one printed CI looks wrong | promising (pain), speculative (disability) |
| 2 | No LBP trial compares pain-contingent with time-contingent progression | none | **corrected**: one trial does, with confounding (Hrkać 2022) | speculative |
| 3 | PNE (pain education) added to physiotherapy care: function 0.62, pain 0.91 at end of treatment, moderate | `ho-2022-psychological-interventions-nma` | confirmed (full text); node is broader than PNE | established (direction), promising (size) |
| 4 | Pain education's effect fades by 6-12 months; nothing beyond a year | `ho-2022-psychological-interventions-nma` | confirmed; one printed CI asymmetric | promising |
| 5 | Pain education cuts fear avoidance at 2-6 months, not clear at 6-12 | `ho-2022-psychological-interventions-nma` | confirmed | established (short term) |
| 6 | Behavioural therapy with physiotherapy care has the most durable pain effect; is it graded activity? | `ho-2022-psychological-interventions-nma` | confirmed; the node is operant therapy by definition | established |
| 7 | CFT vs usual care or other care: disability 10.6, pain 13.7 at 6-12 months, moderate | `thiveos-2024-cft-meta` | numbers confirmed; **certainty disputed** by an independent review | see claim 8 |
| 8 | Why Thiveos (moderate) and Devonshire (very low) differ | `thiveos-2024-cft-meta`, `devonshire-2023-cft-meta`, `marelli-2025-cft-meta` | explained: trials, exclusions and the risk-of-bias rule | established vs usual care; promising vs active treatment |
| 9 | RESTORE: RMDQ -4.6 at 13 weeks; held at 52 weeks; -3.5 at 3 years | `kent-2023-restore`, `hancock-2025-restore-3yr` | confirmed (full text for 13 and 52 weeks; 3 years abstract only) | promising (single trial) |
| 10 | Wood 2019's narrow CIs | `wood-2019-pne-meta` | unchecked (no copy reachable) | promising; do not use its numbers |
| 11 | Graded activity vs other exercise: no difference | `macedo-2010-graded-activity-review`, `lopez-de-uralde-2016-graded-activity-meta`, `macedo-2012-motor-control-vs-graded-activity` | confirmed in direction; one newer trial disagrees slightly (Hrkać) | promising |

No load-bearing claim was refuted. One "not found" was wrong (claim 2), and the certainty of the CFT
evidence is lower than the notes' headline when independent reviews are counted (claim 8).

---

## Claim by claim

### 1. Painful vs pain-free exercise

**Verdict: confirmed from the full text, with detail the abstract lacked.** Tran 2025 included 16 trials
(18 reports, **1,026 people**): shoulder 8, lower limb 5, **low back 3**. The three LBP trials are Aasa
2015 (deadlift vs low-load motor control), **Macedo 2012** (graded activity vs motor control) and
**Hrkać 2022** (graded activity vs pain-contingent supervised exercise). So two of the three LBP
"painful" arms were graded activity, which mixes pain permission with time-contingent progression and
operant methods.

Numbers read in the results: pain on 0-100, short term MD -1.26 (printed "-4.53 to 2.31"; the interval
is asymmetric about the estimate, so one bound is probably a typo), I² 38%, low; medium term -0.36
(-5.41 to 4.68), low; long term 2.03 (-2.50 to 6.56), low. Disability SMD short term -0.21 (-0.48 to
0.06), very low; medium -0.12, very low; long term 0.07, low. Catastrophising and fear avoidance: no
difference, very low. Every trial was high risk of bias (measurement of the outcome); only five trials
used near-identical exercise in both arms, and those agree with the pooled result. Adverse events were
recorded in 9 trials and were few and similar between arms.

**Smith 2017** re-checked against its GRADE table: short term -0.28 (-0.49 to -0.08), 6 trials, low;
the "moderate" -0.27 is a 3-trial, 215-person sensitivity analysis. Tran's update, with more than
double the participants, finds no pain benefit, so Smith's small benefit should not be used on its own.

**Regrade:** Tran finding 0 (pain) goes from speculative to **promising**: the authors rate it low, not
very low, and it is now read in full. Disability is a separate finding at **speculative** (very low).

**For the plan:** the claim the chapter can make is "allowing pain during exercise may make little or no
difference to pain, and the evidence is very uncertain for disability". That supports the graded-exposure
article's tolerance of pain that settles, and gives no support either way to a pain-free gate.

### 2. A head-to-head test of the contingency rule

**Verdict: corrected.** The notes say no LBP trial compares pain-contingent with time-contingent
progression. Following Tran's LBP trials found one that does, though not cleanly: **Hrkać 2022** (180
adults with chronic LBP, Bosnia and Herzegovina, primary care). Both active arms did the same group
exercises for 4 weeks; the supervised exercise arm was explicitly pain-contingent and kept exercise
mostly pain-free, while the graded activity arm used time-contingent quotas plus cognitive-behavioural
principles (goal setting, reinforcing healthy behaviour, ignoring pain behaviour). Results (ITT, graded
activity minus supervised exercise):

- Pain (0-100): end of treatment -1.6 (-8.0 to 4.9); 3 months **-6.6 (-12.5 to -0.6)**; 6 months
  **-6.6 (-12.5 to -0.7)**.
- RMDQ (0-24): 3 months -1.6 (-3.5 to 0.4); 6 months **-2.5 (-4.5 to -0.6)**.

All differences are below the protocol's MIDs, the trial is single and unblinded with self-reported
outcomes, and the arms differ in more than the contingency rule. Recorded as
`hrkac-2022-graded-activity-vs-set` at **speculative**. A 2015 Ghanaian trial of behavioural graded
activity vs conventional exercise (PubMed 26693193) was seen in the same search and not recorded; it
duplicates the graded-activity comparisons the notes already cover.

**Search run** (PubMed, 2026-12-10): `("time-contingent"[tiab] OR "time contingent"[tiab] OR
"pain-contingent"[tiab] OR "pain contingent"[tiab] OR "symptom-guided"[tiab] OR "pain-guided"[tiab]) AND
exercise[tiab] AND "back pain"[tiab] AND 2015:2026[dp]`, 5 hits; and a narrower graded-activity
versus pain-free string, 1 hit (a 2000 design paper). Neither found a trial that varies only the
contingency rule. The two 2025 Cochrane graded-activity entries (CD015507, CD015509) are **still
protocols**.

**For the plan:** the verdict rule and the "pain-free RDL" gate remain `convention`. What the evidence
adds is that time-contingent progression with cognitive-behavioural support did no worse, and possibly
slightly better at 6 months, than progression kept pain-free (one trial, speculative).

### 3-6. Ho 2022, pain education and behavioural therapy

**Verdict: confirmed.** Every number in the record matches the full text. Points the notes did not have:

- **Time windows:** post-intervention is the end of treatment to under 2 months; short term 2 to under
  6 months; mid-term 6 to under 12; long term 12 months or more, all after treatment. The notes' "2-6
  months" and "6-12 months" are right.
- **The pain education node** (Table 1) is "psychological approaches focused on improving understanding
  and knowledge about pain (eg, a biomechanical explanation of LBP), but … clearly focused on the
  reconceptualisation of beliefs". It is broader than pain neuroscience education. The chapter should
  say "pain education", not "PNE", when it uses Ho's numbers.
- **Function, short term:** 0.63 (0.25 to 1.00), low; 0.85 (0.56 to 1.15) after resolving
  inconsistency. Added to the record.
- **Mid-term pain:** printed 0.41 (0.13 to 0.95); the interval is asymmetric about the estimate, so one
  bound is probably a typo. Either way the authors call it small and not clinically important.
- **The behavioural therapy node** is defined as removing positive reinforcement of pain behaviours and
  promoting health behaviours without cognitive strategies, i.e. operant therapy, of which graded
  activity is the usual form. The trial list (supplementary B) was not read, so which trials sit in it
  is unconfirmed; the chapter may say "operant behavioural therapy (such as graded activity)". Its
  short-term estimate (2.15) could not be checked for inconsistency, and its long-term estimate (0.86,
  -1.12 to 2.84) is not significant; the "most durable" claim rests on the mid-term 1.01 (high).

**Newer work:** Jenkins 2025 (75 trials, 15,395 people) finds CBT and mindfulness still reduce pain and
disability at 1-2 years with moderate certainty, by 6 to 10 points on 0-100, below the MIDs
[@jenkins-2025-long-term-nonsurgical]. Pain education and CFT are not among its long-term results in the
abstract. This fits the notes' "fades" for pain education and gives the chapter a long-term comparator.
Rabiei 2025 (psychological interventions in people stratified by psychological risk: pain MD -0.22 to
-0.37 on 0-10, small) was seen and not recorded; it is consistent.

### 7-8. CFT: the numbers and the certainty

**Numbers: confirmed.** Thiveos 2024 Table 3 re-read: medium term disability 10.6 (6.6 to 14.6) and
pain 13.7 (9.3 to 18.2), moderate; versus active treatments, disability 9.5, 9.1 and 5.3, moderate, pain
low; long term disability 8.8 (1.8 to 15.9), pain 7.8 (-0.2 to 15.8), low; self-efficacy 12.3 and 12.5,
high (2 trials). All as recorded. The RESTORE-only contrast against usual care is larger (disability
20.0 at 12 months, pain 15.0, moderate).

**Why the two reviews disagree** (notes item 4):
- **Different trials.** Devonshire (search to March 2022) had five trials with data, two of them pooled.
  Thiveos (to October 2023) kept three of those five, dropped Khodadad (group-delivered CFT, "contrary
  to the individualized nature of CFT") and Sheeran (conference abstract), and added RESTORE (492
  people) and two later trials.
- **Different risk-of-bias rules.** Devonshire judged every trial high risk, because participants
  rated their own outcomes unblinded and analyses were not prespecified, and downgraded **two levels**
  for it, plus one each for imprecision, inconsistency and indirectness. Thiveos downgraded one level
  only "when >50% of included participants came from studies rated as low methodological quality"; its
  per-trial RoB 2 calls are in a supplement not read here. Tran 2025 also rates every unblinded
  self-report trial high. Under METHODS.md Proposal A (unblinded self-report against an
  expected-to-lose comparator is one serious concern), Thiveos's moderate would drop to low unless its
  rating already counted it.
- **Devonshire's CI is not a unit error.** The pain MD is -1.02 on 0-10 with a CI of -14.75 to 12.70
  because the Hartung-Knapp adjustment on two discordant trials (I² 94%) inflates it. The record now says
  so; 238 people were analysed at the end of treatment (265 randomised).

**Refutation attempt and newer work:** OpenAlex forward citations of RESTORE (139), Ho 2022 (134) and
Thiveos 2024 (36), 2025-2026, were screened by title. **Marelli 2025**, an independent review (none of
CFT's developers) with 8 LBP trials and 1,228 people searched to the same date, finds CFT **may**
reduce disability (MD -9.41 on 0-100) and pain (-1.59 on 0-10) against other conservative treatments in
the short term, at **low and very low certainty**, with no clear advantage over other conservative
treatments at longer follow-up [@marelli-2025-cft-meta]. Hochheim 2023 (found in the re-screen) gives
short biopsychosocial programmes a small extra pain effect over active physical treatment (SMD -0.23)
[@hochheim-2023-biopsychosocial-vs-active]. The direction agrees everywhere; the certainty does not.

**Grade for the chapter:**
- CFT reduces disability more than usual care: **established** ("probably"). RESTORE read in full,
  Niederer 2026's CINeMA moderate, Thiveos moderate; one serious concern (unblinded self-report).
- CFT reduces disability more than other active treatments: **promising** ("may"). Thiveos's moderate
  comes from CFT's developers under a lenient risk-of-bias rule; the independent reviews say low to very
  low; the long-term difference (5.3) is under the 10-point MID.
- CFT's effect on pain against active treatments, and anything at 12 months or more: **promising** or
  lower, as the records say.

The `thiveos-2024-cft-meta` record keeps `established` for direction (its own moderate) with the
concerns named in its caveats; the chapter grade above is what R3W should use.

### 9. RESTORE

**Verdict: confirmed from the full text.** RMDQ vs usual care at 13 weeks -4.6 (-5.9 to -3.4) for CFT
and -4.6 (-5.8 to -3.3) with biofeedback; at 52 weeks **-4.8 (-6.0 to -3.5) and -5.4 (-6.6 to -4.1)**.
Pain at 52 weeks -1.4 and -1.8 on 0-10 (around the 1.5 MID). 85% completed the 13-week outcome.
Training: **80 hours** of workshops over five months, plus online material and mentoring, with
competency checks, run by CFT's developers. The 3-year follow-up (Hancock 2025, 63% followed up) stays
abstract-only; its numbers are as recorded.

### 10. Wood 2019

**Verdict: unchecked.** Both repository copies failed (403 and 404). The record now says not to use
finding 0's numbers; Ho 2022 and Ma 2024 carry the same direction.

### 11. Graded activity vs other exercise

**Verdict: confirmed in direction** (the three records are abstract-only and their numbers were not
re-checked). Hrkać 2022 is the one newer trial with a small advantage for graded activity at 6 months;
it does not overturn "no different from other exercise" but should be cited beside it.

---

## Re-screen of excluded titles (protocol section 6)

Search row 2 (the PNE search) was re-run: 84 hits. The 20 highest-ranked records not in the evidence base
were re-screened by title and abstract. **2 of 20 would have been kept**, 1 marginal:

- **Hochheim 2023** (Pain Pract; 18 trials of low-dosed biopsychosocial care vs active physical
  treatment): answers Q6 against active comparators. Added as `hochheim-2023-biopsychosocial-vs-active`.
- **Shin 2023** (Medicina; carryover effects of PNE, 9 trials, 1,038 people): eligible for Q5's
  fading claim; not recorded, because it is a small-journal pairwise review of the kind the overview
  rated critically low, and Ho 2022 answers the same question in full text. Listed for R3W.
- Marginal: a 2022 J Funct Morphol Kinesiol review of pain education (overlaps Ma 2024).

The other 17 were correctly excluded: single small trials already pooled in the included reviews,
fibromyalgia, a virtual-reality feasibility trial, telerehabilitation, tDCS, protocols, a qualitative
study, a mechanisms review, Lepri 2023 and Núñez-Cortés 2024. On Núñez-Cortés (notes item 6): it asks
which PNE concepts moderate the effect, which no protocol question asks; exclusion stands.

## Spinal Tap text (for R3W and the round's change list)

The notes' article checks stand. Additions and corrections from this pass:

- `rehab/cognitive-functional-therapy`:
  - "The card rates certainty high, and it earns that" and key point 2 ("high certainty"): wrong.
    RESTORE is one trial (`promising`); the pooled evidence is moderate against usual care and low to
    very low against active treatments (claim 8).
  - "Trained for over a hundred hours": the trial reports 80 hours of workshops plus online material
    and mentoring; "over a hundred" is not in the paper.
  - "Followed up for a year with low loss": 85% completed at 13 weeks; acceptable, but the 3-year
    follow-up kept 63%.
  - "Did not test CFT against another active treatment … has not been run at this scale": true of
    RESTORE; smaller trials did, with mixed results (O'Keeffe 2020, Castro 2022), and the independent
    pooled estimate is low certainty.
- `pain-science/graded-exposure`: its tolerance of pain that settles by the next day is consistent with
  Tran 2025 (no difference, low certainty); cite Tran and, for time-contingent progression, Hrkać 2022,
  not RESTORE.
- `pain-science/pain-vs-damage` and `sensitization`: the education effect sizes should cite Ho 2022 and
  say "pain education", which includes more than PNE.

## For R3W

1. Grades: Q5 pain education with exercise `established` for direction, `promising` for size and for
   fading; fear avoidance `established` short term. Q6 CFT `established` vs usual care, `promising` vs
   active treatments (claim 8). Q7 painful vs pain-free `promising` (pain) and `speculative`
   (disability); contingency `speculative` (Hrkać) and the plan's rules `convention`.
2. Report both sides of the CFT certainty question: Thiveos (developers, moderate) and Marelli
   (independent, low to very low), and why Devonshire was very low.
3. Cite Jenkins 2025 for what lasts beyond a year, and say pain education has no data past a year.
4. Use "pain education" for Ho's node; "operant behavioural therapy (such as graded activity)" for the
   behavioural node, noting its trial list was not read.
5. Do not use Wood 2019's numbers.

## For the owner

- **Supplements that would settle open points:** Thiveos 2024 supplementary appendix 2 (per-trial
  RoB 2), Ho 2022 supplementary B (trials in each node), Tran 2025's OSF forest plots (LBP subgroup).
  All are probably open; this session did not reach them.
- **Copies still wanted:** Wood 2019 (Eur J Pain), Hancock 2025 (Lancet Rheumatol), Marelli 2025 (Pain
  Med), plus the R3S list.
