# M3: full texts behind METHODS.md Proposals B and C and the wording table

Step M3 (issue #6), 2026-12-08. Four sources read in full; [`METHODS.md`](../METHODS.md) Proposals B
and C and the wording table filled in from them. Nothing else in the rubric was changed.

## What was read

| Source | Copy read | Record |
|---|---|---|
| RoB 2 (Sterne 2019, BMJ) | Published version, White Rose repository | [@sterne-2019-rob2] (new) |
| RAISE 1 and 3, version 4 (23 September 2026) | OSF project files, CC BY 4.0 | [@thomas-2026-raise] (new) |
| Santesso 2020 (GRADE 26) | Published version, AUB repository | [@santesso-2020-grade-statements] (now full text) |
| Swinton 2022 | **Not reachable** (Taylor & Francis and the RGU repository both serve Cloudflare challenges). Read the SportRxiv preprint instead | [@swinton-2021-sc-thresholds-preprint] (new); [@swinton-2022-sc-thresholds] stays abstract |

## What each changes

**Santesso 2020 (wording table).** Table 1 pairs certainty with size:

- high: "results in", "reduces"; moderate: "likely" or "probably"; low: "may" or "the evidence
  suggests"; very low: "the evidence is very uncertain about the effect of X on Y", or a direction
  followed by "but the evidence is very uncertain".
- Size: "a large" reduction; no qualifier for moderate; "slightly" for small but important; "little
  to no difference" for trivial, small and unimportant, or none. "Does not" is discouraged near the
  null (35-40% found it unacceptable); wide intervals and non-significant results are not "no effect".
- In the survey, "likely" was unacceptable for low certainty to 52%.

**Correction to M2's table:** it gave `promising` (low) the words "probably" and "likely". Those are
moderate-certainty words. The table now gives `promising` "may" and "the evidence suggests", splits
`established` into high and moderate wording, and gives `speculative` GRADE's very-low wording. Its
`established` example (Hayden 2021, exercise and pain) is moderate certainty, so it moved to the
moderate row with "probably"; the high row now uses Rubinstein 2011's high-certainty finding.

*For G1 and R1:* chapter and article text that says "probably" or "likely" on a `promising` claim is
now out of step with the wording table. G1 lists such text as it regrades.

**RoB 2 (Proposal B).** Judged per result, in five domains, with signalling questions mapped by an
algorithm to low risk, some concerns or high risk. Overall is the worst domain; several "some
concerns" can make it high. No numeric score, so it fits rule 4. Two points that matter for training
trials: an open trial can be low risk for deviations from the intended intervention, and the
measurement domain asks whether assessor knowledge could have changed the result (Proposal A's
per-outcome logic). Selective non-reporting of whole outcomes is publication bias, judged at the
review level. Proposal B now lists the five domains as questions for training trials. The online
elaborations at riskofbias.info were not read.

**Swinton (Proposal C).** The preprint (v1, 7 September 2021, 679 studies, 8904 effect sizes)
recommends, for **pre-post change within a training group (SMDpre)**:

| Outcome | Small | Medium | Large |
|---|---|---|---|
| Strength (1RM, 3RM, isokinetic, isometric) | 0.25 [0.10 to 0.40] | 0.60 [0.45 to 0.75] | 1.0 [0.85 to 1.15] |
| Athletic (agility, jump, power) | 0.15 [0.00 to 0.30] | 0.45 [0.30 to 0.60] | 0.75 [0.60 to 0.90] |
| Sprint, explosiveness (sprint time, RFD) | 0.05 [0.0 to 0.15] | 0.25 [0.15 to 0.35] | 0.55 [0.40 to 0.70] |

Brackets are the authors' adjustment ranges (Figure 4), not credible intervals. The modelled values
over all data were 0.12, 0.43 and 0.78; strength outcomes 0.23, 0.58 and 0.99.

Two limits, both now in Proposal C:

1. **They are within-group thresholds.** They say how big one group's improvement is. They do not
   grade a between-arm SMD (failure against non-failure, high against low volume), which is what most
   chapter claims compare. M2's draft implied they would; it no longer does.
2. **The published paper differs** (643 studies, 6574 effect sizes, adds percentage-improvement
   thresholds). Its values were not compared. Owner: if you can download the published PDF
   (doi 10.1080/02640414.2022.2128548, CC BY), add it and a later run can check the table.

Swinton has no muscle-size outcomes, so hypertrophy claims still need a raw-unit threshold or a
stated one.

**RAISE (step 9).** Step 9 already follows the joint position statement. RAISE 1 adds detail that the
AI-use statement should carry: tool name, version and dates; the purpose and steps affected; the
justification and how it was validated; interests; limitations; and audit trails including prompts.
It counts risk-of-bias assessment, extraction, certainty ratings and drafting strength-of-evidence
text as substantial use. Step 9 was not changed (out of scope for M3).

## For the owner

- **RAISE 3 says LLMs should not yet be used to synthesise findings across studies** ("current LLM
  summaries are not equivalent to synthesis"), while LLM help with extraction or risk of bias may be
  acceptable with human checking. In this project agents do the synthesis steps. That is a decision
  for you before R1's synthesis step: either a human does or checks each synthesis, or the AI-use
  statement says plainly that the synthesis departs from RAISE and why.
- Swinton 2022 published PDF, as above.
