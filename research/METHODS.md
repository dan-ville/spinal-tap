# Research method

How every research round in this repository runs, whatever its subject. A round follows the ten steps
below and grades its claims with the rubric in step 6. Where this file and an older README disagree,
this file wins.

**Status:** draft for the owner's review (step M2, issue #6). The rubric and the three proposals
marked **Proposal** need the owner's approval; the owner's merge is that approval. Sources: the notes
in [`method/notes.md`](method/notes.md) (step M1) and the design doc
([`docs/design/suite.md`](../docs/design/suite.md), "Research method").

## The ten steps

### 1. Protocol first

Before any search, the round writes `research/theses/<slug>/protocol.md` from
[`templates/protocol.md`](templates/protocol.md): the questions, population, interventions and
comparators, outcomes and their thresholds, inclusion and exclusion rules, databases, date window,
chapter plan and step plan [@ardern-2022-persist]. The owner approves the protocol before searching
starts. Any later change is added to the protocol's change log with its date and reason; nothing is
changed silently.

### 2. Search and log

Search PubMed, Europe PMC and OpenAlex. For every search, log the database, the full query string as
run, the date, any limits, the total hit count and how many hits were screened
[@rethlefsen-2021-prisma-s]. Each chapter's notes end with a PRISMA-style count: records identified,
screened, read and included, with the main reasons for exclusion [@page-2021-prisma-2020]. A search
that only screens the top hits says so, with the number screened.

### 3. Record every source

Every source a chapter leans on gets a record in `evidence/sources/`, in the format of
[`evidence/README.md`](../evidence/README.md). Search the records first (id, DOI, PMID, title) and
extend an existing record rather than adding a duplicate. Record the population in detail (age, sex,
training status and experience) and the whole training dose where the claim depends on it
[@rico-gonzalez-2022-sports-sr].

### 4. Read at the highest level available

Before settling for an abstract, look for a legal open-access full text
(`npx freeweights-evidence oa-lookup`, PubMed Central, Europe PMC, the publisher). `read_level` says
what was actually read. Only numbers read in the full text may be called verified. A number taken
from an abstract is written as the abstract gives it; a number taken from another paper is
`secondary` and names that paper in `checked.notes`.

### 5. Verify independently

A separate pass, not the one that wrote the notes, checks the load-bearing claims against the
primary source and tries to refute them: the effect sizes, confidence intervals, sample sizes,
populations and directions a chapter relies on. Numbers get the closest check, because that is where
AI extraction fails most. The verifier also searches for newer or contradicting evidence. Its report
(`verification/<chapter>.md`) gives a verdict per claim (confirmed, corrected, refuted, unchecked) and
the grade after the check, and it fixes the records it corrects.

### 6. Grade with the rubric

