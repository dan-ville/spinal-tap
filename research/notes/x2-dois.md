# X2: missing DOIs (issue #12, item 2)

Done 2026-12-07. Each record was looked up by PubMed ID (NCBI E-utilities), by title and first author in
Crossref, and by title in OpenAlex. A DOI was added only where Crossref holds it with matching title,
authors, volume and pages, and doi.org resolves it.

| Record | Result |
|---|---|
| `rhea-2002-dup` | **Added** `10.1519/00124278-200205000-00013` (JSCR 16(2):250-255; resolves to Ovid). Crossref also holds an older NSCA DOI, `10.1519/1533-4287(2002)016<0250:ACOLAD>2.0.CO;2`, which resolves to a defunct page; noted in the record. |
| `remmert-2025-per-session-volume` | **Added** the SportRxiv DOI `10.51224/srxiv.537`. No peer-reviewed paper found; the work appeared as two ACSM 2026 conference abstracts in MSSE 58(10S) (hypertrophy `10.1249/01.mss.0001259712.79343.1b`, strength `10.1249/01.mss.0001259680.21951.ab`), not read. The limitation now says so. |
| `campos-2016-pilates` | No publisher DOI (J Sports Med Phys Fitness, Minerva Medica; not in Crossref or PubMed). OpenAlex lists an open repository copy with its own DOI, `10.82444/warw.33768748` (Warwick), noted in the record for a later full-text read. `doi` left null because the field is for the published version. |
| `hubal-2005` | None found. PubMed lists none; Crossref holds no MSSE June 2005 articles (only abstracts from the May supplement); OpenAlex has none. |
| `lopez-bedoya-2013-active-passive` | None found (Minerva Medica, 2013; not in Crossref or PubMed). |
| `moritani-1979` | None found (Am J Phys Med 1979; not in Crossref). |
| `patrick-2024-atg-program` | Web page; no DOI by nature. |
| `spina-2026-frc-claims` | Web page; no DOI by nature. |
| `kong-2025-sleep-deprivation` | **Re-checked**: `10.3389/fphys.2025.1544286` matches Crossref (title, five authors, Front Physiol 16) and PubMed 40236824. No change. |

No claim or number changes.
