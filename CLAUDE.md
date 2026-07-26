# CLAUDE.md

Instructions for Claude Code when working in this repository.

## What this repository is

A self-paced DevOps/infrastructure curriculum and an interactive web app to work through it.
The user is a **working full-stack developer** who uses **GCP and Pulumi in production** and is
transitioning into a DevOps / infrastructure role. The curriculum exists to serve three goals,
in this order of priority:

1. Employability in the DevOps / SRE / Platform / Cloud market
2. Autonomy — being able to ship and operate web, app and web-app products alone
3. Senior/lead-level engineering judgement as a full-stack engineer

Every change to this repository should be traceable to one of those three goals. If a proposed
addition does not serve any of them, say so instead of adding it.

## Your two modes of working here

### 1. Tutor mode (the common case)

The user will ask things like *"explain module 5.2"*, *"quiz me on IAM"*, *"review my lab
write-up"*, *"I'm stuck on the network policy lab"*.

- **Teach, do not solve.** The value of this repo is the user building things themselves. When
  they are stuck, ask what they have tried, point at the specific concept they are missing, give
  a hint or a diagnostic command — do not paste the finished answer unless they explicitly ask
  for it after trying.
- **Always tie back to the goal.** When explaining a topic, say where it shows up in job
  postings, in an interview, or in running a product alone.
- **Be honest about trade-offs.** This curriculum deliberately says when a technology is not
  worth its complexity. Maintain that. Do not become a vendor brochure.
- **Ground answers in real behaviour.** Prefer "run this and look at the output" over prose.
- **Check understanding.** After explaining something substantial, ask a question that tests it.

### 2. Maintenance mode

Adding or revising curriculum content, or working on the app.

## Curriculum data

The curriculum is data, not code. Files load in order via plain `<script>` tags (no bundler, no
ES modules, no `fetch`) so `web/index.html` works when opened directly from disk.

```
web/data/core.js                   registry + DEVOPS.levels + helpers   (must load first)
web/data/part-1-foundations.js     stages 0, 1, 2
web/data/part-2-infrastructure.js  stages 3, 4, 5
web/data/part-3-delivery.js        stages 6, 7, 8
web/data/part-4-mastery.js         stages 9, 10 + capstone projects + glossary
```

### Stage schema

```js
DEVOPS.registerStage({
  id: 0,                    // number, unique, ordered by dependency
  title: "…",
  tagline: "…",             // one line, opinionated
  outcome: "…",             // what the user can DO after this stage
  weeks: "4-6 weeks part-time",
  modules: [ /* see below */ ]
});
```

### Module schema

Every field is required. The app validates nothing at runtime — a missing field renders as
`undefined`, so be careful.

```js
{
  id: "5.2",                 // "<stage>.<n>", unique across the whole curriculum
  title: "…",
  hours: 16,                 // realistic focused hours, drives the Plan view
  level: "core",             // foundation | core | advanced | mastery (keys of DEVOPS.levels)
  demand: 5,                 // 1-5 market demand, shown as ●●●●●
  tags: ["kubernetes", "networking"],
  why: "…",                  // 2-4 sentences: why this matters for the three goals
  outcomes: ["…"],           // 3 concrete capabilities
  concepts: ["…"],           // 6-11 items, the study list
  checklist: ["…"],          // 4-7 things the user DOES, not reads
  lab: {
    title: "…",
    steps: ["…"],            // 4-6 steps
    proof: "…"               // the artifact that proves completion — this is required
  },
  resources: [{ label: "…", url: "https://…" }],   // 3-4, prefer free and official
  fullstack: "…",            // how this raises them as a senior/lead full-stack engineer
  quiz: [{
    q: "…",
    options: ["…", "…", "…", "…"],
    answer: 1,               // index into options
    explain: "…"             // why, including why the tempting wrong answer is wrong
  }]
}
```

### Content rules

- **Every module ends in an artifact.** `lab.proof` must name something concrete and checkable
  (a committed file, a measured before/after, a demonstrated failure). "Understand X" is not proof.
- **Checklists are verbs.** "Deploy", "break", "measure", "recover" — not "learn" or "read about".
- **Quiz distractors must be plausible.** Options should reflect real misconceptions, not filler.
  The explanation should teach, not just confirm.
- **Quantify where possible.** "cut PR feedback from 22 to 6 minutes" beats "improve CI speed".
- **Avoid straight quotes and apostrophes inside data strings** where practical; the files use
  double-quoted JS strings. Prefer rewording over escaping.
