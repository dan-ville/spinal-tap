# Workstream checkpoint: research run

**Updated:** 2026-12-07, end of the session that set up the run.
**Read first:** this file, then [`queue.md`](queue.md) (the steps and the runner rules).

## Goal

Finish the research behind Spinal Tap before the owner's training program is rebuilt from it. Spinal
Tap's plan and articles were written with no research round behind them (#11). The owner chose to
pause their program until this is done.

## Decisions made with the owner (2026-12-07)

- **Paced, scheduled steps:** one step per run, every 2 hours, each run in a fresh session.
- **Scope:** #8 (evidence merge), #12 items 1–2, #6 (method and rubric), #11 (spinal rehab round).
  From #12 item 3, only the abstract-only records behind claims the owner's program relies on (step
  A1 picks them); the rest of the 444 come later.
- **Merging:** a PR merges itself once every check is green, except the rubric (M2), the protocol
  (R1) and the spinal round's synthesis, which wait for the owner. The owner's merge is the approval.
- **The program is paused**, the baseline week included. It is rebuilt with the owner in a normal
  session after the queue's last step, not by the scheduled task.

## The scheduled task

| | |
|---|---|
| Name | Spinal Tap research: next step |
| id | `trig_01DXPTpysp2e5LUjXv14Aj7U` |
| Schedule | `22 */2 * * *` (UTC), fresh session per run, push notification after each run |
| Prompt | Pick, claim, do and finish one step by the runner rules in `queue.md`; stop if the queue is not on `main`. |
| To pause or stop | `update_trigger` with `enabled: false`; the last step turns it off itself. |
| Connectors | None stored, none needed: GitHub through repo access, OpenAlex through the key saved on the owner's Default environment. |

## State at the end of this session

- **Waiting on the owner: merge [PR #16](https://github.com/dan-ville/spinal-tap/pull/16).** It puts
  `queue.md` on `main`. Until then each run reports that and changes nothing. This session's merge
  was refused by its permission mode, and scheduled runs may be refused the same way: the runner
  rules then leave the PR open for the owner.
- No step has run yet. All steps are `todo`.

## Resume

1. Check `queue.md` on `main`, the open PRs from `claude/research-*` branches, and the task's last run
   (`get_trigger`). This file may be behind them.
2. Owner-gated PRs (M2, R1, the synthesis) need the owner's review: summarise them for the owner,
   don't merge them.
3. When the queue is finished, rebuild the program with the owner from
   [`../training-program/checkpoint.md`](../training-program/checkpoint.md).
