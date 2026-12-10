# Verification: Chapter 5, trunk endurance testing (Q12-Q14)

Step R5V of the research queue, run 2026-12-10 by a scheduled research session that did not write the
notes (METHODS.md step 5; protocol section 7). It checks the load-bearing claims in
[`../notes/trunk-endurance.md`](../notes/trunk-endurance.md) against their primary sources, tries to
refute them, and searches for newer or contradicting work. Records were fixed where this pass corrected
them; each one's `checked.notes` says what R5V read. The model is the scheduled session's
runtime-selected model; it is not named in the repository.

**What this pass read.**
- **Full text, re-read:** Oliveira 2018 (PMC5816085, Tables 2 and 3), Abdelraouf 2026 (PMC13643958,
  Tables 1-3), Pairot de Fontenay 2023 (PMC10211465, Tables 1-3 and discussion).
- **Full text, newly reached:** Brumitt 2013 (PMC3806181), which states the plan's three ratio targets
  and cites their source; Zadeh 2026 (PMC13835852), a prospective cohort that tests a McGill-battery
  ratio.
- **Abstracts (PubMed):** McGill 1999, McGill 2003, Hamberg-van Reenen 2007, Steiger 2012, Keller 2001,
  Lopes 2021, Vanti 2025, Bayartai 2023, Dekkers 2025, Shaw 2024, Liu 2026 (case report).
- **Not reachable:** McGill 1999 (Elsevier; OpenAlex lists no open copy), McGill 2003 (Taylor &
  Francis), Hamberg-van Reenen 2007 (Pain), Steiger 2012 (its PMC copy, PMC3326132, and the Springer
  page both returned bot challenges), McGill's *Low Back Disorders*.

## Verdict summary

| # | Claim (short) | Record(s) | Verdict | Grade after check |
|---|---|---|---|---|
| 1 | The plan's ratio targets come from McGill 1999 | `mcgill-1999-endurance-norms`, `brumitt-2013-core-stabilization` | **corrected**: they come from McGill's textbook with the 1999 data, and 0.75 is an upper limit, not a target | convention |
| 2 | Other healthy and trained samples have flexor/extensor above 1.0 | `oliveira-2018-lumbopelvic-reference-values`, `chan-2005-rowers-trunk-endurance`, `abdelraouf-2026-weightlifters-mcgill`, `zadeh-2026-swimmers-screening` | confirmed (all eight Oliveira groups 1.18-1.53; swimmers 1.5); McGill's 1999 students are the exception (about 0.5-0.7) | established (that ratios vary by sample and protocol) |
| 3 | MDCs and the arithmetic for the symmetry and ratio gates | `oliveira-2018-lumbopelvic-reference-values`, `latimer-1999-sorensen-reliability`, `keller-2001-sorensen-critical-difference` | confirmed | promising |
| 4 | No relationship between endurance and future LBP (review of 24 cohorts) | `hamberg-van-reenen-2007-capacity-review` | confirmed (abstract wording); cohorts unchecked | promising |
| 5 | Endurance change does not track outcome | `steiger-2012-performance-outcome-review`, `pairot-de-fontenay-2023-endurance-responsiveness`, `vanti-2025-bridge-responsiveness` | confirmed; one detail corrected (the flexor gain exceeds published MDCs) | promising |
| 6 | McGill 2003: ratios "perturbed" after past LBP | `mcgill-2003-lbp-history-deficits` | unchecked (direction and size not in the abstract) | speculative |
| 7 | No prospective study of the ratios; no study in powerlifters | `zadeh-2026-swimmers-screening` | **corrected**: one prospective cohort (swimmers, any injury) tests a ratio, and finds the opposite direction to the plan; still none for LBP, none in powerlifters | speculative |
| 8 | Abdelraouf's lifter sample | `abdelraouf-2026-weightlifters-mcgill` | numbers confirmed; internal implausibility found | speculative |

No load-bearing claim was refuted. Two "nothing found" or attribution claims were corrected (1, 7), and
one detail in claim 5.

---

## Claim by claim

### 1. Where the plan's targets come from

**Verdict: corrected.** McGill 1999's full text is still closed, so its ratio table was not read. But
Brumitt 2013, a narrative review in *Sports Health* (full text read), states the same three rules:
"flexion/extension < 1.0 and lateral/extensor < 0.75, and the lateral tests should be nearly
symmetrical (< 0.05)", and cites McGill's *Low Back Disorders* (2nd ed., 2007) and McGill 1999 together
[@brumitt-2013-core-stabilization]. Three things follow:

- The rules are McGill's clinical guidance, built on his 1999 normative data, not findings the paper
  tested. No study found here tests whether meeting them changes anything.
