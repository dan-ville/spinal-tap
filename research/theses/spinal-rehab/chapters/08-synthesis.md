# Chapter 8. Synthesis: the plan, rule by rule

*First draft, step RS, 2026-12-11. Written from chapters 2 to 7, the evidence audit
([`../audit.md`](../audit.md), including step RB's section 7) and step RF's notes
([`../notes/rf-full-texts.md`](../notes/rf-full-texts.md)), under [`../protocol.md`](../protocol.md)
section 8 and [`../../../METHODS.md`](../../../METHODS.md). Gate `owner`: this chapter is a proposal
until the owner merges it, and the owner's review of it is the human check protocol section 11 asks for
(section 8.9).*

## Abstract

Spinal Tap's return-to-lifting plan (`apps/spinal-tap/src/pages/plan.mdx`, gates in
`apps/spinal-tap/src/data/gates.yml`) has five phases, five standing rules, 14 exit gates and a set of
day-to-day rules (the verdict, the regression ladder, the 40% cut, the hard-set budget, the spike guard,
the RPE caps, the morning rule). This chapter takes each one, reads the grades chapters 2 to 7 gave it,
and marks it **keep** (supported at `promising` or better), **keep as convention** (no evidence either
way; it stays a labelled starting number the lifter's log replaces), **change** (the evidence points
elsewhere), or **remove** (evidence against, or the rule cannot do what it claims). The chapter adds no
new evidence and grades nothing above what the chapters found (METHODS.md rule 5).

Of 52 rules and claims, 10 are **keep**, 27 **keep as convention**, 12 **change** and 3 **remove**;
3 more belong to the strength thesis (table 8.1). The plan's shape survives: exercise at the centre, progress by response rather than by
calendar, heavy pain-guided hinging as a legitimate route, monitoring and gradual return. What the
evidence supports is mostly the direction (exercise helps a little; heavy lifting is not shown to harm
backs; staying active beats rest; the ACWR has no support), not the numbers. Nearly every number is a
convention, which is how the plan already labels most of them.

The changes concentrate in two places. **The McGill endurance ratios** should stop being exit gates:
three of the four ratio gates go and the fourth becomes a non-blocking description, because the
flexor/extensor target fails most healthy trained people, the symmetry and "held" gates ask for more
precision than the tests have, and nothing shows the ratios predict or track recovery (chapter 5). The
battery stays as a baseline and an occasional retest. **The red-flag list** should change: add a history
of cancer, move "symptoms below the knee" to the nerve-root check the plan already has, demote night pain
alone, and say that a clean screen does not rule serious pathology out (chapter 2). Smaller changes: the
verdict's two-point line gets its better reason (it is the research definition of a pain-defined flare,
at the edge of measurement error), sleep is read alongside the verdict rather than set aside, the RPE
caps are justified by rating accuracy rather than back protection, the ACWR rule gets a citation in place
of its `contested` tag, and the articles' "trained tissue adapts" argument is narrowed to bone.

Section 8.9 lists what the owner must decide before this chapter is final.

## 8.1 How the calls were made

Protocol section 8 gives four outcomes:

| Outcome | When | What happens in the plan |
|---|---|---|
| **keep** | The chapters grade the rule's support `promising` or `established`, and no stronger evidence points elsewhere | The rule stays and can cite its record |
| **keep as convention** | No evidence either way (`convention`), or only `speculative` evidence, and nothing contradicts it | The rule stays with its `heuristic` or `proposed` tag, as a starting number the log replaces |
| **change** | Evidence at `promising` or better points to a different rule, number or reason, or the rule's wording overstates its source | The change and its grade |
| **remove** | Evidence against the rule, or the rule asks for a judgement the measurement cannot make | The rule goes |

Two judgements recur and are stated once here:

