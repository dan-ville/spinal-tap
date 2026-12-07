# Workstream checkpoint: owner's training program

**Updated:** 2026-12-07, end of the session that built the first block.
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
the spike guard or comparisons. Only sessions, holds, mornings and bodyweight logged from Dec 7 count.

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

**Phase 0, Dec 7–20.** Upper days unchanged. Start the five-line morning log, take the McGill battery
once, film the lifts, and do a written red-flag screen. Exit when 14 check-ins are logged.

**Phase 1 block, Dec 21 – Jan 24.** Four loading weeks, a deload Jan 18–24 (half the sets, same loads),
and a block review on Sun Jan 24 with the McGill holds retested.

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
- **Starting loads:** found in week 1, not taken from old numbers. Work up through warm-ups and take
  the first weight that reads RPE 6 at the bottom of the range. Progression and the spike guard count
  from there.
- **Phase 1 exit gates** (`gates.yml`): the McGill ratios (flexor:extensor < 1.0, side bridge:extensor
  about 0.75, left and right within 5%), 4 weeks with no bad verdict, a pain-free RDL at 1.0× bodyweight
  × 8, and a suitcase carry at 0.5× bodyweight for 30 m. The bodyweight gates need a logged bodyweight.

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

## Open questions for the owner

1. Does anything run below the glute now?
2. Equipment: is there a trap bar, a seated leg-curl machine and a cable stack?
3. Bodyweight, to set the gate numbers.

## Next steps

1. Get the answers. Then re-run the Lower B dry run with the back squat, show the previews, and save
   the routines only after the owner agrees.
2. Update the page if the answers change the plan, for example a radicular history or a different
   equipment set.
3. Around Jan 24, run the block review: read the verdicts, retest the McGill holds, check the gates,
   and write block 2.
