# G1: regrade by the approved rubric

Step G1 (issue #6), 2026-12-08. Applies the rubric in [`../METHODS.md`](../METHODS.md#the-grading-rubric)
to the two regrade candidates M2 listed and to the eight records whose `checked.notes` said their
grades were provisional until M2. No new sources were read; every change rests on what each record
already says. Each changed record says why in `checked.notes`, and every finding rated below its start
level now names its downgrade domains in `caveats` (rule 2).

## Regrades

| Record, finding | Was | Now | Why |
|---|---|---|---|
| [@schoenfeld-2017-volume], 0 | established | promising | Abstract only, no source-reported certainty (rule 3); indirectness; few small trials. Chapter 03's claim 1 stays established (worked example 2). |
| [@refalo-2023-failure-hypertrophy], 0 | contested | promising | Imprecision, not disagreement: I² = 0% (worked example 5). |
| [@brinjikji-2015-degeneration], 0 | established | promising | Abstract only, no source-reported certainty (rule 3). The author manuscript (PMC4464797) could restore it. |
| [@lancet-2018-lbp-series], 0 and 1 | established | promising | Abstract only, no source-reported certainty (rule 3). |
| [@nice-ng59], 0, 1, 3, 4 | established | promising | NICE prints no certainty per recommendation and the evidence reviews were not read, so the recommendations page counts like an abstract (rule 3). See the judgement call below. |
| [@louw-2016-pne], 0 | promising | speculative | Three serious concerns: risk of bias (unblinded self-reported outcomes, Proposal A), imprecision (small trials, no pooled estimate), publication bias (small trials; lead author's commercial interest). |

## Confirmed, domains named

- [@hayden-2021-cochrane]: findings 0-2 follow the review's own GRADE ratings (worked example 1);
  finding 3 (adverse effects) has none and stays `promising`.
- [@deadlift-loads-2022]: `promising` for the load range as a measurement, `speculative` for what
  repetitive deadlifting does (worked example 7).
- [@helms-rpe-rir]: `promising` for the RIR scale's measurement accuracy; the source has no trial of
  RIR-based against percentage-based loading.
- [@volume-landmarks]: `convention`, a coaching model with no comparative evidence.
- [@refalo-2023-failure-hypertrophy], 1-3 and [@schoenfeld-2017-volume], 1: `promising` kept.

## Judgement call for the owner

**Guideline recommendations.** The rubric's typical `established` evidence includes "a guideline ...
rating moderate or high", but NICE NG59's page gives no certainty per recommendation. G1 read rule 3
as covering this case: a recommendation whose certainty was not read is capped at `promising`, as an
abstract is. If the owner prefers to treat a national GRADE-based guideline's strong recommendations
("do not offer") as `established` without reading the evidence reviews, revert the four NICE findings.
Either way, the R1 round should read the NG59 evidence reviews (and the WHO and JOSPT guideline texts,
still unread since E1) before the plan leans on them.

## Article and card text that no longer matches its grade (for R1)

Spinal Tap cards show the record's own finding text and colour their border by `grade`, so every card
above changes colour. Article prose was not changed.

- **`louw-2016-pne` (now `speculative`).** `pain-science/pain-vs-damage.mdx` line 39 says changing
  beliefs changes pain "and it does, modestly", and that the largest changes were in beliefs and
  function rather than pain intensity; `pain-science/sensitization.mdx` line 37 and
  `rehab/cognitive-functional-therapy.mdx` line 17 say the same. The definite verb is high-certainty
  wording, and the beliefs-over-pain detail is not in the abstract (the record's caveat already says
  so). The card itself shows the source's "improves pain, disability..." claim under a `speculative`
  border. R1 should record a later meta-analysis with a pooled estimate or reword to "may".
- **`schoenfeld-2017-volume` (now `promising`).** `training-science/volume-intensity-frequency.mdx`
  line 21 says ten or more weekly sets "produced roughly double the growth" of fewer than five: those
  group percentages are not in the abstract and were never checked. `self-coaching/seven-ways-self-coached-lifters-fail.mdx`
  line 31 ("the dose-response between sets and strength is real") and
  `self-coaching/weekly-and-block-reviews.mdx` line 57 cite this hypertrophy paper for strength;
  `ralston-2017-volume-strength` or chapter 03's strength claims are the right source.
- **`lancet-2018-lbp-series` (now `promising`).** `pain-science/pain-vs-damage.mdx` line 23 ("most
  low back pain is non-specific") and `pathology/red-flags.mdx` line 19 ("the great majority ... is not
  caused by anything dangerous") state as fact what the record now grades `promising`. The claims are
  likely to reach `established` from the underlying studies; R1 should cite those.
- **`brinjikji-2015-degeneration` (now `promising`).** `pain-science/what-imaging-tells-you.mdx`
  line 21 ends "probably present before the pain": "probably" is a moderate-certainty word. Reading the
  author manuscript would settle it.
- **`nice-ng59` (now `promising`).** The articles report what NICE recommends, which stays accurate;
  no prose mismatch, only the card colour.
- **`refalo-2023-failure-hypertrophy`.** Chapter 03's prose ("a trivial, borderline advantage") already
  matches `promising`.

## Seen but outside G1's scope

Chapter 03 of the strength thesis labels several claims `contested` (lines 124, 213, 216, 232, 245,
415, 442 and 479). Some may be imprecision rather than disagreement, the misuse worked example 5
describes. G1 did not regrade them; the owner may want a step that checks every `contested` grade and
every abstract-only `established` record against rules 3 and example 5.