- **Cost and harm matter for conventions.** Where a convention is cheap and harmless (the daily walk's
  dose, the big 3), it is kept. Where it can block progress on a reading the test cannot make (a 5%
  symmetry gate), it is removed even though no study shows it harmful, because a gate that a measurement
  error can fail does not do the job a gate is for.
- **Safety rules are not held to the same bar.** A red flag with `speculative` accuracy evidence (fever,
  new weakness) stays on the list: missing infection or a progressing nerve deficit costs far more than a
  false alarm, and the plan's red flags only send the lifter to a clinician.

Grades are the chapters'. Where a chapter graded a rule and a claim about it separately, both are given.

## 8.2 The standing rules

| Rule (`plan.mdx`, "The five rules underneath") | What the chapters found | Grade | Call |
|---|---|---|---|
| **Log**: five morning lines (stiffness, below the glute, sleep, stress, bodyweight) | No study of a morning log as a loading guide (7.2). Weekly pain monitoring did not worsen outcomes [@kongsted-2021-weekly-pain-monitoring]. Poor sleep and higher morning pain predict flares over the next days [@costa-2021-flare-risk-factors], so the sleep line is the most informative of the five | convention (monitoring harmless: speculative; sleep as predictor: promising) | **keep as convention** |
| **Verdict**: clean, yellow or bad from the next morning; two points on 0-10 above a 14-day baseline | Untested as a loading guide (7.2). Two points is the research definition of a pain-defined flare and sits at the edge of a 0-10 scale's measurement error against a 14-day baseline [@williams-2025-nrs-measurement-error; @suri-2025-flare-definition-validity]; a two-point rule misses about a third of self-reported flares. Lifting, bending and squatting slightly raise next-day flare odds without predicting function a year later [@suri-2025-activity-flares] | convention (measurement: promising) | **keep as convention; change the stated reason** (section 8.6) |
| **Gates, not dates** | No study compares criteria with time (7.1, chapter 7 claim 1). Natural history fits progressing by response: most acute pain improves within six weeks and recurrence within a year is usual [@wallwork-2024-lbp-clinical-course; @da-silva-2019-lbp-recurrence] | convention | **keep as convention** |
| **Starting numbers**: every number is replaced by the lifter's own records | This is protocol section 8's own rule for conventions | — | **keep** (it is how every `convention` call below is kept) |
| **Red flags end self-direction** | A screen is worth keeping for the flags that shift probability a lot when present; most single flags detect poorly (2.1) | promising | **keep the rule; change the list** (section 8.7) |

## 8.3 The phases

