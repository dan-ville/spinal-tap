# A1: open-access copies for the program's abstract-only records

**Step:** A1 of the [research queue](../../.agents/workstreams/research/queue.md) (issue #12, item 3).
**Date:** 2026-12-07.

## What was listed

Every evidence record with `read_level: abstract` that is cited in the strength and mobility thesis
chapters the owner's program relies on: 03 dose-response, 05 hypertrophy methods, 06 flexibility and
range of motion, 08 connective tissue, 09 concurrent training, 10 recovery and nutrition, and 12
synthesis. "Cited in" is the record's generated `cited_in` list. That gives **194 records**; none of
them is `secondary`, and all 99 open ones report an effect in at least one finding.

## `oa-lookup` result

`npx freeweights-evidence oa-lookup --ids <the 194>` (OpenAlex, 2026-12-07):

- **99 open**, 48 of them with a PubMed Central copy.
- **95 closed**: no legal open-access copy known to OpenAlex.

## Batches

The 99 open records are split into five steps of about 20, in chapter order (03 first), with
meta-analyses and systematic reviews before primary studies and PubMed Central copies first within
each. The "Copy" column is the PMC id where there is one, otherwise OpenAlex's best open-access URL.
"Licence" is OpenAlex's, unchecked; confirm it on the copy before setting a record's `licence`.

For each record in a batch: read the full text, check every finding's `effect` and `claim` against
it, set `read_level: full-text`, fix numbers that differ, update the chapters' daggers where a
claim was marked as abstract-only, and note anything that changes a chapter claim the program uses.
Run `npx freeweights-evidence check` before pushing.

**Access, as of this run:** PubMed Central pages and PDFs return a reCAPTCHA challenge here, and
Wiley, OUP, BMJ and Europe PMC's site return Cloudflare challenges. Europe PMC's REST API
(`https://www.ebi.ac.uk/europepmc/webservices/rest/<PMCID>/fullTextXML`) returned full texts
(it sometimes times out; retry), and Springer pages answered. A batch run should try the REST API first for PMC records and record which ones it could
not reach, so the owner can supply those PDFs.

### A2 (20 records)

| Record | Chapters | Design | Copy | Licence |
|---|---|---|---|---|
| `baz-valle-2022-volume` | 03 | meta-analysis | PMC8884877 | cc-by |
| `grgic-2022-failure` | 03 | meta-analysis | PMC9068575 | cc-by-nc-nd |
| `ralston-2017-volume-strength` | 03 | meta-analysis | PMC5684266 | cc-by |
| `wu-2026-non-failure` | 03 | meta-analysis | PMC13377779 | cc-by-nc-nd |
| `grgic-2018-frequency-strength` | 03 | meta-analysis | https://vuir.vu.edu.au/37695/1/Effect_of_Resistance_TrainingFrequency_on_Gains_in_Muscular_Strength_A_SystematicReview.pdf |  |
| `morton-2016-load-trained` | 03,05 | rct | PMC4967245 | cc-by |
| `refalo-2025-failure-perception` | 03 | rct | PMC11832030 | cc-by |
| `vasconcelos-2026-elbow-failure` | 03 | rct | PMC13609929 | cc-by |
| `barsuhn-2025-volume-increase` | 03 | rct | https://doi.org/10.1152/japplphysiol.00476.2024 | cc-by |
| `mohan-2026-self-selected-rest` | 03 | rct | https://doi.org/10.51224/sportrxiv.975 | cc-by |
| `rantila-2026-high-volume` | 03 | rct | https://link.springer.com/content/pdf/10.1007/s42978-026-00387-7.pdf | cc-by |
| `refalo-2024-failure-rir-trial` | 03,12 | rct | https://doi.org/10.1080/02640414.2024.2321021 | cc-by-nc-nd |
| `steele-2023-minimal-dose-longitudinal` | 03 | cohort | https://osf.io/eq485/download | cc-by |
| `iversen-2021-time-efficient` | 03 | narrative-review | PMC8449772 | cc-by |
| `van-every-2025-hypertrophy-mechanisms` | 03,05 | narrative-review | PMC12927080 | cc-by-nc-nd |
| `buckner-2023-volume-doubts` | 03 | narrative-review | https://www.jstage.jst.go.jp/article/trainology/12/2/12_29/_pdf | cc-by-nc-nd |
| `davidson-2025-rest-preprint` | 03 | preprint | https://www.medrxiv.org/content/medrxiv/early/2025/09/23/2025.09.22.25336351.full.pdf | cc-by |
| `robinson-2025-volume-individual` | 03 | preprint | https://www.biorxiv.org/content/biorxiv/early/2025/07/31/2025.07.24.666533.full.pdf | cc-by |
| `cowley-2026-advanced-nma` | 05 | meta-analysis | PMC13457283 | cc-by |
| `hu-2024-flywheel` | 05 | meta-analysis | PMC11277740 | cc-by |

### A3 (20 records)

| Record | Chapters | Design | Copy | Licence |
|---|---|---|---|---|
| `da-silva-2025-ecc-con` | 05 | meta-analysis | https://doi.org/10.51224/srxiv.401 | cc-by |
| `enes-2025-tempo` | 05 | meta-analysis | https://rgu-repository.worktribe.com/3019974/1/ENES%202025%20How%20slow%20should%20you%20go%20%28AAM%29 | other-oa |
| `maroto-izquierdo-2017` | 05 | meta-analysis | https://zenodo.org/records/18316799 | cc-by-nc-nd |
| `strey-2026` | 05 | meta-analysis | https://doi.org/10.1007/s11332-025-01586-5 | cc-by |
| `varovic-2025-muscle-length` | 05 | meta-analysis | https://sportrxiv.org/index.php/server/preprint/download/464/988 | cc-by |
| `zhong-2025-ael` | 05 | systematic-review | PMC12900726 | cc-by |
| `oranchuk-2019` | 05 | systematic-review | https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/sms.13375 |  |
| `larsen-2025-lateral-raise` | 05 | rct | PMC12277279 | cc-by |
| `maeo-2018` | 05 | rct | PMC6072384 | cc-by-nc-nd |
| `plotkin-2023-hip-thrust` | 05 | rct | PMC10593473 | cc-by |
| `west-2010` | 05 | rct | PMC2885075 |  |
| `bjornsen-2019` | 05 | rct | https://hdl.handle.net/11250/2608251 | other-oa |
| `cumming-2024` | 05 | rct | https://onlinelibrary.wiley.com/doi/pdfdirect/10.1113/JP285675 | cc-by |
| `franchi-2014` | 05 | rct | https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/apha.12225 |  |
| `kobayashi-2026` | 05 | rct | https://www.tandfonline.com/doi/pdf/10.1080/02640414.2026.2741751?needAccess=true | cc-by |
| `larsen-2025-leg-press` | 05 | rct | https://doi.org/10.1080/02640414.2025.2481534 | cc-by |
| `maeo-2023` | 05 | rct | https://doi.org/10.1080/17461391.2022.2100279 | cc-by |
| `psilander-2019` | 05 | rct | https://journals.physiology.org/doi/pdf/10.1152/japplphysiol.00917.2018 |  |
| `muddle-2018-motor-units` | 05 | crossover | PMC5907942 | cc-by |
| `damas-2016-myops` | 05 | cohort | PMC5023708 |  |

### A4 (20 records)

| Record | Chapters | Design | Copy | Licence |
|---|---|---|---|---|
| `franchi-2018-mt` | 05 | cohort | PMC5873262 | cc-by |
| `fukumitsu-2026` | 05 | cohort | PMC13425587 | cc-by |
| `seaborne-2018` | 05 | cohort | PMC5789890 | cc-by |
| `haun-2019` | 05 | other | PMC6550381 | cc-by |
| `jorgenson-2020` | 05 | narrative-review | PMC7408414 | cc-by |
| `murach-2020-muscle-memory` | 05 | mechanistic | PMC7749570 | cc-by-nc |
| `roberts-2020-sarcoplasmic` | 05 | narrative-review | PMC7372125 | cc-by |
| `roberts-2023-mechanisms` | 05 | narrative-review | PMC10625844 |  |
| `van-der-pijl-2018` | 05 | mechanistic | PMC6204599 | cc-by-nc |
| `van-der-pijl-2026` | 05 | mechanistic | PMC13423355 | cc-by |
| `greyvenstein-2026` | 05 | narrative-review | https://journals.physiology.org/doi/pdf/10.1152/physiol.00034.2025 | cc-by |
| `wackerhage-2019` | 05 | narrative-review | https://jyx.jyu.fi/bitstreams/247dd3bd-8553-4af7-9500-c15a30f208b5/download |  |
| `freitas-2018-chronic-stretching-mtu` | 06 | meta-analysis | https://hal.science/hal-03347403 | other-oa |
| `lauersen-2014-injury-prevention` | 06 | meta-analysis | https://bjsm.bmj.com/content/bjsports/48/11/871.full.pdf |  |
| `murakami-2025-ss-vs-rt` | 06 | rct | PMC12569644 | cc-by |
| `siegel-2026-quadriceps-smh` | 06 | rct | PMC12972296 | cc-by |
| `wohlann-2024-pec-stretch` | 06 | rct | PMC11129965 | cc-by |
| `folpp-2006-stretch-tolerance` | 06 | rct | https://www.sciencedirect.com/science/article/pii/S0004951406700617/pdf |  |
| `moltubakk-2021-six-month-stretching` | 06 | rct | https://researchprofiles.ku.dk/da/publications/ff66a117-4ad0-4538-a345-ffc000a31297 | cc-by-nc |
| `warneke-2024-rt-force-deficit` | 06 | crossover | PMC11209436 | cc-by |

### A5 (20 records)

| Record | Chapters | Design | Copy | Licence |
|---|---|---|---|---|
| `homer-2025-bodybuilder-case` | 06 | other | PMC11824903 | cc-by |
| `lima-2026-rom-mechanisms-review` | 06 | narrative-review | PMC13672621 | cc-by |
| `behm-2021-stretch-impairment-mechanisms` | 06 | narrative-review | https://nectar.northampton.ac.uk/id/eprint/13963/1/Behm_et_al_2020_Mechanisms_underlying_performance_impairments_following_prolonged_static_stretching_without_a_comprehensive_warm_up.pdf |  |
| `lauersen-2018-strength-injury` | 08 | meta-analysis | https://bjsm.bmj.com/content/bjsports/52/24/1557.full.pdf |  |
| `aasa-2017-weightlifting-injuries` | 08 | systematic-review | https://bjsm.bmj.com/content/bjsports/51/4/211.full.pdf | cc-by-nc |
| `balshaw-2023-collagen-peptides` | 08 | rct | https://shura.shu.ac.uk/32151/3/Maden-Wilkinson-TheEffectOfSpecificBioactiveCollagenPetides%28AM%29.pdf |  |
| `jerger-2022-collagen-achilles` | 08 | rct | https://doi.org/10.1111/sms.14164 | cc-by |
| `jerger-2023-collagen-patellar` | 08 | rct | https://www.tandfonline.com/doi/pdf/10.1080/17461391.2023.2232758?needAccess=true&role=button | cc-by-nc-nd |
| `watson-2018-liftmor` | 08 | rct | https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/jbmr.3284 |  |
| `eckstein-2006-cartilage` | 08 | narrative-review | PMC2100201 |  |
| `langberg-1999-peritendinous-collagen` | 08 | mechanistic | PMC2269635 |  |
| `miller-2005-tendon-collagen-synthesis` | 08 | mechanistic | PMC1474228 |  |
| `paxton-2012-intermittent-stretch` | 08 | mechanistic | PMC3267962 |  |
| `massey-2018-tendinous-long-term` | 08 | cross-sectional | https://dspace.lboro.ac.uk/2134/28065 | cc-by-nc-nd |
| `munoz-martinez-2017-circuit` | 09 | meta-analysis | https://repositorio.ucam.edu/bitstream/10952/3070/1/muozmartnez2017.pdf | cc-by-nc-nd |
| `conceicao-2026-hiit-mps` | 09 | rct | https://doi.org/10.1152/japplphysiol.00642.2025 | cc-by-nc-nd |
| `apro-2015-ampk` | 09 | crossover | https://miun.diva-portal.org/smash/get/diva2:849411/FULLTEXT01 | other-oa |
| `gomes-2025-acute-neural` | 09 | crossover | https://journals.physiology.org/doi/pdf/10.1152/japplphysiol.00680.2024 | cc-by |
| `harris-2016-strongman-acute` | 09 | crossover | https://research.bond.edu.au/files/27625038/Acute_physiological_responses_to_strongman_training_compared_to_traditional_strength_training.pdf | other-oa |
| `jakubowski-2020-hmb` | 10 | meta-analysis | PMC7285233 | cc-by |

### A6 (19 records)

| Record | Chapters | Design | Copy | Licence |
|---|---|---|---|---|
| `yu-2026-cwi-nma` | 10 | meta-analysis | PMC13122509 | cc-by-nc-nd |
| `clifford-2020-antioxidants` | 10 | meta-analysis | https://e-space.mmu.ac.uk/627933/8/Clifford%20et%20al.%2C%20Pre-Print%20.pdf |  |
| `grgic-2020-caffeine-umbrella` | 10 | umbrella-review | https://bjsm.bmj.com/content/bjsports/54/11/681.full.pdf |  |
| `grgic-2023-cwi-strength` | 10 | meta-analysis | https://vuir.vu.edu.au/42998/1/Effects%20of%20post%20exercise%20cold%20water%20immersion%20on%20resistance%20training%20induced%20gains%20in%20muscular%20strength%20a%20systematic%20review%20and%20meta%20analysis.pdf |  |
| `murphy-2022-energy-deficit` | 10 | meta-analysis | https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/sms.14075 | cc-by-nc-nd |
| `cunha-2023-sleep-interventions` | 10 | systematic-review | PMC10354314 | cc-by |
| `helms-2023-energy-surplus` | 10 | rct | PMC10620361 | cc-by |
| `paulsen-2014-antioxidants` | 10 | rct | PMC4001759 |  |
| `stadnyk-2018-heat` | 10 | rct | PMC6209423 |  |
| `longland-2016-deficit-protein` | 10 | rct | https://www.sciencedirect.com/science/article/pii/S0002916522065595/pdf |  |
| `mallinson-2025-nsaid` | 10 | rct | https://onlinelibrary.wiley.com/doi/pdfdirect/10.1113/JP289542 | cc-by |
| `del-val-manzano-2026-sleep` | 10 | crossover | PMC13028445 | cc-by |
| `gordji-nejad-2024-creatine-sleep-deprivation` | 10 | crossover | PMC10902318 | cc-by |
| `knowles-2022-sleep-restriction-females` | 10 | crossover | https://doi.org/10.51224/srxiv.157 | cc-by |
| `moran-navarro-2017-recovery` | 10 | crossover | https://academica-e.unavarra.es/bitstreams/ed5c13b9-6af5-410c-bb6b-7318935de039/download |  |
| `helms-2014-contest-nutrition` | 10 | narrative-review | PMC4033492 | cc-by |
| `maughan-2018-ioc-supplements` | 10 | consensus | PMC5867441 | cc-by-nc |
| `walsh-2021-sleep-consensus` | 10 | consensus | https://bjsm.bmj.com/content/bjsports/55/7/356.full.pdf |  |
| `witard-2024-protein-commentary` | 10 | other | https://doi.org/10.24451/dspace/11316 |  |

### Closed (no open-access copy found)

`alentorn-geli-2017-running-oa`, `androulakis-korakakis-2020-minimum-dose`, `arampatzis-2007-strain-magnitude`, `atherton-2005-ampk-switch`, `beedle-2008-stretch-1rm`, `behm-2016-acute-stretching`, `bickel-2011-maintenance`, `bohm-2014-strain-rate-duration`, `brown-2017-compression`, `claudino-2017-cmj`, `conceicao-2018`, `damas-2016`, `dankel-2017-metabolites`, `doma-2017-alternate`, `earp-2015`, `enes-2025-set-progression`, `fyfe-2016-signalling`, `gergley-2013-squat-stretch`, `gomes-2025-neural-training`, `gomes-2026-trained-morphology`, `grammenou-2024-fitness-recovery`, `gratzke-2007-cartilage-weightlifters`, `grgic-2018-rest-strength`, `guissard-2004-stretch-training`, `hakkinen-2003-concurrent`, `hammert-2024-volume-load-progression`, `heinemeier-2016-cartilage-14c`, `heinonen-2002-female-weightlifters`, `held-2026-concurrent-umbrella`, `herbert-2011-stretching-soreness`, `hickson-1980`, `impellizzeri-2020-acwr`, `impellizzeri-2021-chronic-workload`, `jones-2013-ratio`, `jones-2026-bmd-women`, `kalkhoven-2021-load-causal`, `kassiano-2023-calf`, `kassiano-2023-rom-review`, `kikuchi-2026-hiit-concurrent`, `knowles-2018-sleep-strength`, `kodama-2009-crf`, `konrad-2014-static-stretching`, `krieger-2010-sets-hypertrophy`, `kubo-2010-time-course`, `kubo-2019`, `lasevicius-2018-intensity`, `lilja-2018-nsaid`, `lis-2019-collagen-derivatives`, `luangpon-2026-older-volume`, `lum-2019-isometric`, `magnusson-1996-stress-relaxation`, `magnusson-2010-tendinopathy-loading`, `martyn-st-james-2006-rt-bmd`, `mattocks-2017-practice-test`, `mckee-2026`, `mcmahon-2026`, `medeiros-2016-hamstring-static`, `molacek-2010-bench-stretch`, `moreno-2025-volume-baseline`, `morton-2019-fibre-activation`, `nader-2006-concurrent`, `nunes-2024-sites`, `park-2026-ankle-nma`, `pedrosa-2022`, `pedrosa-2025`, `pelland-2022-proximity-methods`, `plews-2013-hrv`, `pope-2000-army-stretching`, `robineau-2016-recovery`, `robling-2002-short-bouts`, `roig-2009`, `ruple-2022-imaging`, `sale-1990-concurrent`, `schoenfeld-2010-mechanisms`, `schoenfeld-2016-frequency`, `schoenfeld-2016-rest`, `schoenfeld-2017-ecc-con`, `schoenfeld-2017-load`, `schoenfeld-2017-volume`, `schoenfeld-2019-frequency`, `spiering-2021-maintenance`, `sporer-2003-aerobic-recovery`, `tao-2026-frequency`, `thacker-2004-stretching-injury`, `thomas-2018-stretching-typology`, `tomlin-2001-aerobic-recovery`, `tsuzuku-1998-powerlifters`, `varovic-2025-isometric`, `vasconcelos-2026-leg-extension-failure`, `videman-1995-athletes-spine`, `vondrasek-2026-post-cycling`, `wadhi-2022-interset-stretch-trained`, `warneke-2023-long-lasting-stretch-trained`, `weppler-2010-extensibility`, `wilson-2012-concurrent`

