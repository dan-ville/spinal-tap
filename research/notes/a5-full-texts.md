# A5: full-text reads, chapters 06, 08, 09 and 10 batch

**Step:** A5 of the [research queue](../../.agents/workstreams/research/queue.md) (issue #12, item 3).
**Date:** 2026-12-08.
**Batch:** the 20 records listed under A5 in [`a1-open-access.md`](a1-open-access.md).

## Result

9 of 20 records were read in full and set to `read_level: full-text`, with a `licence` where the copy
states an open licence and a `checked` note saying which copy was read. Eleven stay `abstract`.

| Record | Copy read | Outcome |
|---|---|---|
| `homer-2025-bodybuilder-case` | Europe PMC XML (CC BY 4.0) | Confirmed. The participant is co-author Helms; fascicle length did not change; limitation added. |
| `lima-2026-rom-mechanisms-review` | Europe PMC XML (CC BY 4.0) | Confirmed; second finding added: whole-muscle stiffness mainly from the extracellular matrix, and tendon stiffness not a key determinant of stiffness or maximum ROM. |
| `behm-2021-stretch-impairment-mechanisms` | Accepted manuscript (Northampton NECTAR) | Confirmed. The authors name reduced persistent inward currents as the probable main driver. |
| `lauersen-2018-strength-injury` | Version of record (Brage, through the NVA API) | Confirmed (RR 0.338, I² 0%). Five soccer trials and one military trial; the dose-response is 4.3 percentage points per 10% more repetitions, across 5 trials. |
| `balshaw-2023-collagen-peptides` | Accepted manuscript (Sheffield Hallam SHURA) | Confirmed. 52 randomised, 39 analysed; Gelita supplied the product; no conflict declared. |
| `jerger-2022-collagen-achilles` | Version of record (Brage/NVA, CC BY 4.0) | Confirmed. **Added:** funded by Gelita AG, the supplement's maker; muscle thickness also rose more with collagen (+7.3% vs +2.7%, p = 0.014). |
| `jerger-2023-collagen-patellar` | Version of record (Brage/NVA, CC BY-NC-ND 4.0) | **Fixed:** 31 of 50 randomised men completed (the abstract says 50 completed), fewer than the 38 its power calculation required. The group effect was at 2 of 11 tendon sites; mean CSA +10.7% vs +6.5%. Part-funded by Gelita AG. |
| `harris-2016-strongman-acute` | Accepted manuscript (AUT repository) | Confirmed; Table 2 values added (HR 133 vs 132 bpm, 8.9 vs 9.1 kcal/min, lactate 6.3 vs 8.6 mmol/L). Participants were experienced lifters, not untrained men. |
| `jakubowski-2020-hmb` | Europe PMC XML (CC BY 4.0) | Confirmed; pooled values added (FFM 0.29 kg, −0.01 to 0.60; total 1RM 1.11 kg, −1.90 to 4.12). The small body-mass effect depends on one high-risk trial. |
| `eckstein-2006-cartilage` | **not reached** | PMC: publisher does not allow full-text download (Wiley, J Anat); PMC PDF behind a reCAPTCHA page. |
| `langberg-1999-peritendinous-collagen` | **not reached** | PMC: as above (J Physiol). |
| `miller-2005-tendon-collagen-synthesis` | **not reached** | PMC: as above (J Physiol). |
| `paxton-2012-intermittent-stretch` | **not reached** | Europe PMC: server error; Deep Blue (Michigan) copy: 403. |
| `aasa-2017-weightlifting-injuries` | **not reached** | BMJ: 403; no repository copy listed in OpenAlex. |
| `watson-2018-liftmor` | **not reached** | Wiley: 403; no repository copy listed. |
| `massey-2018-tendinous-long-term` | **not reached** | Loughborough repository and Figshare: bot challenge (HTTP 202, empty). |
| `munoz-martinez-2017-circuit` | **not reached** | UCAM repository (DSpace 7): file URL redirects to itself; API returned the web app. |
| `conceicao-2026-hiit-mps` | **not reached** | APS: 403; MMU e-space and Figshare: bot challenge. |
| `apro-2015-ampk` | **not reached** | DiVA (Mid Sweden University): the connection was closed by the proxy, twice. |
| `gomes-2025-acute-neural` | **not reached** | APS: 403; no repository copy listed. |

Repository routes that worked: Europe PMC XML, Brage copies through the NVA API (skip the
`dublin_core.xml` files and take the `.pdf` file), NECTAR, SHURA and the AUT repository.

## Chapter claims that change

Daggers were removed from every number now read in full: Behm (06), Jerger 2022 and 2023, Balshaw and
Lauersen 2018's RR (08), Harris (09) and Jakubowski (10). Two statements changed in substance:

1. **Collagen and tendons (8.7).** The chapter said only that Jerger 2022 lists an author from a
   collagen manufacturer. Both Jerger trials were funded at least in part by Gelita, the supplement's
   maker, and in the 2023 trial the size effect was at 2 of 11 tendon sites with 31 of 50 men
   completing. The chapter now says so. Claim 15 (collagen supplements improve tendons) stays
   contested; the change weakens the positive side.
2. **Strength training and injury (8.9).** "Mostly in youth and team sports" is now "five in soccer
   players and one in military recruits". Claim 18 is unchanged.

Behm's sentence (06) now adds the authors' view that reduced motoneurone excitability is the probable
main driver. Harris's sentence (09) now says the participants were 10 strength-trained men. None of
these changes a recommendation the owner's program relies on.

## For the owner

Supply PDFs for the eleven records above if you want them read; until then they stay `abstract`. The
three J Physiol and J Anat papers are free on the publishers' sites to a normal browser.