| Rule or content (`plan.mdx`) | What the chapters found | Grade | Call |
|---|---|---|---|
| Exercise as the core of every phase | Exercise probably reduces chronic LBP pain more than no exercise, by about the MID, less for function, shrinking by a year; no mode clearly wins [@hayden-2021-cochrane; @owen-2020-bjsm-nma] (4.1) | established (direction) | **keep** |
| The RDL as the hinge driver, double progression 3×8 to 3×12 | Pain-guided heavy deadlifting matched low-load motor control to 24 months in one small trial [@michaelson-2016-hll-24-month]; posterior-chain training at least as good as general exercise; no trial of the RDL or this progression (4.2) | convention, within a promising range | **keep as convention** |
| Two lifting days, main lifts at RPE ≤ 7, squat at 65-75% | No trial sets frequency or effort for LBP; the deadlift trial used 12 sessions in 8 weeks at about 70-85% 1RM (4.2) | convention | **keep as convention** |
| McGill big 3 daily | No trial shows daily endurance holds add to a loaded programme; motor control is no better than other exercise (4.2) | convention | **keep as convention** (cheap; kept because tolerated, not because it beats loading) |
| Daily walk, 20-30 minutes | Walking with education delayed recurrence (WalkBack); exercise with education probably prevents the next episode [@steffens-2016-lbp-prevention] (4.1) | promising (walking as prevention); dose convention | **keep** (the dose stays `proposed`) |
| Loaded carries and anti-rotation twice a week | Not graded by any chapter; no study found | convention | **keep as convention** |
| Phase 2: deadlift back to the floor by block heights, a step per two clean weeks | Untested (7.5) | convention | **keep as convention** |
| Phase 2: double progression or APRE; deload every 4-6 weeks | Training dose in healthy lifters is the strength thesis's (protocol section 2); this round did not grade it | — | **outside this round** |
| Strength gates read from an estimated 1RM, never a tested max | Untested; consistent with the caps keeping ratings in their accurate range (7.4) | convention | **keep as convention** |
| Phase 3: block periodization | Strength thesis's | — | **outside this round** |
| Phase 3: strongman implements enter through easier versions | Higher injury rate per hour for strongman events in one survey; the Atlas stone forces lumbar flexion in one model (6.5) | convention (consistent with speculative evidence) | **keep as convention** |
| Phase 3: DOTS ~450 as a distant marker | Not a rehabilitation claim; outside the round | — | **outside this round** |
| The route back to competition as a whole | Strength sports injure backs often but mostly mildly and at 1-6 injuries per 1000 h; previous injury is the most consistent predictor of a new one [@naderi-2026-weight-trainers-cohort; @wilson-2020-back-pain-sports]; no training cause is established, though Naderi's training frequency and hours predicted injury before backward selection (7.3, correcting chapter 6 claim 25) | promising (not contradicted) | **keep** |
| Phase durations shown as "typically" (2 weeks, 4-8 weeks, 8-16 weeks, 6-12 months) | Descriptions, not gates. Elite athletes with a disc herniation return in about 4-6 months [@sedrak-2021]; no lifter data | convention | **keep as convention** |
| The plan works without imaging or a diagnosis | Routine imaging without red flags may not improve pain or function; degenerative findings are common without pain [@brinjikji-2015-degeneration; @karel-2015-routine-imaging] (2.4) | promising (imaging), established (prevalence) | **keep** |

## 8.4 The exit gates

All 14 gates in `gates.yml`. None has been validated; the question for each is whether it can stay as a
labelled starting gate or should go.

| Gate (`gates.yml` id) | What the chapters found | Grade | Call |
|---|---|---|---|
| `p0-checkins-14`: 14 consecutive check-ins | A baseline for the verdict's 14-day average; untested | convention | **keep as convention** |
| `p1-ratio-flex-ext`: flexor/extensor below 1.0 | The target is McGill's textbook guidance on one student sample [@brumitt-2013-core-stabilization; @mcgill-1999-endurance-norms]; most later healthy and trained samples, 70 recreational lifters included, sit at 1.2-1.5, so most healthy lifters fail it [@oliveira-2018-lumbopelvic-reference-values]; the one prospective ratio cohort found a larger flexor share protective, the opposite direction [@zadeh-2026-swimmers-screening]; the ratio's MDC is about 0.3 (5.2, 5.3) | convention (norms: promising; prediction: speculative) | **remove as a gate** |
| `p1-ratio-bridge-ext`: side bridge/extensor about 0.75 | The source rule is an upper limit (< 0.75), not a target; no evidence it predicts or tracks anything (5.2) | convention | **change**: no longer a gate; if shown, as a description read "below 0.75" with a change counted only beyond about 0.3 |
| `p1-bridge-symmetry`: left and right within 5% | No evidence asymmetry matters; a side bridge change must exceed about 15 s to exceed error, three to five times the gate (5.1) | convention, below measurement error | **remove** |
| `p1-clean-weeks-4`: four weeks without a bad verdict | Untested (7.7) | convention | **keep as convention** |
| `p1-rdl-1x-bw-8`: pain-free RDL at 1.0× bodyweight for 8 | No validation of any strength gate (7.6); pain-free and pain-allowed exercise give similar outcomes [@tran-2025-painful-exercise-update], so "pain-free" is a stricter line than the evidence needs (3.3) | convention | **keep as convention** (section 8.9 asks whether "pain-free" should read "pain that settles by the next morning") |
| `p1-suitcase-carry`: 0.5× bodyweight per hand for 30 m | Nothing found | convention | **keep as convention** |
| `p2-deadlift-1-5x-bw-5`: 1.5× bodyweight for 5 at RPE ≤ 8, no yellow verdict | Nothing found; spine return-to-play guidance asks for "full strength" without a number (7.1, 7.6) | convention | **keep as convention** |
| `p2-squat-1-5x-bw-5`: 1.5× bodyweight for 5 | As above | convention | **keep as convention** |
| `p2-clean-weeks-8`: eight clean weeks | Untested | convention | **keep as convention** |
| `p2-ratios-held`: ratios held at the monthly retest | Ratio changes under about 0.3 cannot be detected; endurance change does not track recovery [@pairot-de-fontenay-2023-endurance-responsiveness] (5.3) | convention, below measurement error | **remove** |
| `p3-first-competition` | Not a clinical criterion; untested | convention | **keep as convention** |
| `p3-clean-blocks-3`: three injury-free blocks | Untested | convention | **keep as convention** |
| `p4-monthly-screen`: red-flag screen and McGill retest monthly | Red-flag part: a cheap safety habit, frequency untested. McGill part: the same measurement error; no evidence monitoring the ratios changes outcomes (5.4) | convention | **change**: keep the monthly red-flag screen; make the McGill retest occasional (for example each phase change), standardised, and read against the MDCs |

