# Research queue

**Set up:** 2026-12-07, with the owner. **Goal:** finish the research behind Spinal Tap before the
owner's training program is rebuilt from it. The [training program](../training-program/checkpoint.md)
is paused until step P1.

A scheduled task fires every 2 hours and starts a fresh session. Each session does **exactly one step**
from the table below, following the runner rules, and stops. This file is the single source of truth:
a step is done only when `main`'s copy of this table says `done`.

## Runner rules

1. **Setup.** Clone or update `dan-ville/spinal-tap`, check out `main` and pull. Read this file, then
   `docs/design/suite.md`, `.agents/workstreams/free-weights/checkpoint.md` and the issue named in the
   step. Follow `research/METHODS.md` once it exists.
2. **Pick a step.** List remote branches named `claude/research-<id>` and open PRs from them. Take the
   first step in the table whose status is `todo`, whose `needs` are all `done`, and which is not taken:
   - **Taken, in progress:** its branch exists, it has no PR, and its last commit is less than 3 hours
     old. Skip it.
   - **Taken, stale:** the branch exists, there is no PR, and the last commit is 3 or more hours old.
     Resume it on that branch.
   - **Waiting for the owner:** it has an open PR and the step's gate is `owner`, or a gate-`ci` PR
     whose checks are green but whose merge was refused. Skip it.
   - **PR open, gate `ci`:** finish that PR first (see rule 5), then stop.
   - **Keep waiting PRs mergeable.** Before taking a step, check every open `claude/research-<id>`
     PR. If one conflicts with `main`, merge `main` into its branch (never rebase or force-push),
     resolve keeping both sides (the table and log usually just need both sets of rows), run
     `npx freeweights-evidence check`, push, and say so in the PR. This does not count as the run's step.
   If nothing can be taken, report what is blocked and on whom, and stop. If every step is `done`,
   turn this scheduled task off with `update_trigger` (`enabled: false`) and report that the queue is
   finished.
3. **Claim it.** Create `claude/research-<id>` from `main`. Push a first commit within the first few
   minutes (notes or a stub of the output), so the next run sees the step as taken.
4. **Do the step**, within its scope, yourself: no subagents or workflows. Keep evidence records valid
   (`npx freeweights-evidence check`). Never commit personal training data (see the training-program
   checkpoint). If the step cannot be finished in one run, push what is done, note where it stopped in
   the PR description or a `progress` line in the step's output, and let a later run resume it.
5. **Finish.** In the same branch, set the step's status here to `done` and add any follow-on steps the
   step creates. Open a PR to `main` that links the issue.
   - Gate `ci`: merge it once every check is green. Never merge on red or missing checks. If a check
     fails and the cause is not yours to fix (Vercel settings, for example), leave the PR open, say so
     in it, and treat the step as gate `owner`.
   - Gate `owner`: leave the PR open for the owner. Their merge is the approval.
   - If the session refuses the merge, leave the PR open, say in the report that it is ready to merge,
     and stop. Do not try another way. Until the owner merges it, the next run treats the step as
     waiting for the owner, and steps that do not need it can still run.
6. **Report** in two or three lines: the step, the PR, and anything the owner must do.

## Steps

