# Verification: Chapter 2, triage, natural history and imaging (Q1-Q4)

Step R2V of the research queue, run 2026-12-10 by a scheduled research session that did not write the
notes (METHODS.md step 5; protocol section 7). It checks the load-bearing claims in
[`../notes/triage-and-natural-history.md`](../notes/triage-and-natural-history.md) against their primary
sources, tries to refute them, and searches for newer or contradicting work. Records were fixed where
this pass corrected them; each one's `checked.notes` says what R2V read. The model is the scheduled
session's runtime-selected model; it is not named in the repository.

**What this pass read.**
- **Full text** (the notes had read only Wallwork 2024 and Konstantinou 2018 in full):
  - NCBI PMC HTML pages: Han 2023 Cochrane (PMC10448864), Brinjikji 2015 asymptomatic review (author
    manuscript PMC4464797), Brinjikji 2015 meta-analysis (author manuscript PMC7964277).
  - NCBI E-utilities XML: Wang 2020 (PMC7419225), Notarangelo 2025 (PMC12565147), Shraim 2021
    (PMC8614033).
  - Europe PMC XML: Wallwork 2024 (PMC10805138, Table 3 re-read), Yusuf 2019 (PMC6911279).
- **Abstracts (PubMed):** Premkumar 2018, Dionne 2019, da Silva 2019, Yusuf 2019, the two Dionne
  corrigenda (no abstract), and the new records below.
- **Not reachable:** Dionne 2019 and its two corrigenda (Elsevier), Premkumar 2018 (JBJS), da Silva
  2019 (gold open access, but ScienceDirect and the Macquarie repository returned 403), Jaeschke 1994
  (JAMA, 403).

## Verdict summary

Load-bearing claims are those the notes list for R2V (item 1) plus every number the plan's red-flag
list, the "gates not dates" rule and the four pathology articles rely on.

| # | Claim (short) | Record(s) | Verdict | Grade after check |
|---|---|---|---|---|
| 1 | CES red flags are specific, not sensitive: sensitivity 0.19-0.43, specificity 0.62-0.88 | `dionne-2019-ces-red-flags` | confirmed (abstract); two unread corrigenda | promising |
| 2 | Night pain without fever or infection history is a false positive for infection over 96% of the time; 64% of malignancies had no red flag | `premkumar-2018-red-flags` | confirmed (abstract); design settled | promising |
| 3 | Fracture: trauma, age over 70 and corticosteroids informative in primary care, each from single studies; combinations better | `han-2023-red-flags-fracture` | confirmed (full text), one qualification | promising |
| 4 | Acute LBP: pain 56 → 26 at 6 weeks → 21 at 52; subacute and persistent courses | `wallwork-2024-lbp-clinical-course` | confirmed (full text) | established (acute, subacute); speculative (persistent) |
| 5 | 69% recur within a year of recovery, 40% activity-limiting, median 139 days | `da-silva-2019-lbp-recurrence` | confirmed (abstract) | promising |
| 6 | Malignancy: history of cancer the best single flag; history plus weight loss +LR 10.25 | `notarangelo-2025-malignancy-red-flags`, `verhagen-2017-malignancy-red-flags` | corrected (what the 10.25 means) | promising |
| 7 | Infection: no accuracy estimate possible; pain 72%, fever 55% of cases | `yusuf-2019-infection-red-flags` | confirmed (full text); licence settled | speculative |
| 8 | About 60-75% of herniations regress; 63% (49-77) in Wang 2020 | `wang-2020-regression-meta` and three other meta-analyses | confirmed, with a heterogeneity caveat | promising |
| 9 | Degeneration in pain-free people 37% at 20 to 96% at 80 | `brinjikji-2015-degeneration` | confirmed (full text) | established (direction); regraded from promising |
| 10 | In people 50 or younger, bulge OR 7.54, extrusion 4.38, Modic 1 4.01, degeneration 2.24 with vs without pain | `brinjikji-2015-meta` | confirmed (full text); one omission | promising |
| 11 | Early MRI is associated with 9-14 more days of work disability | `shraim-2021-early-mri-disability` | confirmed (full text) | speculative |
| 12 | Likelihood-ratio thresholds (protocol section 3) | `jaeschke-1994-diagnostic-lr` | confirmed second-hand only | convention |
| 13 | "Symptoms below the knee" as a red flag | none for serious pathology | no evidence found; marks nerve-root pain | convention (as a red flag) |