With the ratio gates gone, Phase 1 exits on clean weeks, the RDL and the carry; Phase 2 on the two
strength gates and clean weeks. That is what chapter 5's practical implications proposed and what
chapter 7 searched with in mind; neither set of gates is validated, but the remaining ones measure
tolerance and capacity the lifter needs, with less measurement error than a ratio of two holds.

## 8.5 The McGill battery and ratios

| Rule | What the chapters found | Grade | Call |
|---|---|---|---|
| The battery at Phase 0 as a baseline | The holds rank people reliably (good ICCs); cheap; they describe capacity [@martinez-romero-2020-extension-reliability-meta] (5.1) | promising (as measurement) | **keep** |
| The three ratios as a picture of trunk "balance" (`plan.mdx` Phase 0; articles) | Targets from one student sample via a textbook; trained people mostly sit elsewhere; prediction of LBP by extensor endurance is contested and the ratios are untested (5.2, 5.3) | convention (norms promising, prediction contested or untested) | **change**: describe the ratios as McGill's guidance, not as a standard a healthy back meets |
| Reading a retest | MDC about 15 s for a side bridge, 20-26 s for the flexor and extensor holds, more with pain; Sørensen critical difference 54-57% [@keller-2001-sorensen-critical-difference] (5.1). Koo's ICC bands wait on an unread erratum (audit section 3) | promising | **change**: the tracker and articles state the MDCs and count only changes beyond them |

## 8.6 Day-to-day rules

