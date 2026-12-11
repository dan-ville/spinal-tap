# Chapter 3 research notes: pain, beliefs and education (Q5-Q7)

Researcher notes behind `chapters/03-pain-and-education.md` (to be written in step R3W). Step R3S of the
research queue, run 2026-12-10 by the scheduled research session, following
[`../protocol.md`](../protocol.md) sections 4-6 and [`../../../METHODS.md`](../../../METHODS.md) steps
2-4. The model is the scheduled session's runtime-selected model; it is not named in the repository.

**How to read the tags.** Each finding carries `[@id]`, its grade, and the read level of the number:
**FT** = full text read, **ABS** = abstract only, **SEC** = quoted from another paper. Grades are record
grades (one source each); the chapter grade, set in R3W after verification, may differ where several
records agree or conflict. Nothing here has been verified yet: step R3V checks the load-bearing claims.

**Thresholds used** (protocol section 3): pain MID 15 points on 0-100 (1.5 on 0-10), function MID 10
points on 0-100. Several reviews here use their own threshold instead (Ho 2022: SMD 0.5); where they
do, the note says so.

**Full texts read (3):** Ho 2022 (BMJ, PMC), Thiveos 2024 (Phys Ther, PMC) and Smith 2017 (BJSM, PMC).
Everything else is abstract-only; see "For the owner" for copies that would raise grades.

---

## Search log (METHODS step 2)

All searches run 2026-12-10. "Screened" means titles (and abstracts where the title was relevant)
checked against protocol section 4. PubMed results sorted by relevance; Europe PMC by citations.

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 1 | PubMed | `LBP AND ("pain neuroscience education"[tiab] OR "pain education"[tiab] OR "explain pain"[tiab] OR "explaining pain"[tiab] OR "pain biology education"[tiab])` | `(systematic[sb] OR "meta-analysis"[pt]) AND 2015:2026[dp]` | 15 | 15 |
| 2 | PubMed | `LBP AND ("pain neuroscience education"[tiab] OR "pain science education"[tiab] OR "pain education"[tiab] OR "explain pain"[tiab] OR "therapeutic neuroscience education"[tiab])` | `("meta-analysis"[pt] OR "systematic review"[tiab] OR "randomized controlled trial"[pt]) AND 2015:2026[dp]` | 84 | 40 |
| 3 | PubMed | `LBP AND "cognitive functional therapy"[tiab]` | none | 88 | 40 |
| 4 | PubMed | `LBP AND ("graded exposure"[tiab] OR "graded activity"[tiab] OR "exposure in vivo"[tiab])` | `(systematic[sb] OR "meta-analysis"[pt] OR "randomized controlled trial"[pt]) AND 2015:2026[dp]` | 26 | 26 |
| 5 | PubMed | `LBP AND ("pain-contingent"[tiab] OR "time-contingent"[tiab] OR "symptom-contingent"[tiab] OR quota[tiab] OR operant[tiab])` | none | 103 | 30 (mostly off-topic; replaced by row 7) |
| 6 | PubMed | `("painful exercise"[tiab] OR "painful exercises"[tiab] OR "exercising into pain"[tiab] OR "pain monitoring"[tiab] OR "pain-monitoring"[tiab] OR "pain-free exercise"[tiab] OR "allowing pain"[tiab]) AND (musculoskeletal[tiab] OR LBP)` | none | 25 | 25 |
| 7 | PubMed | `("time-contingent"[tiab] OR "pain-contingent"[tiab] OR "symptom-contingent"[tiab] OR "quota-based"[tiab]) AND (exercise[tiab] OR activity[tiab])` | `randomized controlled trial[pt] OR "meta-analysis"[pt] OR systematic[sb]` | 20 | 20 |
| 8 | PubMed | `("psychological"[ti] OR "psychologically informed"[ti] OR "biopsychosocial"[ti]) AND "back pain"[ti] AND ("network meta-analysis"[tiab] OR Cochrane[ta])` | 2018:2026 | 5 | 5 |
| 9 | Europe PMC | `(TITLE_ABS:"low back pain" OR TITLE_ABS:"back pain") AND (TITLE:"pain neuroscience education" OR TITLE:"pain education" OR TITLE:"pain science education" OR TITLE:"cognitive functional therapy" OR TITLE:"graded activity" OR TITLE:"graded exposure") AND (TITLE_ABS:"meta-analysis" OR TITLE_ABS:"systematic review") AND PUB_YEAR:[2015 TO 2026]` | — | 17 | 17 |
| 10 | Europe PMC | `(TITLE_ABS:"pain-contingent" OR TITLE_ABS:"time-contingent" OR TITLE_ABS:"painful exercise" OR TITLE_ABS:"pain monitoring model" OR TITLE_ABS:"exercise-induced pain") AND (TITLE_ABS:"musculoskeletal" OR TITLE_ABS:"back pain" OR TITLE_ABS:"tendinopathy") AND PUB_YEAR:[2010 TO 2026]` | — | 24 | 24 |
| 11 | Europe PMC (preprints) | `SRC:PPR AND TITLE_ABS:"low back pain" AND (TITLE_ABS:"pain education" OR TITLE_ABS:"pain neuroscience" OR TITLE_ABS:"cognitive functional" OR TITLE_ABS:"graded" OR TITLE_ABS:"painful exercise" OR TITLE_ABS:"contingent")` | — | 24 | 24 (none eligible: protocols, feasibility trials, preprints of published papers) |
| 12 | PubMed (known items) | Leeuw 2008 (exposure vs graded activity); Macedo 2010 and 2012 (graded activity); Hayden in Cochrane 2019-2026; Silbernagel pain-monitoring model; newest PNE meta-analyses (2025-2026) | — | 6 lookups | — |

