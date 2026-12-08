# A3: full-text reads, chapter 05 batch

**Step:** A3 of the [research queue](../../.agents/workstreams/research/queue.md) (issue #12, item 3).
**Date:** 2026-12-08.
**Batch:** the 20 records listed under A3 in [`a1-open-access.md`](a1-open-access.md).

## Result

13 of 20 records were read in full and set to `read_level: full-text`, with a `licence` where the copy
states one and a `checked` note saying which copy was read. Seven stay `abstract`.

| Record | Copy read | Outcome |
|---|---|---|
| `da-silva-2025-ecc-con` | SportRxiv preprint (submitted version) | Main effect confirmed. **Changed:** the preprint shows only the upper-limb subgroup favouring eccentric work (SMD 1.44, 0.18 to 2.69, low certainty); the published abstract's short-trial, thickness and isokinetic subgroups are not in it and stay unchecked. Dropping Franchi 2014 made the main effect significant (0.37, 0.004 to 0.73). |
| `maroto-izquierdo-2017` | Submitted version (Zenodo, CC BY-NC-ND 4.0) | **Fixed:** the comparators were "control/weight training". Several controls only did their usual sport training, so the pooled SMD 0.63 is not a comparison with weight-stack training alone. Per-outcome SMDs added (hypertrophy 0.57, 0.25 to 0.90). |
| `varovic-2025-muscle-length` | SportRxiv preprint (Oct 2024, CC BY) | Confirmed; the published proximal SMD is 0.05, the preprint's 0.04. A non-pre-registered model of ROM-only studies gave a distal SMD of 0.23 (0.07 to 0.35); added as a limitation. |
| `zhong-2025-ael` | Europe PMC XML (CC BY 4.0) | Confirmed; 9 acute and 11 chronic studies, narrative synthesis, flywheel excluded. |
| `oranchuk-2019` | Accepted manuscript (AUT repository) | Confirmed. Only three studies compared muscle lengths for size, and the rates are within-group pre-post changes per week (limitation added). |
| `larsen-2025-lateral-raise` | Europe PMC XML (CC BY 4.0) | Confirmed; the printed credible intervals have sign errors. |
| `maeo-2018` | Europe PMC XML (CC BY-NC-ND 4.0) | Confirmed. Torque was tested in each leg's trained mode, so the strength contrast is partly task-specific; the size difference between legs is small (d 0.10-0.14). |
| `plotkin-2023-hip-thrust` | Europe PMC XML (CC BY 4.0) | Confirmed. |
| `muddle-2018-motor-units` | Europe PMC XML (CC BY 4.0) | Confirmed. |
| `bjornsen-2019` | Accepted manuscript (Brage NIH) | Confirmed. The manuscript gives myonuclei +17% where the published abstract gives 18%; left at 18%. |
| `cumming-2024` | Publisher PDF (Brage/NVA, CC BY) | Confirmed; fibre-area gain in the first block was not significant (+30%, P = 0.069). |
| `psilander-2019` | Accepted manuscript (Brage NIH) | Confirmed. The "~60%" is the share of the 20% strength gain kept after detraining, not a 60% rise. |
| `larsen-2025-leg-press` | SportRxiv preprint (submitted version) | Confirmed; regional effects -0.35 to 0.25 mm. |
| `enes-2025-tempo` | **not reached** | RGU repository: Cloudflare challenge. |
| `strey-2026` | **not reached** | Springer: client challenge. |
| `west-2010` | **not reached** | PMC author manuscript; publisher does not allow download through Europe PMC or NCBI E-utilities. |
| `franchi-2014` | **not reached** | Wiley: Cloudflare; the UJI repository copy is behind a bot challenge. |
| `kobayashi-2026` | **not reached** | Taylor & Francis: Cloudflare; no repository copy found. |
| `maeo-2023` | **not reached** | Taylor & Francis: Cloudflare; no repository copy found. |
| `damas-2016-myops` | **not reached** | PMC copy not downloadable (as `west-2010`). |

Norwegian repository copies (Brage, `hdl.handle.net/11250/...`) block direct downloads but are served
through the NVA API: search `https://api.nva.unit.no/search/resources?query="<handle or DOI>"`, then
`GET https://api.nva.unit.no/publication/<id>/filelink/<file id>` returns a signed download URL.

## Chapter claims that change

Chapter 05's daggers were removed from every number now read in full (Muddle, Cumming, Varovic's mid
and distal estimates, Larsen leg press, Oranchuk, Bjørnsen, Larsen lateral raise, da Silva's main
effect). Three statements changed in substance:

1. **Psilander (5.3).** The chapter said strength "remained elevated (~60%)" after detraining. The
   source means 60% of the 20% gain was kept. Reworded.
2. **da Silva (5.5).** The chapter named short trials and thickness outcomes as the subgroups that
   favoured eccentric work. In the full text read (the preprint) only the upper-limb subgroup did.
   The chapter now says so and keeps the other two with daggers. Claim 13 ("eccentric and concentric
   work grow muscle similarly", contested) is unchanged.
3. **Oranchuk (5.5).** The long-length isometric advantage rests on three studies that measured size;
   added to the sentence. Claim 15 stays promising.

Maroto-Izquierdo's comparators are now described correctly in its record; the chapter already called
them "small, unmatched comparisons", so its text stands. None of these changes a recommendation the
owner's program uses.

## For the owner

Seven PDFs would finish this batch: Enes 2025 (JSCR, tempo), Strey 2026 (Sport Sci Health), West 2010
(J Appl Physiol), Franchi 2014 (Acta Physiol), Kobayashi 2026 (J Sports Sci), Maeo 2023 (Eur J Sport
Sci) and Damas 2016 (J Physiol). The tempo and long-length (Maeo 2023, Kobayashi) papers matter most
to the program's exercise choices.
