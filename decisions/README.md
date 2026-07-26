# Architecture Decision Records

Module 10.2 asks you to backfill a decision record for every significant choice you make on this
path — cloud, IaC tool, deployment model, observability stack, branching strategy — and then to
keep writing them for real work.

Name them `adr-0001-<slug>.md`, numbered in order, never renumbered. An ADR is immutable once
accepted: if the decision changes, write a new ADR that supersedes it.

## Template

```markdown
# ADR-0001: <Short decision title>

Status: proposed | accepted | superseded by ADR-00XX
Date: <YYYY-MM-DD>
Deciders: <who>

## Context
<What situation forces a decision? What constraints are real — cost, team size, deadline,
compliance, existing systems? Include numbers.>

## Options considered

### Option A — <name>
Pros:
Cons:

### Option B — <name>
Pros:
Cons:

### Option C — do nothing
Pros:
Cons:

## Decision
<What was chosen, and the single most important reason.>

## Consequences
Positive:
Negative / accepted costs:
What becomes harder:

## When we would revisit this
<The concrete trigger: traffic threshold, team size, cost ceiling, a specific failure.>
```

The **context**, **options rejected** and **when we would revisit** sections are the valuable
ones. The decision itself is usually obvious from the code; the reasoning is what gets lost.