`LBP` = `("low back pain"[MeSH] OR "low back pain"[tiab] OR "lumbar"[tiab] OR "sciatica"[MeSH] OR "radiculopathy"[tiab])`,
as the protocol defines it. **OpenAlex** was used for open-access status only; forward citations of
[@kent-2023-restore] (protocol section 5) and of the key reviews are left for R3V's search for newer
or contradicting work.

**Departures from the planned queries (protocol section 5):** the protocol's chapter 3 string was split
into separate PNE, CFT, graded-activity and contingency searches (rows 1-7) because one combined string
returns mostly off-topic records. Row 5's `operant` and `quota` terms pulled in animal and survey
papers, so row 7 narrowed it. Two pre-2015 sources are included because no newer source answers the
same comparison: Macedo 2010 (the pooled comparison of graded activity with other exercise) and Leeuw
2008 (the main trial of graded exposure against graded activity); Silbernagel 2007 is included as the
origin of the pain-monitoring model the plan's verdict resembles.

### Step RB additions (2026-12-11)

| # | Database | Query as run | Limits | Hits | Screened |
|---|---|---|---|---|---|
| 
| RB-W | Repositories (known item) | Wood 2019 (`wood-2019-pne-meta`): the Nottingham accepted manuscript and the Keele submitted manuscript listed by OpenAlex | 2026-12-11 | 2 | both returned 403 |

**Result for chapter 3:** none kept. One SportRxiv preprint (`10.51224/srxiv.669`) is a qualitative interview
study of 11 people after a short multidisciplinary programme with spinal-physiology education; protocol
section 4 excludes qualitative designs for Q5-Q7. Wood 2019 stays unchecked (both copies blocked here).

### PRISMA-style count

| Stage | n |
|---|---|
| Records identified (rows 1-11, with overlap) | 431 |
| Titles screened (top of each list) | 266 |
| Abstracts read | 29 |
| Excluded after abstract | 5 (below) |
| Full texts read | 3 |
| Included | 27 (24 new records, 3 existing) |