| id | Step | Issue | needs | gate | status |
|---|---|---|---|---|---|
| E1 | Extend the record format (`licence`, new `design` values, `findings[].certainty`) in `@freeweights/evidence`, with tests. Create or extend records for Spinal Tap sources 1–25 of `apps/spinal-tap/src/content/sources/sources.yml`. | #8 | | ci | done |
| E2 | Records for sources 26–51. Map the 24 evidence cards (`apps/spinal-tap/src/content/evidence/`) onto their records' findings, converting Spinal Tap's own certainty judgements to grades and noting it in `checked`. | #8 | E1 | ci | done |
| E3 | Spinal Tap joins the npm workspace; `<Source>` and `<Evidence>` read through `@freeweights/evidence`; remove `sources.yml`, the evidence-card collection and `check-sources.mjs`. The site must build with no visible change except citation links, and the Vercel preview must pass. Close #8. | #8 | E2 | ci | done |
| X1 | Read the 14 published corrections and update records where a correction changes a number or claim used (issue #12, item 1). | #12 | | ci | done |
| X1b | Read the 5 correction notices X1 could not reach (`bourne-2017-nordic-architecture`, `doma-2017-alternate`, `lopez-2021-load`, `tundidor-duque-2026-velocity-loss`, `watson-2018-liftmor`; links in `research/notes/x1-corrections.md`) and update records the same way. The owner supplied the notices as PDFs in `research/corrections/<record>.pdf` (Bourne, Lopez, Tundidor-Duque, Watson). Already settled: `doma-2017-alternate` (title fix only, see Notes) and `watson-2018-liftmor` (erratum fixes Table 1's "% change" headings to "Change" and the HiRIT calcium change to −10; nothing in the repo uses either, no record change). Read the other three. | #12 | X1 | ci | done |
| X2 | Find DOIs for the 8 records without one and re-check `kong-2025-sleep-deprivation` (issue #12, item 2). | #12 | | ci | done |
| M1 | Focused literature pass on GRADE and its adaptations for exercise and sports science, and PRISMA-style reporting for non-Cochrane reviews. Notes and evidence records under `research/method/`. | #6 | | ci | done |
| M2 | Write `research/METHODS.md` (the ten steps in the design doc, with the grading rubric and worked examples from existing records) and `research/templates/protocol.md`. Point `research/README.md` and `evidence/README.md` to them. | #6 | M1 | owner | done |
| M3 | Read the full texts of Swinton 2022 (threshold values), Santesso 2020 (very-low-certainty wording), RoB 2 and RAISE; add records for RoB 2 and RAISE; fill in METHODS.md Proposals B and C and the wording table with what they say, changing nothing else in the rubric. | #6 | M2 | ci | done |
| G1 | Apply the approved rubric to the regrade candidates in METHODS.md and to every record whose `checked.notes` says its grades are provisional until M2: regrade where the rubric differs, name the downgrade domains in `caveats`, say why in `checked.notes`. List any Spinal Tap article or card text whose wording no longer matches its grade (for R1). | #6 | M2 | ci | done |
| A1 | List the abstract-only records behind the claims the owner's program relies on: dose, effort and frequency, range of motion and stretching, tendon and connective tissue, concurrent training, recovery and nutrition (thesis chapters 3, 5, 6, 8, 9, 10, 12). Run `oa-lookup` on them. Add one step per batch of about 20 records (A2, A3, ...) to this table. | #12 | X2 | ci | done |
| A2 | Read the open-access full texts of batch A2 in `research/notes/a1-open-access.md` (20 records, chapter 03 (dose: volume, failure, frequency, load) and two from 05). Check each finding's `effect` and `claim`, set `read_level: full-text`, fix numbers, update the chapters' daggers, and list any chapter claim that changes. Records that cannot be reached here stay `abstract`; list them in the notes for the owner. | #12 | A1 | ci | done |
| A3 | Read the open-access full texts of batch A3 in `research/notes/a1-open-access.md` (20 records, chapter 05 (hypertrophy methods)). Check each finding's `effect` and `claim`, set `read_level: full-text`, fix numbers, update the chapters' daggers, and list any chapter claim that changes. Records that cannot be reached here stay `abstract`; list them in the notes for the owner. | #12 | A2 | ci | done |
| A4 | Read the open-access full texts of batch A4 in `research/notes/a1-open-access.md` (20 records, chapters 05 and 06 (flexibility and range of motion)). Check each finding's `effect` and `claim`, set `read_level: full-text`, fix numbers, update the chapters' daggers, and list any chapter claim that changes. Records that cannot be reached here stay `abstract`; list them in the notes for the owner. | #12 | A3 | ci | done |
| A5 | Read the open-access full texts of batch A5 in `research/notes/a1-open-access.md` (20 records, chapters 06, 08 (connective tissue), 09 (concurrent training) and 10). Check each finding's `effect` and `claim`, set `read_level: full-text`, fix numbers, update the chapters' daggers, and list any chapter claim that changes. Records that cannot be reached here stay `abstract`; list them in the notes for the owner. | #12 | A4 | ci | done |
| A6 | Read the open-access full texts of batch A6 in `research/notes/a1-open-access.md` (19 records, chapter 10 (recovery and nutrition)). Check each finding's `effect` and `claim`, set `read_level: full-text`, fix numbers, update the chapters' daggers, and list any chapter claim that changes. Records that cannot be reached here stay `abstract`; list them in the notes for the owner. | #12 | A5 | ci | done |
| R1 | Write `research/theses/spinal-rehab/protocol.md` from the METHODS template: the questions Spinal Tap's plan and articles need answered (including its phases, exit gates, axial budget, RPE cap, regression ladders and McGill ratios), population, outcomes, inclusion rules, databases, date window and chapter plan. Add the round's steps to this table: per chapter, search and notes, then a separate verification step, then writing; then synthesis, an evidence audit, and a list of Spinal Tap claims that change. Give the synthesis step gate `owner`. | #11 | M2, E3 | owner | done |
| R2S | Spinal rehab round, chapter 2 (triage, natural history, imaging; Q1-Q4): search and notes per `research/theses/spinal-rehab/protocol.md` sections 4-6. | #11 | R1 | ci | done |
| R2V | Chapter 2 verification: check its load-bearing claims against the primary sources, try to refute them, write `verification/triage-and-natural-history.md`. | #11 | R2S | ci | done |
| R2W | Chapter 2 writing. | #11 | R2V | ci | done |
| R3S | Chapter 3 (pain, beliefs, education; Q5-Q7): search and notes. | #11 | R1 | ci | done |
| R3V | Chapter 3 verification. | #11 | R3S | ci | done |
| R3W | Chapter 3 writing. | #11 | R3V | ci | done |
| R4S | Chapter 4 (exercise and other treatments; Q8-Q11): search and notes, reading the NG59 evidence reviews, the WHO and JOSPT texts and the 2026 Cochrane manipulation update. | #11 | R1 | ci | done |
| R4V | Chapter 4 verification. | #11 | R4S | ci | done |
| R4W | Chapter 4 writing. | #11 | R4V | ci | done |
| R5S | Chapter 5 (trunk endurance testing; Q12-Q14): search and notes. | #11 | R1 | ci | done |
| R5V | Chapter 5 verification. | #11 | R5S | ci | done |
| R5W | Chapter 5 writing. | #11 | R5V | ci | done |
| R6S | Chapter 6 (spinal loading and tissue adaptation; Q15-Q19): search and notes. | #11 | R1 | ci | done |
| R6V | Chapter 6 verification. | #11 | R6S | ci | done |
| R6W | Chapter 6 writing. | #11 | R6V | ci | done |
| R7S | Chapter 7 (monitoring, load management, return to lifting; Q20-Q25): search and notes. | #11 | R1 | ci | done |
| R7V | Chapter 7 verification. | #11 | R7S | ci | done |
| R7W | Chapter 7 writing. | #11 | R7V | ci | done |
| R1W | Chapter 1 (introduction, methods, AI-use statement, reporting checklist) and the round's README. | #11 | R2W, R3W, R4W, R5W, R6W, R7W | ci | | done |
| RA | Spinal rehab evidence audit (METHODS.md step 7): `check`, `doi-audit`, corrections read or listed, read levels counted. | #11 | R1W | ci | done |
| RB | Spinal rehab searches the round did not run and claims it left unchecked (`research/theses/spinal-rehab/audit.md` section 5): Europe PMC preprints for chapters 5 and 7, SportRxiv (through OpenAlex) for chapters 2-6, bone and endplate adaptation to lifting (chapter 6), Wood 2019, McGill 2003's direction, Snook 1998's completion count, Wilson 2020's load-increase studies. Log the searches in the chapters' notes, add records, and list any chapter claim or grade that changes (in the audit file, for RS). | #11 | RA | ci | done |
| RF | Read the open full texts of the round's load-bearing abstract-only records (audit section 4: re-run `oa-lookup` with the chapters' cited ids; start with Hayden 2021, de Zoete 2026, Koo 2016, the chapter 4 reviews and the recurrence-prevention trials; about 20 records). Check each finding's numbers, set `read_level: full-text`, and list any chapter claim or grade that changes (for RS or RC). | #11 | RA | ci | done |
| RS | Chapter 8 synthesis: every plan rule and gate marked keep, keep as convention, change or remove, with its grade (protocol section 8). The owner first decides who does or checks the synthesis (protocol section 11). | #11 | RA, RB | owner | done |
| RC | List the Spinal Tap plan rules, gates, articles and cards whose claims change, with the text that changes; open an issue for the article updates. | #11 | RS, RF | ci | todo |
| P1 | When every other step is done: set this to `done` in a PR (gate `ci`), turn this scheduled task off, and report that the research is ready. The owner's program is then rebuilt with the owner in a normal session, not by this task. | | all others | ci | todo |

## Log

Runs add one line here in their PR: date, step, PR, result.
- 2026-12-07, E1, PR on `claude/research-E1`: schema tests and docs; 25 records for sources 1-25 (23 new, `foster-2018-lbp-treatment` split out, `belavy-2017-running-disc` extended); four wrong identifiers and one wrong licence found in `sources.yml`.
- 2026-12-07, E2, PR on `claude/research-E2`: 21 new records for sources 26-51, 5 existing records extended (two under other ids); all 24 evidence cards mapped to findings, card certainties converted or confirmed; card errors listed under Notes.
- 2026-12-07, X1, PR on `claude/research-X1`: 9 of 14 corrections read (`research/notes/x1-corrections.md`); one changes a number (`cuthbert-2020-nordic-volume` strength I2 58.58%), two add conflicts of interest worth a limitation (`patterson-2019`, `plotkin-2023-hip-thrust`, the latter also retrospectively registered); no claim changes. 5 notices unreachable here: step X1b.
- 2026-12-07, X2, PR on `claude/research-X2`: DOIs added for `rhea-2002-dup` and `remmert-2025-per-session-volume` (preprint); none exist for the other four papers or the two web pages; `kong-2025-sleep-deprivation` confirmed (`research/notes/x2-dois.md`). X1b skipped: the notices are still unreachable here (Cloudflare and reCAPTCHA challenges), so it waits for the owner's PDFs.
- 2026-12-07, M2, PR on `claude/research-M2` (gate owner): `research/METHODS.md` (ten steps, rubric, three proposals for M1's open questions, eight worked examples, two regrade candidates, reporting checklist) and `research/templates/protocol.md`; READMEs point to them. Follow-on steps M3 (full texts behind the proposals) and G1 (regrade). X1b skipped: still waiting for the owner's PDFs.
- 2026-12-07, M1, PR on `claude/research-M1`: 27 method records (GRADE series and updates, PRISMA 2020, PERSiST, PRISMA-S, SWiM, the 2025 AI position statement, TESTEX, NutriGrade, effect-size thresholds, replicability); notes and a draft grade mapping in `research/method/notes.md`. No GRADE adaptation for exercise science exists; the field adapts reporting, appraisal and thresholds. X1b skipped: still waiting for the owner's PDFs.
- 2026-12-07, A1, PR on `claude/research-A1`: 194 abstract-only records cited in chapters 03, 05, 06, 08, 09, 10 and 12; `oa-lookup` finds 99 open (48 in PMC), 95 closed. Batches A2-A6 added (`research/notes/a1-open-access.md`). X1b skipped again: of its five notices only Doma's was reachable (see Notes).
- 2026-12-07, A2, PR on `claude/research-A2`: 19 of 20 records read in full (`research/notes/a2-full-texts.md`); Robinson 2025 blocked (bioRxiv), owner to supply. Fixes: Barsuhn's "greatest 1RM gain" is a baseline group effect, Ralston is men only, Vasconcelos HDI is 95%, Davidson's strength direction is ambiguous; chapter 03 daggers updated. No program recommendation changes. X1b skipped: still waiting for the owner's PDFs.
- 2026-12-08, A3, PR on `claude/research-A3`: 13 of 20 records read in full (`research/notes/a3-full-texts.md`); 7 unreachable (Cloudflare, T&F, PMC author manuscripts), owner to supply. Fixes: Maroto-Izquierdo's comparators include no-training controls; da Silva's preprint shows only the upper-limb subgroup favouring eccentric work; Psilander's "~60%" is the share of the strength gain kept. Chapter 05 daggers updated. No program recommendation changes. X1b skipped: still waiting for the owner's PDFs.
- 2026-12-08, A4, PR on `claude/research-A4`: 17 of 20 records read in full (`research/notes/a4-full-texts.md`); 3 unreachable (Physiological Reviews via PMC, APS, ScienceDirect), owner to supply. Fixes: Siegel's rectus femoris effect sizes were partly time main effects (interactions now quoted); Wohlann's strength test was isometric in the fly position against machine-fly training, not bench press. Chapter 02, 05 and 06 daggers updated. No program recommendation changes. X1b skipped: still waiting for the owner's PDFs.
- 2026-12-08, A5, PR on `claude/research-A5`: 9 of 20 records read in full (`research/notes/a5-full-texts.md`); 11 unreachable (PMC publisher restrictions, BMJ, Wiley, APS, bot challenges), owner to supply. Fixes: Jerger 2023 kept 31 of 50 men (abstract says 50 completed) and its tendon-size effect is at 2 of 11 sites; both Jerger trials part-funded by Gelita. Chapter 06, 08, 09 and 10 daggers updated. No program recommendation changes. X1b skipped: still waiting for the owner's PDFs.
- 2026-12-08, A6, PR on `claude/research-A6`: 14 of 19 records read in full (`research/notes/a6-full-texts.md`); 5 unreachable (PMC publisher restriction, T&F, ScienceDirect, Wiley, repository logins), owner to supply. Fixes: Murphy's deficit comparison is mostly sedentary women aged about 60; Yu's CWI ranking is strength recovery within 72 h, not adaptation; Clifford's strength SMD is misprinted in the preprint (only lean mass is -0.07). Chapter 10 daggers updated. No program recommendation changes. X1b skipped: still waiting for the owner's PDFs.
- 2026-12-08, M3, PR on `claude/research-M3`: RoB 2, RAISE v4, Santesso 2020 read in full; Swinton 2022 blocked, its 2021 preprint read instead (`research/method/m3-full-texts.md`). Proposal B now lists RoB 2's five domains; Proposal C gives Swinton's strength, athletic and sprint thresholds and says they grade within-group change, not between-arm SMDs; the wording table now gives `promising` "may" (M2's "probably"/"likely" are moderate-certainty words) and `speculative` GRADE's very-low wording. New records `sterne-2019-rob2`, `thomas-2026-raise`, `swinton-2021-sc-thresholds-preprint`. X1b skipped: the owner's PDFs are in PR #31, not yet merged.
- 2026-12-08, G1, PR on `claude/research-G1`: 10 records checked against the rubric (`research/notes/g1-regrade.md`). Regraded: `schoenfeld-2017-volume` 0, `brinjikji-2015-degeneration` 0, `lancet-2018-lbp-series` 0-1 and `nice-ng59` 0, 1, 3, 4 established to promising (rule 3); `refalo-2023-failure-hypertrophy` 0 contested to promising; `louw-2016-pne` 0 promising to speculative. Others confirmed; downgrade domains named in caveats. Article text that no longer matches listed for R1. X1b skipped: PR #31 (the owner's PDFs) not yet merged.
- 2026-12-08, X1b, PR on `claude/research-X1b`: the owner's three PDFs read (`research/notes/x1b-corrections.md`); all 14 corrections now read. `lopez-2021-load` strength effects corrected (high vs low 0.60 to 0.51; high vs moderate 0.26, P = 0.068 to 0.16, P = 0.145); chapters 02 and 03 updated, high and moderate loads no longer "borderline" apart. `bourne-2017-nordic-architecture` gains a device-patent conflict of interest; Tundidor-Duque is authorship and funding only. No program recommendation changes.
- 2026-12-08, R1, PR on `claude/research-R1` (gate owner): `research/theses/spinal-rehab/protocol.md` with 25 questions in six evidence chapters (triage and natural history; pain and education; treatment; trunk endurance testing; spinal loading and adaptation; monitoring and return to lifting), thresholds, eligibility, planned queries, and a synthesis that marks each plan rule keep, convention, change or remove. 22 follow-on steps (R2S-RC) added; they wait for the owner's merge.
- 2026-12-10, R2S, PR on `claude/research-R2S`: chapter 2 search logged (13 searches, 448 titles screened, 38 abstracts, 2 full texts) in `research/theses/spinal-rehab/notes/triage-and-natural-history.md`; 32 new records (red flags, natural history, regression, imaging), QUADAS-2 and the LR-threshold source added. Most red flags are poor alone (night pain mostly false positive; CES flags specific, not sensitive); acute LBP improves mostly in 6 weeks (Wallwork 2024, moderate); about 2 in 3 recur within a year; 60-75% of herniations regress, loosely linked to symptoms. Only 2 full texts open; R2V has a list.
- 2026-12-10, R2V, PR on `claude/research-R2V`: 13 load-bearing claims checked (`research/theses/spinal-rehab/verification/triage-and-natural-history.md`); 8 sources now read in full (Han, Wang, Notarangelo, Yusuf, Shraim, both Brinjikji, Wallwork re-read). None refuted; one corrected (the Notarangelo +LR 10.25 is Premkumar's history of cancer with weight loss, sensitivity 0.025). `brinjikji-2015-degeneration` regraded to established. Re-screen kept 3 of 20 excluded titles; 5 new records (Shaw 2020, Tsiang 2019, Rhon 2026, Wood 2024, Konstantinou 2012). "Below the knee" has no evidence as a red flag (a nerve-root sign). Two unread Dionne 2019 corrigenda found.
- 2026-12-10, R2W, PR on `claude/research-R2W`: `research/theses/spinal-rehab/chapters/02-triage-and-natural-history.md` written from the R2S notes and R2V report (19 key claims: 2 established, 12 promising, 4 speculative, 1 convention; 42 records, 9 read in full). The plan's red-flag list mixes strong flags with a weak one (night pain), lists a nerve-root sign (below the knee) as a red flag and omits history of cancer; Spinal Tap text that changes is in section 2.6 for RC. Protocol section 3 names the moderate LR band (change log).
- 2026-12-10, R3S, PR on `claude/research-R3S`: chapter 3 search logged (11 searches, 266 titles screened, 29 abstracts, 3 full texts: Ho 2022, Thiveos 2024, Smith 2017) in `research/theses/spinal-rehab/notes/pain-and-education.md`; 24 new records (PNE, CFT, graded activity and exposure, painful vs pain-free exercise). PNE added to exercise improves function and pain at the end of treatment (Ho 2022, moderate) but fades by 6-12 months; CFT probably beats usual care and other physiotherapy on disability at 6-12 months (Thiveos 2024, moderate; written by CFT's developers), size around the MID; no LBP trial compares pain-contingent with time-contingent progression, and painful vs pain-free exercise shows no clear difference (Tran 2025, very low to low). Spinal Tap's CFT article overstates RESTORE's certainty.
- 2026-12-10, R3V, PR on `claude/research-R3V`: 11 load-bearing claims checked (`research/theses/spinal-rehab/verification/pain-and-education.md`); Tran 2025, Devonshire 2023, RESTORE and Hrkać 2022 now read in full, Ho 2022, Thiveos 2024 and Smith 2017 re-checked. None refuted. Corrected: one LBP trial does compare time-contingent with pain-contingent progression (Hrkać 2022; graded activity slightly better at 3-6 months, confounded, speculative). CFT certainty is moderate only in the developers' review; an independent review (Marelli 2025) rates it low to very low, so CFT vs active treatment is `promising`, vs usual care `established`. Tran 2025 pain regraded to promising. 4 new records; Wood 2019 unchecked.
- 2026-12-10, R3W, PR on `claude/research-R3W`: `research/theses/spinal-rehab/chapters/03-pain-and-education.md` written from the R3S notes and R3V report (21 key claims: 6 established, 8 promising, 4 speculative, 3 convention; 31 records, 7 read in full). Pain education with exercise probably helps function and fear short term, may fade by a year; CFT probably beats usual care, may beat active care a little (certainty moderate only in its developers' review); allowing pain may make no difference; the plan's verdict rule and pain-free gate are `convention`. Spinal Tap text that changes is in section 3.5 for RC.
- 2026-12-10, R4S, PR on `claude/research-R4S`: chapter 4 search logged (9 searches, 307 titles screened, 32 abstracts, 4 full texts: WHO 2023 and JOSPT 2021 guidelines, Gianola 2022, Belavý 2026) in `research/theses/spinal-rehab/notes/treatment.md`; 22 new records, WHO and JOSPT records now full text. Exercise beats no exercise in chronic LBP by about the pain MID (Hayden 2021, moderate) and fades by 12 months; no mode clearly beats another; the one deadlift trial (Aasa 2015, Michaelson 2016) matched low-load motor control to 24 months, and loaded training is no better than unloaded (Ranzani 2025). WHO rates most recommendations low or very low; JOSPT's grade A lists trunk strengthening and endurance as one of six exercise types. The 2026 Cochrane manipulation update (76 trials) finds less than the MID vs sham, very low. NICE NG59 evidence reviews still unreachable (403).
- 2026-12-10, R4V, PR on `claude/research-R4V`: 10 load-bearing claims checked (`research/theses/spinal-rehab/verification/treatment.md`); Michaelson 2016 (deadlift trial, 24 months) and Ranzani 2025 now read in full, Belavý, WHO and JOSPT re-read. None refuted. Hayden's 15/10 thresholds confirmed, but the pain CI crosses 15 ("at least the MID" is promising). Ranzani's loaded-vs-unloaded pain effect is very low certainty by its authors (regraded speculative). The deadlift arm was pain-guided, 10 kg up to about 70-85% 1RM, in mildly affected patients. Corrected: recurrence prevention does have evidence (Steffens 2016, moderate; WalkBack 2024); no trial recruited lifters, a second barbell trial (Gibbs 2022) agrees. 6 new records.
- 2026-12-10, R4W, PR on `claude/research-R4W`: `research/theses/spinal-rehab/chapters/04-treatment.md` written from the R4S notes and R4V report (27 key claims: 7 established, 8 promising, 8 speculative, 3 convention, 1 mixed; 38 records, 7 read in full). Exercise probably beats no exercise by about the pain MID, less for function; no mode wins; effects shrink by a year; exercise with education probably prevents the next episode. Pain-guided heavy deadlifting matched motor control to 24 months in one small trial; loaded vs unloaded very uncertain. The plan's RDL rule, axial frequency, RPE cap and big 3 daily are `convention`. Spinal Tap text that changes is in section 4.6 for RC.
- 2026-12-10, R5S, PR on `claude/research-R5S`: chapter 5 search logged (12 searches, 524 titles screened, 42 abstracts, 5 full texts) in `research/theses/spinal-rehab/notes/trunk-endurance.md`; 28 new records (reliability, norms, prediction, responsiveness) and Koo 2016 as the source of the protocol's ICC bands. The holds have good ICCs but large absolute error (MDC about 15 s side bridge, 20-26 s flexor and extensor; Sørensen critical difference 54-57%), so the 5% side-bridge symmetry gate and "ratios held" are inside the noise; healthy and trained samples, including 70 recreational lifters, have flexor/extensor ratios of about 1.3-1.5, not below 1.0; prediction of LBP by endurance is inconsistent (a review of 24 cohorts found no relationship) and no study tests the ratios; endurance gains do not track recovery. McGill 1999 is still abstract only; where the plan's ratio targets come from is left to R5V.
- 2026-12-10, R5V, PR on `claude/research-R5V`: 8 load-bearing claims checked (`research/theses/spinal-rehab/verification/trunk-endurance.md`); Oliveira 2018, Abdelraouf 2026 and Pairot de Fontenay 2023 re-read in full, Brumitt 2013 and Zadeh 2026 read in full. None refuted. Corrected: the plan's ratio targets are McGill's textbook guidance on his 1999 data (Brumitt 2013), and the side bridge rule is an upper limit (< 0.75), not a target; a prospective swimmer cohort (Zadeh 2026) tests a ratio and finds a larger flexor share protective, the opposite of the plan's direction; Pairot's flexor gain exceeds the MDC. MDC arithmetic confirmed (symmetry needs about 15 s, ratio MDC 0.32). Abdelraouf's lifter SDs and BMI split are implausible. 5 new records; McGill 1999 still closed.
- 2026-12-10, R5W, PR on `claude/research-R5W`: `research/theses/spinal-rehab/chapters/05-trunk-endurance.md` written from the R5S notes and R5V report (20 key claims: 1 established, 7 promising, 1 contested, 7 speculative, 4 convention; 36 records, 7 read in full). The holds rank people reliably but a change needs about 15 s (side bridge) or 21-26 s (flexor, extensor) to exceed noise; the ratio targets are McGill's textbook guidance, the side bridge rule an upper limit; most samples since 1999, lifters included, have flexor/extensor 1.2-1.5; extensor-hold prediction of LBP is contested, the ratios are untested, and endurance gains do not track recovery. All four endurance gates graded `convention`, two below measurement error. Spinal Tap text that changes is in section 5.6 for RC.
- 2026-12-11, R6S, PR on `claude/research-R6S`: chapter 6 search logged (18 searches, 995 titles screened, 66 abstracts, 4 full texts: Tung 2024, Jentzsch 2020, Wahlström 2025, Strömbäck 2018) in `research/theses/spinal-rehab/notes/loading-and-adaptation.md`; 45 new records (lifting loads, flexion-compression mechanism, disc adaptation, diurnal change, strength-sport injury). Deadlift loads are model outputs (about 17 kN compression) that move by a third with model assumptions; whether lumbar flexion raises load depends on the model; the flexion-herniation mechanism is consistent in animal and cadaveric tissue but untested in lifters; no evidence that resistance training adapts the disc; one unreplicated 1998 RCT supports avoiding early-morning flexion; strength sports injure the back often but at 1-6 injuries/1000 h, with no training risk factor established.
- 2026-12-11, R6V, PR on `claude/research-R6V`: 11 load-bearing claims checked (`research/theses/spinal-rehab/verification/loading-and-adaptation.md`); von Arx, Hincapié, Vadalà, Shoji and Newman read in full, Tung re-read. None refuted. Corrected: Vadalà had 13 recreational lifters (under 2 years), not 26; the deadlift review's shear range is exceeded by Ramirez 2023 (4.2 kN), whose model gives competition-level compression for 68 kg; Hincapié's occupational-load finding rests on one case-control study; Gooyers overstated; Shoji's load effect is upper lumbar only. Two newer in vivo studies (Bender 2024 implants, Schmid 2024 bone pins) leave flexion-and-load contested; recreational weight lifting was not associated with disc herniation (Mundt 1993). 6 new records.
- 2026-12-11, R6W, PR on `claude/research-R6W`: `research/theses/spinal-rehab/chapters/06-loading-and-adaptation.md` written from the R6S notes and R6V report (27 key claims: 14 promising, 1 contested, 10 speculative, 2 convention; 63 records, 11 read in full). Deadlift loads are model outputs that move by a third with one assumption; whether flexion raises them is contested; keeping the load close is the best-supported lever. The flexion-herniation mechanism holds in tissue but is untested in lifters; no evidence that resistance training adapts the disc; "lifting harms the disc" graded `speculative`, not `contested` (studies point mostly one way, tiny and different measures). Regression ladder order and big 3 timing are `convention`. Spinal Tap text that changes is in section 6.8 for RC.
- 2026-12-11, R7S, PR on `claude/research-R7S`: chapter 7 search logged (18 PubMed searches, 1,936 records, 408 titles screened, 41 abstracts, 3 full texts) in `research/theses/spinal-rehab/notes/return-to-lifting.md`; 23 new records (return to sport, LBP flares, pain-scale measurement error, exercise intensity, stay active vs rest). No study compares criteria- with time-based return, tests a next-day symptom rule or morning stiffness as a load signal, tests a replacement for the ACWR, compares an effort cap, a regression order or modifying vs removing a movement, or validates a bodyweight strength gate: all expected `convention`. Elite athletes with disc herniation mostly return (about 80%) in 4-6 months with or without surgery; a 0-10 pain rating must change 1.6-2.8 points to exceed measurement error, so the verdict's two-point threshold is at or inside the noise; 37% of self-reported flares are under 2 points; higher exercise intensity in chronic LBP is not worse (very low). Europe PMC was down (503), so preprints were not searched.
- 2026-12-11, R7V, PR on `claude/research-R7V`: 13 load-bearing claims checked (`research/theses/spinal-rehab/verification/return-to-lifting.md`); Williams 2025, Ram 2023, Suri 2025 (activity flares), Sedrak 2021, Huang 2016 and Naderi 2026 now read in full. None refuted. Corrected: against a 14-day baseline a two-point rise is at the edge of a 0-10 scale's measurement error (about 1.1-2.1 points), not inside it, and two points is also the research definition of a pain-defined flare; Naderi's training frequency and hours did predict injury alone (dropped by backward selection). Narrowed: Ram's disability effect rests on one trial and no arm was heavy barbell work; Sedrak's athletes are team-sport men. Helms compares RPE-velocity, not RIR accuracy, so "poorly in untrained" goes to RC. Europe PMC still 503; preprints searched through OpenAlex (none kept). 3 new records (Whittaker 2025, Kongsted 2021, Ganesh 2026).
- 2026-12-11, R7W, PR on `claude/research-R7W`: `research/theses/spinal-rehab/chapters/07-return-to-lifting.md` written from the R7S notes and R7V report (26 key claims: 3 established, 9 promising, 1 contested, 7 speculative, 6 convention; 47 records, 15 read in full). No plan rule in the chapter is tested and none is contradicted: gates not dates, the verdict and its two-point line, clean-week counts, regression order, 40% cut, budget, spike guard, RPE caps and strength gates are all `convention`. Two points against a 14-day average is at the edge of measurement error and is the research definition of a pain-defined flare; poor sleep and morning pain predict flares, so a bad morning is partly a forecast. Spinal Tap text that changes is in section 7.9 for RC (RIR "poorly in untrained" in two articles; sleep "does not change the verdict").
- 2026-12-11, R1W, PR on `claude/research-R1W`: `research/theses/spinal-rehab/chapters/01-introduction-and-methods.md` (scope, method, PRISMA-style totals, verification and grade tables, departures, AI-use statement, reporting checklist) and the round's `README.md`. Totals: 81 searches, 10,381 hits with overlap, 2,948 titles screened; 244 records cited (204 new), 53 read in full; 140 key claims (18 established, 59 promising, 3 contested, 40 speculative, 19 convention, 1 mixed); 66 claims verified, none refuted, 19 corrected or narrowed. Protocol approval date filled in (change log). Departures for the owner: Wallwork's prognostic start level (chapter 2) and developer-authored reviews (chapter 3) have no METHODS.md rule.
- 2026-12-11, RA, PR on `claude/research-RA`: `research/theses/spinal-rehab/audit.md`. `check` passes; `doi-audit` on the 255 cited records finds no wrong DOI and no retraction (7 without a DOI, RAISE's OSF DOI is DataCite). 9 records have corrections: 6 read (Eckard 2018's corrects a handball result inside the review, claim unchanged; Cuenca-Garcia's a figure; Wasserman's an author name, fixed), 3 unread (Koo 2016 erratum, two RESTORE Lancet notices, Dionne 2019 corrigenda; PDFs only or blocked). Read levels 53/189/2 confirmed; 96 abstract-only records have open copies (36 in PMC). No chapter claim or grade changes. Follow-on steps RB (searches not run, claims unchecked) and RF (open full texts); RS now also needs RB, RC needs RF.
- 2026-12-11, RB, PR on `claude/research-RB`: section 5's searches run and logged in the chapters' notes (Europe PMC preprints for chapters 5 and 7, all 573 SportRxiv works via OpenAlex for chapters 2-6: nothing new); bone and endplate search for chapter 6 adds 7 records (six lifter bone-density studies, one 5-year MRI cohort of young weightlifters); Snook 1998's 60 of 85 completers confirmed second-hand; Wood 2019, McGill 2003's direction and Wilson 2020's load-increase studies still closed. New claims for RS and RC in `audit.md` section 7.
- 2026-12-11, RF, PR on `claude/research-RF`: 17 abstract-only records read in full (`research/theses/spinal-rehab/notes/rf-full-texts.md`), from Europe PMC XML and open Springer, Nature, BMC and Frontiers PDFs. None refuted; three narrowed: the WHO exercise review's moderate-certainty effects are at the end of treatment only (Verville 2023), Trybulski's lumbar-extension pain effect rests on 123 people, and Schäfer 2023's "heavy lifting" was cleans, not squats or deadlifts. Daggers removed in chapters 2-7; no grade changes. The audit's first targets (the Cochrane reviews incl. Hayden 2021 and de Zoete 2026, Koo 2016, the recurrence-prevention trials) are closed here (publisher restriction, 403, reCAPTCHA); listed for the owner.
- 2026-12-11, RS, PR on `claude/research-RS` (gate owner): `research/theses/spinal-rehab/chapters/08-synthesis.md` marks 52 plan rules and claims: 10 keep, 27 keep as convention, 12 change, 3 remove (3 more left to the strength thesis). Removed: the flexor/extensor, symmetry and "ratios held" gates; the side bridge ratio becomes a non-blocking description and the battery a baseline read against its MDCs. Red-flag list changes (add history of cancer, move below-the-knee to the nerve-root check, night pain not alone, a clean screen does not rule out). Reasons change for the two-point line, the RPE caps and the ACWR tag; sleep is read with the verdict. Section 8.9 lists six owner decisions, first who checks the synthesis.

## Notes for later steps

- **For the owner (from RS):** chapter 8 section 8.9 lists the decisions the merge makes: whether you checked
  the synthesis (chapter 1 section 1.8 records it either way), removing the ratio gates, "pain-free" in
  `p1-rdl-1x-bw-8`, and sleep in the verdict. Edit the chapter's calls before merging if you disagree.
- **For RC (from RS):** work from chapter 8's tables: every `change` and `remove` row, plus `gates.yml` (three
  gates removed, `p1-ratio-bridge-ext` and `p4-monthly-screen` changed), the red-flag glossary and article,
  the tracker's Gates sheet (`scripts/templates/build-tracker.py`), and chapter 1 section 1.8 and table 1.3
  (read levels now 70 full text, from RF). Chapter 6 key claim 25 still needs the Naderi correction.

- **For RS and RC (from RF):** `notes/rf-full-texts.md` ends with points for both. No plan-rule grade changes.
  Chapter 1 table 1.3 and the audit's read-level counts are now 70 full text and 172 abstract in chapters 2-7.
- **For the owner (from RF):** the round's most cited abstract-only sources are closed here: Hayden 2021,
  de Zoete 2026 (only a 10-page extract is open), Saragiotto 2016, Furlan 2015 and Rizzo 2025 (Cochrane),
  Koo 2016, Steffens 2016, WalkBack 2024, Whittaker 2025, de Campos 2021, Cuenca-Garcia 2022 and Wood 2019.
  PDFs would let a later step read them.

- **For RS (from RB):** `audit.md` section 7 answers chapter 6's open question on bone and endplate:
  lifters have denser lumbar vertebrae and adults who start lifting gain a little (`promising`); endplate
  adaptation has no human study (`speculative`); a 5-year MRI cohort of 12 young weightlifters found disc
  degeneration in all of them (`speculative`, no controls), on the "lifting harms the disc" side of Q17.
- **For RC (from RB):** `biomechanics/deadlift-and-squat-spinal-loads`' "Vertebral bone, the endplate and
  the disc respond to habitual loading": only the bone part has support (`promising`, "may", small in adults).
  Snook 1998's completers (60 of 85) are confirmed; chapter 6 can drop "unchecked" for the count.
- **For the owner (from RB):** four closed full texts would close the round's last unchecked claims: Wood
  2019 (Eur J Pain; both repository copies return 403 here), McGill 2003 (Ergonomics), Snook 1998 (Spine)
  and Wilson 2020 (BJSM).

- **For the owner (from RA):** three correction notices could not be read here: Koo 2016's erratum (J
  Chiropr Med 2017;16:346; the source of the ICC bands), RESTORE's two Lancet Department of Error notices
  (2023;401:2040 and 402:964) and Dionne 2019's two corrigenda. PDFs in `research/corrections/<record>.pdf`
  would close them. Details in `research/theses/spinal-rehab/audit.md` section 3.
- **For RB and RF (from RA):** Europe PMC answered searches on 2026-12-11. OpenAlex lists DOIs for
  `alaranta-1994-trunk-performance-norms`, `gibbons-1997-endurance-predictors` and `zhong-2017-resorption`,
  which have none in their records; check them against Crossref before adding.
- **For RS (from RA):** do not call RESTORE's numbers (chapter 3) or Koo's ICC bands (chapter 5) verified
  until their notices are read.

- **For RS (from R1W):** chapter 1 section 1.6 lists two judgement calls with no METHODS.md rule (Wallwork's
  prognostic start level, chapter 2 claim 9; developer-authored reviews, chapter 3) and one mixed-grade claim in
  chapter 4 to split if used. Section 1.8's AI-use statement waits for the owner's choice on who does or checks
  the synthesis; update it when RS is done.
- **For RA (from R1W):** chapter 1 section 1.6 item 4 lists the database searches not run (Europe PMC preprints
  for chapters 5 and 7, SportRxiv except chapter 7); retry them. Two verification claims stayed unchecked
  (Wood 2019; McGill 2003's direction).
- **For the owner (from R1W):** decide whether METHODS.md should name GRADE's prognostic adaptation (inception
  cohorts start high) and add a rule for reviews written by an intervention's developers.

- **For RS (from R7W):** section 7.7 grades every chapter 7 rule; section 7.11 lists points for the synthesis (the
  verdict could take sleep into account; one two-point morning is a weak signal, two are stronger). The chapter does
  not decide.
- **For RC (from R7W):** section 7.9 lists the text that changes, including `training-science/rpe-and-rir` (same
  "poorly in novices" claim as `rehab/return-to-sport-gates`, plus an unsourced "five or six" reps figure) and
  `self-coaching/daily-decision-tree` line 25 (sleep and the verdict).
- **For R1W (from R7W):** chapter 6 key claim 25 says previous injury is the strongest predictor and no training
  factor is established, citing Naderi 2026; R7V found Naderi's training frequency and hours predicted injury
  univariably. Chapter 7 section 7.3 says so; the README or RS should note the correction.

- **For R7W (from R7V):** the verification report ends with grades per question and four wording points (the
  two-point threshold, Naderi's training variables, what Ram's "higher intensity" was, Sedrak's population).
- **For RC (from R7V):** `rehab/return-to-sport-gates` line 63 and `self-coaching/daily-decision-tree` line 23
  (report, "For RC").
- **For RA (from R7V):** Europe PMC returned 503 in R7S and R7V; retry its preprint search. Wilson 2020's
  "periods of load increase" studies are unchecked (BJSM closed).

- **For R7V (from R7S):** the notes end with a checklist. Europe PMC returned 503 all session, so the preprint and
  Europe PMC searches (row 20) were not run; run them. Williams 2025 (NRS measurement error) and Ram 2023 (intensity)
  are load-bearing and abstract-only.
- **For RC (from R7S):** `rehab/return-to-sport-gates` says RIR tracks failure "poorly in untrained" lifters;
  `halperin-2022-rir-accuracy` found training status did not moderate accuracy. `self-coaching/daily-decision-tree`'s
  two-point stiffness threshold sits at or below the measurement error of a 0-10 pain rating.
- **For RS (from R7S):** every chapter 7 plan rule (verdict, clean-week counts, spike guard, hard-set budget, RPE caps,
  regression order, 40% cut, strength gates) found no comparative evidence; poor sleep and higher morning pain predict
  flares better than activity does (Costa 2021), which bears on how the morning check-in is read.

- **For RC (from R6W):** chapter 6 section 6.8 lists the Spinal Tap text it changes (deadlift-loads,
  flexion-compression, diurnal, disc-nutrition and strongman-loading articles; the "trained tissue adapts"
  argument appears in three of them).
- **For R7S (from R6W):** Q24 (regression order) gets no comparative evidence from chapter 6; its moment-arm
  rung has the best mechanical support (load distance). Previous injury is the only prospective predictor
  of a new injury in weight trainers (`naderi-2026-weight-trainers-cohort`, full text open in PMC).
- **For RA (from R6W):** bone and endplate adaptation to lifting were not searched in R6S-R6W.

- **For R6W (from R6V):** the verification report ends with grades per question and three wording points (stoop vs squat
  is not flexed vs neutral; cite Mundt 1993 when moving from work to training; Vadalà is 13 recreational lifters). Q17's
  "lifting harms the disc" needs a reasoned choice between `contested` and `speculative` (Videman 1995 vs Jentzsch, Vadalà).
- **For R7S (from R6V):** Suri 2025 (`suri-2025-activity-flares`): lifting, bending and squatting raise next-day flare odds
  slightly but activity hours do not predict 1-year function; belongs to Q21 with Costa 2021.
- **For RA (from R6V):** SportRxiv was not searched in R6S or R6V; Snook 1998's completion count is unchecked.

- **For R6V (from R6S):** the notes end with a checklist. Six load-bearing sources are open in PMC but unread
  (von Arx, Shoji, Vadalà, Steele 2020, Hincapié, Newman); Europe PMC preprints and SportRxiv were not searched.
- **For RC (from R6S):** the deadlift-loads and flexion-compression articles say trained lifters' spines adapt
  and that studies following lifters show flexion does not predict injury; neither is supported (notes, "For RC").
- **For R7S (from R6S):** LBP flare-trigger studies (Costa 2021, Suri 2018) were excluded here and belong to Q21.

- **For RC (from R5W):** chapter 5 section 5.6 lists the Spinal Tap text it changes (`gates.yml` endurance
  gates, `rehab/return-to-sport-gates`, `rehab/mcgill-approach-and-critics`, and the articles that call the
  ratios a picture of "balance"). The return-to-sport worked example reads a 0.3 ratio change, about the
  ratio's MDC, as a failed gate.
- **For RS (from R5W):** section 5.4 grades each endurance rule; section 5.8 suggests the battery stay as a
  baseline and the ratios stop blocking progression. The chapter does not decide.
- **For R7S (from R5W):** if RS drops the ratio gates, chapter 7's tolerance and load gates carry the
  Phase 1 and 2 exits alone; search return-to-lifting criteria with that in mind.

- **For R5W (from R5V):** the verification report ends with grades per question. Cite the ratio targets
  to `brumitt-2013-core-stabilization` (McGill's textbook) as well as McGill 1999, say the side bridge rule
  was "< 0.75", and do not lean on Abdelraouf 2026 alone for lifter norms.
- **For RC (from R5V):** `gates.yml` `p1-ratio-bridge-ext` says "about 0.75"; the source says below 0.75.
  The gates' `source:` should name the textbook rule, not only the 1999 data.

- **For R5V (from R5S):** the notes end with a checklist. First find the source of the plan's ratio targets (McGill 1999 is paywalled; the targets may come from McGill's books, in which case the gates' `source:` is wrong).
- **For RS and RC (from R5S):** all four endurance gates (`p1-ratio-flex-ext`, `p1-ratio-bridge-ext`, `p1-bridge-symmetry`, `p2-ratios-held`) look unsupported as exit criteria; the symmetry and "held" gates ask for more precision than the tests have.

- **For RC (from R4W):** chapter 4 section 4.6 lists the Spinal Tap text it changes (exercise modes,
  McGill, guidelines, passive therapies). New since R4V: `rehab/what-the-guidelines-say` says manual
  therapy carries weaker JOSPT grades, but mobilisation is grade A; `rehab/passive-therapies` key point 4
  says exercise's benefit "lasts".
- **For R6S and R7S (from R4W):** no trial sets frequency, effort cap or progression for a painful back;
  the deadlift trial's protocol (10 kg start, progress when pain has not increased, about 70-85% 1RM, 12
  sessions in 8 weeks) is the nearest dose evidence (`michaelson-2016-hll-24-month`).

- **For R4W (from R4V):** the verification report ends with grades per question; quote the deadlift protocol from
  `michaelson-2016-hll-24-month`, keep Hayden's MID claim at `promising`, and add recurrence prevention (Steffens 2016, WalkBack).
- **For the owner (from R4V):** the 2026 Lancet Rheumatology guideline overview (PubMed 42203385, CC BY; thelancet.com 403 here)
  would complete Q10. WHO IRIS items have a `TEXT` bundle (`.pdf.txt`) that is quicker to read than the PDF.
- **For RA (from R4V):** `owen-2020-bjsm-nma` and `tataryn-2021` lack PubMed ids (31666220, 33683497).

- **For R4V (from R4S):** the R4S notes end with a checklist. Hayden 2021's 15/10 MIDs are unchecked (the Cochrane
  full text is not in PMC); Belavý 2026 and Arora 2026 use much smaller MIDs (8.5 and 5 points), so their
  'clinically meaningful' is not the protocol's. Recurrence after exercise is not yet searched.
- **For RC (from R4S):** `rehab/passive-therapies` still cites `rubinstein-2011-cochrane-smt`; the 2026 update
  (`de-zoete-2026-cochrane-smt`) lowers manipulation's certainty to low or very low.
- **For the owner (from R4S):** the NICE NG59 evidence reviews (nice.org.uk returns 403 here) and the Aasa
  2015 deadlift trial full text would raise read levels; the WHO guideline downloads through WHO IRIS's
  DSpace API (`iris.who.int/server/api/core/items/<uuid>/bundles?embed=bitstreams`).

- **For RC (from R3W):** chapter 3 section 3.5 lists the Spinal Tap text it changes (CFT, pain-vs-damage,
  sensitization, graded-exposure articles).
- **For R1W (from R3W):** chapter 3 grades CFT vs active treatment `promising` by applying METHODS.md
  Proposal A to Thiveos 2024's lenient risk-of-bias rule; the methods chapter should say how
  developer-authored reviews were handled.
- **For all search steps (from R3V):** UNSW repository copies (`hdl.handle.net/1959.4/...`) download through the DSpace API: `unsworks.unsw.edu.au/server/api/pid/find?id=hdl:1959.4/<handle>`, then `/server/api/core/items/<uuid>/bundles?embed=bitstreams`; files are often Word documents (convert with pandoc).
- **For R7S (from R3V):** Hrkać 2022 (`hrkac-2022-graded-activity-vs-set`) is the nearest test of time- vs pain-contingent progression; Tran 2025 lists how trials set pain ceilings and settling times.
- **For RC (from R3V):** `rehab/cognitive-functional-therapy` also says clinicians were "trained for over a hundred hours" (the trial reports 80 hours of workshops plus mentoring).

- **For R4S (from R3S):** Smith 2017's one LBP trial compares high-load lifting (deadlift) with
  low-load motor control (Aasa 2015, Michaelson 2016 24-month follow-up; no records yet): answers Q9.
  Rizzo 2025 (Cochrane overview of non-drug LBP treatments, CD014691.pub2, open in PMC) and Niederer
  2026 (`niederer-2026-tailored-exercise-nma`, exercise NMA) also belong to chapter 4.
- **For R7S (from R3S):** the plan's next-day verdict resembles Silbernagel's pain-monitoring model
  (`silbernagel-2007-pain-monitoring`); its pain ceiling and next-morning rule are in the full text
  (AJSM, closed here). Smith 2017 lists trials that required pain to settle by the next day.
- **For RC (from R3S):** `rehab/cognitive-functional-therapy` calls RESTORE "high certainty"; the
  record is `promising` and the pooled CFT evidence is moderate. Details in the R3S notes.

- **For R7S (from R2W):** the red-flags article's "the window ... is measured in hours" for cauda
  equina decompression (cites StatPearls) was outside chapter 2's questions and is unchecked; search
  it with return-to-lifting or leave it for RS.
- **For RC (from R2W):** chapter 2 section 2.6 lists the Spinal Tap text it changes (red-flag list,
  resorption article, imaging articles).
- **For R1W (from R2W):** chapter 2 kept Wallwork's prognostic GRADE start (inception cohorts start
  high), a departure from METHODS.md's "non-randomised studies start low" that R2S flagged for the
  owner; the methods chapter should state it.

- **For RA (from R2V):** `dionne-2019-ces-red-flags` has two corrigenda nobody has read (doi
  10.1016/j.msksp.2019.07.001 and 10.1016/j.msksp.2021.102355; publisher blocked here). List them as
  unread in the audit unless the owner supplies them.

- **For the owner (from G1):** G1 capped NICE NG59's recommendations at `promising` because their
  certainty was not read (rule 3 applied to a guideline); revert if you disagree. Chapter 03 has
  several `contested` grades that may be imprecision (worked example 5); decide whether a step should
  check them (`research/notes/g1-regrade.md`).
- **For R1 (from G1):** `research/notes/g1-regrade.md` lists Spinal Tap prose that no longer matches
  its grade (Louw PNE, Schoenfeld cited for strength, Lancet, Brinjikji) and asks R1 to read the NG59
  evidence reviews.

- **For the owner (from M3):** RAISE 3 says LLMs should not yet synthesise findings across studies;
  decide before R1's synthesis step whether a human does or checks each synthesis, or the AI-use
  statement records the departure (`research/method/m3-full-texts.md`). The Swinton 2022 published
  PDF was blocked here; Proposal C uses its 2021 preprint's values until someone compares them.
- **For G1 and R1 (from M3):** the wording table changed: "probably" and "likely" are moderate
  (`established`) words, `promising` takes "may". List text that uses them on `promising` claims.

- **For the owner (from M2):** review `research/METHODS.md`, mainly the rubric's criteria table, rule
  3 (an abstract-only record cannot be `established` unless the source reports its own certainty) and
  Proposals A to C. Merging the M2 PR adopts them. M3, G1 and R1 wait for that merge.

- **For A4-A6 (from A3):** Brage (`hdl.handle.net/11250/...`) copies download through the NVA API (see
  `research/notes/a3-full-texts.md`); Zenodo files through `zenodo.org/api/records/<id>`; SportRxiv
  preprints through `preprint/download/<id>/<galley>` (galley ids are on the `preprint/view/<id>` page).
  PMC author manuscripts (no open licence) are not served by Europe PMC or E-utilities.

- **For A3-A6 (from A2):** when a publisher blocks (Physiology, Taylor & Francis, Springer PDF), try the
  repository copies OpenAlex lists in each work's `locations` (AUT, JYU, VU, OSF and similar answered
  here). bioRxiv and medRxiv: medRxiv PDFs downloaded, bioRxiv returned 403.

- **For X1b (from the A1 run):** the `doma-2017-alternate` erratum (Springer page, reachable) only corrects
  a garbled article title in the XML version; no number or claim changes, so no record update. The other
  four notices still hit Cloudflare or reCAPTCHA here and wait for the owner's PDFs.

- **For M2 (from M1):** start from `research/method/notes.md`: the draft grade mapping and three open
  questions for the owner (blinding and objective outcomes, which risk-of-bias tool, field-specific
  effect thresholds). Read Swinton 2022's threshold values and Santesso 2020's very-low wording in full
  before quoting them.

- **Ids that change (E3 rewrites the citations):** `adams-dolan` → `adams-2005-spine-biomechanics`,
  `callaghan-mcgill` → `callaghan-2001-disc-herniation`, `resorption-2025-review` →
  `xie-2024-disc-resorption`, `belavy-2017` → `belavy-2017-running-disc`, `schoenfeld-volume` → `schoenfeld-2017-volume`,
  `williams-2017-periodization-meta` → `williams-2017-periodization` (both records already existed). The Lancet series id stays on
  its first paper; its treatment claims now have `foster-2018-lbp-treatment`. Every other Spinal Tap id
  is kept as the record id.
- **For E2 (cards):** cards whose text E1 could not check or found out of date: `nice-ng59` (NICE
  removed recommendations 1.2.13 and 1.2.14, on psychological therapy, in July 2026), `kent-2023-restore`
  (card says -4.7, the abstract -4.6), `who-2023-clbp` and `jospt-2021-lbp-cpg` (guideline text not
  reachable here; the recommendation grades are unchecked), `adams-dolan`, `mcgill-1999-endurance-norms`
  (full-text numbers).
- **For the owner:** OpenStax *Anatomy and Physiology 2e* is CC BY-NC-SA 4.0, not CC BY 4.0.
  Spinal Tap's prose is CC BY-SA 4.0, so any text or figure adapted from it needs checking.
- **For E3 (cards → findings, set in E2):** each card maps to one finding, by index (0-based). The
  record's `checked.notes` says which. All map to finding 0 except: `adams-dolan` →
  `adams-2005-spine-biomechanics` 2, `jospt-2021-lbp-cpg` 1, `who-2023-clbp` 1, `nice-ng59` 1 (the
  card spans findings 1-4). Cards' design and population text is not carried over; build them from the
  record's `design`, `sample` and `population`. Only `hayden-2021-cochrane` and `owen-2020-bjsm-nma`
  have a source-reported `certainty`; every other card certainty was Spinal Tap's own and is now the
  finding's `grade`. The card's coloured certainty border needs a new rule based on `grade`.
- **Card and article text that the sources do not support (E3 did not fix these; R1 re-checks them):**
  `deadlift-loads-2022` card says the spine "tolerates" 5-18 kN in trained lifters; the review (written
  for military training) says shear is 2-4 times injury thresholds and calls repetitive deadlifting
  possibly harmful. `kent-2023-restore` -4.7 should be -4.6. `zhong-2017-resorption` CI is printed as
  51-69%, not 51-80%. `nice-ng59` card still has the removed psychological-therapy recommendations and
  "updated 2020". The passive-therapies article says massage had "little effect on function"; Furlan 2015
  found short-term gains against inactive controls. `rubinstein-2011-cochrane-smt` was superseded by a
  January 2026 Cochrane update (CD008112.pub3), not yet read.
- **Not read in E2:** the WHO and JOSPT guideline texts (blocked in E1), so their card findings are
  graded `promising` with no certainty; the Ramirez 2022 (`deadlift-loads-2022`) full text (PMC blocked);
  the 13 web sources, recorded from `sources.yml` as further reading.
- **From E3:** cards now show the record's own finding text, so card wording changed (and the `nice-ng59`,
  `kent-2023-restore` and `zhong-2017-resorption` card errors are gone from the cards). Article prose
  that repeats those errors was not touched. The article sources list still shows "Tier A/B/C", now derived
  from `licence.reuse` (copy/summarise/link), so OpenStax shows Tier B. `LICENSE-content.md` still lists
  OpenStax as CC BY 4.0 (owner to decide, see above).
