# Workstream checkpoint: owner's training program

**Updated:** 2026-12-07.

> **Paused (2026-12-07).** The owner wants the research finished before their program is built. Nothing
> below is in use, including the baseline week. The [research queue](../research/queue.md) runs first;
> its last step hands back here. The program is then rebuilt from the finished research, with the owner,
> keeping the owner's decisions recorded below (day zero, no bodyweight, no personal data in the repo).

**Read first:** this file, then the program page (link below).
This workstream applies the repository's research to the owner's own training. It is personal and
separate from the [Free Weights](../free-weights/checkpoint.md) build-out.

## Owner's rule: no personal training data in the repo

The owner does not want their lift history in this repository. Do not commit logged sets, loads, dates
of sessions, estimated maxes, bodyweight, symptoms or findings drawn from them, in any file, including
page source or chart data. That data stays in openGym and in the private program page. Read it from
there when a session needs it; write only method and structure here.

## Day zero: Dec 7, 2026

The owner set Dec 7, 2026 as day zero for the rehab. Everything logged before it, including the Hevy
import, is not a measure of where the owner is now: the gaps in that log are periods of training
without logging, not breaks from training. Do not use pre-Dec 7 entries for loads, findings, progress,
the spike guard or comparisons. Only sessions, holds and mornings logged from Dec 7 count.

## Goal

A training program for the owner that rehabilitates the lower back and builds strength and mobility,
built from the Spinal Tap rehab-to-performance plan and the strength and mobility thesis, and run from
the owner's openGym tracker.

## Where things live

| What | Where |
|---|---|
| The program, as a page | Private claude.ai artifact: https://claude.ai/artifact/3SDLQoJihpBmJG6223gxRz (slug `13b7791b-6c04-46db-ae72-ad5ece1bf7fd`). It holds the full program. Change it with `read_artifact` then `edit_version`; its source is not kept in the repo. |
| Training data | The owner's openGym profile (unit: lb), through the openGym connector: `list_workouts`, `estimate_1rm`, `muscle_balance`, `get_bodyweight`. |
| Method sources | `apps/spinal-tap/src/pages/plan.mdx`, `apps/spinal-tap/src/data/gates.yml`, `apps/spinal-tap/src/content/articles/self-coaching/writing-your-first-block.mdx`, `research/theses/strength-and-mobility/chapters/12-synthesis.md` |

## How the program was built

The plan supplies the frame: phases, exit gates, a weekly hard-set budget for spine-loading lifts, a
morning verdict (clean, yellow or bad), and regression ladders (range, then moment arm, then load). The
thesis fills in the dose and the content: about 10–15 hard sets per muscle a week at 1–3 reps in
reserve, heavy and frequent practice for strength, lengthened-position exercises instead of a
stretching routine, held stretching only where a tested position falls short, conditioning separated
from heavy lifting, protein of 1.6–2.2 g/kg, creatine of 3–5 g a day, and no routine cold-water
immersion. Where the two conflict, the back's rules win during Phase 1: lower-body volume stays under
the thesis default until Phase 2.

## The program (Phase 0, then a Phase 1 block)

**Phase 0, baseline week, Dec 7–13.** The owner chose one week instead of the plan's two, to find
baselines and build from there.

- Mon 7: red-flag screen, McGill battery, position tests, start the morning log.
- Tue 8 and Sat 12: Upper A and Upper B, working up to a logged top set at 1–2 RIR.
- Wed 9 and Fri 11: Lower A and Lower B as load-finding sessions, filming the RDL, trap-bar pull and
  squat.
- Sun 13: baseline review.

Load-finding: work up in small jumps and stop at the first set that reads RPE 6 at the bottom of the
range. That is the working load; do one more set there. Axial lifts never pass RPE 7. A bad morning
after a lower session starts that lift one rung down its ladder in week 1. Exit: seven mornings logged
and a working load for every lift.

**Phase 1 block, Dec 14 – Jan 17.** Four loading weeks starting at the baseline loads, a deload
Jan 11–17 (half the sets, same loads), and a block review on Sun Jan 17 with the McGill holds
retested.

| Day | Session |
|---|---|
| Daily | McGill big 3 as a 5-3-1 pyramid of 10 s holds, at least an hour after waking; walk 20–30 min |
| Mon | Lower A: RDL 3 × 8–12 and trap-bar deadlift from 4-inch blocks 2 × 5 (both axial, RPE ≤ 7); seated leg curl 3 × 8–12; DB Bulgarian split squat 2 × 8–12; suitcase carry 3 × 20 m |
| Tue | Upper A: bench 3 × 4–6; pull-up 3 × 5–8; dip press 2 × 8–12; DB chest-supported row 3 × 8–12; lateral raise and face pull 3 × 12–20 |
| Thu | Lower B: back squat 3 × 6–8 (axial, RPE ≤ 7); single-leg RDL 3 × 6–10 with equal loads; 45° back extension 2 × 10–15; standing calf raise 3 × 10–15; half-kneeling Pallof press 3 × 8–12; farmer's walk 3 × 20 m |
| Sat | Upper B: the existing "Upper Body 45" routine with the DB bent-over row swapped for a chest-supported row, plus 3 sets of lateral raises |
| Sun | Weekly review |

- **Budget:** 8 axial hard sets a week (5 on Monday, 3 on Thursday). Carries, single-leg RDLs and back
  extensions sit outside it.
- **Progression:** double progression. RDL and squat +5 lb at the top of the range; trap bar +10 lb
  after two sessions at RPE ≤ 7; carries +10 m a week up to 40 m, then +10 lb.