**Excluded after abstract:** the two 2025 Cochrane graded-activity entries (CD015507, CD015509) are
protocols with no results yet; Rizzo 2025 (Cochrane overview of non-drug treatments) belongs to
chapter 4 (passed on in the queue notes); Núñez-Cortés 2024 (which PNE concepts moderate the effect;
11 trials of chronic spinal pain) is a moderator analysis that answers no protocol question, left for
R3V to reconsider; Lepri 2023 (PNE in chronic pain with central sensitisation across conditions; narrative, no pooling, eligibility of its LBP trials unclear).
**Main title-level exclusions:** post-surgical PNE (Huysmans 2023, Tegner 2024), pregnancy-related
pain, fibromyalgia and whiplash, feasibility and qualitative studies, protocols, commentaries on CFT
trials, bibliometric analyses, and non-LBP pacing studies.

---

## Q5. Does pain neuroscience education reduce pain, disability or fear of movement in chronic LBP?

**Answer in brief:** Added to exercise or physiotherapy, PNE improves function and pain at the end of
treatment, and the direction is consistent across reviews; how large the gain is remains uncertain,
and it fades by 6-12 months. On its own, PNE changes pain little. Its clearest effect is on fear of
movement, and that is short-term too. The review literature is large, overlapping and of low quality,
so the chapter should lean on the one network meta-analysis read in full (Ho 2022) and treat the many
small pairwise meta-analyses as consistent in direction but unreliable in size.

- **Added to exercise (the best estimate).** Ho 2022 (97 RCTs, 13,136 people; reference comparator
  physiotherapy care, mainly structured exercise): pain education with physiotherapy care vs
  physiotherapy care alone, end of treatment, function SMD 0.62 (95% CI 0.08 to 1.17; about 12 points
  on 0-100) and pain 0.91 (0.37 to 1.45), both moderate certainty; pain at 2-6 months 1.04 (0.19 to
  1.88), moderate [@ho-2022-psychological-interventions-nma] (established for direction, FT). The
  function CI runs from trivial to large, so the protocol's 10-point MID is not clearly met.
- **Fading.** At 6-12 months the function effect is no longer clear (0.67, -0.03 to 1.37, low) and the
  pain effect falls below the review's own 0.5 threshold (0.41); no trial followed past a year
  [@ho-2022-psychological-interventions-nma] (promising, FT). Wood 2019 also found no long-term benefit
  [@wood-2019-pne-meta] (promising, ABS).
- **Pairwise reviews, same direction:** PNE plus exercise vs exercise, pain MD -1.14 on 0-10, disability
  SMD -0.80 (17 trials, short term only) [@ma-2024-pne-meta]; umbrella pooling of six reviews, pain MD
  -1.11 (-1.57 to -0.66), disability SMD -0.42 (-1.09 to 0.24) [@cancela-2025-pne-umbrella]; PNE vs
  physiotherapy or nothing, SMDs -0.6 to -1.1 for pain, disability and kinesiophobia to 3 months
  [@medina-viedma-2025-pne-meta]; PNE plus physiotherapy short-term disability, authors moderate
  [@wood-2019-pne-meta] (all promising, ABS). Pain differences of about 1.1 on 0-10 are under the
  15-point MID.
- **PNE alone:** pain WMD -1.03 (-1.52 to -0.55) vs no intervention or usual care, authors moderate,
  about 10 points on 0-100 [@tegner-2018-pne-meta]; 0.73 (-0.14 to 1.61), low, against no PNE
  [@wood-2019-pne-meta] (promising, ABS).
- **Fear of movement:** pain education alone (SMD 1.34) or with physiotherapy (0.92, 0.50 to 1.34)
  reduces fear avoidance at 2-6 months, moderate; not clear at 6-12 months
  [@ho-2022-psychological-interventions-nma] (established short term, FT). Tegner found no clear change
  in the Tampa Scale (WMD -5.73, -13.60 to 2.14) [@tegner-2018-pne-meta] (speculative, ABS). A small
  trial in fearful patients: graded exposure reduced catastrophising and perceived harmfulness more than
  graded activity [@leeuw-2008-exposure-vs-graded-activity] (promising, ABS).
- **Against another education:** PNE was no better than spinal physiology and ergonomics education
  inside a one-week programme (disability difference -1.7, -4.0 to 0.5) [@adenis-2024-pne-vs-ergonomics]
  (promising, ABS). The trial that found PNE with cognition-targeted motor control beat general
  physiotherapy changed education and exercise together, so PNE's own share is unknown
  [@malfliet-2018-pne-motor-control] (promising, ABS).
