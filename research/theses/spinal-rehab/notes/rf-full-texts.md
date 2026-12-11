# Spinal rehab round: open full texts (step RF)

**Date:** 2026-12-11. **Step:** RF (issue #11), from [`audit.md`](../audit.md) section 4.
**Method:** `oa-lookup` re-run on the 245 ids cited in chapters 2-7 (191 not read in full: 96 open,
36 with a PubMed Central copy). Texts fetched from Europe PMC's full-text XML service and from open
publisher PDFs (Springer, Nature, BMC, Frontiers). Each record's numbers were checked against the
full text, `read_level` set to `full-text`, and what changed noted in `checked.notes`.

## Result

17 records read in full. None refuted; 3 narrowed, the rest confirmed with details added.

| Record | Chapter | Copy read | Outcome |
|---|---|---|---|
| `owen-2020-bjsm-nma` | 4 | Europe PMC XML (CC BY-NC 4.0) | Confirmed. Only 7 of 89 trials at low risk of bias; Pilates' pain estimate rests on 13 trials (350 people). |
| `tataryn-2021` | 4 | Europe PMC XML (CC BY 4.0) | Confirmed. No GRADE (Furlan levels of evidence); includes the Aasa 2015 deadlift trial. |
| `okeeffe-2020-cft-vs-group` | 3 | Europe PMC XML (CC BY-NC 4.0) | Confirmed. **Added:** about 30% lost to follow-up at 12 months; three authors are paid to teach CFT. |
| `mader-de-oliveira-2026-strength-dose` | 4 | Springer PDF (CC BY 4.0) | Confirmed. **Added:** overall pain effect short term only (-15.9, 2 trials, 96 people); long term not significant (-9.3, -22.8 to 4.3). |
| `trybulski-2025-ilex-meta` | 4 | Nature PDF (CC BY-NC-ND 4.0) | Confirmed. **Narrowed:** the pain effect pools only the true-control trials, 123 of 381 people. |
| `kongsted-2021-weekly-pain-monitoring` | 7 | BMC PDF (CC BY 4.0) | Confirmed; responder-only sensitivity analysis agrees. Funded by a chiropractic foundation. |
| `rhon-2026-military-red-flags` | 2 | Nature PDF (CC BY 4.0) | Confirmed. **Added:** the 1.2% for infection counts urinary tract infections; spinal infection alone is 0.008%. |
| `bayartai-2023-sorensen-radicular` | 5 | Nature PDF (CC BY 4.0) | Confirmed. Non-specific LBP OR per 10 s is 0.98-0.99 with upper limits at 1.00-1.01: "no association" means "not clearly". |
| `konstantinou-2012-self-report-sciatica` | 2 | Springer PDF (CC BY) | Confirmed; sample added (511 of 851 trial participants). |
| `verville-2023-who-exercise-review` | 4 | Europe PMC XML (CC BY 4.0) | **Narrowed:** the moderate-certainty effects are at the immediate term (about 2 weeks after treatment); at 3 and 12 months one or two trials, very low certainty. Claim now says "at the end of treatment". Grade stays `established`. |
| `verville-2023-who-tens-review` | 4 | Springer PDF (CC BY 4.0) | Confirmed; the review's MID was 1 point, which the estimate does not reach. |
| `zhou-2024-guideline-comparison` | 4 | Europe PMC XML (CC BY 4.0) | Confirmed; claim now lists acupuncture for chronic LBP, as the guidelines do. |
| `wood-2024-ces-presentation` | 2 | Springer PDF (CC BY 4.0) | Confirmed. **Added:** the AUC 0.72 uses the surgeon's definition (extrusion filling over 75% of the canal); only 43 of 60 radiologist-confirmed cases had emergency surgery. |
| `serafim-2023-resistance-training-injury-review` | 6 | BMC PDF (CC BY 4.0) | Confirmed. 17 of 28 studies are CrossFit or HIFT, one strongman; shoulder and lumbar region most injured. |
| `zemkova-2020-workload-back-pain-athletes` | 6 | Frontiers PDF (CC BY 4.0) | Confirmed; no included study tested the ACWR against back pain directly. |
| `schafer-2023-sport-spinal-loading` | 6 | Springer PDF (CC BY 4.0) | **Narrowed:** the "heavy lifting" tasks were cleans of 10-100 kg (about 75 N more compression per kg); no squat or deadlift was modelled. |
| `pfeiffer-2024-acute-trajectories` | 2 | Europe PMC XML (CC BY 4.0) | Confirmed; the two smallest classes have 11 and 12 people; psychological factors did not predict class. |

## Not reached here (owner could supply)

The audit's first-named targets are closed to this environment:

| Record | Why |
|---|---|
| `hayden-2021-cochrane`, `saragiotto-2016-motor-control`, `almeida-2023-mckenzie-cochrane`, `furlan-2015-cochrane-massage`, `rizzo-2025-cochrane-overview`, `dahm-2010-bed-rest-cochrane` | Cochrane reviews: Europe PMC returns HTTP 500 and E-utilities says the publisher does not allow full-text download; the PMC web page is behind a reCAPTCHA. |
| `de-zoete-2026-cochrane-smt` | The Erasmus repository copy is a 10-page extract (abstract, plain-language summary, summary-of-findings tables). Its numbers match the record and it gives the review's 10-point MID, but it is not the full text, so the record stays `abstract`. |
| `koo-2016-icc-guideline` | Europe PMC 500; ScienceDirect not tried (publisher). |
| `steffens-2016-lbp-prevention`, `whittaker-2025-fair-spine-prevention`, `de-campos-2021-lbp-prevention`, `pocovi-2024-walkback` | JAMA and BMJ PDFs return 403; WalkBack (Lancet, CC BY) is not in Europe PMC. |
| `cuenca-garcia-2022-field-test-reliability`, `wood-2019-pne-meta` | Repository copies return 403. |
| `malfliet-2018-pne-motor-control`, `medina-viedma-2025-pne-meta` | Europe PMC 500; MDPI 403. |

Europe PMC's full-text service was slow (one to three minutes per paper, several HTTP 500s). Open
publisher PDFs from Springer, Nature, BMC and Frontiers downloaded directly.

## Chapter claims that change

Daggers were removed from the numbers now read in full (chapters 2, 3, 4, 5, 6 and 7). No grade
changes. Four sentences changed in substance:

1. **Chapter 4, exercise vs no exercise (WHO review).** The moderate-certainty SMDs are at the end of
   treatment; later estimates are very low certainty. The chapter now says so. Key claim 1 stays
   `established` for direction; this agrees with the chapter's point that effects shrink by a year.
2. **Chapter 4, heavy back-extensor work and lumbar extension.** Mader de Oliveira's overall pain effect
   was not significant beyond 12 weeks, and Trybulski's pain effect comes from 123 people. Key claim 15
   stays `speculative`.
3. **Chapter 6, table of load studies.** Schäfer's "heavy lifting above occupational limits" is about
   cleans up to 100 kg; no squat or deadlift was modelled.
4. **Chapter 2, red flags.** Rhon's infection rate counts urinary tract infections (spinal infection
   0.008%); Wood's AUC 0.72 is against a surgeon's definition of compression.

## For RS and RC

- **RS:** nothing here changes a plan-rule grade. O'Keeffe 2020 is another CFT trial with developer
  authors (paid to teach CFT), relevant to chapter 1 section 1.6's open question on developer-authored
  evidence.
- **RC:** `rehab/exercise-modes-compared` and `rehab/mcgill-approach-and-critics` cite Owen 2020 and
  Tataryn 2021; both confirmed. Any Spinal Tap text quoting Schäfer 2023 for deadlift or squat loads
  should say the paper modelled cleans.
- **Read levels:** chapter 1's table 1.3 and the audit's section 4 count 53 records read in full in
  chapters 2-7; with RF it is 70 (189 abstract becomes 172). RS or a later step should update the
  table when chapter 1 is next touched.
- **Still abstract and load-bearing:** the Cochrane reviews (Hayden 2021, de Zoete 2026, Saragiotto,
  Furlan), Koo 2016 and the recurrence-prevention trials. PDFs supplied by the owner or the owner's
  institutional access would close them.
