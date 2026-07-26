# DevOps Path — Full-Stack Developer → Infrastructure Expert

A self-paced, interactive curriculum that takes you from **no formal DevOps background** to
**expert-level infrastructure engineer**, built around three explicit goals:

1. **Be hireable.** Cover what the DevOps / SRE / Platform / Cloud labour market actually asks for.
2. **Be autonomous.** Be able to design, build, ship and operate web, mobile and web-app products
   end to end, by yourself.
3. **Be senior.** Develop the systems judgement, communication and influence expected of a
   senior or lead full-stack engineer.

**Starting point assumed:** you are a working full-stack developer who uses **GCP and Pulumi** in
production and has never studied infrastructure formally. The path goes deep on GCP and Pulumi
because that is your leverage, and deliberately broad everywhere else (AWS, Azure, Terraform,
Kubernetes, observability, security) because that is where the jobs are.

---

## Start here

```bash
# Option A — just open it. No build step, no dependencies.
open web/index.html          # macOS
xdg-open web/index.html      # Linux
start web\index.html         # Windows

# Option B — serve it (nicer URLs, works on any device on your LAN)
python3 -m http.server 8080 --directory web
# then visit http://localhost:8080
```

Progress is stored in your browser's `localStorage`. Nothing is uploaded anywhere.
Use **⋯ → Export progress** to back it up to a JSON file, and **Import** to restore it on
another machine.

### The app

| View | What it is for |
|---|---|
| **Dashboard** | Overall completion, hours burned, what to do next |
| **Roadmap** | All 11 stages in dependency order, with outcomes and where the capstones fit |
| **Module** | Why it matters, concepts, hands-on checklist, lab, checkpoint quiz, resources, your notes |
| **Capstones** | Six portfolio projects with tracked requirements |
| **Plan** | Enter your hours/week and get a week-by-week schedule with a realistic finish date |
| **Glossary** | The vocabulary that shows up in interviews |

Keyboard: `/` or `Ctrl`/`Cmd`+`K` to search everything, `Esc` to close.

---

## The curriculum

**11 stages · 53 modules · ~677 focused hours · 6 capstone projects.**

At 10 hours/week that is roughly **15 months**. At 20 hours/week, roughly **8 months**.
Those numbers are honest — this is the real distance between a full-stack developer and a
credible infrastructure expert. The Plan view recalculates as you complete modules.

| Stage | Title | Why it exists |
|---:|---|---|
| 0 | Ground Zero: The Machine and the Network | Linux, shell, networking, Git. Everything else leaks without these. |
| 1 | Programming for Infrastructure | Python, Go, config languages, idempotency and reconciliation patterns. |
| 2 | Cloud Foundations (GCP deep, multi-cloud aware) | Hierarchy, IAM, networking, compute, data — plus AWS/Azure translation. |
| 3 | Infrastructure as Code | State and drift, **Pulumi in depth**, **Terraform for the market**, module architecture. |
| 4 | Containers | Namespaces and cgroups, production image building, local dev experience. |
| 5 | Kubernetes and Orchestration | Core objects, networking, packaging, cluster operations, CRDs and operators. |
| 6 | CI/CD, Release Engineering and GitOps | Pipeline design, GitHub Actions, progressive delivery, Argo CD. |
| 7 | Observability and SRE | OpenTelemetry, Prometheus, SLOs and error budgets, incident command, capacity. |
| 8 | Security, Compliance and Resilience | Threat modelling, secrets, supply chain, runtime security, DR and chaos. |
| 9 | Scale, Cost and Platform Engineering | FinOps, distributed systems, multi-tenancy, internal platforms. |
| 10 | Senior and Lead | System design, ADRs and writing, influence and mentoring, career positioning. |

Every module carries a **market demand rating (●●●●●)** so you can see which ones are pure
employability and which are depth. Every module also has a **"how this makes you a stronger
senior / lead"** section, because the same material serves both goals.

### Capstone projects

Modules teach; projects prove. Each capstone produces an artifact you can put in front of a
hiring manager or a client.

1. **Ship a product alone, end to end** (after Stage 4) — proves autonomy
2. **Production-grade Kubernetes platform** (after Stage 6) — proves you can run what companies run
3. **Observability and SRE practice** (after Stage 7) — proves you can be trusted with production
4. **Security and compliance hardening** (after Stage 8) — proves you reduce risk
5. **Internal platform and golden path** (after Stage 9) — proves platform engineering capability
6. **The evidence package** (after Stage 10) — proves all of the above to a stranger in ten minutes

---

## How to actually use this

**The rule that makes or breaks it: never mark a module done without building something.**
Reading about Kubernetes networking teaches you nothing that survives an interview or an
incident. Every module has a checklist and a lab with a required **proof of completion** — an
artifact committed to this repository.

A working rhythm:

1. Open the module. Read *Why this matters* and *Concepts*.
2. Study from the linked resources until the concepts are not mysterious.
3. Work the **checklist** — these are things you do, not things you read.
4. Do the **lab** and commit the proof artifact into `labs/`.
5. Take the **checkpoint quiz** — if you get one wrong, reread that concept.
6. Write what you learned into the module's **notes** field, and anything durable into `notes/`.
7. Mark it done. Move on.

**Do not skip Stage 0 and 1** even though they look basic. The people who plateau in this field
are almost always the ones who learned Kubernetes before they learned Linux and networking.

**Do the stages in order.** They are ordered by dependency, not by interest.

**Write everything down.** Stage 10 asks you to assemble a portfolio out of what you built.
That only works if you wrote it down as you went. Cost numbers, latency numbers, deploy times,
MTTR — measurements are what turn "I learned Kubernetes" into "I cut deploy time from 22 minutes
to 6".

---

## Repository layout

```
├── README.md                  # this file — the project's purpose and how to use it
├── CLAUDE.md                  # instructions for Claude Code when working in this repo
├── web/                       # the interactive learning app (open web/index.html)
│   ├── index.html
│   ├── assets/
│   │   ├── app.js             # router, progress tracking, rendering
│   │   └── styles.css         # dark/light theming
│   └── data/
│       ├── core.js            # curriculum registry + schema
│       ├── part-1-foundations.js      # stages 0–2
│       ├── part-2-infrastructure.js   # stages 3–5
│       ├── part-3-delivery.js         # stages 6–8
│       └── part-4-mastery.js          # stages 9–10, capstones, glossary
├── labs/                      # your lab write-ups and proof artifacts
├── notes/                     # market scan, ADRs, journal, case studies
├── designs/                   # system design exercises (Stage 10)
└── decisions/                 # architecture decision records (Stage 10)
```

The curriculum is **data, not code**. To add a module, edit the relevant `web/data/part-*.js`
file — the app picks it up automatically. See `CLAUDE.md` for the module schema.

---

## Deploying it

The app is fully static with no external requests, so it works from `file://`, any static host,
or GitHub Pages. A workflow is included at `.github/workflows/pages.yml` — enable Pages in the
repository settings (Source: GitHub Actions) and it publishes on every push to the default branch.

---

## A note on honesty

The hours are real. The stages are ordered by what actually blocks what. Several modules
deliberately tell you when a popular technology is *not* worth its complexity for a small team
(service meshes, operators, multi-region), because knowing when not to use something is the
difference between an engineer who has read a lot and an engineer who has judgement.

Nothing in this path is finished by reading it.
