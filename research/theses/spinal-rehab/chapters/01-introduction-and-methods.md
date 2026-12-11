# Chapter 1. Introduction and methods

*First draft, step R1W, 2026-12-11. Written from the protocol ([`../protocol.md`](../protocol.md)),
[`../../../METHODS.md`](../../../METHODS.md), and the notes, verification reports and chapters of steps
R2S to R7W. Chapter 8 (synthesis) is not yet written; this chapter describes it as planned.*

## Abstract

Spinal Tap is a self-directed plan for lifters whose lower back limits their training: five phases from
baseline to competition, 14 exit gates, a morning log whose "verdict" decides each day's training, a
regression ladder, a weekly budget of hard axial sets, effort caps, McGill trunk-endurance ratios and a
red-flag screen. Its rules and 42 articles were written before any systematic research stood behind
them. This round asks, for each of those rules and for the claims the articles state as fact, what the
evidence says and how sure it is. It ran under a protocol the owner approved, in 18 scheduled sessions
over two days, each on its own branch: per chapter, a search session, a separate verification session
that tried to refute the load-bearing claims, and a writing session. Six evidence chapters answer 25
questions on triage and natural history, pain and education, treatment, trunk endurance testing, spinal
loading, and monitoring and return to lifting. The searches identified about 10,400 records (with
overlap) and screened about 2,900 titles; the chapters cite 244 evidence records, 204 of them new, of
which 53 were read in full text. The six chapters grade 140 key claims: 18 `established`, 59
`promising`, 3 `contested`, 40 `speculative`, 19 `convention` and one mixed. The verification sessions
checked 66 load-bearing claims and refuted none, but corrected or narrowed 19 of them. The recurring
finding is that almost no evidence comes from lifters: most claims are borrowed from general back-pain
populations, cadavers, models or other sports, and most of the plan's numbers are untested conventions
rather than findings. Every step was done by AI agents; the owner approved the protocol and will
approve the synthesis, and no human checked the gate-`ci` steps in between.

---

## 1.1 The question

Low back pain is the leading cause of disability worldwide [@lancet-2018-lbp-series], and people who
lift are not spared: in strength sports the lower back is the first or second commonest injury site
[@tung-2024-weightlifting-powerlifting-injuries]. When a lifter's back starts limiting training, the
usual sources of advice pull in different directions. Clinical guidelines recommend staying active and
exercising, but were written for the general population. Coaching tradition offers firm rules (never
flex under load, train endurance before strength, avoid bending in the morning), often traced to
cadaveric experiments. Neither says much about how to get a sore back from light work back to heavy
barbells.

Spinal Tap's plan (`apps/spinal-tap/src/pages/plan.mdx`, gates in `apps/spinal-tap/src/data/gates.yml`)
tries to fill that gap. It has five phases (baseline, capacity floor, progressive loading, strength
build, performance) and 14 exit gates; five rules underneath them (log, verdict, gates, starting
numbers, red flags); a regression ladder (range, then moment arm, then load, never the movement); a
40% hard-set cut on bad days; a weekly axial hard-set budget and a spike guard; RPE caps in Phases 1
and 2; McGill trunk-endurance ratios as gates; a rule to do the "big 3" at least an hour after waking;
and bodyweight-multiple strength gates. Each rule already carries a tag saying whether it comes from a
study or is a heuristic. Until this round, those tags were the author's judgement. Most numbers were
tagged `proposed` or `heuristic`, the ratio gates rested on one 1999 sample of 75 students
[@mcgill-1999-endurance-norms], and step G1 had found article prose worded more strongly than its
evidence.

The round asks three things (protocol section 1):

1. **For the plan:** which of its rules does the evidence support, which are conventions with no
   evidence either way, and which should change?
2. **For the articles:** which claims stated as fact match their evidence, at what grade, and which
   need rewording?
3. **For the owner:** what can the owner's own rebuilt training program lean on? (The program is
   rebuilt with the owner after the round, not by it.)

The 25 questions behind these are listed in protocol section 2; each evidence chapter opens with its
own.

## 1.2 Scope