Every finding gets a `grade` by the [rubric](#the-grading-rubric) below. Its caveats name the
domains behind any downgrade.

### 7. Audit mechanically

Before a round's synthesis:

- `npx freeweights-evidence check` passes (it also runs in CI);
- `npx freeweights-evidence doi-audit` shows no DOI pointing to another paper and no retraction left
  unread;
- every published correction to a record the round cites has been read, or is listed as unread with
  the reason.

### 8. Write

Chapters cite by record id (`[@id]`). Each load-bearing claim carries its grade and is worded to
match it (see [Wording](#wording)). A narrative synthesis says how studies were grouped, how effects
were compared without pooling, and how certainty was judged [@campbell-2020-swim;
@murad-2017-grade-narrative]. **A synthesis grade never exceeds the grades of the evidence beneath
it:** a chapter claim can be no stronger than the best-graded records that directly support it, and
the synthesis chapter can be no stronger than the chapters.

### 9. Disclose AI use

Every round's introduction or methods chapter has an AI-use statement, following the 2025 joint
position of Cochrane, Campbell, JBI and CEE, built on RAISE [@flemyng-2025-ai-position]. It says which
steps agents did (searching, screening, extraction, verification, grading, writing), which tools and
models were used, which of those steps make or suggest a judgement, and what a human checked, how
and how much. Humans stay accountable for the result, so the statement also says what nobody
checked.

### 10. Pace the work

A round runs as a queue of small steps, one per scheduled session, each on its own branch and pull
request, as in [`.agents/workstreams/research/queue.md`](../.agents/workstreams/research/queue.md). No
round starts without the owner approving its step plan, and the protocol, the synthesis and any change
to this method wait for the owner's merge.

## The grading rubric

### What a grade rates

A `grade` is this project's verdict on one claim, worded as the record or chapter words it. It is
adapted from GRADE certainty [@guyatt-2008-grade; @balshem-2011-grade-rating]:

- **It rates a body of evidence for one outcome, not a study.** In a record, the body is what the
  source contributes: the pooled studies for a review, the one study for a trial. In a chapter, the
  body is every record behind the claim.
- **It is certainty about a stated target:** that the effect is above or below a threshold, or within
  a range (trivial, small, moderate, large) [@hultcrantz-2017-grade-certainty;
  @zeng-2021-grade-targets]. The claim says which. "Failure training adds a small amount of growth" and
  "failure training adds no more than a trivial amount" are different claims and can earn different
  grades from the same data.
- **`certainty` is not `grade`.** `certainty` is kept only for a GRADE rating the source itself
  reports. When a source reports one, the grade starts from it (high or moderate → `established`,
  low → `promising`, very low → `speculative`) and moves only for a reason the caveats name, such as
  indirectness to this project's population.

### Rating a claim

Work through four questions in order.

**1. Is there comparative or measured evidence for the claim at all?** If the claim rests only on
practice, expert opinion, consensus, settled anatomy or method guidance, it is `convention`. Stop.

**2. Start level.** Randomised trials start high. Non-randomised studies start low, or high if judged
with ROBINS-I [@schunemann-2019-grade-robins-i]. Mechanistic, cadaveric, animal and modelling work
starts low for any claim about people training, and high only for a claim about the mechanism itself
(see example 6).

**3. Rate down** one level for a serious concern, two for a very serious one (imprecision can take
three) [@schunemann-2022-grade-imprecision]:

| Domain | Rate down when | In this field, look for |
|---|---|---|
| Risk of bias | The studies that carry the estimate have flaws likely to bias it. Judge those studies; don't average across all of them [@guyatt-2011-grade-risk-of-bias]. | Unblinded self-reported outcomes (see Proposal A); no allocation concealment; drop-outs above about 20% or uneven; selective reporting; non-equated volume when volume is not the question. |
| Inconsistency | Results vary more than chance explains and the variation is unexplained, above all when studies split between benefit and none or harm. Judge results (estimates, CI overlap, I²), not study features [@guyatt-2011-grade-inconsistency; @guyatt-2023-grade-inconsistency]. | Results that differ by muscle, lift or test; a subgroup explanation offered without a credibility check. |
| Indirectness | The population, intervention, comparator or outcome differs from the claim, or options were never compared head to head [@guyatt-2011-grade-indirectness]. | Untrained or young participants applied to trained or older lifters; muscle size or strength applied to pain, injury or function; acute or lab measures applied to months of training; cadaveric loads applied to living spines. |
| Imprecision | The 95% CI crosses the claim's threshold, so the conclusion would differ at its two ends, or a large effect rests on fewer participants than one adequately powered trial [@guyatt-2011-grade-imprecision]. | Trials of 10 to 30 people; intervals running from trivial to moderate. |
| Publication bias | The evidence is a few small trials, mostly positive, especially from one lab or funded by an interested party [@guyatt-2011-grade-publication-bias]. | The field's warning signs: an overwhelming share of significant results and small samples [@mesquida-2022-replication]; in the first replication project only 7 of 25 studies replicated robustly, with smaller effects [@murphy-2025-replicability]. |

**Field default:** a claim resting on one small trial, or on a few small trials from one lab, is rated
down at least one level (imprecision or publication bias), even if each trial looks well run.

**4. Rate up** (mostly non-randomised evidence, and only if nothing rated it down) for a large effect,
a dose-response gradient, or plausible biases that would have shrunk the effect
[@guyatt-2011-grade-rating-up].

### The five grades

| Grade | Certainty | Criteria | Typical evidence |
|---|---|---|---|
| `established` | High or moderate | At most one serious concern across the five domains. Consistent in direction. The CI sits on one side of the claim's threshold. In a record, the numbers were read in full text, or the source reports high or moderate certainty itself. | A meta-analysis of randomised trials in a relevant population; a guideline or Cochrane review rating moderate or high; several consistent trials in chapters. |
| `promising` | Low | The direction is consistent but two serious concerns (or one very serious) remain: usually imprecision, indirectness, few small trials, or abstract-only reading. | A single well-run trial; a meta-analysis of mostly untrained participants applied to trained lifters; a meta-analysis read only in abstract. |
| `contested` | Not rated | Credible studies or reviews disagree in direction or in whether an effect exists, and the disagreement is unexplained. Uncertainty alone is not disagreement: a wide CI is imprecision, so `promising` or `speculative`. | Two good meta-analyses reaching opposite conclusions; results that reverse between muscles or populations with no accepted explanation. |
| `speculative` | Very low | Three or more levels down, or the claim goes beyond its evidence: mechanism only, a single small study with a wide CI, a large extrapolation, or no study of the claim at all. | Cadaveric or modelling work used for a training claim; one pilot trial; an author's hypothesis in a review. |
| `convention` | Not rated | No comparative evidence for the claim. Practice, consensus, definitions, settled anatomy, or method guidance. Not a judgement that the claim is weak: settled anatomy is `convention`. | Opinion papers; coaching surveys; textbook anatomy; reporting guidelines. |

### Rules

1. **State the target.** Every rated claim says what it is certain about: a direction, a threshold
   or a size. Use the claim's own units where a threshold exists (for example the 10-point function
   threshold in example 1).
2. **Name the domains.** When a finding is rated below its start level, its `caveats` name each
   domain (risk of bias, inconsistency, indirectness, imprecision, publication bias) and the reason,
   in plain words.
3. **Read level caps a record's grade.** A record finding read only in abstract cannot be
   `established` unless the source itself reports high or moderate certainty. A chapter can still
   reach `established` from several records.
4. **No scores.** Rate each domain and explain it. Do not add items into a score (NutriGrade, TESTEX)
   and read the grade off the total, because a sum hides the reasoning
   [@schwingshackl-2016-nutrigrade; @smart-2015-testex].
5. **Synthesis never exceeds its evidence** (step 8).
6. **Grades change with evidence.** When a newer source or a verification pass changes a grade,
   update the record and say why in `checked.notes`.

### Proposals for the owner

M1 left three open questions. These are proposed answers; the owner's merge adopts them.

- **Proposal A: blinding is judged per outcome.** Unblinded participants do not by themselves rate
  down objective outcomes measured by a blinded or automated assessor (1RM, ultrasound muscle
  thickness, imaging, jump height). They rate down self-reported outcomes (pain, function, perceived
  exertion, soreness) by one level when the comparator is inactive or the participants know which arm
  is expected to win. This follows GRADE's per-outcome risk of bias
  [@guyatt-2011-grade-risk-of-bias] and PERSiST's call to keep risk of bias apart from quality
  [@ardern-2022-persist].
- **Proposal B: risk-of-bias questions come from RoB 2 and ROBINS-I, without a score.** RoB 2
  judges one result (one outcome at one time point), not a whole trial, in five domains
  [@sterne-2019-rob2]. For each trial that carries an estimate, record one sentence per domain and
  RoB 2's judgment for it (low risk, some concerns, high risk):
  1. *Randomisation:* was the sequence random and concealed until assignment, and do baseline
     differences suggest a problem? Differences compatible with chance are not a bias.
  2. *Deviations from the intended training:* adherence, supervision, extra training outside the
     trial, and whether the analysis kept people in their assigned arm. Say whether the claim is about
     the effect of being assigned to the training (the default) or of doing it as prescribed. An
     unblinded trial can be low risk here if nothing changed because people knew their arm.
  3. *Missing outcome data:* were outcomes available for nearly everyone randomised, and if not,
     could drop-out depend on the outcome (injury, pain, poor progress)?
  4. *Outcome measurement:* was the method appropriate and the same in both arms, did assessors know
     the arm, and could that have changed the result? This is where Proposal A applies.
  5. *Selection of the reported result:* was there a prespecified analysis plan, and could this
     result have been picked from several tests, muscles, sites or time points?

  The overall judgment for the result is its worst domain; some concerns in several domains can make
  it high. No points are added up (rule 4). Studies or outcomes missing altogether are judged under
  publication bias, not here. Non-randomised studies use ROBINS-I's confounding and selection
  questions [@schunemann-2019-grade-robins-i]. TESTEX is not used as a risk-of-bias tool.
- **Proposal C: thresholds are the field's own.** Prefer raw units with a justified threshold over a
  standardised effect [@caldwell-2020-default-effect-sizes]. For pain and function, use the source's
  minimal important difference. Where only a standardised effect exists, use the field's thresholds,
  not Cohen's 0.2/0.5/0.8 [@swinton-2022-sc-thresholds]. Swinton's values describe how much a
  training group changes from pre to post (SMDpre), by outcome [@swinton-2021-sc-thresholds-preprint]:

  | Outcome | Small | Medium | Large |
  |---|---|---|---|
  | Strength (1RM, 3RM, isokinetic, isometric) | 0.25 | 0.60 | 1.0 |
  | Athletic (jump, power, agility) | 0.15 | 0.45 | 0.75 |
  | Sprint and explosiveness (sprint time, rate of force development) | 0.05 | 0.25 | 0.55 |

  These come from the 2021 preprint (679 studies); the published paper used 643 studies and its
  full text has not been read, so its values may differ. They grade the size of one group's change,
  not a difference between arms: a between-arm SMD (failure against non-failure, say) is not "small"
  or "large" by this table. For a between-arm effect without a raw-unit threshold, the claim states
  its target as a direction or as "trivial" with the threshold it used, and says that the threshold is
  this project's choice. Swinton has no values for muscle size.

### Wording

A claim's verb follows its grade, and its size follows the effect [@santesso-2020-grade-statements].
GRADE's wording is for certainty; `contested` and `convention` are this project's own.

| Grade | Write | Example |
|---|---|---|
| `established`, high | "results in", "reduces" | "Compared with other treatments, spinal manipulation results in little to no difference in chronic low back pain in the short term" (high certainty in the 2011 Cochrane review [@rubinstein-2011-cochrane-smt]). |
| `established`, moderate | "probably", "likely" | "Exercise probably reduces chronic low back pain more than usual care" (moderate certainty [@hayden-2021-cochrane]). |
| `promising` (low) | "may", "the evidence suggests" | "Lengthened partials may result in little to no difference in growth compared with full range of motion in trained lifters." |
| `contested` | "the evidence conflicts on whether" | "The evidence conflicts on whether more than 20 weekly sets adds growth in trained lifters." |
| `speculative` (very low) | "the evidence is very uncertain about", or a direction with "but the evidence is very uncertain"; "no study has tested" where there is no study | "Repetitive deadlifting may change spinal loading across a session, but the evidence is very uncertain; no study has measured it." |
| `convention` | "common practice is", "by definition", "is" for anatomy | "Common practice is to warm up before heavy lifting." |

- **"Probably" and "likely" are moderate-certainty words.** They do not belong on a `promising`
  claim: in GRADE's survey 52% rated "likely" unacceptable for low certainty.
- **Size:** "a large" increase or reduction; no qualifier for a moderate one; "slightly" for a small
  but important one; "little to no difference" for a trivial or unimportant one. Avoid "does not" for
  a result near no effect, and never read a wide interval or a non-significant result as no effect.
- Name the comparator when it is another active option ("more than", "compared with"). Use the
  wording on either side when a grade was a borderline call, and don't apply it mechanically.

## Worked examples

From existing records, rated with this rubric. Where the rubric gives a different grade from the one
the record has now, the record is listed under [Regrade candidates](#regrade-candidates) and is not
changed by this step.

**1. `established`, from a source-reported certainty: [@hayden-2021-cochrane], finding 0.**
Claim: exercise reduces chronic low back pain more than no treatment, usual care or placebo, by a
clinically important amount. Cochrane review of 249 randomised trials; pain MD -15.2 (95% CI -18.3 to
-12.2) on a 0-100 scale; the review rates it moderate certainty (risk of bias: most trials could not
blind; heterogeneity; possible publication bias). Start high, one level down → moderate →
`established`. Read level is abstract, but rule 3 allows it because the certainty is the source's
own. Finding 1, on function (MD -6.8, below the review's 10-point threshold), is also `established`:
the target is "below the threshold", and the whole CI (-8.3 to -5.3) is below it. Same data, two
targets.

**2. `established` in a chapter, `promising` in the record: [@schoenfeld-2017-volume], finding 0.**
Claim: each extra weekly set is associated with more hypertrophy. Meta-analysis of 15 randomised
studies; +0.023 ES per set (P = 0.002). Start high. Indirectness: mostly untrained participants over
short durations. Publication bias: few, small trials. Read in abstract only, with no source-reported
certainty, so rule 3 caps the record at `promising`. The chapter claim that more weekly sets build
more muscle in a graded way can still be `established`, because later, larger meta-analyses read in
full text agree in direction [@pelland-2026-volume-frequency]. The record's current grade is
`established`: a regrade candidate (regraded to `promising` in G1).

**3. `promising`, a single good trial: [@wolf-2025-lengthened-partials], finding 0.** Claim:
lengthened partials and full range of motion give equivalent elbow-flexor and extensor growth in
trained lifters. Randomised within-subject trial, read in full text, trained participants (direct).
Start high. Imprecision and publication bias: one small trial from one lab, 8 weeks (field default,
one level). Risk of bias: low for an ultrasound outcome (Proposal A). Two serious concerns at most →
low → `promising`. Matches the record.

**4. `contested`, credible disagreement: [@baz-valle-2022-volume], finding 0.** Claim: in trained men,
more than 20 weekly sets did not beat 12 to 20 for quadriceps or biceps but did for triceps. The
result reverses between muscles within one review, and larger later meta-analyses find growth
continuing at higher volumes [@pelland-2026-volume-frequency]. The proposed explanation (uncounted
pressing volume for triceps) has not been tested. Unexplained disagreement in direction →
`contested`. Matches the record. A chapter would word it "the evidence conflicts on whether".

**5. Not `contested`, only imprecise: [@refalo-2023-failure-hypertrophy], finding 0.** Claim: failure
training has a trivial, borderline advantage for hypertrophy. ES 0.19 (95% CI 0.00 to 0.37), I² = 0%,
full text read. Nothing here disagrees: I² is zero, so inconsistency is not serious. The problem is
imprecision: the CI runs from no effect to a small one, so the target ("at most trivial") cannot be
confirmed or excluded. Start high; imprecision serious; publication bias serious (15 small trials) →
low → `promising`. The record said `contested`: a regrade candidate (regraded to `promising` in G1). This is the commonest misuse
of `contested`.

**6. Mechanism: [@adams-2005-spine-biomechanics], finding 2.** Claim: in cadaveric work, disc
prolapse is produced by compression with flexion, while pure compression fails the endplate first.
For a claim about cadaveric tissue, cadaveric experiments are direct: start high, rate down for the
narrative review and the abstract-only read → `promising`, which matches the record. The same data
used for a training claim ("lifting with a flexed spine causes disc prolapse") would start low and be
rated down for indirectness (no muscle, no adaptation, no living tissue) → `speculative`. The claim's
wording decides which.

**7. `speculative`, no study of the claim: [@deadlift-loads-2022], finding 1.** Claim: no study has
measured low back biomechanics during repetitive deadlifts; repetitive-lifting studies suggest adverse
changes. Any claim about what repetitive deadlifting does rests on extrapolation from other lifting
tasks → `speculative`. Matches the record. Its finding 0 (modelled loads of 5 to 18 kN) is a
measurement claim, not an effect: it is `promising` as a range of model outputs, and it cannot
support a claim about what a lifter's spine tolerates.

**8. `convention`: [@afonso-2021-mandatory-stretching], finding 0.** Claim: stretching is not
mandatory for warm-up, cool-down or range of motion, because alternatives exist. An opinion paper with
no new data → `convention`. Matches the record. The trials on stretching and range of motion it
discusses would be graded in their own records.

### Regrade candidates

Found while writing the examples. Step G1 applied the approved rubric to them and to the records whose grades were provisional until M2 ([`notes/g1-regrade.md`](notes/g1-regrade.md)).

| Record, finding | Now | By this rubric | Why |
|---|---|---|---|
| `schoenfeld-2017-volume`, 0 | established | promising | Abstract only, no source-reported certainty (rule 3); indirectness. |
| `refalo-2023-failure-hypertrophy`, 0 | contested | promising | Imprecision, not disagreement (I² = 0%). |

## Reporting checklist for a round

Taken from PRISMA 2020, PRISMA-S, PERSiST and SWiM: what a round's methods chapter and notes must
contain so it can be repeated and checked [@page-2021-prisma-2020; @rethlefsen-2021-prisma-s;
@ardern-2022-persist; @campbell-2020-swim].

- [ ] Protocol, its approval date, and its change log (step 1).
- [ ] Every search: database, query string, date, limits, hits, number screened (step 2).
- [ ] Per chapter: identified, screened, read, included, main reasons for exclusion (step 2).
- [ ] Read levels: how many included records were read in full text, abstract or secondary (step 4).
- [ ] Verification: who or what verified, what was checked, the verdicts (step 5).
- [ ] Risk-of-bias questions used and who answered them (Proposal B).
- [ ] Each load-bearing claim with its grade, target and the domains behind any downgrade (step 6).
- [ ] How the narrative synthesis grouped and compared studies (step 8).
- [ ] Audit results: `check`, `doi-audit`, corrections (step 7).
- [ ] AI-use statement (step 9).

## Not yet read

Step M3 read RoB 2, RAISE (version 4), Santesso 2020 and Swinton's 2021 preprint in full (notes:
[`method/m3-full-texts.md`](method/m3-full-texts.md)). The published Swinton 2022 full text was not
reachable, so Proposal C's thresholds are the preprint's. RAISE's bearing on step 9 is listed for the
owner in those notes; step 9 is unchanged.