Other counts spot-checked against the full texts (Han 14 studies and setting split; Wang
1,425/2,219 and I²; Wallwork 47 cohorts and 9,224; Brinjikji 33 studies and 3,110; Brinjikji 3,097
people; Shraim seven studies; Notarangelo 70 studies). No errors found beyond those below.

---

## Claim by claim

### 1. Cauda equina red flags are specific, not sensitive

**Verdict: confirmed from the abstract; not fully checkable.** The PubMed abstract gives pooled
sensitivity 0.19 (95% CI 0.09 to 0.33) to 0.43 (0.30 to 0.56) and specificity 0.62 (0.59 to 0.73) to
0.88 (0.85 to 0.92), 7 studies, 569 people, as recorded. The full text, with the per-sign values and the
authors' GRADE ratings, was not reachable.

**Missed by the search step:** PubMed lists **two corrigenda** to this review (2019, doi
10.1016/j.msksp.2019.07.001; 2021, doi 10.1016/j.msksp.2021.102355). Neither has an abstract and the
publisher pages were blocked, so whether they change a number is unknown. They go on the round's list of
unread corrections for the evidence audit (RA), and the owner may be able to fetch them.

**Refutation attempt and newer work** (OpenAlex forward citations, 60 citing works, 2024-2026 screened):
nothing contradicts the direction. Wood 2024 (530 suspected-CES referrals, 11% confirmed) found only
bilateral leg pain with absent ankle reflexes discriminated, at AUC 0.72 [@wood-2024-ces-presentation]
(speculative). Shaw 2020 (emergency department, 1,000 people) gives saddle anaesthesia +LR 11.0,
acute urinary retention 6.4 and loss of anal tone 6.3 for serious spinal pathology
[@shaw-2020-ed-red-flags] (promising), which agrees: when present, these flags raise the probability a
lot. A 2026 Spine J cohort of 1,188 referrals (13.7% confirmed) concludes CES "is not defined by isolated
red-flag features" (PubMed 42269937, not recorded; it adds no accuracy estimate).

**For the plan:** saddle anaesthesia and new bladder or bowel change stay as reasons to seek same-day
care. Their absence does not rule CES out, which the plan's wording should not imply.

### 2. Night pain and the false-negative rate

**Verdict: confirmed (abstract); design settled.** The abstract says ">96% of the time" for night pain
in people with no recent infection and no fever, chills or sweating, and "64% of patients with spinal
malignancy had no associated red flags". The design question (notes item 5): questionnaires were
completed at the first visit, but the study was a **retrospective review** of records; Notarangelo 2025
also calls it retrospective. The record now says so.

**Refutation attempt:** Tsiang 2019 found night pain had sensitivity 0.54 and specificity 0.50 for
malignancy (quoted in Notarangelo 2025, Table 8), i.e. no information at all, which supports the claim.
Shaw 2020 does not list night pain among its informative flags. **Grade stays promising** (one
retrospective cohort in a spine centre; abstract only).

### 3. Fracture red flags

**Verdict: confirmed from the full text, with one qualification.** Every number in the notes matches
the Cochrane abstract and summary: trauma +LR 1.93 to 12.85; age over 70, 11.19 (5.33 to 23.51);
corticosteroids 3.97 to 48.50; older age with female sex 16.17 (4.47 to 58.43); 14 studies (6 primary,
5 secondary, 3 tertiary care); no meta-analysis. **Qualification:** the lower corticosteroid estimate
(3.97) has a CI from 0.20 to 79.15, so only the higher one is informative; "informative" applies to
corticosteroids less firmly than the notes imply. The discussion prints one CI bound as 11.46, the
abstract 11.48 (immaterial). Only one study was at low risk of bias for the reference standard and for
flow and timing. **Grade stays promising.**