The population of interest is **adults who train with barbells or strongman implements**, recreational
or competitive, whose lower back limits their training: non-specific low back pain (LBP) of any
duration and lumbar radicular pain from disc herniation without red flags. Where evidence in lifters is
missing, which is almost everywhere, the general adult LBP population is the fallback and the
indirectness is graded (protocol section 2). Mechanism questions (spinal loads, disc injury and
adaptation, time of day) admit cadaveric, animal and modelling work, graded as mechanism only.

Out of scope (protocol section 4): specific spinal pathology as the population (fracture, infection,
malignancy, inflammatory arthritis, cauda equina syndrome except as the target of the red-flag
question, spondylolisthesis above grade 1, scoliosis), post-surgical rehabilitation except return to
sport, children, neck and thoracic pain, and pregnancy. Questions about training dose, periodization,
deloads and effort ratings in healthy lifters are answered by the strength and mobility thesis
([`../../strength-and-mobility/`](../../strength-and-mobility/README.md), chapters 03, 04 and 08); this
round cites those chapters and does not re-search them.

The round is not clinical advice and does not diagnose. It grades a plan that already exists; it does
not design a new one.

## 1.3 Key terms

- **LBP duration:** acute under 6 weeks, subacute 6 to 12 weeks, chronic (persistent) over 12 weeks.
- **Radicular pain (sciatica):** leg pain from an irritated lumbar nerve root, often with a disc
  herniation; distinct from referred pain from the back.
- **Red flag:** a symptom or sign that raises the probability of serious spinal pathology (cauda
  equina syndrome, fracture, malignancy, infection).
- **MID (minimal important difference):** the smallest change patients count as important. The
  protocol uses 15 points on a 0-100 pain scale and 10 on a 0-100 function scale
  [@hayden-2021-cochrane], unless a source states its own.
- **MDC (minimal detectable change):** the smallest retest change larger than measurement error.
- **Likelihood ratio (LR):** how much a positive (+LR) or negative (LR-) finding moves the odds of a
  condition; +LR 10 or more and LR- 0.1 or less are useful alone [@jaeschke-1994-diagnostic-lr].
- **ICC:** intraclass correlation coefficient, a measure of relative reliability; under 0.5 poor,
  0.5-0.75 moderate, 0.75-0.9 good, over 0.9 excellent [@koo-2016-icc-guideline].
- **Verdict:** the plan's morning judgement of yesterday's training (clean, yellow or bad), from back
  stiffness and symptoms below the glute.
- **Gate:** a measurement that must be met to leave a phase; the plan has 14.
- **Grade:** this project's verdict on one claim (`established`, `promising`, `contested`,
  `speculative`, `convention`), defined in section 1.4.6.

## 1.4 Methods

The round follows METHODS.md (the version at commit `5216ea1`) and the protocol. This section says
what was done; section 1.6 says where it departed from the plan.

### 1.4.1 Protocol

The protocol ([`../protocol.md`](../protocol.md)) was written on 2026-12-08 in step R1 from the
METHODS.md template and approved by the owner's merge of the R1 pull request (#35) on 2026-12-09,
before any search. It sets the 25 questions with their population, exposure, comparator and outcome;
outcome thresholds; eligibility; planned queries; reading, risk-of-bias, verification and grading
rules; the synthesis method; the chapter and step plans; and the AI-use arrangements. Two later changes,
both to the diagnostic-accuracy thresholds in section 3, are in its change log.

### 1.4.2 Search

Each chapter's search session searched PubMed and OpenAlex, and Europe PMC where it was up, starting
from the protocol's planned strings and logging every search as run: database, query, date, limits,
hits and number screened [@rethlefsen-2021-prisma-s]. The starting set for each chapter was the records
Spinal Tap already cited, the G1 regrade notes and the queue's list of card and article text the
sources did not support. Forward citations of the four papers the protocol names (McGill 1999,
Callaghan 2001, Belavý 2017, Kent 2023) were screened in OpenAlex. All searches ran on 10 and 11
December 2026. Each chapter's notes file holds its search log and a PRISMA-style count
[@page-2021-prisma-2020]; table 1.1 sums them.

### 1.4.3 Selection and reading