| Rule (`plan.mdx`; `self-coaching/daily-decision-tree`) | What the chapters found | Grade | Call |
|---|---|---|---|
| The verdict's two-point line, tagged `heuristic` | As in 8.2. The tag stays; the reason given changes from "a heuristic that has served" to: it is the research definition of a pain-defined flare and at the edge of a 0-10 scale's measurement error, so a single two-point morning is a weak signal and two are a stronger one | convention (measurement: promising) | **change** (reason only) |
| "Morning stiffness is most legible" | A mechanism inference from diurnal disc change; morning stiffness goes with multilevel disc narrowing in older adults only [@feller-2024-morning-stiffness] | convention | **keep as convention** |
| "Sleep and stress do not change the verdict" | Poor sleep and higher morning pain predict flares over the next 1-3 days [@costa-2021-flare-risk-factors]; a bad morning after a bad night is partly a forecast | convention (the evidence suggests otherwise: promising) | **change**: the verdict still reads the morning, but sleep is read alongside it; section 8.9 asks whether a bad night should soften a regression or only be logged |
| Bad verdict regresses the most recently changed movement: range, then moment arm, then load | Untested in people with LBP; moment arm (keep the load close) has the best direct and modelled support [@wilke-1999-intradiscal-pressure] (6.1, 6.6); range has a tissue mechanism only | convention (moment-arm lever: promising) | **keep as convention** |
| "Never the movement itself" | Staying active slightly beats bed rest in acute LBP [@dahm-2010-bed-rest-cochrane]; pain-guided activity did no harm in tendinopathy (speculative); untested in LBP (7.5) | convention (consistent with established, small) | **keep as convention** |
| Second bad morning in a week cuts the week's axial hard sets by 40%, weight kept | Strength is maintained on much less volume if load is kept [@spiering-2021-maintenance]; no evidence the cut settles symptoms. Acting on two bad mornings is on firmer ground than acting on one (7.2) | convention (maintenance: promising) | **keep as convention** |
| Weekly axial hard-set budget; trailing-30-day spike guard | No replacement for the ACWR tested; higher volume and load increases raising LBP risk is speculative [@wilson-2020-back-pain-sports] (7.3) | convention | **keep as convention** |
| The ACWR is not used, tagged `contested` | The ACWR has no evidence for load management [@impellizzeri-2020-acwr; @impellizzeri-2021-chronic-workload]; whether it is associated with injury is contested (7.3) | established (that it is unsupported) | **keep the rule; change the tag** to a citation; `contested` describes the association, not the decision |
| RPE 7 in Phase 1, RPE ≤ 8 in gates, tagged with `helms-rpe-rir` | No effort-cap trial; higher intensity is not worse in chronic LBP (speculative) [@ram-2023-exercise-intensity-meta]; lifters underpredict RIR by about one rep regardless of training status [@halperin-2022-rir-accuracy]; Helms compares RPE with velocity, not RIR accuracy (7.4) | convention | **keep as convention; change the reason**: the caps keep ratings in the range where they are accurate, not proven to protect the back; the `helms-rpe-rir` tag should not stand as support |
| Big 3 "at least an hour after waking" (`heuristic`) | The diurnal mechanism is promising; the one trial (Snook 1998, 60 of 85 completers) restricted morning flexion, not near-neutral holds [@snook-1998-morning-flexion-rct] (6.4) | convention | **keep as convention** (harmless; if any rule moves away from early morning it should be loaded flexion) |

## 8.7 The red-flag list

The plan's list (glossary `red-flags`, `pathology/red-flags`) against chapter 2.

| Flag | What chapter 2 found | Grade | Call |
|---|---|---|---|
| Saddle anaesthesia | Specific, insensitive for CES | promising | **keep** |
| Bladder or bowel change | As above | promising | **keep** |
| Numbness or weakness | Weakness is in the 2026 CES score; no accuracy study of numbness alone; weakness from a herniation usually recovers | speculative | **keep, reworded**: new or progressing weakness (safety rule, section 8.1) |
| Symptoms below the knee | A nerve-root marker, not a sign of serious pathology [@konstantinou-2012-self-report-sciatica] | convention (as a red flag) | **remove from the red flags**: it belongs with the daily "below the glute" check, which already tracks the nerve-root path |
| Night pain | Alone, mostly a false alarm [@premkumar-2018-red-flags] | promising (against it as a lone flag) | **change**: not a same-day trigger alone; listed with the flags it strengthens (cancer history, weight loss, fever) |
| Fever | No pooled accuracy; present in about half of spinal infections | speculative | **keep** (safety rule) |
| Unexplained weight loss | Informative mainly with a history of cancer | promising | **keep, paired with cancer history** |
| Trauma | Informative for fracture | promising | **keep** |
| *Add:* history of cancer | The most useful single malignancy flag [@notarangelo-2025-malignancy-red-flags; @verhagen-2017-malignancy-red-flags] | promising | **add** |
| *Add:* age over 70 or long-term corticosteroids, for fracture | Informative for fracture (corticosteroids imprecise) [@han-2023-red-flags-fracture] | promising | **add** (mostly irrelevant to the owner now; costs nothing) |
| *Add:* IV drug use, immunosuppression | Commonest risk factors in spinal infection; no accuracy estimate | speculative | **add as context for fever** (safety rule) |
| The screen's wording | CES flags are specific but not sensitive; their absence does not rule CES out [@dionne-2019-ces-red-flags] (Dionne's two corrigenda are unread, audit section 3) | promising | **change**: say that a clean screen does not rule serious pathology out |