- **Spike guard:** no session more than one step above the heaviest set of that lift in the trailing
  30 days, counting only sets logged from Dec 7.
- **No back-off sets past the RPE 7 cap** on axial lifts.
- **Ladders:**
  - RDL: mid-shin → dumbbells at the sides → −10%.
  - Trap bar: 6-inch blocks → high handles → −10%.
  - Back squat: box → front squat, then goblet → −10%.
  - Carries: −10 m → −10 lb.
- **Starting loads:** the working loads found in the baseline week. Progression and the spike guard
  count from there.
- **Phase 1 exit gates** (`gates.yml`): the McGill ratios (flexor:extensor < 1.0, side bridge:extensor
  about 0.75, left and right within 5%), 4 weeks with no bad verdict, and two gates that replace the
  plan's bodyweight multiples: full range back (RDL, trap-bar pull and squat at full block range, no
  ladder rung in use) and up from baseline (those three and the suitcase carry each up at least two
  steps since the baseline week, at RPE ≤ 7, pain-free).
- **No bodyweight anywhere.** The owner rejected bodyweight-based targets: loads come from what they
  lift. The morning log is four lines (stiffness, below the glute, sleep, stress), not the plan's five.
  Protein is given per lb on the page; the owner applies it themselves.

## openGym state

**Nothing has been saved.** These routines were previewed with `create_routine` dry runs:

- Back Floor (daily)
- Lower A: Hinge (Mon)
- Lower B: Squat (Thu)
- Upper A: Strength (Tue)

Lower B's preview used the front squat (`0039`) and must be re-run with the back squat (`0043`). The
Saturday change to "Upper Body 45" (`mrmx9ol6dpi7wu`) needs `update_routine`. Exercise ids used:

| Exercise | id |
|---|---|
| RDL | `0085` |
| Trap bar deadlift | `0811` |
| Seated leg curl | `0599` |
| DB Bulgarian split squat | `2290` |
| DB suitcase carry | `2910` |
| Back squat | `0043` |
| Single-leg RDL | `4971` |
| Hyperextension | `0489` |
| Lever standing calf raise | `0605` |
| Half-kneeling Pallof press | `4193` |
| Farmer's walk | `2133` |
| Pull-up | `0652` |
| Dip press | `cmxc4ymhxap878` |
| DB chest-supported row | `9698` |
| Chest-supported lateral raise | `3685` |
| Face pull | `5658` |
| Curl-up | `3016` |
| Side plank | `0715` |
| Bird dog | `1241` |
| Walking | `2258` |

## Owner's answers (Dec 7)

- Nothing runs below the glute.
- All the equipment is available: trap bar, seated leg curl, cable stack. No swaps needed.
- No bodyweight. The owner has never trained to bodyweight-based targets and does not want them; the
  two Phase 1 bodyweight gates were replaced as above. Phase 2 targets (the plan's 1.5× bodyweight
  squat and deadlift) must also be written from the owner's own numbers at the block review.

## Loose ends (2026-12-07)

- **Old branch with lift history:** `claude/eloquent-carson-07scas` still holds the first version of
  this workstream (commit `9307531`), which included the owner's lift history. Sessions are refused
  branch deletes; the owner deletes it on GitHub. After that, GitHub may serve the commit by its id
  for a while; a full purge needs GitHub Support.
- **The page:** the live version shows a "paused" banner and holds no lift history. Its earlier
  versions on claude.ai (before `1796623157-32d2`) still include the history chart and findings.
- **openGym:** nothing saved. The routine previews below are out of date until the program is rebuilt.

## Next steps (once the research queue is finished)

The scheduled task does research only and stops at the queue's last step (P1). Everything below is done
afterwards, in sessions with the owner, in this order (owner's decisions, 2026-12-10):

1. **The plan.** Write `research/theses/spinal-rehab/synthesis-plan.md` for the owner to approve before the
   synthesis starts. In plain words, it says:
   - how the synthesis will make each keep / convention / change / remove call: each Spinal Tap plan rule
     mapped to its protocol questions and chapters, the grade a rule needs to drive a program choice, and how
     the back's rules and the strength thesis's dose are weighed when they conflict;
   - the safeguards for an AI-made synthesis: every call traced to chapter sections and records, an
     independent check, and the AI-use statement;
   - the interview: topics and questions, how hard to press on vague or inconsistent answers, how each answer
     feeds the program, and where the answers are kept;
   - how the program is built from the synthesis, the interview and
     `research/theses/strength-and-mobility/chapters/12-synthesis.md`: what becomes phases, sessions,
     exercises, dose, progression, gates and ladders; how openGym data is read but never committed; and what
     the owner sees and approves before anything is saved;
   - the questions the owner must answer, each with options and a recommendation.
2. **The synthesis.** The AI writes the spinal round's chapter 8 by the approved plan (protocol section 8);
   the owner approves it. Then list the Spinal Tap plan rules, gates, articles and cards whose claims change
   and open an issue for the article updates (the research queue's notes marked "For RS" and "For RC").
3. **The interview.** A live grilling session: an AI agent interviews the owner, one question at a time,
   pressing on vague or inconsistent answers, and ends with a summary the owner confirms. The answers go to
   the private program page, never to this repository.
4. **The program.** Design it from the synthesis, the interview and the strength thesis; show the page and
   the `create_routine` dry runs; save only after the owner agrees. The program described above is out of
   date until then.
5. **Block reviews.** At the end of each block, read the verdicts, retest what the program tests, check the
   gates and write the next block.
