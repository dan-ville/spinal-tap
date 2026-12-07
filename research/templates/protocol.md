# Protocol: <round title>

Copy this file to `research/theses/<slug>/protocol.md` and fill in every section before searching
(METHODS.md, step 1). Delete these instructions and the guidance in angle brackets. Cite method
sources by record id, `[@id]`.

| | |
|---|---|
| Round | `<slug>` |
| Issue | #<n> |
| Written | <date>, by <who: session or person> |
| Approved by the owner | <date, PR link> (searching starts only after this) |
| Method | `research/METHODS.md` as of <commit> |

## 1. Why this round

<Two or three sentences: what the round's answers will be used for (an app's plan, articles, a
program) and what is wrong or missing in what exists now.>

## 2. Questions

<One row per question. Each question names its population, intervention or exposure, comparator and
outcomes, so the grading target is clear. Mark the questions whose answers something depends on.>

| # | Question | Population | Intervention / exposure | Comparator | Outcomes | Used by |
|---|---|---|---|---|---|---|
| Q1 | | | | | | |

## 3. Outcomes and thresholds

<For each outcome: how it is measured, and the threshold or ranges a grade will be judged against
(METHODS.md, rule 1 and Proposal C). Use raw units and a minimal important difference where one
exists.>

| Outcome | Measure | Threshold (trivial / small / moderate / large, or MID) | Source of threshold |
|---|---|---|---|
| | | | |

## 4. Eligibility

**Include:**
- Designs: <for example, randomised trials and meta-analyses of them; cohorts for harms and long-term
  outcomes; mechanistic work only for mechanism claims>
- Population: <age, sex, training status, health condition>
- Interventions and dose: <what counts, minimum duration>
- Languages and publication types: <for example, English; journal articles and preprints, flagged as
  such>

**Exclude:**
- <for example, animal studies for training claims; conference abstracts; studies under 4 weeks for
  chronic outcomes>

## 5. Search

| Database | Planned query (as run, with field tags) | Limits |
|---|---|---|
| PubMed | | |
| Europe PMC | | |
| OpenAlex | | |

- **Date window:** <from> to <date of search>. <Why that start date: for example, the last major
  review's search date.>
- **Other sources:** <guidelines, reference lists of included reviews, forward citation search,
  known authors' recent work, preprint servers>
- **Logging:** each run is recorded in the chapter's notes with date, query string, hits and number
  screened (METHODS.md, step 2).

## 6. Selection and reading

- **Screening:** <who screens titles and abstracts, how disagreements or doubts are settled>
- **Full text:** look for a legal open-access copy before settling for the abstract (step 4).
- **Records:** every included source gets or extends a record in `evidence/sources/` (step 3).

## 7. Risk of bias, verification and grading

- **Risk of bias:** the questions in METHODS.md Proposal B, per outcome (Proposal A).
- **Verification:** <which claims count as load-bearing; who verifies (a separate session); what
  happens to a refuted claim>
- **Grading:** METHODS.md rubric. Every load-bearing claim gets a grade, a target and named
  downgrade domains.

## 8. Synthesis

<How studies will be grouped (by question, population, outcome); whether anything will be pooled;
how effects will be compared without pooling (SWiM [@campbell-2020-swim]); how the round's answers
are turned into recommendations for the app or program, and what grade a recommendation needs.>

## 9. Chapter plan

| # | Chapter | Questions | Notes file |
|---|---|---|---|
| 1 | Introduction and methods (with the AI-use statement) | | |
| 2 | | | `notes/<slug>.md` |
| n | Synthesis | all | |

## 10. Step plan

<The queue of scheduled steps, one session each (METHODS.md, step 10). Per chapter: search and notes;
verification by a separate step; writing. Then synthesis (gate `owner`), an evidence audit, and the
list of downstream claims that change. Copy the rows into the research queue once approved.>

| id | Step | needs | gate |
|---|---|---|---|
| | | | |

## 11. AI use

<Plan for the AI-use statement [@flemyng-2025-ai-position]: which steps agents do, which make or
suggest a judgement, and what a human checks and how much.>

## Change log

Changes after the protocol was approved. Never edit the sections above without a line here.

| Date | Section | Change | Reason |
|---|---|---|---|