The search session screened titles, and abstracts where a title was relevant, against protocol section
4, keeping doubtful records for full-text reading. For broad queries only the top of the
relevance-sorted list was screened, and the log says how many. Each verification session re-screened
20 excluded titles and reported any it would have kept.

Every included source got or extended a record in `evidence/sources/` with its population (LBP
duration, lifting status, sex, age) and, where a claim depends on it, the dose. Before settling for an
abstract, sessions looked for a legal open-access copy (`oa-lookup`, PubMed Central, Europe PMC,
publisher pages and institutional repositories). Each record's `read_level` says what was read. In the
chapters, an unmarked number was read in full text and a dagger (†) marks one read only in an abstract.

### 1.4.4 Risk of bias

Trials were judged on RoB 2's five domains, one sentence each, without a score [@sterne-2019-rob2]
(METHODS.md Proposal B). Unblinded self-reported pain and function were rated down one level where the
comparator was inactive or participants could tell which arm was expected to win (Proposal A). Because
almost every LBP exercise trial is unblinded with self-reported outcomes, the chapters say this once
rather than per trial. Diagnostic accuracy studies were judged on QUADAS-2's four domains
[@whiting-2011-quadas2]; cohorts on ROBINS-I's confounding and selection questions
[@schunemann-2019-grade-robins-i]. Where a review had already judged risk of bias, the chapter reports
the review's judgement, read in full text where possible; per-trial tables in supplements were often
not reachable (each chapter's section on critical appraisal lists them).

### 1.4.5 Verification

A separate session, which had not written the notes, checked each chapter's load-bearing claims
against the primary sources (METHODS.md step 5). Load-bearing means every claim a **plan** question
answers, every number a gate or rule uses, and every claim an article states as fact (protocol section
7). The verifier read whatever full texts it could reach, tried to refute each claim, searched for
newer or contradicting work, and gave each claim a verdict (confirmed, corrected, refuted, unchecked)
and a grade after the check. It fixed the records it corrected. Its reports are in `verification/`.

### 1.4.6 Grading

Every key claim was graded with the METHODS.md rubric, adapted from GRADE [@guyatt-2008-grade]:

| Grade | Certainty | Meaning |
|---|---|---|
| `established` | High or moderate | At most one serious concern across risk of bias, inconsistency, indirectness, imprecision and publication bias |
| `promising` | Low | Two serious concerns, or one very serious |
| `contested` | Not rated | Credible studies disagree in direction, unexplained |
| `speculative` | Very low | Three or more levels down, mechanism only, or no study of the claim |
| `convention` | Not rated | No comparative evidence: practice, consensus, definition, anatomy |

A grade rates certainty about a stated target (a direction, a threshold or a size), so one dataset can
support claims at different grades. A record read only in abstract cannot be `established` unless the
source reports high or moderate certainty itself, but a chapter claim can reach it from several
records. Each claim's verb follows its grade [@santesso-2020-grade-statements]: "probably" for
`established` (moderate), "may" for `promising`, "very uncertain" for `speculative`, "common practice"
for `convention`. Each chapter ends with a key-claims table giving the grade and sources of every
claim, and a section grading the plan's rules that the chapter covers.

### 1.4.7 Synthesis

Effects were not pooled. Within each question, chapters group the evidence by population (lifters,
athletes, general LBP), then by LBP duration, then by outcome; where several reviews answer one
question, they lead with the most recent, largest, lowest-risk one and say where others agree or differ
[@campbell-2020-swim; @murad-2017-grade-narrative]. A chapter claim is never graded above the records
that directly support it.

Chapter 8 (step RS, not yet written) will go through the plan rule by rule (each phase, each of the 14
gates, the verdict, the regression ladder, the 40% cut, the axial hard-set budget, the spike guard, the
RPE caps, the McGill ratios, the morning rule, the red-flag list) and mark each **keep**, **keep as
convention**, **change** or **remove**, with its grade (protocol section 8). Step RC then lists the
Spinal Tap text that changes. Each evidence chapter already has a section, "Spinal Tap text this
chapter changes (for RC)", that feeds it.

### 1.4.8 Pacing

The round ran as a queue of steps in
[`.agents/workstreams/research/queue.md`](../../../../.agents/workstreams/research/queue.md), one per
scheduled session every two hours, each on a `claude/research-<step>` branch with its own pull request
(METHODS.md step 10). For each chapter the order was search (S), verification (V), writing (W), so a
chapter's writer worked from notes a different session had checked.

## 1.5 What the round did

### Search and selection

**Table 1.1.** Searches and selection per chapter. "Identified" counts hits across a chapter's searches
with overlap. "Full texts" are those read in the search step; verification steps read more (table 1.2).

| Ch | Questions | Searched | Searches logged | Identified | Titles screened | Abstracts read | Full texts | Included (new + existing records) |
|---|---|---|---|---:|---:|---:|---:|---|
| 2 | Q1-Q4 | 2026-12-10 | 13 | 2,873 | 448 | 38 | 2 | 36 (32 + 4) |
| 3 | Q5-Q7 | 2026-12-10 | 11, plus known-item lookups | 431 | 266 | 29 | 3 | 27 (24 + 3) |
| 4 | Q8-Q11 | 2026-12-10 | 9 | 781 | 307 | 32 | 4 | 34 (22 + 12) |
| 5 | Q12-Q14 | 2026-12-10 | 12 | 2,158 | 524 | 42 | 5 | 29 (28 + 1) |
| 6 | Q15-Q19 | 2026-12-11 | 18 | 2,202 | 995 | 66 | 4 | 57 (45 + 12) |
| 7 | Q20-Q25 | 2026-12-11 | 18 | 1,936 | 408 | 41 | 3 | 43 (23 + 20) |
| | | | **81** | **10,381** | **2,948** | **248** | **21** | **174 new in search steps** |

The main reasons for exclusion at title level were specific pathology as the population, surgery,
children, neck pain, occupational ergonomics and exoskeletons without a lifting-load result,
rheumatology "morning stiffness", protocols and bibliometric papers. Each notes file lists the
abstracts excluded and why. The verification sessions added 29 more records (table 1.2), and a few
records changed chapters, so the round added 204 records to `evidence/sources/` in all and modified 41.

### Verification

**Table 1.2.** Verification per chapter.

| Ch | Claims checked | Confirmed as stated | Corrected or narrowed | Unchecked | Refuted | New records | Re-screen: kept of 20 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2 | 13 | 11 | 1 | 0 | 0 | 5 | 3 |
| 3 | 11 | 8 | 2 | 1 | 0 | 4 | 2 |
| 4 | 10 | 8 | 2 | 0 | 0 | 6 | 1 |
| 5 | 8 | 4 | 3 | 1 | 0 | 5 | 2 |
| 6 | 11 | 5 | 6 | 0 | 0 | 6 | 1 |
| 7 | 13 | 8 | 5 | 0 | 0 | 3 | 1 |
| | **66** | **44** | **19** | **2** | **0** | **29** | **10** |

Counts are from each report's verdict table; a claim confirmed with a caveat counts as confirmed, and
chapter 2's "symptoms below the knee" (no evidence found as a red flag) counts as confirmed that no
evidence exists. None of the 66 was refuted. The 19 corrections were mostly of detail and context
rather than direction: a sample size (Vadalà had 13 lifters, not 26), a number's meaning (the +LR of
10.25 for malignancy is for cancer history with weight loss), a population (return-to-play rates are
from team-sport men), a certainty (Ranzani's authors rate loaded against unloaded training very low;
an independent review rates CFT lower than its developers' review), an inference (a two-point rise
against a 14-day average sits at the edge of measurement error, not inside it), or a gap that turned
out not to be one (recurrence prevention and time- against pain-contingent progression each have a
trial). Two corrections changed what a plan rule rests on: the McGill ratio targets come from McGill's
textbook guidance on the 1999 data, and the side bridge rule is an upper limit, not a target
[@brumitt-2013-core-stabilization]. The two unchecked claims (Wood 2019 in chapter 3; McGill 2003's
direction in chapter 5) had no reachable copy.

