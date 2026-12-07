# A2: full-text reads, chapter 03 batch

**Step:** A2 of the [research queue](../../.agents/workstreams/research/queue.md) (issue #12, item 3).
**Date:** 2026-12-07.
**Batch:** the 20 records listed under A2 in [`a1-open-access.md`](a1-open-access.md).

## Result

19 of 20 records were read in full and set to `read_level: full-text`, each with a `licence` where the
copy states one and a `checked` note saying which copy was read. One stays `abstract`.

| Record | Copy read | Outcome |
|---|---|---|
| `baz-valle-2022-volume` | Europe PMC XML | Confirmed; SMDs now from the source, not Pelland. Printed triceps CI lacks a minus sign. Licence CC BY-NC-ND 3.0, not CC BY as OpenAlex says. |
| `grgic-2022-failure` | Europe PMC XML | Confirmed. The trained-hypertrophy subgroup is two studies (added as a caveat). |
| `ralston-2017-volume-strength` | Europe PMC XML | **Fixed:** men only (223), not "trained and untrained adults"; the "HWS" arm is MWS and HWS combined (>5 sets). |
| `wu-2026-non-failure` | Europe PMC XML | Confirmed. Source-reported GRADE certainty `moderate` added; the strength advantage is in trained participants only. |
| `grgic-2018-frequency-strength` | Accepted manuscript (VU repository) | Confirmed with CIs; volume-equated values now read in the source (were secondary via Pelland). |
| `morton-2016-load-trained` | Europe PMC XML | Confirmed. |
| `refalo-2025-failure-perception` | Europe PMC XML | Confirmed; HDIs added. |
| `vasconcelos-2026-elbow-failure` | Europe PMC XML | **Fixed:** the 1RM interval is a 95% HDI, not 85%. |
| `barsuhn-2025-volume-increase` | Publisher PDF (AUT repository) | **Fixed:** "greater overall 1RM" for the maintenance group is a main group effect (higher 1RM at both tests), not a larger gain. |
| `mohan-2026-self-selected-rest` | SportRxiv preprint PDF | Confirmed; actual rests 2.4 vs 3.7 min. A journal version (doi 10.1055/a-2999-0052) exists and was not read. |
| `rantila-2026-high-volume` | Accepted manuscript (JYU repository) | Confirmed; deadlift effect size 0.69 (95% CI -0.17 to 1.56) added. Squat tests had poor-to-moderate reliability. |
| `refalo-2024-failure-rir-trial` | Version of record (AUT repository) | Confirmed; per-muscle differences added. |
| `steele-2023-minimal-dose-longitudinal` | Accepted version (SportRxiv/OSF) | Confirmed; two authors work for the gym company whose records were used (limitation added). |
| `iversen-2021-time-efficient` | Europe PMC XML | Confirmed; advanced-techniques claim added (speculative). |
| `van-every-2025-hypertrophy-mechanisms` | Europe PMC XML | Confirmed; the sarcoplasmic section is more hedged than the conclusion (caveat added). |
| `buckner-2023-volume-doubts` | J-STAGE PDF | Confirmed. The copy states no licence, so `licence` is left unset. |
| `davidson-2025-rest-preprint` | medRxiv v1 PDF | CIs added (strength SMD -0.74, -1.19 to -0.29, three studies). **The preprint describes the strength effect's direction both ways.** |
| `robinson-2025-volume-individual` | **not reached** | bioRxiv returns 403 here; not in Europe PMC. Stays `abstract`. |
| `cowley-2026-advanced-nma` | Europe PMC XML | Confirmed; 62 studies; flywheel jump SMD 0.21 (95% CrI 0.01 to 0.40) added. |
| `hu-2024-flywheel` | Europe PMC XML | Confirmed; power vs weight stack 0.61 (0.21 to 1.00) added. |

## Chapter claims that change

Chapter 03's daggers (†) and double daggers (‡) were removed from every number now read in full. Four
statements changed in substance:

1. **Barsuhn (3.4.1, notes).** The chapter said the group that kept its habitual volume "had the
   greatest overall 1RM gain". It did not: no group gained more, and the reported group effect reflects
   that group's higher baseline. The chapter now says raising sets gave no larger 1RM gain than
   maintenance. Claim 3 of the summary table ("raising volume above habitual levels adds little or
   nothing in trained people", contested) is unaffected; the Barsuhn evidence for it is now cleaner.
2. **Davidson (3.8.2).** The chapter said the preprint "favoured longer rest for strength". The full
   text gives both directions; the chapter now says so. Claim 17 (longer rest supports strength in
   trained lifters, contested) does not rest on this preprint, so its grade stands.
3. **Wu (3.6.1).** The non-failure strength advantage is confined to trained participants; added.
4. **Vasconcelos (3.6.1).** "85% HDI" corrected to 95% HDI.

None of these changes a recommendation the owner's program uses. Chapter 05 lost two daggers
(Morton, Hu); no claim changed.

## For the owner

- **Supply one PDF:** Robinson et al. 2025, bioRxiv 10.1101/2025.07.24.666533 (blocked here). It
  carries the chapter's within-person volume estimates.
- Copies were reachable through repositories that OpenAlex lists (AUT, JYU, VU, OSF) when the
  publisher blocked; later batches should try those before marking a record unreachable.
