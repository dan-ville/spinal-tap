# Research

Each research round lives in its own folder and never edits another round's files.

```
research/
  METHODS.md                   # how every round runs, and the grading rubric
  templates/protocol.md        # protocol template for a new round
  method/                      # notes behind METHODS.md
  round-0-strength-mobility/   # abstracts-only first pass (Nov 2026), kept for the record
  theses/<slug>/
    README.md                  # question, scope, method, status
    outline.md                 # chapter plan and research questions
    chapters/NN-<slug>.md      # the thesis, one file per chapter
    notes/<chapter>/...        # researcher notes behind each chapter
    verification/...           # claim checks against full text
```

## Method

Every round follows [`METHODS.md`](METHODS.md): the ten steps (protocol first, search and log, record
every source, read at the highest level, verify independently, grade, audit, write, disclose AI use,
pace the work) and the grading rubric for `established`, `promising`, `contested`, `speculative` and
`convention`. A new round starts from [`templates/protocol.md`](templates/protocol.md). Sources go in
[`/evidence`](../evidence/README.md) and chapters cite them by record id, e.g. `[@smith-2024-volume]`.