**Newer work:** Rhon 2026 (1.2 million people with LBP in US military care, 55% on active duty, mean
age 35) found vertebral fracture and CES each about 0.02% within 90 days, and any red-flag diagnosis,
spinal or not, 2.9% [@rhon-2026-military-red-flags] (promising). That is the population closest to
young lifters found in this round, and it supports the notes' "serious pathology is rare" with a much
lower rate than the primary care estimate of about 1%.

### 4. Natural history of acute, subacute and persistent LBP

**Verdict: confirmed.** Table 3 of Wallwork 2024 re-read: acute pain 56 (49 to 62) → 26 (21 to 31) at
6 weeks → 22 → 21 (17 to 25) at 52 weeks; disability 43 → 22 → 18 → 17; subacute pain 63 → 29 → 29 →
31, disability 44 → 29 → 25 → 25; persistent pain 56 → 48 → 43 → 40, disability 57 → 58 → 59 → 59.
Moderate certainty for acute and subacute, very low for persistent (3 cohorts for pain, 4 for
disability). These are means since study entry, not since onset.

**Newer work:** a 2026 JAMA review (PubMed 42295944, abstract) says about 72% of people with acute
non-specific LBP recover by 12 months and 42% with chronic LBP do; consistent. Several 2025-2026
trajectory cohorts cite Wallwork; none was found that contradicts it. **Grade: established (acute and
subacute), speculative (persistent), unchanged.**

### 5. Recurrence

**Verdict: confirmed (abstract).** 69% (62 to 74) any recurrence, 40% (33 to 46) activity-limiting, 41%
care-seeking, median 139 days (105 to 173), 250 people with monthly follow-up. The full text is gold
open access but was blocked here. **Grade stays promising** (one cohort; abstract only). No newer
inception cohort of recurrence was found in the forward-citation screen; a 2026 review of predictors of
persistent or recurrent LBP (Eur J Pain, doi 10.1002/ejp.70358) was seen but not read and belongs to
chapter 3 or 7.

### 6. Malignancy red flags

**Verdict: corrected.** The numbers are right, but the notes do not say where the headline combination
figure comes from or what it means. In Notarangelo 2025's full text:
- The 0.1% to 1.6% range spans primary care (Chu, 7,221 people) to one emergency-department cohort
  (Reito, 13 of 790, 1.6%); the upper end is not primary care.
- The +LR 10.25 (95% CI 3.60 to 29.21) for history of cancer with unexplained weight loss is from
  **Premkumar 2018**, and its sensitivity is 0.025 (LR- 0.98): it rules in when present but is almost
  never present.
- History of cancer alone: Premkumar sensitivity 0.32, specificity 0.956, LR+ 7.25; Tsiang 2019
  sensitivity 0.75, specificity 0.79 [@tsiang-2019-patient-red-flags]. Age over 50: LR+ 1.06 (useless).

The record's effect now says this. The claim (history of cancer is the most useful single malignancy
flag; combinations rule in better) stands. **Grade stays promising** (mostly case-based evidence).

### 7. Infection red flags

**Verdict: confirmed.** Full text: 40 papers, 2,224 cases; spinal pain 72%, fever 55%, neurological
dysfunction 33%; diabetes 18%, IV drug use 9%, surgery 6%. Immunosuppression as a recorded determinant
was only 3% to 4% of cases, so the notes' "immunosuppression ... the commonest risk factors" is a little
loose; the record now names diabetes and IV drug use. **Licence (notes item 2):** the article's own
licence statement is CC BY 4.0; the CC BY-NC sentence appears only in PubMed's abstract text. CC BY kept.