### Read levels and grades

**Table 1.3.** Records cited, read levels and key-claim grades per chapter.

| Ch | Records cited | Read in full | Key claims | `established` | `promising` | `contested` | `speculative` | `convention` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 42 | 9 | 19 | 2 | 12 | 0 | 4 | 1 |
| 3 | 31 | 7 | 21 | 5 | 9 | 0 | 4 | 3 |
| 4 | 38 | 7 | 27 | 7 | 8 | 0 | 8 | 3 |
| 5 | 36 | 7 | 20 | 1 | 7 | 1 | 7 | 4 |
| 6 | 63 | 11 | 27 | 0 | 14 | 1 | 10 | 2 |
| 7 | 47 | 15 | 26 | 3 | 9 | 1 | 7 | 6 |
| **All** | **244** (unique) | **53** | **140** | **18** | **59** | **3** | **40** | **19** |

Chapter 4 has one further claim graded in parts (`promising` for exercise and heat in acute LBP,
`established` for staying active), counted in its total of 27 but in no grade column. Of the 244 unique
records cited, 53 were read in full text, 189 in abstract only and 2 second-hand (`read_level:
secondary`). The chapters' critical appraisal sections list the closed full texts that would most
change what can be said; the commonest blocks were Elsevier, Taylor & Francis, Wiley, BMJ and the
Cochrane Library, and the NICE NG59 evidence reviews (HTTP 403).