- **Quality of the literature:** an overview of 8 PNE meta-analyses (28 trials) rated every one
  critically low on AMSTAR 2, with 40% overlap among the LBP reviews and conflicting results
  [@martinez-calderon-2023-pne-overview] (promising, ABS). [@louw-2016-pne] (13 RCTs, narrative,
  speculative after G1) is the review Spinal Tap cites; the pooled reviews above now replace it as the
  basis for any effect size.
- **Framework:** [@moseley-butler-explain-pain] (convention for the protective-output model; promising
  for its effect summary, written by the approach's developers) is unchanged.

**Lifters:** no trial was in lifters or athletes. The populations are community adults with chronic,
often disabling LBP (mean ages 40-48). Indirectness applies to every estimate.

## Q6. Does cognitive functional therapy, or a comparable combined approach, beat usual care, and for how long?

**Answer in brief:** CFT probably reduces disability and pain more than usual care and more than other
physiotherapy treatments at 6 to 12 months (moderate certainty), with the RESTORE effect still visible
at 3 years. The size is around the protocol's MIDs: about 10 points of disability on 0-100 against
mixed comparators, about 5 to 9 against active treatments, smaller in the long term. Single-trial
results range from no clinically important difference (Castro 2022) to large (de Lira 2025). Combined
biopsychosocial programmes in general help by a small to moderate amount. Graded activity (operant,
time-contingent exercise) beats minimal care slightly but no other exercise.

- **CFT, pooled.** Thiveos 2024 (7 trials, 1,011 people; 0-100 scales): vs usual care or another
  treatment at 6-12 months, disability MD 10.6 (6.6 to 14.6) and pain 13.7 (9.3 to 18.2), moderate;
  vs active treatments only, disability 9.5, 9.1 and 5.3 at short, medium and long term, moderate; long
  term overall disability 8.8 (1.8 to 15.9) and pain 7.8 (-0.2 to 15.8), low; pain self-efficacy +12,
  high [@thiveos-2024-cft-meta] (established for direction, FT). Three of its five authors developed
  CFT or ran RESTORE.
- **The earlier review disagreed in certainty, not direction:** before RESTORE, 2 trials vs manual
  therapy plus core exercise gave very low certainty (pain MD -1.02/10, CI -14.75 to 12.70); all
  trials judged high risk of bias [@devonshire-2023-cft-meta] (speculative, ABS). The two reviews
  judged the same trials' risk of bias differently; R3V should note which domains.
- **Network meta-analysis:** CFT ranked first among tailored exercise approaches vs usual care
  (disability SMD -0.89, -1.11 to -0.66; pain -0.71), CINeMA moderate, with high risk of bias across
  trials [@niederer-2026-tailored-exercise-nma] (established vs usual care, ABS; authors' rating).
- **Single trials:** RESTORE, RMDQ -4.6 (-5.9 to -3.4) vs usual care at 13 weeks [@kent-2023-restore]
  and -3.5 (-4.9 to -2.0) at 3 years, with 63% followed up [@hancock-2025-restore-3yr]; vs group
  exercise and education, ODI 8.65 (3.66 to 13.64) at 6 months, pain not different
  [@okeeffe-2020-cft-vs-group]; vs sham, pain -1.8 (-2.5 to -1.1) and disability -9.9 at 6 weeks
  [@de-lira-2025-cft-sham]; vs core exercise and manual therapy, ODI -4.75 (-8.38 to -1.11) at 8 weeks
  and not sustained, pain no different [@castro-2022-cft-vs-core] (all promising, ABS).
- **Combined biopsychosocial programmes:** pain SMD -0.60 and disability -0.74 short term, about -0.45
  to -0.49 medium term, authors moderate, but against mixed comparators including waiting lists
  [@segateli-2026-biopsychosocial-meta] (promising, ABS). In Ho 2022, cognitive behavioural therapy
  with physiotherapy care improved function at the end of treatment (SMD 1.01, moderate); behavioural
  therapy with physiotherapy care had the most durable pain effect (SMD 1.01 at 6-12 months, high)
  [@ho-2022-psychological-interventions-nma] (FT).
- **Graded activity and graded exposure:** graded activity vs minimal intervention, pain -6.2 and
  disability -6.5 on 0-100 short term, under the MIDs; no different from other exercise or from graded
  exposure [@macedo-2010-graded-activity-review] (promising, ABS). Graded activity vs control,
  disability SMD -0.3 short and -0.53 long term; vs other exercise no difference
  [@lopez-de-uralde-2016-graded-activity-meta] (promising, ABS); graded exposure may beat graded
  activity on short-term disability and catastrophising (2 trials) (speculative, ABS). Motor control
  exercise and graded activity matched at every point to 12 months
  [@macedo-2012-motor-control-vs-graded-activity] (promising, ABS).

**Cost:** RESTORE's societal cost saving [@kent-2023-restore] is the only cost result; Thiveos found no
other.

**Lifters:** no CFT or graded-activity trial was in lifters (one CFT trial was in rowers and was
excluded from Thiveos's pooling). All CFT results come from supervised, clinician-delivered care with
80-106 hours of therapist training; none tested self-directed use, which is how Spinal Tap applies it.

## Q7. Symptom-contingent vs time-contingent progression; exercising into pain vs pain-free

**Answer in brief:** No trial in LBP compared pain-guided with quota-based progression head to head.
The nearest evidence is indirect: graded activity, which progresses by preset quotas regardless of
pain, does no better than other exercise (most of which lets pain guide the dose). On exercising into
pain, a 2017 meta-analysis of 7 small trials found a small short-term pain benefit for allowing pain and
no difference in function; its 2025 update with 16 trials found no difference either way, at very low
to low certainty. Pain during exercise does not need to be avoided, but no evidence supports a
specific pain threshold. The plan's "pain-free RDL" gate and its verdict rule stay `convention` on this
evidence; whether the next-day response works as a monitoring signal is Q21 (chapter 7).

- **Painful vs non-painful exercise:** short-term pain SMD -0.28 (-0.49 to -0.08) favouring painful
  exercise, low (sensitivity analysis -0.27, moderate); function and disability no different at any
  time; 7 trials, 385 people, only one in LBP [@smith-2017-painful-exercise] (promising, FT). The update
  (16 trials) found no difference in pain, disability, catastrophising or fear avoidance, wide CIs, all
  trials high risk of bias, very low to low certainty [@tran-2025-painful-exercise-update]
  (speculative, ABS).
- **What "allowed" meant:** trials differed on whether pain was allowed or encouraged, whether a
  ceiling on a pain scale applied, and whether pain had to settle immediately, by the next session or
  by the next day [@smith-2017-painful-exercise] (FT). No trial compared those rules with each other.
- **The one LBP trial in Smith 2017** compared high-load lifting (deadlift) with low-load motor control
  (Aasa 2015; Michaelson 2016, 24-month follow-up). It answers chapter 4's Q9 more than Q7 and has no
  record yet (passed to R4S).
- **Pain-monitoring model:** in Achilles tendinopathy, continuing running and jumping under a
  pain-monitoring model gave the same 12-month result as 6 weeks of active rest
  [@silbernagel-2007-pain-monitoring] (speculative, ABS; indirect population). Its pain ceiling and
  next-morning rule are in the full text, not read here; chapter 7 (Q21) needs them.
- **Time-contingent (quota) vs other progression:** graded activity no better than other exercise
  [@macedo-2010-graded-activity-review; @lopez-de-uralde-2016-graded-activity-meta;
  @macedo-2012-motor-control-vs-graded-activity] (promising, ABS). This is not a test of the contingency
  rule itself: the arms differed in more than how progression was set.
- **Not found:** a trial in LBP of pain-contingent against time-contingent progression of the same
  exercise; any validation of a pain-free criterion for a strength gate.

**For the plan:** the verdict rule (clean, yellow, bad from next-morning response) and the "pain-free
RDL at 1.0x bodyweight for 8" gate have no comparative evidence in this chapter's searches. The plan's
own graded-exposure article already says pain during a set that settles by the next day is tolerable;
that matches the direction of Smith 2017 and Tran 2025 (pain allowed does not worsen outcomes), but no
evidence sets the line.

---

## Spinal Tap text checked against these notes (for R3V and the round's change list)

- `rehab/cognitive-functional-therapy`: "the card rates certainty high, and it earns that" and "high
  certainty" (line 27 and key point 2): the record grade is `promising` for a single trial; the pooled
  evidence (Thiveos 2024, Niederer 2026) is moderate, not high. "The difference held at a year" is now
  "held at three years" [@hancock-2025-restore-3yr], with 37% attrition. "Did not test CFT against
  another active treatment" is true of RESTORE but the article could now cite trials that did
  (O'Keeffe 2020, Castro 2022, de Lira 2025), with mixed results.
- `pain-science/pain-vs-damage` (line 39): cites [@louw-2016-pne] for "improvements in pain,
  disability, catastrophising and fear of movement, with the largest changes in beliefs and function
  rather than in pain intensity, and the clearest effects when education was paired with movement".
  The direction holds (Ho 2022, Ma 2024); the effect sizes should cite Ho 2022, and "modestly" is right
  for pain alone. "Largest changes in beliefs" is supported short term only (fear avoidance fades by
  6-12 months).
- `pain-science/graded-exposure`: cites [@kent-2023-restore] for exposure; the direct evidence on graded
  exposure is Leeuw 2008, Macedo 2010 and López-de-Uralde 2016 (graded exposure no better than graded
  activity on disability; possibly better on catastrophising). Its rule "pain during the set that
  settles by the next day ... is tolerable" is `convention`, consistent with Smith 2017 and Tran 2025.
- `pain-science/sensitization`: not checked line by line (mechanism claims; outside Q5-Q7 except where it
  cites Louw and Kent, covered above).

## For R3V (verification)

1. Load-bearing for the plan (Q7): [@smith-2017-painful-exercise] and
   [@tran-2025-painful-exercise-update]; read Tran 2025 in full (UNSW accepted manuscript, hdl
   1959.4/105795, not reached here) and count its LBP trials. Search once more for a head-to-head trial
   of pain-contingent vs time-contingent exercise progression in LBP before calling Q7 `convention`.
2. Load-bearing for articles: the Ho 2022 pain-education estimates (confirm which programmes the "pain
   education" and "behavioural" nodes hold: protocol paper Ho 2020 and supplementary B); the Thiveos
   2024 Table 3 numbers; [@kent-2023-restore] and [@hancock-2025-restore-3yr].
3. Wood 2019's abstract CIs look implausibly narrow (pain 1.08 to 1.56 from 212 people); check the
   Nottingham repository copy before any chapter uses its numbers.
4. Compare Thiveos 2024 and Devonshire 2023 risk-of-bias calls for the same trials (what changed the
   certainty from very low to moderate besides RESTORE).
5. Forward citations (OpenAlex) of [@kent-2023-restore], Ho 2022 and Thiveos 2024 for newer or
   contradicting work; check whether the graded-activity Cochrane reviews (CD015507, CD015509) have
   published results.
6. Re-screen a sample of 20 excluded titles (protocol section 6), including Núñez-Cortés 2024.

## For the owner

- **CFT evidence and its authors:** the most favourable CFT review (Thiveos 2024) is written by CFT's
  developers; the independent earlier review (Devonshire 2023) rated the evidence very low. R3V will
  compare them; the chapter will report both.
- **Self-directed use:** every CFT and PNE trial is clinician-delivered. Spinal Tap applies these ideas
  self-directed; no trial found tests that. The chapter will say so rather than borrow the trial effects.
- **Copies that would raise grades:** Tran 2025 (JOSPT; UNSW repository copy listed), Leeuw 2008 (Pain),
  Macedo 2010 (Phys Ther; Maastricht repository listed), Silbernagel 2007 (AJSM), Hancock 2025 (Lancet
  Rheumatol), Niederer 2026 (JOSPT). Cancela 2025, Medina-Viedma 2025 and Segateli 2026 are CC BY and
  open; a later step can read them.