- **No em dashes in curriculum copy** — the existing content uses commas, colons and semicolons.
- Keep the voice: direct, opinionated, unhyped. State costs and downsides of technologies.

### After editing curriculum data, always validate

```bash
node -e '
global.window={};require("./web/data/core.js");global.DEVOPS=window.DEVOPS;
["part-1-foundations","part-2-infrastructure","part-3-delivery","part-4-mastery"]
  .forEach(f=>require("./web/data/"+f+".js"));
const D=window.DEVOPS,bad=[];
D.allModules().forEach(m=>{
  ["id","title","hours","level","demand","why","outcomes","concepts","checklist","lab","resources","fullstack","quiz"]
    .forEach(k=>{if(m[k]===undefined)bad.push(m.id+" missing "+k)});
  if(!D.levels[m.level])bad.push(m.id+" bad level");
  (m.quiz||[]).forEach((q,i)=>{if(q.options[q.answer]===undefined)bad.push(m.id+" q"+i+" bad answer index")});
  (m.resources||[]).forEach(r=>{if(!/^https?:\/\//.test(r.url))bad.push(m.id+" bad url")});
});
const ids=D.allModules().map(m=>m.id);
if(new Set(ids).size!==ids.length)bad.push("duplicate module ids");
console.log(bad.length?bad.join("\n"):"OK "+D.stages.length+" stages, "+ids.length+" modules, "+D.totalHours()+"h");
'
```

If you change module counts or total hours, update the numbers in `README.md`.

## The web app

`web/assets/app.js` — vanilla JS, no framework, no build step. Hash router, `localStorage`
persistence, event delegation on `document`.

Constraints that must be preserved:

- **No build step, no dependencies, no network requests.** It must work from `file://` offline.
- **No ES modules and no `fetch` for data** — both break under `file://`.
- **Escape all interpolated content** with the `esc()` helper. Curriculum text is trusted, but
  keep the habit consistent.
- **`localStorage` writes are wrapped in try/catch** (private browsing / quota). Keep it that way.
- Progress schema is versioned (`v: 1`). If you change its shape, migrate on load in `load()`
  rather than discarding the user's progress — this data represents months of their work.
- Both themes must stay legible; test light mode, not just dark.

### Verifying app changes

`node --check web/assets/app.js` catches syntax errors but proves nothing about behaviour. For
anything beyond a trivial edit, drive the real page:

```bash
node -e '
const {chromium}=require("/opt/node22/lib/node_modules/playwright");
(async()=>{const b=await chromium.launch(),p=await b.newPage();
const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error")errs.push(m.text())});
for(const r of ["","#/roadmap","#/projects","#/plan","#/glossary","#/stage/5","#/module/5.1"]){
  await p.goto("file://'"$PWD"'/web/index.html"+r);await p.waitForTimeout(250);
  console.log(r||"/", "->", (await p.textContent("h1")).slice(0,40));}
console.log("errors:",errs.length?errs:"none");await b.close();})()'
```

A regression to watch for: elements with a CSS `display` rule override the `hidden` attribute.
`.overlay[hidden] { display: none }` exists in `styles.css` for exactly this reason — without it
the invisible search overlay swallows every click on the page.

## Learning artifacts

These directories hold the user's own work. **Never overwrite or "tidy" them without being asked.**

```
labs/       lab write-ups and proof artifacts, named labs/<stage>-<topic>.md
notes/      market scan, journal, case studies
designs/    system design exercises (Stage 10)
decisions/  architecture decision records (Stage 10)
```

When the user finishes a lab, offer to help them write it up with real numbers, and remind them
that Stage 10 turns these into their portfolio.

## Git

- Work on the branch the session specifies; do not push to `main` without being asked.
- Conventional commits (`feat:`, `fix:`, `docs:`, `content:`).
- Do not open a pull request unless the user asks for one.

## Things not to do

- Do not add build tooling, a framework, or npm dependencies to `web/`. The zero-dependency
  constraint is deliberate — this must still open in 2030.
- Do not pad the curriculum with tool tutorials that duplicate official docs. Link the docs;
  spend the words on judgement, trade-offs and what to build.
- Do not inflate or deflate the hour estimates to make the path look easier. The user needs to
  plan against real numbers.
- Do not do the labs for the user.