### 8. Disc herniation regression

**Verdict: confirmed, with a heterogeneity caveat.** Wang 2020 full text: 63% (49% to 77%), 38 studies,
1,425 of 2,219. **I² was 97.7%.** Measured regression ran higher than eyeballed (81% vs 54%), RCT arms
lower (37%, 5 studies, CI 0% to 88%), and restricting to high-quality studies gave 69% (54% to 82%). No
study saw regression before about 45 days. The by-type rates the notes quote (96, 70, 41, 13%) are
Chiu 2015's, which Wang cites. The "about 60% to 75%" range holds; the notes' "mostly within about 6
months" (Zou 2024, abstract) is not contradicted, but Wang suggests re-imaging at 4 and 10.5 months, and
its four studies with follow-up beyond two years report 57% to 83%, so regression is not confined to six
months. **Grade stays promising.** Q3's symptoms-versus-images claim (el Barzouhi 2013,
Panagopoulos 2017) was not re-checked beyond the abstracts the notes used; R2W should word it as "loosely
linked", as the notes do.

### 9 and 10. Imaging findings without pain

**Verdict: confirmed.** Brinjikji 2015 (asymptomatic review), author manuscript: 33 studies, 3,110
people; disc degeneration 37% at 20 to 96% at 80, as recorded. Brinjikji 2015 (meta-analysis), author
manuscript: 3,097 people (1,193 without pain); disc bulge OR 7.54 (1.28 to 44.56), spondylolysis 5.06,
extrusion 4.38, Modic 1 4.01, protrusion 2.65, degeneration 2.24, all as recorded. **Omission in the
notes:** spondylolysis (OR 5.06, 1.65 to 15.53) is the second-strongest association and is missing from
Q4; for lifters it matters, and R2W should add it. Modic 1 was associated while "any Modic change" was
not; the E2 note asking to check this is settled.

**Regrade:** `brinjikji-2015-degeneration` finding 0 goes from promising to **established**, as G1
anticipated: read in full, consistent direction across 33 studies, one serious concern (varied imaging
definitions, so the percentages are approximate). `brinjikji-2015-meta` stays promising (imprecision and
case-control risk of bias).

### 11. Early MRI and work disability