## 8.8 Claims behind the plan, from the articles

These are not plan rules, but the plan's case for heavy lifting leans on them. RC lists the article text.

| Claim | What the chapters found | Grade | Call |
|---|---|---|---|
| "Trained tissue adapts" / "the gap is adaptation" (deadlift-loads, flexion-compression and disc articles) | Lifters have denser lumbar vertebrae and adults who start lifting may gain a little bone (about 1%) [@karlsson-1993-weightlifters-bmd; @martyn-st-james-2006-rt-bmd] (audit section 7); no evidence that resistance training adapts the disc or the endplate (6.3); a small 5-year MRI cohort of young weightlifters found disc degeneration in all of them, without controls [@yoshimizu-2022-young-weightlifters-mri] | bone: promising; disc and endplate: speculative | **change**: narrow to bone, worded "may"; the disc and endplate parts go or are labelled a hypothesis |
| The better reason heavy lifting is reasonable | Lifters' back injuries are common but mostly minor and infrequent per hour; recreational weight lifting was not associated with disc herniation [@mundt-1993-sports-weightlifting-herniation]; one trial of pain-guided heavy deadlifting matched motor control (6.5, 4.2) | promising | **keep** (as the replacement argument) |
| Keep the bar close | Direct and modelled studies agree (6.1) | promising | **keep** |
| Spinal loads in numbers (about 17 kN for a deadlift) | Model outputs that move by a third with one assumption; whether flexion raises them is contested (6.1) | promising (that they are model-dependent) | **change**: present as model outputs with their range |
| Loaded flexion (Jefferson curls, stones) as a dose | The flexion-herniation mechanism holds in tissue; untested in lifters (6.2) | speculative (transfer) | **keep as convention** |
| Pain education and CFT in the articles | Pain education with exercise probably helps function and fear short term [@ho-2022-psychological-interventions-nma]; CFT probably beats usual care, may beat active care a little (certainty moderate only in its developers' review) [@thiveos-2024-cft-meta; @marelli-2025-cft-meta] (3.1, 3.2) | established / promising | **keep, with RC's wording fixes** |
| Passive therapies | May give short relief and need not be avoided; manipulation's evidence is weaker than Spinal Tap says [@de-zoete-2026-cochrane-smt] (4.4) | promising to speculative | **change** (RC) |

## 8.9 For the owner: decisions before this chapter is final

1. **Who checks the synthesis (protocol section 11).** RAISE says an LLM should not synthesise across
   studies without human oversight [@thomas-2026-raise]. This chapter was drafted by an AI session. If
   the owner reads and merges it, chapter 1 section 1.8 should say the owner checked chapter 8; if the
   owner merges it without checking, section 1.8 should record that departure. RC updates section 1.8
   either way once the owner says which.
2. **The ratio gates.** This chapter removes three and turns one into a description. The alternative
   chapter 5 offered is to keep all four as conventions that never block progression. Removing them
   is the recommendation; the owner may prefer the other.
3. **"Pain-free" in `p1-rdl-1x-bw-8`.** The evidence allows pain that settles by the next morning
   (3.3); "pain-free" is stricter. Keeping it is safe; changing it would match the verdict rule.
4. **Sleep and the verdict.** Whether a bad night should soften a regression the next morning, or only
   be logged next to it. The evidence (promising) says a bad morning after a bad night is partly a
   forecast; it does not say what to do about it.
5. **Two method questions left by chapter 1 (section 1.6):** Wallwork's prognostic GRADE start (chapter 2
   claim 9, `established` or `promising`) and a rule for developer-authored reviews. Neither changes a
   call in this chapter: the "gates, not dates" call is `convention` either way, and CFT is not a plan
   rule.
