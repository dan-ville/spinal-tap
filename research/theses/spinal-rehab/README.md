# Spinal rehabilitation for people who lift

A research round under [`research/METHODS.md`](../../METHODS.md) on the evidence behind Spinal Tap's
return-to-lifting plan and articles: which of the plan's rules the evidence supports, which are
conventions with no evidence either way, and which should change. Issue
[#11](https://github.com/dan-ville/spinal-tap/issues/11).

**Status (2026-12-11):** chapters 1 to 7 written (first drafts); evidence audit done
([`audit.md`](audit.md)). Still to come, in the research queue
([`.agents/workstreams/research/queue.md`](../../../.agents/workstreams/research/queue.md)): the
searches the round did not run (RB), open full texts for load-bearing abstract-only records (RF), the
chapter 8 synthesis (RS, gate `owner`) and the list of Spinal Tap text that changes (RC). Start with [chapter 1](chapters/01-introduction-and-methods.md), which has the method, the
round's numbers, its departures from the protocol and the AI-use statement.

## Question and scope

Adults who train with barbells or strongman implements and whose lower back limits their training
(non-specific low back pain, or radicular pain from a disc herniation without red flags). Where no
evidence in lifters exists, which is most of the time, the general low back pain population is used
and the indirectness is graded. 25 questions in six evidence chapters; the full list is in
[`protocol.md`](protocol.md), section 2. Training dose in healthy lifters is left to the
[strength and mobility thesis](../strength-and-mobility/README.md).

## Method

[`protocol.md`](protocol.md), approved by the owner on 2026-12-09, under METHODS.md. Per chapter, three
scheduled AI sessions, each on its own branch: search and notes (`notes/`), an independent
verification that tries to refute the load-bearing claims (`verification/`), and writing (`chapters/`).
Every claim is graded `established`, `promising`, `contested`, `speculative` or `convention`.

## Chapters

| # | File | Title | Questions | Key claims | Records cited | Words |
|---|---|---|---|---:|---:|---:|
| 1 | [`chapters/01-introduction-and-methods.md`](chapters/01-introduction-and-methods.md) | Introduction and methods | — | — | — | 4,900 |
| 2 | [`chapters/02-triage-and-natural-history.md`](chapters/02-triage-and-natural-history.md) | Triage, natural history and imaging | Q1-Q4 | 19 | 42 | 4,900 |
| 3 | [`chapters/03-pain-and-education.md`](chapters/03-pain-and-education.md) | Pain, beliefs and education | Q5-Q7 | 21 | 31 | 4,200 |
| 4 | [`chapters/04-treatment.md`](chapters/04-treatment.md) | Exercise and other treatments | Q8-Q11 | 27 | 38 | 5,200 |
| 5 | [`chapters/05-trunk-endurance.md`](chapters/05-trunk-endurance.md) | Trunk endurance testing | Q12-Q14 | 20 | 36 | 4,600 |
| 6 | [`chapters/06-loading-and-adaptation.md`](chapters/06-loading-and-adaptation.md) | Spinal loading and tissue adaptation | Q15-Q19 | 27 | 63 | 5,900 |
| 7 | [`chapters/07-return-to-lifting.md`](chapters/07-return-to-lifting.md) | Monitoring, load management and return to lifting | Q20-Q25 | 26 | 47 | 6,300 |
| 8 | [`chapters/08-synthesis.md`](chapters/08-synthesis.md) | Synthesis: the plan, rule by rule | all | 52 calls | 48 | 4,400 |

In all: 244 records cited (204 added by this round), 53 read in full text; 140 key claims, of which 18
`established`, 59 `promising`, 3 `contested`, 40 `speculative`, 19 `convention` and one graded in
parts; 66 load-bearing claims verified, none refuted, 19 corrected or narrowed.

## What the chapters found, in one line each

- **2.** Serious pathology is rare and most single red flags detect it poorly; the plan's list mixes
  strong flags with a weak one (night pain) and a nerve-root sign, and omits history of cancer.
- **3.** Pain education with exercise probably helps function and fear short term; CFT probably beats
  usual care; allowing some pain during exercise may make no difference.
- **4.** Exercise probably beats no exercise by about the pain MID, with no mode clearly best; one small
  trial found pain-guided heavy deadlifting matched motor control over two years.
- **5.** The endurance holds rank people reliably but have large measurement error; the ratio targets
  are textbook guidance, and all four endurance gates are `convention`, two below measurement error.
- **6.** Spinal load numbers are model outputs; whether lumbar flexion raises them is contested; no
  evidence that resistance training adapts the disc, and little that it harms it.
- **7.** None of the plan's monitoring and return rules has been tested or contradicted; the verdict's
  two-point line sits at the edge of a pain scale's measurement error.
- **8.** The plan's shape stays; three McGill ratio gates go, the red-flag list changes, and nearly
  every number stays a labelled starting number (draft, waiting for the owner's review).

## Corrections since writing

- **Chapter 6, key claim 25** cites Naderi 2026 for "previous injury is the strongest predictor" without
  saying that training frequency and hours predicted injury univariably (found in R7V). The grade
  stands; chapter 7 section 7.3 has the full result. See chapter 1, section 1.7.

## Files

- `protocol.md`: questions, eligibility, searches, grading and step plan, with its change log.
- `chapters/NN-<slug>.md`: the thesis.
- `notes/<slug>.md`: each chapter's search log, PRISMA-style count and notes.
- `verification/<slug>.md`: each chapter's claim checks.
