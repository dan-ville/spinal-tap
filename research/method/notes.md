# M1: GRADE, its adaptations for exercise science, and PRISMA-style reporting (issue #6)

Done 2026-12-07 by one scheduled research run. These notes are the input for step M2
(`research/METHODS.md` and the grading rubric). They collect criteria. They are not an essay.
Everything below was read in PubMed abstracts unless the record says `full-text`. Only PERSiST was
read in full: the Europe PMC full-text service timed out on the other open texts.

## Search log

Searched on 2026-12-07 with OpenAlex `search` (sorted by relevance). For each query the top 3 to 5 hits
were screened by title; total hit counts were not recorded (a gap for M2's method: log them).
Abstracts and metadata came from PubMed (E-utilities), licences from OpenAlex.

| Query (OpenAlex `search`) | Kept |
|---|---|
| GRADE emerging consensus rating quality of evidence strength of recommendations | [@guyatt-2008-grade] |
| GRADE guidelines 3 / 4 / 5 / 6 / 7 / 8 / 9 (series titles) | [@balshem-2011-grade-rating], [@guyatt-2011-grade-risk-of-bias], [@guyatt-2011-grade-publication-bias], [@guyatt-2011-grade-imprecision], [@guyatt-2011-grade-inconsistency], [@guyatt-2011-grade-indirectness], [@guyatt-2011-grade-rating-up] |
| GRADE Working Group clarifies construct certainty of evidence | [@hultcrantz-2017-grade-certainty], [@zeng-2021-grade-targets] |
| GRADE guidelines 26 informative statements | [@santesso-2020-grade-statements] |
| rating certainty in evidence absence of single estimate of effect | [@murad-2017-grade-narrative] |
| GRADE guidelines 18 ROBINS-I | [@schunemann-2019-grade-robins-i] |
| GRADE imprecision minimally contextualised thresholds | [@schunemann-2022-grade-imprecision] |
| GRADE guidelines 7 inconsistency | [@guyatt-2023-grade-inconsistency] |
| PRISMA 2020 statement; PRISMA-S; SWiM | [@page-2021-prisma-2020], [@rethlefsen-2021-prisma-s], [@campbell-2020-swim] |
| PERSiST implementing PRISMA exercise rehabilitation sport medicine | [@ardern-2022-persist] |
| guidelines for performing systematic reviews in sports science | [@rico-gonzalez-2022-sports-sr] |
| TESTEX tool exercise training studies | [@smart-2015-testex] |
| NutriGrade scoring system nutrition | [@schwingshackl-2016-nutrigrade] |
| GRADE exercise sport science certainty; GRADE sports medicine meta-analyses; GRADE resistance training | nothing usable: no GRADE adaptation written for exercise or sports science turned up |
| interpreting magnitude of change strength and conditioning; default effect sizes | [@swinton-2022-sc-thresholds], [@caldwell-2020-default-effect-sizes] |
| replication sports exercise science | [@mesquida-2022-replication], [@murphy-2025-replicability] |
| position statement AI evidence synthesis Cochrane Campbell JBI CEE; RAISE | [@flemyng-2025-ai-position] |

**Main finding of the search:** there is no GRADE adaptation made for exercise or sports science.
The field adapts reporting (PERSiST, a sports-science PRISMA variant), study appraisal (TESTEX) and
effect-size interpretation (field-specific thresholds), and uses plain GRADE for certainty. Nutrition
has a scored adaptation (NutriGrade), which is a model to avoid as much as to copy (see below).

## What GRADE says, as criteria

1. **What is rated:** a body of evidence for one outcome, not a study [@balshem-2011-grade-rating].
   Certainty is the confidence that the true effect lies on one side of a stated threshold, or in a
   stated range (trivial, small, moderate, large). The rating must name its threshold, its *target*
   [@hultcrantz-2017-grade-certainty; @zeng-2021-grade-targets].
2. **Start level:** randomised trials start high, observational studies low
   [@balshem-2011-grade-rating]. With ROBINS-I, non-randomised studies can start high and be rated
   down for risk of bias, so both sit on one scale [@schunemann-2019-grade-robins-i].
3. **Five reasons to rate down** (one level for serious, two for very serious concerns; imprecision
   can now go down three [@schunemann-2022-grade-imprecision]):
   - *Risk of bias*: judge the evidence that carries the estimate. Don't average across studies.
     Consider restricting to the low-risk studies [@guyatt-2011-grade-risk-of-bias].
   - *Inconsistency*: variability in results (point estimates, CI overlap, I2), not in study
     characteristics. Rate down when it is large and unexplained, most of all when studies split
     between benefit and no effect or harm. Subgroup explanations need a credibility check
     [@guyatt-2011-grade-inconsistency; @guyatt-2023-grade-inconsistency].
   - *Indirectness*: population, intervention or outcome differ from the question (surrogates
     included), or the options were never compared head to head [@guyatt-2011-grade-indirectness].
   - *Imprecision*: judge from the 95% CI against the threshold. Rate down when the conclusion would
     differ at the two ends, or when a large effect rests on fewer participants than one adequately
     powered trial [@guyatt-2011-grade-imprecision; @schunemann-2022-grade-imprecision].
   - *Publication bias*: suspect it when the evidence is a set of small studies, especially funded
     ones. Funnel plots all have serious limits [@guyatt-2011-grade-publication-bias].
4. **Three reasons to rate up** (mainly for observational evidence): a large effect, a dose-response
   gradient, and plausible biases that would shrink the effect [@guyatt-2011-grade-rating-up].
5. **Without a pooled estimate**, the same domains apply to a narrative synthesis
   [@murad-2017-grade-narrative], reported with SWiM's nine items [@campbell-2020-swim].
6. **Wording follows certainty:** high "results in", moderate "likely results in", low "may result
   in" [@santesso-2020-grade-statements].

## What changes for exercise and sports science

- **Blinding is rarely possible** in training trials, so GRADE's usual risk-of-bias signals fire on
  almost every study. TESTEX was built for this, but it adds quality and reporting into one score
  [@smart-2015-testex]. PERSiST asks reviewers to keep "risk of bias" and "quality" apart, and to name
  the tool and the process [@ardern-2022-persist].
- **Effect thresholds must be the field's own.** Cohen's 0.2/0.5/0.8 do not fit. Strength and
  conditioning effects have their own distributions, which differ by outcome (strength, power, jump,
  sprint) [@swinton-2022-sc-thresholds]. There is no default SMD, so raw effects are reported and the
  choice of SMD is justified [@caldwell-2020-default-effect-sizes]. This is what GRADE's threshold
  (point 1) needs.
- **Publication bias and small samples are the field's known weakness.** The literature has warning
  signs: an overwhelming share of significant results, small samples, little data sharing
  [@mesquida-2022-replication]. In the first replication project, 7 of 25 studies (28%) replicated
  robustly, and replication effects were substantially smaller [@murphy-2025-replicability].
  A rubric should treat a few small, single-lab trials with caution by default.
- **Indirectness is this project's most common problem:** untrained or young participants applied
  to trained or older lifters, and hypertrophy or strength surrogates applied to pain and injury
  questions [@guyatt-2011-grade-indirectness].
- **Scored adaptations hide the reasoning.** NutriGrade sums nine items to a 10-point score
  [@schwingshackl-2016-nutrigrade]. GRADE rates each domain and explains the rating, so a sum is
  harder to audit. The same applies to TESTEX scores as a stand-in for risk of bias.

## Reporting (PRISMA-style) for this project's rounds

This project writes thesis chapters, not Cochrane reviews, so take what makes a round repeatable
and checkable:

| Need | Source | For METHODS.md |
|---|---|---|
| Protocol before searching; logged changes | PERSiST item 24 [@ardern-2022-persist] | step 1, `protocol.md` |
| Full search strings, databases, dates, limits, hit counts | PRISMA-S [@rethlefsen-2021-prisma-s] | step 2, search log |
| Flow counts: identified, screened, included, with reasons | PRISMA 2020 [@page-2021-prisma-2020] | step 2, per chapter |
| Risk-of-bias tool, number of raters, automation used | PERSiST item 11 | steps 5 and 6 |
| Narrative synthesis method | SWiM [@campbell-2020-swim] | step 8 |
| Certainty per outcome, with its threshold | PERSiST items 15 and 22 | step 6 |
| Population detail (age, training level) and the whole training dose | [@rico-gonzalez-2022-sports-sr] | protocol and records |
| AI use: human oversight; report every AI step that makes or suggests a judgement | [@flemyng-2025-ai-position] | step 9 |

## Draft mapping for M2 (a proposal for the owner, not a decision)

This project's `grade` is a verdict on a claim, so it maps onto GRADE certainty about a stated threshold:

| Grade | Proposed criteria |
|---|---|
| `established` | High or moderate certainty: randomised evidence (or ROBINS-I-rated cohorts) with at most one serious concern, consistent in direction, CI on one side of the field's small-effect threshold. |
| `promising` | Low certainty, but the direction is consistent: one or two serious concerns, usually imprecision, indirectness, or few small trials. |
| `contested` | Credible studies disagree in direction and the disagreement is unexplained (serious inconsistency), or good reviews reach opposite conclusions. |
| `speculative` | Very low certainty: mechanism, a single small study, or a large extrapolation from another population or outcome. |
| `convention` | No direct comparative evidence: practice, consensus, settled anatomy or method guidance. |

Rules to carry over: state the threshold or target for every rated claim. Rate the body of evidence,
not single studies. Name the domain behind every downgrade in `caveats`. A synthesis grade never
exceeds the grades beneath it (design doc). Keep `certainty` for ratings the source itself reports.

**Open questions for M2 and the owner**
1. Should unblinded participants count against objective outcomes measured by a blinded assessor
   (1RM, imaging)? GRADE judges risk of bias per outcome, so one answer may not fit every outcome.
2. Which risk-of-bias tool for training trials: RoB 2 (not read here), TESTEX's quality items only,
   or a short project checklist?
3. Do we adopt the field-specific small, medium and large thresholds [@swinton-2022-sc-thresholds]?
   The numbers are in its full text, which was not read here.

## Not read in this run

- Full texts of the GRADE series (mostly paywalled) and of the open ones: the Europe PMC full-text
  service timed out on Hultcrantz 2017, the AI position statement and Murphy 2025.
- RAISE itself; RoB 2; CINeMA; Büttner et al. on risk of bias in sports medicine (cited by PERSiST);
  the comment on NutriGrade; the GRADE 6 corrigendum (J Clin Epidemiol 2021;137:265).
- Swinton 2022's threshold values and Santesso 2020's very-low-certainty wording (full texts).