6. **Closed full texts.** The round's most cited abstract-only sources (Hayden 2021, de Zoete 2026,
   Koo 2016, Steffens 2016, WalkBack) and the unread notices (Koo's erratum, RESTORE's two, Dionne's two)
   are listed in the research queue's notes. No call here rests on a number from them alone, but the
   calls citing them should not be called verified until they are read.

## 8.10 What this means for the owner's program

For the rebuild (step P1, with the owner, not this round):

- Keep the structure: daily log, next-morning verdict, regression rather than stopping, phases left
  through gates.
- Drop the ratio gates; test the battery once as a baseline and again at phase changes, and believe only
  changes beyond the MDCs.
- Exit Phase 1 on clean weeks, the RDL and the carry; Phase 2 on the strength gates and clean weeks.
- Treat every number (RPE caps, budget, spike guard, 40% cut, clean-week counts, bodyweight multiples) as
  a starting number and let the log replace it. None is tested; none is contradicted.
- Previous injury is the most consistent predictor of a new one, which describes the owner; that argues
  for the monitoring and gradual return the plan already has, not for any particular number.

## 8.11 Limitations

This chapter inherits every limitation in chapter 1 section 1.10: AI-written chapters with AI
verification, screening that was fast in chapters 2 and 3, and a round where 172 of 242 records in
chapters 2-7 were read in abstract only. It adds one: deciding between keep as convention and remove
for an untested rule is a judgement about cost and purpose, not evidence, and section 8.1 states the
rule used so the owner can disagree with it case by case.

## Table 8.1 Calls

One row per line in the tables of sections 8.2 to 8.8. The verdict appears twice: as a rule (8.2, kept
as convention) and for the reason given for its two-point line (8.6, changed). The red-flag list counts as
one change; its flag-by-flag calls are in 8.7.

| Call | Count | Rules |
|---|---:|---|
| keep | 10 | starting-numbers rule, red flags end self-direction, exercise core, daily walk, route to competition, no routine imaging, battery as baseline, keep the bar close, "injuries are mostly minor" as the case for heavy lifting, pain education and CFT (with RC's wording) |
| keep as convention | 27 | log, verdict, gates not dates, RDL rule, frequency and RPE 7, big 3, carries, block steps, e1RM gates, strongman order, phase durations; 9 gates (`p0-checkins-14`, `p1-clean-weeks-4`, `p1-rdl-1x-bw-8`, `p1-suitcase-carry`, `p2-deadlift-1-5x-bw-5`, `p2-squat-1-5x-bw-5`, `p2-clean-weeks-8`, `p3-first-competition`, `p3-clean-blocks-3`); morning stiffness, regression order, never the movement, 40% cut, budget and spike guard, big 3 timing, loaded flexion as a dose |
| change | 12 | `p1-ratio-bridge-ext` (to a description), `p4-monthly-screen` (McGill part), ratios as "balance", reading a retest (MDCs), two-point reason, sleep, ACWR tag, RPE reason, red-flag list, "trained tissue adapts", spinal loads as model outputs, passive therapies |
| remove | 3 | `p1-ratio-flex-ext`, `p1-bridge-symmetry`, `p2-ratios-held` |
| outside this round | 3 | deloads and progression method, block periodization, DOTS marker |