**Verdict: confirmed.** Full text: mean disability 9.4 (8.5 to 10.2) to 13.7 (13.0 to 14.5) days longer
at one year; HR 1.75 to 3.57. Three of the seven studies (two by the review's first author) use the same
59,360-case workers' compensation database, so the evidence is narrower than seven studies suggest.
**Grade stays speculative** (confounded by indication; one dominant data set; workers' compensation).

### 12. Likelihood-ratio thresholds

**Verdict: confirmed second-hand only.** Jaeschke 1994 is still unread (no open copy; JAMA returned
403). Two open papers quote the bands identically, one citing Jaeschke directly (PMC9045609, ref. 53):
above 10 or below 0.1 large and often conclusive; 5 to 10 and 0.1 to 0.2 moderate; 2 to 5 and 0.2 to 0.5
small but sometimes important; 1 to 2 and 0.5 to 1 rarely important. The protocol's thresholds match.
The protocol does not name the **moderate** band (5 to 10, 0.1 to 0.2); R2W should use it, since several
red flags in this chapter fall in it (history of cancer 7.25; Shaw's IV drug use 6.9). The record stays
`secondary`.

### 13. "Symptoms below the knee"

**Verdict: no evidence as a red flag for serious pathology.** A targeted PubMed search (`"below the knee"`
with LBP and red-flag or accuracy terms; 7 hits) found no study of it as a flag for serious pathology.
Konstantinou 2012 tested it as a self-reported marker of **nerve root involvement**: the best single
item but only modest (AUC 0.67 to 0.68), acceptable in a cluster with leg pain worse than back pain and
pins and needles (AUC 0.72 to 0.74) [@konstantinou-2012-self-report-sciatica] (promising). So in the
plan it is a nerve-root signal (useful for choosing the radicular path), not a red flag; as a red flag
it is `convention` with no supporting accuracy data.

---

## Re-screen of excluded titles (protocol section 6)

PubMed search row 2 was re-run (46 hits) and the 20 highest-ranked records not already in the evidence
base were re-screened by title and abstract. **3 of 20 would have been kept:**

- **Shaw 2020** (Eur Spine J; 1,000 emergency-department patients; LRs per flag): eligible primary
  diagnostic study. Added as `shaw-2020-ed-red-flags`.
- **Tsiang 2019** (Spine J; patient-entered red flags vs records): eligible, and the closest design to a
  lifter's self-screen. Added as `tsiang-2019-patient-red-flags`.
- **Maselli 2022** (Disabil Rehabil; systematic review of red flags in thoracolumbar pain, 40 studies):
  eligible in part (it mixes chest pain with LBP). Its conclusion (single flags poor, combinations
  better) matches the included reviews; not recorded, listed for R2W.

The other 17 were correctly excluded (imaging technique, guideline reviews without accuracy data,
children, ALS, AI triage studies, and the superseded Cochrane fracture review CD008643, which the notes already exclude). A 15% miss rate in a sample of 20
suggests the search step's title screening of rows 1-2 was too fast; R2W should check whether Galliker
2020's review already includes Shaw 2020 before counting them separately.

## Newer and contradicting work (OpenAlex forward citations)

Works citing Wallwork 2024 (156), Han 2023 (131) and Dionne 2019 (60), filtered to 2024-2026 reviews,
cohorts and accuracy studies, were screened by title. Recorded: `rhon-2026-military-red-flags`,
`wood-2024-ces-presentation`. Seen and not recorded: the 2026 JAMA review (consistent with Q2), the 2026
Spine J suspected-CES cohort (no accuracy estimate), a 2026 Pain Medicine systematic review of acute LBP
assessment and treatment (PubMed 42799684; belongs to chapter 4 if anywhere). **Nothing found
contradicts a load-bearing claim.**

## Spinal Tap text (for R2W and the round's change list)

The notes' four article checks stand. Additions from this pass:

- `pathology/red-flags`: should not imply that the absence of CES flags is reassuring (claim 1); night
  pain is weak (claim 2); add history of cancer, and say that serious pathology in young active people is
  rarer than 1 in 100 (Rhon 2026). "Symptoms below the knee" belongs with nerve-root signs, not red flags
  (claim 13).
- `pathology/natural-history-and-resorption`: "two thirds to three quarters" holds, but Wang's 63% comes
  with I² of 98% and measured regression runs higher than eyeballed; say "roughly 60% to 75%".
- `pathology/degeneration-and-asymptomatic-findings`: numbers confirmed against the full text; the
  Brinjikji grade is now `established` for the age pattern.

## For R2W

1. Use the corrected Notarangelo and Premkumar wording (claim 6), the corticosteroid qualification
   (claim 3), Wang's heterogeneity (claim 8) and spondylolysis (claim 10).
2. Use the four LR bands, including the moderate one (claim 12).
3. Cite Rhon 2026, Shaw 2020 and Tsiang 2019 in Q1; Konstantinou 2012 for "below the knee".
4. Chapter grades: Q2's acute course is `established` (Wallwork, moderate, full text) and Q4's
   prevalence pattern is `established` (Brinjikji, full text); Q1, Q3 and the rest of Q4 stay `promising`
   unless R2W finds several records agree well enough to raise a chapter grade.

## For the owner

- **Unread corrections:** the two Dionne 2019 corrigenda (dois above). Copies would settle whether the
  CES figures change.
- **Copies that would still raise grades:** Dionne 2019, Premkumar 2018, da Silva 2019 (open access but
  blocked here), Jaeschke 1994.