- The side bridge rule is an upper limit ("< 0.75"); the plan turned it into a target ("about 0.75").
  In McGill's own students side bridge/extensor was 0.65 in men and 0.39 in women
  [@mcgill-1999-endurance-norms], both under 0.75, so "about 0.75" is not the 1999 mean either.
- The abstract's percentages imply a flexor/extensor ratio below 1.0 in the 1999 students (men 0.66,
  women 0.49; computed here), so "below 1.0" does match McGill's sample. It does not match later samples
  (claim 2).

The gates' `source: mcgill-1999-endurance-norms` is therefore half right: the numbers lean on that
paper, the rules come from the textbook. RC should cite both and tag the gates as convention.

### 2. Flexor/extensor ratios above 1.0 elsewhere

**Verdict: confirmed.** Oliveira 2018 Table 3: flexor/extensor 1.46, 1.31, 1.40, 1.32 (young active
and inactive men and women), 1.33, 1.53, 1.18, 1.28 (older groups), computed from group means
[@oliveira-2018-lumbopelvic-reference-values]. Chan 2005 rowers 1.54 (abstract)
[@chan-2005-rowers-trunk-endurance]; Abdelraouf 2026 lifters 1.34-1.36
[@abdelraouf-2026-weightlifters-mcgill]; Zadeh 2026 swimmers 1.50 (149 s and 99 s)
[@zadeh-2026-swimmers-screening]. Side bridge/extensor in Oliveira is 0.42-0.74.

**Refutation attempt:** the flexor test protocol varies (McGill's 60° support-removed hold, the
Shirado test, sit-up holds), and a ratio depends on it. That explains the difference, but it cuts
against a fixed target: a ratio threshold set on one protocol cannot carry to another. The chapter can
call "the flexor/extensor ratio depends on sample and protocol; most samples since 1999 sit above 1.0"
established (several consistent samples, two read in full).

### 3. Measurement error and the plan's arithmetic

**Verdict: confirmed.** Oliveira Table 2: SEM 5.46 s and 5.06 s (right and left side bridge),
9.38 s (flexor), 7.73 s (extensor); MDC 15.1, 14.0, 26.0, 21.4 s, each equal to 1.96 × √2 × SEM.
Re-computed here:

- **Side bridge symmetry.** The error of a left-minus-right difference is √(5.46² + 5.06²) = 7.4 s, so
  a difference must exceed about 1.96 × 7.4 = 14.6 s to be told from zero. That is 26% of Oliveira's
  56-s mean hold and 16% of a 90-s hold, against the gate's 5%. The notes' "about 15%" on 90 s holds.