The grades follow the evidence's shape. `established` claims are concentrated in chapters 3 and 4,
where large reviews of randomised trials in general LBP populations report their own certainty.
Chapters 5 to 7, which test the plan's own rules, have more `speculative` and `convention` grades,
because the rules have rarely been studied: chapter 7 found no comparative study of any of its plan
rules, and chapter 5 graded all four endurance gates `convention`.

## 1.6 Departures from the protocol and the method

Every departure below is also recorded where it happened (the notes' "Departures" paragraphs, the
verification reports, or the protocol change log).

1. **Query strings.** In every chapter, the protocol's planned strings returned mostly off-topic
   records (the McGill Pain Questionnaire for "McGill"; bone density and rheumatology for "lumbar" and
   "morning stiffness"; exoskeletons and ergonomics for lifting loads), so the search sessions split
   and narrowed them. The strings as run are logged.
2. **Screening depth.** For broad queries only the top of a relevance-sorted list was screened (2,948
   of 10,381 hits). The verification re-screens kept 10 of 120 excluded titles, and verification found
   three relevant studies the searches had missed (Hrkać 2022, the recurrence-prevention trials, Zadeh
   2026). Title screening was too fast in chapters 2 and 3 (their critical appraisal sections say so),
   and other relevant studies may have been missed.
3. **Date window.** The protocol limits treatment, diagnosis and natural-history reviews to 2015
   onward. Some older sources were included because the newer reviews rest on them or because nothing
   newer answers the comparison: Henschke 2009, el Barzouhi 2013 and Chou 2009 (chapter 2, with one
   search started in 2009), Macedo 2010, Leeuw 2008 and Silbernagel 2007 (chapter 3), French 2006 on
   heat (chapter 4).
4. **Databases not searched.** Europe PMC returned HTTP 503 throughout R7S and R7V, so chapter 7's
   preprint search ran through OpenAlex instead. Europe PMC preprints were not searched separately for
   chapter 5, nor in R6S (R6V ran them). SportRxiv has no search API here: it was searched through
   OpenAlex by DOI prefix for chapter 7 only. The audit ([`../audit.md`](../audit.md)) hands them to
   step RB.
5. **Sources the protocol named but the round could not read.** The NICE NG59 evidence reviews (HTTP
   403), McGill 1999's full text, and the Cochrane full texts of Hayden 2021 and de Zoete 2026.
6. **Prognostic start level (chapter 2).** Wallwork 2024 rated its inception cohorts with GRADE's
   prognostic adaptation, which starts them high; chapter 2 kept the authors' moderate rating for the
   course of acute and subacute LBP [@wallwork-2024-lbp-clinical-course]. METHODS.md says non-randomised
   studies start low (or high only if judged with ROBINS-I), so this is a departure. Starting low would
   make claim 9 of chapter 2 `promising` rather than `established`. The owner should decide which
   applies; METHODS.md could name the prognostic adaptation explicitly.
