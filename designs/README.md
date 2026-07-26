# System Design Exercises

Module 10.1 asks for ten written designs, each timed at 45 minutes, using the same template every
time. The consistency is the point: a repeatable structure is what stops you freezing in an
interview and what makes your designs comparable to each other.

Suggested set (do them in this order — difficulty rises):

1. URL shortener
2. Rate limiter
3. Notification service (email + push + SMS)
4. Image / video upload and processing pipeline
5. News feed
6. Real-time chat
7. Multi-tenant SaaS with per-tenant data isolation
8. Job scheduler / workflow engine
9. Metrics and logging backend
10. **Your own current product, designed from scratch** — then list what you would change

## Template

```markdown
# <System name>

Time taken: <minutes>   Date: <YYYY-MM-DD>

## 1. Requirements
Functional:
Non-functional: latency budget, availability target, consistency needs, compliance
Explicitly out of scope:

## 2. Scale estimates
Users / DAU:
Read QPS / write QPS (peak vs average):
Storage growth per year:
Bandwidth:
Rough monthly cloud cost:

## 3. API surface
<The 3-5 operations that matter.>

## 4. Architecture
```mermaid
graph LR
  client --> lb[Load balancer] --> api[API tier]
  api --> cache[(Cache)]
  api --> db[(Primary DB)]
```

## 5. Data model
<Tables/collections, keys, indexes. Say why relational vs document vs key-value.>

## 6. Scaling path
What breaks first as traffic grows 10x, and what you do about it. Then 100x.

## 7. Failure modes
| Component fails | Impact | Mitigation | Degraded mode |
|---|---|---|---|

## 8. Trade-offs
What you chose NOT to build yet, and why. What you would revisit at what threshold.
```

Section 8 is where seniority shows. Anyone can add components; knowing what to leave out is the
signal interviewers are looking for.
