# A4: full-text reads, chapters 05 and 06 batch

**Step:** A4 of the [research queue](../../.agents/workstreams/research/queue.md) (issue #12, item 3).
**Date:** 2026-12-08.
**Batch:** the 20 records listed under A4 in [`a1-open-access.md`](a1-open-access.md).

## Result

17 of 20 records were read in full and set to `read_level: full-text`, with a `licence` where the copy
states an open licence and a `checked` note saying which copy was read. Three stay `abstract`.

| Record | Copy read | Outcome |
|---|---|---|
| `franchi-2018-mt` | Europe PMC XML (CC BY 4.0) | Confirmed (r = .69 and .33). The 18 data points are both legs of 9 men; limitation added. |
| `fukumitsu-2026` | Europe PMC XML (CC BY 4.0) | Confirmed. Ultrasound read CSA 1.23 cm² lower than MRI on average; limitation added. |
| `seaborne-2018` | Europe PMC XML (CC BY 4.0) | Confirmed. Sample set to 7 (8 enrolled); lean mass +6.5% after loading, +12.4% vs baseline after reloading. |
| `haun-2019` | Europe PMC XML (CC BY 4.0) | Confirmed (15 of 30 responders, +23%, P = 0.052/0.055). Funding limitation now names Impedimed as well as Renaissance Periodization. |
| `jorgenson-2020` | Europe PMC XML (CC BY 4.0) | Confirmed. Population said "scoping review"; it is a narrative review. |
| `murach-2020-muscle-memory` | Europe PMC XML (CC BY-NC 4.0) | Confirmed; female mice, n = 8–9 per group; miR-1 result added. |
| `roberts-2020-sarcoplasmic` | Europe PMC XML (CC BY 4.0) | Confirmed. |
| `van-der-pijl-2018` | Europe PMC XML (CC BY-NC 4.0) | Confirmed; absolute mass gains added (+48.2%, +40.5%, +54.3%). |
| `van-der-pijl-2026` | Europe PMC XML (eLife reviewed preprint, CC BY 4.0) | Confirmed; numbers added (+952 serial sarcomeres, +30.2% fibre length). Titin stiffness did **not** change serial-sarcomere addition; limitation added. |
| `wackerhage-2019` | Accepted manuscript (JYX, in copyright) | Confirmed. The authors judge titin unlikely to be the main sensor except perhaps at long lengths; limitation added. |
| `freitas-2018-chronic-stretching-mtu` | Accepted manuscript (HAL, publisher copyright) | Confirmed; pooled values added (max passive torque ES 0.54; fascicle length −0.09; tendon stiffness −0.06). |
| `lauersen-2014-injury-prevention` | Accepted manuscript (Brage NIH) | Confirmed. Stretching RR from 3 trials (two in army recruits); strength from 4. |
| `murakami-2025-ss-vs-rt` | Europe PMC XML (CC BY 4.0) | Confirmed. |
| `siegel-2026-quadriceps-smh` | Europe PMC XML (CC BY 4.0) | **Fixed:** the abstract's rectus femoris η²p ranges mix time main effects with group × time interactions. The interactions are proximal 0.14–0.27, distal 0.25–0.28. The paper also contradicts itself once on which knee angle is the long one; limitation added. |
| `wohlann-2024-pec-stretch` | Europe PMC XML (CC BY 4.0) | **Fixed:** strength was unilateral isometric force in the butterfly position, and the resistance group did machine butterflies, not bench press. Numbers confirmed. |
| `moltubakk-2021-six-month-stretching` | Accepted manuscript (Brage NIH) | Confirmed; participants were 17 women and 9 men, 22 y, recreationally active. |
| `warneke-2024-rt-force-deficit` | Europe PMC XML (CC BY 4.0) | Confirmed; mean strength loss −13% after calf raises vs −7% after 30 min stretching (from Table 1). The participant table repeats the men's data for the women. |
| `roberts-2023-mechanisms` | **not reached** | Europe PMC returns a server error; NCBI E-utilities returns no body (publisher restriction). KU repository behind a Cloudflare challenge. |
| `greyvenstein-2026` | **not reached** | American Physiological Society: 403. |
| `folpp-2006-stretch-tolerance` | **not reached** | ScienceDirect: 403; no repository copy listed in OpenAlex. |

Repository routes that worked: HAL (`/document`), JYX bitstream download, and Brage copies through the
NVA API (as in A3). The two Brage copies (Lauersen, Moltubakk) came from handles OpenAlex lists as
`hdl.handle.net/11250/...` locations.

## Chapter claims that change

Daggers were removed from every number now read in full: Franchi (05), Haun (02, 05), van der Pijl
2018 and 2026 (05), Freitas, Moltubakk, Murakami, Wohlann, Warneke, Siegel and Lauersen's stretching and
strength RRs (06). One statement changed in substance:

1. **Wohlann (6.7).** The chapter said an hour a week of pectoral stretching "matched resistance
   training for strength". The strength test was isometric in the fly position and the comparison was
   machine flies, so the chapter now says so. Claim 8 (resistance training and stretching not shown to
   differ for ROM, contested) is unchanged.

Siegel's chapter sentence (strength rose at the short angle only) matches the paper's abstract,
methods and results; one discussion paragraph labels the angles the other way round. The sentence is
kept; the record notes the inconsistency. None of these changes a recommendation the owner's program
relies on.

## For the owner

Supply PDFs for `roberts-2023-mechanisms`, `greyvenstein-2026` and `folpp-2006-stretch-tolerance` if
you want them read; until then they stay `abstract`.