7. **Developer-authored reviews (chapter 3).** The most favourable review of cognitive functional
   therapy (CFT) and its main trial are by CFT's developers [@thiveos-2024-cft-meta]. That review rated
   CFT against other active treatments moderate certainty, but it downgraded for risk of bias only when
   over half the participants came from low-quality trials. Chapter 3 applied METHODS.md Proposal A to
   its unblinded self-reported outcomes (one level down where participants know which arm is expected
   to win), which, with an independent review rating it low to very low [@marelli-2025-cft-meta],
   grades CFT against active treatment `promising`; against usual care it stays `established`. The
   method has no general rule for reviews written by an intervention's developers; this case was
   handled as a risk-of-bias and conflict-of-interest concern, named in the caveats. METHODS.md could
   add a rule.
8. **Mixed grade.** One chapter 4 claim carries two grades for two parts of one sentence (table 1.3).
   The rubric expects one grade per claim; RS should split it if it uses the claim.

No protocol question was dropped, and no plan rule the protocol listed was left ungraded.

## 1.7 Corrections after the chapters were written

- **Chapter 6, key claim 25.** It says previous injury is the strongest predictor of back injury in
  lifters and that no training factor is established, citing Naderi 2026
  [@naderi-2026-weight-trainers-cohort]. R7V, reading Naderi in full after chapter 6 was written, found
  that weekly training frequency and hours did predict injury univariably and were dropped by backward
  selection. "No training factor is established" still holds (the grade stays `promising`), but the
  sentence about Naderi is incomplete. Chapter 7 section 7.3 gives the full result; RS should use
  that, and chapter 6 should be corrected when the thesis is edited.

## 1.8 AI-use statement

Following the 2025 joint position of Cochrane, the Campbell Collaboration, JBI and the Collaboration for
Environmental Evidence [@flemyng-2025-ai-position], built on RAISE [@thomas-2026-raise].

**What AI did.** AI agents did every step of this round after the owner set its goal: writing the
protocol, searching, screening, retrieving full texts, extracting data into evidence records, judging
risk of bias, verifying, grading, and writing the chapters, including this one. Each step was one
scheduled Claude Code session (Anthropic) working on its own git branch and opening a pull request.
The model is selected by the runtime for each session and is not recorded in the repository; the notes
and reports say so rather than naming one. Sources and tools: PubMed (web and E-utilities), Europe PMC, OpenAlex,
publisher and repository pages, and this repository's `@freeweights/evidence` CLI (`check`,
`oa-lookup`). The queue's runner rules forbid subagents and multi-agent workflows, so one session did
each step.

**Which steps make or suggest a judgement.** Screening (what is included), risk of bias, verification
verdicts, grading, and the chapters' wording of each claim; in chapter 8, the keep, change and remove
calls. Each was made by the AI session doing that step.

**What a human checked.** The owner set the round's goal, approved METHODS.md (step M2) and the
protocol (step R1) by merging their pull requests, and will approve the chapter 8 synthesis the same
way. Every other step, from R2S to this one, has gate `ci`: it merged automatically once the
repository's checks passed. Those checks validate the format of evidence records and build the site;
they do not check whether a claim is right.

**What nobody checked.** No human has read the search logs, the screening decisions, the evidence
records, the verification reports or chapters 1 to 7. The only check on the search and writing
sessions is the verification session, which is another AI session of the same kind: it is independent
in that it did not write the notes and starts from a fresh context, not in that it is a different
reviewer type. Agreement between the two is therefore weaker evidence than agreement between two
people. In particular, AI extraction errs most on numbers; the verification sessions checked the
numbers the plan rests on but not every number in every record.

**Departure from RAISE.** RAISE says large language models should not yet be used to synthesise
findings across studies without human oversight [@thomas-2026-raise]. The chapters' narrative
syntheses (which review leads, how results are reconciled, what grade a chapter claim gets) were
written by AI sessions with no human reading them. Protocol section 11 leaves the owner a choice for
chapter 8: the owner does or checks the synthesis, or this statement records that an AI did it
unchecked. That choice is open; this statement will be updated when it is made.