- **Ratio.** Flexor 154.2 s and extensor 118.6 s give 1.30, with relative SEM √((9.38/154.2)² +
  (7.73/118.6)²) = 0.089, so SEM 0.12 and MDC95 0.32. Confirmed. These are healthy, carefully measured
  adults; error is larger in people with LBP (Latimer's SEMs 11.6-17.5 s for the extensor hold alone;
  Keller's between-day critical difference 54-57%, abstract re-read).

### 4. Prediction of future LBP

**Verdict: confirmed as worded; the underlying cohorts unchecked.** The abstract says "strong evidence
that there is no relationship between trunk muscle endurance and the risk of low back pain", from 24
LBP cohorts, with a caution about heterogeneity [@hamberg-van-reenen-2007-capacity-review]. The full
text was not reachable, so which cohorts used the holds is unknown. Newer work does not overturn it:
Bayartai 2023 (3385 Finnish adults, cross-sectional) found Sørensen time associated with radicular pain
but not with non-specific LBP [@bayartai-2023-sorensen-radicular]. Prediction from the extensor hold
stays `contested` at best (the older positive cohorts against the review), as the notes expected.

### 5. Endurance change and recovery

**Verdict: confirmed, one detail corrected.** Pairot de Fontenay 2023 Table 1: correlations of change
with ODI change r = 0.150, 0.104, 0.086, 0.106; Table 3 gains: side bridges 12 and 11 s, flexor 42 s,
Sørensen 18 s [@pairot-de-fontenay-2023-endurance-responsiveness]. The authors say all four gains are
below the MDC, quoting 29-138 s; the flexor gain (42 s) is above Oliveira's 26 s and the lower end of
their own range. The record now says three of four. Steiger 2012's abstract confirms "back muscle
endurance (7 and 0)" studies with no or weak correlation [@steiger-2012-performance-outcome-review].
Vanti 2025, found in the re-screen, agrees in 139 patients: bridge holds, side bridges included,
changed with treatment but separated improvers poorly (AUC 0.56-0.61)
[@vanti-2025-bridge-responsiveness]. Two consistent cohorts and a review: `promising` holds for "hold
times do not track recovery".

### 6. McGill 2003

**Verdict: unchecked.** The abstract says only "perturbed flexion to extension strength and endurance
ratios" in 26 workers with past disabling LBP, against 46 without [@mcgill-2003-lbp-history-deficits].
It gives no direction or size; the full text was not reachable. It stays `speculative` and cannot be
cited for a direction.

### 7. Newer and contradicting work

Searches run 2026-12-10 (PubMed):

| Query | Hits | Kept |
|---|---|---|
| side bridge or side plank AND asymmetry or left-right AND injury or back pain | 9 | 1 (Lopes 2021) |
| endurance ratio or McGill AND trunk AND endurance AND prospective or predict AND back pain or injury, 2015-2026 | 13 | 1 (Zadeh 2026) |
| powerlifting, strongman or weightlifting AND back pain AND endurance or Sørensen or side bridge or core | 6 | 0 (Liu 2026 is a single case report; Berglund 2015 is already a record) |

- **Zadeh 2026** is the only prospective test of a McGill-battery ratio found. In 170 swimmers over
  nine months, a *larger* flexor share of flexor-plus-extensor time went with fewer injuries (OR 0.957
  per point); injured swimmers had flexor/extensor about 1.21, uninjured 1.62
  [@zadeh-2026-swimmers-screening]. The outcome is any injury (57% shoulder, 8 lumbar), the model is
  LASSO-selected and unvalidated, so it is `speculative`. It does not support "flexor below extensor"
  as protective; if anything it points the other way.
- **Lopes 2021**: 545 healthy cadets showed no clinically relevant left-right differences, side plank
  included (abstract) [@lopes-2021-navy-cadets-norms]. Healthy people are near symmetrical; nothing ties
  asymmetry to pain or injury.
- **Dekkers 2025** (23 field athletes, McGill ICC 0.80-0.89) agrees with the pooled reliability; no
  record needed. **Shaw 2024** (64 young adults): a single Sørensen hold missed impairment that a third
  repetition showed in people with past LBP; it bears on test method, not on the plan's questions.
- **Powerlifters or strongman:** still none.

### 8. Abdelraouf 2026

**Verdict: numbers confirmed, sample questionable.** Means as recorded. Two problems, now in the
record's caveats: coefficients of variation of 13-17%, against 30-70% in every other sample; and a
higher-BMI group defined as BMI above 28.2 that reports mean 28.9 with SD 3.1, which a group cut at 28.2
cannot have. The participants are also young (mean age about 20.5). It stays `speculative`, and the
chapter should not lean on it alone for lifter norms.

---

## Re-screen

Twenty titles excluded at title level from R5S's search rows 3 and 5 were re-screened (PubMed ids
41438106, 41326680, 41317160, 40507688, 39765107, 38999544, 38171249, 37173344, 36712062, 33136088,
43006464, 42893319, 42763422, 42646865, 43150380, 43106617, 41823237, 43081731, 36535534, 35329430).
Two kept: Vanti 2025 (claim 5) and Bayartai 2023 (claim 4). The other 18 stay excluded (interventions
with endurance only as an outcome, cross-sectional associations with other measures, other
populations). Kept 2 of 20, about the rate R2V and R3V found.

## Grades for R5W

- **Q12.** Holds: good relative reliability (`promising`; pooled ICC 0.88 for Sørensen); absolute error
  large, MDC about 15 s side bridge and 21-26 s flexor and extensor in healthy adults, more in LBP
  (`promising`). The 5% symmetry gate and "ratios held" are inside the measurement error (`promising`,
  arithmetic from Oliveira's SEMs, shown above).
- **Q13.** Flexor/extensor ratio depends on sample and protocol; most samples since 1999 are 1.2-1.5
  (`established` as a description). The plan's three targets are McGill's guidance (`convention`); the
  side bridge rule was an upper limit. Lifter norms: one questionable sample (`speculative`).
- **Q14.** Extensor hold predicting first LBP: `contested`. Ratios predicting LBP: no evidence; one
  swimmer cohort points the other way (`speculative`). Hold times tracking recovery: they do not
  (`promising`). Left-right asymmetry: no evidence it matters.

## For the owner

- McGill 1999 and McGill's *Low Back Disorders* would settle claim 1 directly; the PDF of the paper (Arch
  Phys Med Rehabil 80:941-944) is the one most worth supplying.
- Hamberg-van Reenen 2007 and Steiger 2012 full texts would show which cohorts and trials carry the
  "no relationship" conclusions.
