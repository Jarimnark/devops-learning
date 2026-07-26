# Labs

One file per lab, named `<stage><module>-<topic>.md` — for example `00-linux-runbook.md`,
`05-k8s-debug-playbook.md`. The module page in the app tells you the exact filename it expects.

**A lab is not done until the proof artifact is committed here.** The proof is named in each
module's *Proof of completion* line. Reading about it does not count.

## Template

```markdown
# <Lab title>

Module: <id> <title>
Date: <YYYY-MM-DD>
Time spent: <hours>

## What I built
<One paragraph. What exists now that did not before.>

## Numbers
| Metric | Before | After |
|---|---|---|
| e.g. image size | 1.2 GB | 61 MB |
| e.g. build time | 4m 10s | 38s |

## What broke and how I found it
<The diagnostic path, with the actual commands. This section is the most valuable one —
it is what you will draw on in interviews and incidents.>

## What I would do differently
<Honest assessment.>

## Proof
<Link to the file, commit, screenshot or command output that proves this works.>
```

Always record numbers. Stage 10 turns these files into your portfolio, and a portfolio without
measurements is just a list of tools.
