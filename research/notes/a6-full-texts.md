# A6: full-text reads, chapter 10 batch

**Step:** A6 of the [research queue](../../.agents/workstreams/research/queue.md) (issue #12, item 3).
**Date:** 2026-12-08.
**Batch:** the 19 records listed under A6 in [`a1-open-access.md`](a1-open-access.md).

## Result

14 of 19 records were read in full and set to `read_level: full-text`, with a `licence` where the copy
states one and a `checked` note saying which copy was read. Five stay `abstract`.

| Record | Copy read | Outcome |
|---|---|---|
| `yu-2026-cwi-nma` | Europe PMC XML (CC BY-NC-ND 4.0) | Confirmed. **Scope narrowed:** every outcome was measured within 72 h of the session, so "passive recovery ranked best for strength" is about acute strength recovery, not training adaptation. |
| `clifford-2020-antioxidants` | Submitted preprint (Figshare, CC BY-NC-ND) | **Fixed:** the effect line merged two outcomes. Lean mass SMD −0.07 (−0.36 to 0.23), 6 trials; strength is printed as SMD −0.15 with a 95% CI of −0.16 to 0.46, a point estimate outside its own interval. The published version was not reached to check it. |
| `grgic-2020-caffeine-umbrella` | Published PDF (UCLan CLoK) | Confirmed; GRADE counts added (11 meta-analyses moderate, 7 low, 3 very low; AMSTAR 2: 3 high, 8 moderate). |
| `grgic-2023-cwi-strength` | Accepted manuscript (Victoria University) | Confirmed (I² 0% throughout; 14 of 170 participants female). |
| `murphy-2022-energy-deficit` | Version of record (TUM mediaTUM, CC BY-NC-ND 4.0) | Confirmed; **population added:** Analysis A was 7 trials, 282 participants, mean age 60, 6 trials in women only, nearly all sedentary; strength came from 5 of them. Total 59 studies and 1,495 participants. The ~500 kcal/day figure is where a linear regression line crosses zero. |
| `cunha-2023-sleep-interventions` | Europe PMC XML (CC BY 4.0) | Confirmed (5 studies at high risk of bias, 10 with some concerns). |
| `helms-2023-energy-surplus` | Europe PMC XML (CC BY 4.0) | Confirmed. **Added:** part-funded by Legion Athletics and Renaissance Periodization; no competing interests declared. |
| `del-val-manzano-2026-sleep` | Europe PMC XML (CC BY 4.0) | Confirmed. The 4 h night was a late start (in bed 03:00–07:00); jump height and power did not change. |
| `gordji-nejad-2024-creatine-sleep-deprivation` | Europe PMC XML (CC BY 4.0) | Confirmed; sample added (15 adults, 8 women, double-blind crossover). No single effect size is reported. |
| `knowles-2022-sleep-restriction-females` | SportRxiv preprint (CC BY) | Confirmed. Restricted nights were in a lab, normal nights at home. |
| `moran-navarro-2017-recovery` | Accepted manuscript (UPNA academica-e) | Confirmed (all protocols at 75% 1RM, randomised crossover). |
| `helms-2014-contest-nutrition` | Europe PMC XML (CC BY 2.0) | Confirmed. The 2.3–3.1 g/kg protein range rests on the first author's own 2013 review. |
| `maughan-2018-ioc-supplements` | Europe PMC XML (CC BY-NC 4.0) | Confirmed; beta-alanine is listed as "possibly". |
| `walsh-2021-sleep-consensus` | Published PDF (LJMU Research Online) | Confirmed. |
| `paulsen-2014-antioxidants` | **not reached** | Europe PMC: no full text (HTTP 500, publisher restriction, J Physiol); the Brage record (11250/3606337) has no file. |
| `stadnyk-2018-heat` | **not reached** | Europe PMC: HTTP 500; Taylor & Francis: 403. |
| `longland-2016-deficit-protein` | **not reached** | ScienceDirect: 403; Auckland ResearchSpace serves only an extracted-text file, behind a login (401). |
| `mallinson-2025-nsaid` | **not reached** | Wiley: Cloudflare challenge (403); Nottingham repository: 403. Not yet in PMC. |
| `witard-2024-protein-commentary` | **not reached** | BFH arbor repository (DSpace 7): file download needs a login (401). |

Repository routes that worked: Europe PMC XML (several timeouts; retrying worked), Figshare's API,
mediaTUM (`/download/<id>/<id>.pdf`), UCLan CLoK, Victoria University, LJMU and SportRxiv
(`preprint/download/<id>/<galley>`).

## Chapter claims that change

Daggers were removed from every chapter 10 number now read in full: Knowles 2022, del Val Manzano,
Cunha, Walsh, Murphy, Helms 2014 and 2023, Gordji-Nejad, Grgic 2020 and 2023, Maughan, Clifford, Yu and
Morán-Navarro. Four statements changed in substance:

1. **Energy deficit (10.2).** Murphy's lean-mass and strength comparison (Analysis A) comes mostly from
   sedentary women with a mean age of 60, and the strength result from five trials. The chapter now
   says so. Claim 8 (a deficit impairs lean-mass gains; strength impairment not shown) stays
   promising, but its direct evidence is further from trained lifters than the chapter implied.
2. **Cold-water immersion (10.4).** Yu's network meta-analysis ranks passive recovery best for strength
   *recovery within 72 hours*, not for training gains. The chapter now says so. The case against
   routine immersion during a building phase rests on Piñero, Grgic 2023, Roberts and Fuchs, and is
   unchanged.
3. **Antioxidants (10.3).** The SMD −0.07 the chapter quoted is lean mass only; strength is now given
   as its interval (−0.16 to 0.46), because the preprint misprints the point estimate.
4. **Sleep (10.1).** del Val Manzano's partial loss was a late night (in bed 03:00–07:00), and jump
   height did not change. Gordji-Nejad's sentence now says what was tested (one high dose, 15 adults
   kept awake until 4 a.m.).

Helms 2023's sentence now notes its industry funding, and the IOC list now names bicarbonate and
"possibly" beta-alanine. None of these changes a recommendation the owner's program relies on.

## For the owner

Supply PDFs for the five records above if you want them read; until then they stay `abstract`.
Paulsen 2014 (J Physiol) is free on the publisher's site to a normal browser, and Mallinson 2025 is
CC BY at Wiley.