**Accountability.** The owner is accountable for the round's use. Anyone relying on a claim here
should check the cited record, its read level, and the verification report, and treat any claim from a
record read only in abstract as provisional.

## 1.9 Reporting checklist

METHODS.md's checklist [@page-2021-prisma-2020; @rethlefsen-2021-prisma-s; @ardern-2022-persist;
@campbell-2020-swim], with where each item is.

| Item | Status | Where |
|---|---|---|
| Protocol, its approval date and its change log | done | [`../protocol.md`](../protocol.md); approved 2026-12-09 (section 1.4.1) |
| Every search: database, query, date, limits, hits, number screened | done | Each `notes/<chapter>.md`, "Search log"; extra searches in each `verification/<chapter>.md` |
| Per chapter: identified, screened, read, included, exclusion reasons | done | Notes, "PRISMA-style count"; table 1.1 |
| Read levels | done | Table 1.3; each chapter's critical appraisal |
| Verification: who, what, verdicts | done | `verification/`; table 1.2; section 1.8 |
| Risk-of-bias questions and who answered them | done | Section 1.4.4; each chapter's critical appraisal; answered by the AI sessions |
| Each load-bearing claim with grade, target and downgrade domains | done | Each chapter's key-claims table and caveats in the records |
| How the narrative synthesis grouped and compared studies | done for chapters 2-7; chapter 8 pending | Section 1.4.7 |
| Audit: `check`, `doi-audit`, corrections | done, three notices unread | [`../audit.md`](../audit.md) (step RA): `check` passes; no wrong DOI or retraction; 6 of 9 corrections read, Koo 2016, RESTORE and Dionne 2019 notices unread |
| AI-use statement | done, one choice open | Section 1.8 |

## 1.10 Limitations

- **Almost no evidence is from lifters.** No trial recruited lifters with back pain; the nearest is one
  small deadlift trial in mildly affected general patients [@michaelson-2016-hll-24-month]. Lifter
  samples elsewhere are small (12 and 13 lifters in the disc imaging studies) or questionable. Most
  grades are lowered for indirectness when applied to the plan's user.
- **Most records were read in abstract only** (189 of 244). Abstract numbers are marked, and an
  abstract-only record cannot be `established` on its own, but some claims would change if the full
  texts were read; each chapter lists which.
- **Searches were fast.** Each chapter was searched in one session, screening the top of broad
  queries; verification found studies the searches had missed (section 1.6). The evidence base is
  probably near complete for the large reviews and less so for small lifter-specific studies.
- **The verifier is not a second human.** See section 1.8.
- **Many of the plan's rules have never been tested.** A `convention` grade means no study either way,
  not that a rule is wrong. The round cannot say whether the regression order, the 40% cut, the
  verdict thresholds or the bodyweight gates are good choices; only that no study has compared them
  with anything.
- **The round ran in two days.** That is fast for 25 questions; it was possible because each step was
  small and narrowly scoped, and it means no step had a second pass beyond its verifier.

## 1.11 How the thesis is organised

| # | Chapter | Questions | File |
|---|---|---|---|
| 1 | Introduction and methods | — | `01-introduction-and-methods.md` |
| 2 | Triage, natural history and imaging | Q1-Q4 | `02-triage-and-natural-history.md` |
| 3 | Pain, beliefs and education | Q5-Q7 | `03-pain-and-education.md` |
| 4 | Exercise and other treatments | Q8-Q11 | `04-treatment.md` |
| 5 | Trunk endurance testing | Q12-Q14 | `05-trunk-endurance.md` |
| 6 | Spinal loading and tissue adaptation | Q15-Q19 | `06-loading-and-adaptation.md` |
| 7 | Monitoring, load management and return to lifting | Q20-Q25 | `07-return-to-lifting.md` |
| 8 | Synthesis: the plan, rule by rule | all | not yet written (step RS, owner-gated) |

Each evidence chapter has the same shape: an abstract; how to read its numbers; one section per
question; the plan's rules graded; critical appraisal; the Spinal Tap text it changes; open questions;
practical implications; a summary; and a key-claims table. Its search notes are in `../notes/` and its
verification report in `../verification/`, under the same slug.
