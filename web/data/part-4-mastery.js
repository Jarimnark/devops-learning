/* Part 4 — Scale and Mastery: Stage 9, 10 */

DEVOPS.registerStage({
  id: 9,
  title: "Scale, Cost and Platform Engineering",
  tagline: "Where infrastructure stops being plumbing and becomes a product.",
  outcome: "You can run infrastructure that scales with the business, costs what it should, and makes other engineers faster.",
  weeks: "5-6 weeks part-time",
  modules: [

    {
      id: "9.1",
      title: "FinOps and Cost Engineering",
      hours: 10,
      level: "advanced",
      demand: 5,
      tags: ["finops", "cost", "business"],
      why: "Cloud cost is now a board-level topic. An engineer who can cut 30 percent of a cloud bill without hurting reliability has an immediately quantifiable business impact, and that is the easiest promotion argument that exists.",
      outcomes: [
        "Attribute every dollar of cloud spend to a team, service or customer",
        "Reduce cost significantly without degrading reliability",
        "Build cost awareness into design and CI rather than into quarterly panic"
      ],
      concepts: [
        "The cost model: on-demand, committed use discounts, sustained use, spot, reserved capacity",
        "Unit economics: cost per request, per tenant, per active user - the only numbers that scale-proof a business",
        "Attribution: labels, tags, per-namespace and per-team showback and chargeback",
        "The usual big wins: idle resources, oversized instances, over-provisioned requests, unattached disks, old snapshots, cross-zone and egress traffic, over-retained logs",
        "Data transfer and egress pricing, the most commonly missed line item",
        "Observability and logging costs, which often rival compute",
        "Storage lifecycle: hot to cold to archive, and retention policy as a cost lever",
        "Autoscaling and scale-to-zero as cost strategy, not just reliability strategy",
        "Rightsizing from real usage data, and continuous rather than one-off optimisation",
        "Cost in CI: showing the cost delta of an infrastructure change in the pull request",
        "Building versus buying: when a managed service is cheaper than your time"
      ],
      checklist: [
        "Break your cloud bill down by service and by team, and find the top five line items",
        "Find and eliminate every idle or orphaned resource",
        "Right-size compute and Kubernetes requests based on measured usage",
        "Add cost estimation to infrastructure pull requests",
        "Calculate the cost per request or per tenant for one product"
      ],
      lab: {
        title: "Cut the Bill by 30 Percent",
        steps: [
          "Export billing data and build a breakdown by service, environment and team",
          "Identify the top 10 optimisation opportunities ranked by saving and by risk",
          "Implement the safe ones: idle cleanup, rightsizing, lifecycle policies, committed use where usage is stable",
          "Add Infracost or equivalent to CI so cost changes are visible at review time",
          "Write labs/09-finops.md with before/after monthly spend and the reliability impact of each change"
        ],
        proof: "A documented monthly saving with an explicit statement of reliability impact for each change."
      },
      resources: [
        { label: "FinOps Foundation framework", url: "https://www.finops.org/framework/" },
        { label: "GCP cost optimisation", url: "https://cloud.google.com/architecture/framework/cost-optimization" },
        { label: "Infracost", url: "https://www.infracost.io/docs/" },
        { label: "OpenCost", url: "https://www.opencost.io/docs/" }
      ],
      fullstack: "Translating engineering decisions into money is the single most effective way to be heard by leadership. It is also how you justify the time to do things properly.",
      quiz: [
        {
          q: "The most commonly overlooked significant cloud cost is:",
          options: ["Compute", "Network egress and cross-zone data transfer, plus log and metric retention", "Object storage", "Load balancers"],
          answer: 1,
          explain: "Chatty cross-zone services and verbose logging quietly become a large share of the bill."
        },
        {
          q: "Unit economics matter because:",
          options: ["They look good in reports", "Total spend rising is meaningless without knowing whether cost per request or per customer is rising, which is what determines whether growth is profitable", "They are required for budgeting", "They replace the need for tagging"],
          answer: 1,
          explain: "A doubling bill with tripled traffic is efficiency improving; the absolute number alone tells you nothing."
        }
      ]
    },

    {
      id: "9.2",
      title: "Distributed Systems, Messaging and Data Flow",
      hours: 14,
      level: "advanced",
      demand: 4,
      tags: ["distributed-systems", "messaging", "architecture"],
      why: "Once a system spans more than one process, a set of failure modes appears that no amount of infrastructure tooling papers over. These are the concepts that separate people who assemble services from people who design systems.",
      outcomes: [
        "Choose correctly between synchronous calls, queues and event streams",
        "Design for at-least-once delivery, idempotency and partial failure",
        "Reason about consistency trade-offs with precision"
      ],
      concepts: [
        "CAP and PACELC in practice; consistency models from strong to eventual",
        "Idempotency keys, deduplication, exactly-once as an illusion built on at-least-once plus idempotency",
        "Messaging patterns: queues (Pub/Sub, SQS) versus streams (Kafka, Pub/Sub Lite) versus request/response",
        "Ordering guarantees, partitioning keys, and the cost of strict ordering",
        "Dead letter queues, poison messages, retry with backoff, and replay",
        "The outbox pattern and transactional messaging",
        "Saga pattern and distributed transactions without two-phase commit",
        "Backpressure, flow control and queue depth as a scaling signal",
        "Timeouts, retries and the retry storm; budgets and circuit breakers",
        "Caching strategies, invalidation, stampede protection, and stale-while-revalidate",
        "Clock skew, distributed tracing of async flows, and debugging eventual consistency"
      ],
      checklist: [
        "Build a producer/consumer flow with Pub/Sub including a dead letter queue and replay",
        "Make a consumer fully idempotent and prove it with duplicate deliveries",
        "Implement the outbox pattern so a database write and an event are never inconsistent",
        "Add circuit breaking and a retry budget to a client and test with an unreliable dependency",
        "Trace an asynchronous flow end to end with propagated context"
      ],
      lab: {
        title: "Reliable Async Pipeline",
        steps: [
          "Order service writes to the database and publishes an event via the outbox pattern",
          "Consumer processes with idempotency keys and a dead letter queue",
          "Inject duplicate deliveries, out-of-order messages and consumer crashes",
          "Prove no double-processing and no lost messages, with metrics for queue depth and lag",
          "Write labs/09-async.md with the failure modes tested and the guarantees achieved"
        ],
        proof: "A pipeline that survives duplicates, crashes and reordering with proven correctness."
      },
      resources: [
        { label: "Designing Data-Intensive Applications (reference)", url: "https://dataintensive.net/" },
        { label: "Google Pub/Sub documentation", url: "https://cloud.google.com/pubsub/docs/overview" },
        { label: "Microservices patterns catalog", url: "https://microservices.io/patterns/" }
      ],
      fullstack: "This is the module that most directly makes you a better senior backend engineer, independent of DevOps. These failure modes appear in every non-trivial product.",
      quiz: [
        {
          q: "Exactly-once delivery in a distributed system is best described as:",
          options: ["A standard feature of modern brokers", "Practically unachievable end to end; the workable approach is at-least-once delivery combined with idempotent consumers", "Only possible with Kafka", "The same as at-most-once"],
          answer: 1,
          explain: "Brokers can offer exactly-once within their own boundary; your side effects still need idempotency."
        },
        {
          q: "The outbox pattern solves:",
          options: ["Slow queues", "The dual-write problem: guaranteeing the database change and the published event either both happen or neither does, by writing the event in the same transaction and publishing it separately", "Message ordering", "Consumer scaling"],
          answer: 1,
          explain: "Writing to the database then publishing separately means a crash between the two leaves the system inconsistent."
        }
      ]
    },

    {
      id: "9.3",
      title: "Multi-Region, Multi-Environment and Multi-Tenancy",
      hours: 12,
      level: "mastery",
      demand: 4,
      tags: ["architecture", "scale", "resilience"],
      why: "These three decisions shape everything downstream and are extremely expensive to reverse. Being able to argue for or against each with concrete trade-offs is a defining senior capability.",
      outcomes: [
        "Decide whether multi-region is genuinely justified and design it if so",
        "Design tenancy isolation appropriate to the risk and the customers",
        "Manage many environments without exponential operational cost"
      ],
      concepts: [
        "Multi-region drivers: latency, availability, data residency; and the true cost in complexity and money",
        "Active-passive versus active-active; data replication and the consistency problem at the core of it",
        "Global load balancing, traffic steering, failover automation and split-brain risk",
        "Data residency and sovereignty constraints driving architecture",
        "Multi-tenancy models: shared everything, shared compute with isolated data, isolated per tenant; and the silo versus pool trade-off",
        "Noisy neighbour control, per-tenant quotas and per-tenant observability",
        "Tenant onboarding and offboarding automation, including data deletion",
        "Environment strategy: how many, how ephemeral, preview environments per pull request",
        "Configuration and secret management scaling across environments and regions",
        "Testing multi-region failover regularly rather than trusting the design"
      ],
      checklist: [
        "Write a decision document for or against multi-region for a real system, with cost figures",
        "Implement per-pull-request ephemeral preview environments with automatic teardown",
        "Design tenant isolation for a system with a written justification of the model chosen",
        "Add per-tenant metrics and quotas",
        "Run a region failover test and document the actual behaviour versus the design"
      ],
      lab: {
        title: "Preview Environments and Tenancy",
        steps: [
          "Automate an ephemeral environment per pull request with seeded data and a unique URL",
          "Automatic teardown on merge or after a TTL, with a cost report per environment",
          "Add tenant identifiers throughout logs, metrics and traces",
          "Implement per-tenant rate limits and prove noisy neighbour isolation under load",
          "Write labs/09-tenancy.md with the isolation model and its failure modes"
        ],
        proof: "Working preview environments with automatic teardown and demonstrated tenant isolation."
      },
      resources: [
        { label: "GCP multi-regional deployment patterns", url: "https://cloud.google.com/architecture/deploy-multi-region" },
        { label: "SaaS tenancy models (AWS guidance)", url: "https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/saas-lens.html" },
        { label: "Google Cloud Architecture Framework: reliability", url: "https://cloud.google.com/architecture/framework/reliability" }
      ],
      fullstack: "Preview environments per pull request are one of the largest single improvements you can make to a product team's review quality and confidence.",
      quiz: [
        {
          q: "The hardest part of active-active multi-region is usually:",
          options: ["DNS configuration", "Data: keeping state consistent across regions without unacceptable latency or conflict resolution complexity", "Load balancer cost", "Deploying to two places"],
          answer: 1,
          explain: "Stateless tiers replicate easily. The database is where multi-region either works or quietly corrupts."
        },
        {
          q: "Choosing a pooled (shared) multi-tenant model over a siloed one primarily trades:",
          options: ["Security for speed", "Lower cost and simpler operations for weaker isolation and higher blast radius per incident", "Nothing, it is strictly better", "Latency for consistency"],
          answer: 1,
          explain: "Pooled is efficient and operationally simpler; siloed gives isolation and easier compliance at much higher cost per tenant."
        }
      ]
    },

    {
      id: "9.4",
      title: "Platform Engineering and Developer Experience",
      hours: 12,
      level: "mastery",
      demand: 5,
      tags: ["platform", "devex", "idp"],
      why: "Platform engineering is where the DevOps job market is heading. The mandate shifts from doing infrastructure work for teams to building paved roads so teams do it themselves safely.",
      outcomes: [
        "Design a golden path that most teams genuinely want to use",
        "Measure and improve developer experience with data",
        "Avoid the classic failure of building a platform nobody adopts"
      ],
      concepts: [
        "Platform as a product: users, adoption, feedback loops, roadmaps, deprecation policy",
        "Golden paths and paved roads: opinionated defaults that are easier than the alternative",
        "Self-service: templates, scaffolding, service catalogs, Backstage and internal portals",
        "Abstraction level: hiding Kubernetes versus exposing it, and the escape hatch principle",
        "Developer experience metrics: onboarding time, lead time, time to first deploy, DevEx and SPACE frameworks",
        "Standardisation versus autonomy, and negotiating that boundary with teams",
        "Documentation as product: getting started, how-to, reference, explanation (Diataxis)",
        "Platform team operating model: enabling teams rather than gatekeeping",
        "Measuring adoption honestly, including the teams that route around you",
        "Common failure modes: building for imagined users, no escape hatch, mandatory adoption without value"
      ],
      checklist: [
        "Interview three developers about their biggest friction and write it down verbatim",
        "Build a scaffolding template that produces a fully wired service in under an hour",
        "Stand up a service catalog showing ownership, dependencies, dashboards and runbooks",
        "Measure time-to-first-deploy for a new service before and after",
        "Define an escape hatch so teams with unusual needs are not blocked"
      ],
      lab: {
        title: "Golden Path Platform",
        steps: [
          "Service template: app skeleton, CI, IaC, dashboards, alerts, SLO, runbook stub, ownership metadata",
          "One command or portal action creates the repo, infrastructure and pipeline",
          "Backstage or a simple catalog page listing every service with owner and links",
          "Document the paved road and the escape hatch clearly",
          "Onboard a real or simulated team and measure time to production"
        ],
        proof: "A new service from zero to deployed in under an hour, measured, with a catalog entry."
      },
      resources: [
        { label: "Backstage", url: "https://backstage.io/docs/overview/what-is-backstage" },
        { label: "Team Topologies", url: "https://teamtopologies.com/key-concepts" },
        { label: "Diataxis documentation framework", url: "https://diataxis.fr/" },
        { label: "DevEx framework paper (ACM Queue)", url: "https://queue.acm.org/detail.cfm?id=3595878" }
      ],
      fullstack: "Building tools that other engineers love is one of the highest-leverage things a senior or lead engineer can do, and it is visible to the whole organisation.",
      quiz: [
        {
          q: "The most common reason internal platforms fail is:",
          options: ["Poor technology choices", "They are built for assumed needs, made mandatory, and offer no escape hatch, so teams resent them and route around them", "Insufficient funding", "Lack of Kubernetes"],
          answer: 1,
          explain: "Adoption is the metric. A platform nobody chooses voluntarily is a tax, not a product."
        },
        {
          q: "A golden path should be:",
          options: ["The only allowed way to build", "The easiest and best-supported way, so most teams choose it willingly, with a documented escape hatch for genuine exceptions", "A set of documentation", "Enforced by policy alone"],
          answer: 1,
          explain: "Make the right thing the easy thing. Mandates without value create shadow infrastructure."
        }
      ]
    }
  ]
});

DEVOPS.registerStage({
  id: 10,
  title: "Senior and Lead: Judgement, Architecture and Influence",
  tagline: "The technical part gets you the interview. This gets you the role.",
  outcome: "You can design systems, justify trade-offs to any audience, raise the level of the people around you, and be trusted with the biggest decisions.",
  weeks: "Ongoing",
  modules: [

    {
      id: "10.1",
      title: "System Design for Full-Stack Engineers",
      hours: 20,
      level: "mastery",
      demand: 5,
      tags: ["architecture", "interview", "design"],
      why: "System design is the interview format for every senior and lead role, and more importantly it is the daily work. Your advantage over a pure infrastructure candidate is that you understand the application; your advantage over a pure developer is that you understand the substrate.",
      outcomes: [
        "Design a complete system from requirements to deployment topology under time pressure",
        "State and defend trade-offs rather than reciting architectures",
        "Estimate capacity, cost and failure modes on the spot"
      ],
      concepts: [
        "Requirements first: functional, non-functional, scale, latency budget, consistency needs, compliance",
        "Back-of-envelope estimation: QPS, storage growth, bandwidth, cost per month",
        "The standard building blocks: load balancer, stateless tier, cache, primary database, read replicas, queue, worker, object storage, CDN, search",
        "Data modelling decisions: relational versus document versus key-value versus columnar, and the actual criteria",
        "Sharding, partitioning, replication, and read/write scaling paths",
        "Caching layers and the invalidation strategy for each",
        "Failure analysis: what happens when each component dies, and the degraded mode",
        "Evolution: how the design changes at 10x and 100x, and what you would deliberately not build yet",
        "Cost as a design constraint stated explicitly",
        "Communicating a design: diagram, narrative, trade-off table, decision record",
        "Classic exercises: URL shortener, rate limiter, news feed, chat, video upload, notification system, multi-tenant SaaS"
      ],
      checklist: [
        "Complete 10 system design exercises in writing, timed at 45 minutes each",
        "For each, include capacity estimates, a failure table and a monthly cost estimate",
        "Design your own current product as if starting fresh, and list what you would change",
        "Practise explaining one design to a non-technical person in 3 minutes",
        "Get feedback on at least two designs from a more senior engineer or a study partner"
      ],
      lab: {
        title: "Design Portfolio",
        steps: [
          "Create designs/ in this repo with one document per exercise",
          "Standard template: requirements, estimates, architecture diagram, data model, failure modes, cost, evolution plan, trade-offs rejected",
          "Diagram everything as code with Mermaid so it lives in git",
          "Include one design for something you have actually built and operate",
          "Review your first design after the tenth and note how your thinking changed"
        ],
        proof: "Ten written designs using a consistent template, with diagrams and cost estimates."
      },
      resources: [
        { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
        { label: "Google Cloud Architecture Center", url: "https://cloud.google.com/architecture" },
        { label: "AWS Builders Library", url: "https://aws.amazon.com/builders-library/" },
        { label: "Mermaid diagrams", url: "https://mermaid.js.org/" }
      ],
      fullstack: "This is the module that most directly earns the senior and lead title. Everything else in this path becomes evidence you can draw on during these conversations.",
      quiz: [
        {
          q: "The strongest opening move in a system design interview is:",
          options: ["Drawing the architecture immediately", "Clarifying requirements, scale, and non-functional constraints, then estimating, before drawing anything", "Naming the databases you would use", "Describing your previous project"],
          answer: 1,
          explain: "Designing before understanding constraints is the most common failure, and interviewers are explicitly watching for it."
        },
        {
          q: "A strong candidate demonstrates seniority mainly by:",
          options: ["Knowing the most technologies", "Explicitly naming trade-offs, stating what they would deliberately not build yet, and explaining under what conditions they would change the decision", "Designing for maximum scale immediately", "Avoiding any single point of failure"],
          answer: 1,
          explain: "Judgement about what not to build is the clearest signal of experience."
        }
      ]
    },

    {
      id: "10.2",
      title: "Technical Writing, ADRs and Decision Records",
      hours: 8,
      level: "mastery",
      demand: 4,
      tags: ["writing", "communication", "leadership"],
      why: "At senior level your influence scales through writing, because you cannot be in every conversation. A clear design document persuades people you will never meet and outlives every meeting you attend.",
      outcomes: [
        "Write an RFC or design doc that gets a decision made",
        "Record architectural decisions so future engineers understand the why",
        "Write documentation people actually read"
      ],
      concepts: [
        "Architecture Decision Records: context, options considered, decision, consequences",
        "RFC and design doc process: circulation, feedback, decision, archiving",
        "Writing for the audience: engineers, managers, executives, auditors need different documents",
        "Leading with the conclusion; the inverted pyramid",
        "Making trade-offs explicit in a comparison table rather than prose",
        "Diataxis: tutorials, how-to guides, reference, explanation - and never mixing them",
        "Runbooks that work at 3am for someone who is not you",
        "Postmortems as a writing discipline",
        "Documentation maintenance: docs as code, review, and deleting what is stale",
        "Written communication in incidents: status updates that reduce panic"
      ],
      checklist: [
        "Write five ADRs for decisions you have already made, retroactively",
        "Write one full design doc for a change you want to make and circulate it for review",
        "Rewrite your worst runbook so that a new engineer could follow it under stress",
        "Write a one-page summary of a technical topic for a non-technical stakeholder",
        "Set up docs as code with review in this repository"
      ],
      lab: {
        title: "Decision Log",
        steps: [
          "Create decisions/ with an ADR template",
          "Backfill every significant choice in this learning path: cloud, IaC tool, deployment model, observability stack",
          "Each ADR must include options rejected and the conditions under which you would revisit",
          "Write one full RFC proposing a change, with a cost and risk section",
          "Ask someone to read it and record whether they could act on it without asking you questions"
        ],
        proof: "A decision log with at least eight ADRs and one reviewed RFC."
      },
      resources: [
        { label: "Architecture decision records", url: "https://adr.github.io/" },
        { label: "Diataxis", url: "https://diataxis.fr/" },
        { label: "Google technical writing courses", url: "https://developers.google.com/tech-writing" }
      ],
      fullstack: "Writing is the highest-leverage skill for a lead. It is also the one most engineers neglect, which makes it a fast differentiator.",
      quiz: [
        {
          q: "The most valuable section of an ADR is usually:",
          options: ["The decision itself", "The context and the consequences, including options rejected, because future engineers need the why and the conditions for revisiting", "The date", "The author"],
          answer: 1,
          explain: "The decision is often obvious from the code; the reasoning is what is otherwise lost forever."
        },
        {
          q: "A good runbook is written for:",
          options: ["The person who built the system", "A competent engineer who has never seen the system, under stress, at 3am, with exact commands and expected outputs", "Auditors", "New hires only"],
          answer: 1,
          explain: "If it assumes your context, it fails exactly when it is needed."
        }
      ]
    },

    {
      id: "10.3",
      title: "Leading Without Authority: Review, Mentoring and Team Practice",
      hours: 10,
      level: "mastery",
      demand: 4,
      tags: ["leadership", "mentoring", "process"],
      why: "The step from senior to lead is not more technical depth; it is raising the output of everyone around you. This is learnable and most engineers never deliberately practise it.",
      outcomes: [
        "Give code and design reviews that teach rather than just gatekeep",
        "Mentor effectively without doing the work for people",
        "Introduce a process change that the team actually adopts"
      ],
      concepts: [
        "Code review as teaching: asking questions, separating blocking from non-blocking, praising good work",
        "Review latency as a team bottleneck; small pull requests as the real fix",
        "Design review facilitation: getting quiet people to speak, avoiding the loudest-voice outcome",
        "Mentoring: setting stretch tasks, letting people struggle productively, feedback that is specific and kind",
        "Delegation: giving away the work you are best at, on purpose",
        "Driving change through influence: pilot, measure, show results, expand",
        "Managing up: making risk visible to management in their language",
        "Estimation and planning honestly, including uncertainty ranges",
        "Handling disagreement: disagree and commit, and knowing which hill matters",
        "Interviewing and hiring: assessing others sharpens your own standards",
        "Sustainable pace, on-call fairness, and protecting the team from unbounded work"
      ],
      checklist: [
        "Review 20 pull requests with explicit blocking versus non-blocking labels on each comment",
        "Mentor someone through a task you could do in an hour, without taking it over",
        "Propose a process change with a pilot, a metric and a review date",
        "Present a technical risk to a non-technical stakeholder and get a decision",
        "Run a retrospective that produces one change that actually happens"
      ],
      lab: {
        title: "Lead a Change",
        steps: [
          "Pick one real problem in your current team or project",
          "Write a short proposal with the problem, the evidence, the proposed change and the success metric",
          "Run it as a time-boxed pilot",
          "Measure and report the outcome honestly, including if it failed",
          "Write it up in notes/10-leading-change.md as a case study for interviews"
        ],
        proof: "A written case study of a change you drove, with measured outcome."
      },
      resources: [
        { label: "The Staff Engineer's Path (concepts)", url: "https://noidea.dog/staff" },
        { label: "Google engineering practices: code review", url: "https://google.github.io/eng-practices/review/" },
        { label: "Team Topologies", url: "https://teamtopologies.com/key-concepts" }
      ],
      fullstack: "Every lead interview asks for examples of influence, mentoring and driving change. Having deliberately practised them means you have real answers instead of improvised ones.",
      quiz: [
        {
          q: "The most effective way to reduce code review latency is usually:",
          options: ["Requiring more reviewers", "Making pull requests much smaller, since review effort and delay grow non-linearly with size", "Adding review deadlines", "Automating approvals"],
          answer: 1,
          explain: "Large pull requests get shallow reviews and long waits. Small ones get fast, careful attention."
        },
        {
          q: "Effective mentoring on a task means:",
          options: ["Doing it together so it is done correctly", "Setting the context and constraints, letting them struggle productively, and reviewing rather than taking over", "Assigning only easy work", "Writing detailed step-by-step instructions"],
          answer: 1,
          explain: "Taking over is faster once and slower forever. Growth requires productive struggle with a safety net."
        }
      ]
    },

    {
      id: "10.4",
      title: "Career Positioning: Certifications, Portfolio and Interviews",
      hours: 12,
      level: "mastery",
      demand: 5,
      tags: ["career", "interview", "portfolio"],
      why: "Skill that nobody can see does not convert into offers. This module turns everything you built in this path into evidence a hiring manager can evaluate in ten minutes.",
      outcomes: [
        "Present a portfolio that proves capability rather than claiming it",
        "Pass DevOps and SRE interview formats reliably",
        "Choose certifications that are worth the time and skip the ones that are not"
      ],
      concepts: [
        "Certifications worth considering: Google Professional Cloud DevOps Engineer or Cloud Architect, AWS Solutions Architect Associate, CKA and CKAD, HashiCorp Terraform Associate; and their honest signalling value",
        "Portfolio over certificates: public repositories, write-ups, measurable outcomes",
        "The results-based CV: what you changed, by how much, measured how",
        "Interview formats: Linux and networking troubleshooting, live debugging, system design, IaC exercise, incident scenario, behavioural",
        "STAR answers built from your labs and postmortems in this path",
        "Take-home exercises: scoping them, and knowing when to decline",
        "Salary research, levelling frameworks, and negotiating with evidence",
        "Remote and international markets; where GCP versus AWS skills are in demand",
        "Contributing to open source as credibility",
        "Continuous learning after the path: release notes, incident reports from other companies, conference talks",
        "Building a public presence: writing up what you learned as you go"
      ],
      checklist: [
        "Rewrite your CV so every bullet has a measurable outcome",
        "Publish three write-ups from labs in this path, with real numbers",
        "Do 10 mock interview questions covering Linux, Kubernetes, cloud and design out loud",
        "Prepare six STAR stories drawn from your own labs, incidents and changes",
        "Pick at most two certifications and schedule them"
      ],
      lab: {
        title: "The Evidence Package",
        steps: [
          "A public repository containing your infrastructure, pipelines and documentation from the capstone projects",
          "A README that a hiring manager can read in five minutes and understand what you can do",
          "Three technical write-ups with before/after numbers: cost, latency, deploy time, MTTR",
          "A one-page skills matrix mapped to common job requirements",
          "Do one real interview, even if you do not want the job, and write down what you got wrong"
        ],
        proof: "A public portfolio repo plus three published write-ups with measurable results."
      },
      resources: [
        { label: "Google Cloud certifications", url: "https://cloud.google.com/learn/certification" },
        { label: "CNCF certifications (CKA/CKAD/CKS)", url: "https://www.cncf.io/training/certification/" },
        { label: "HashiCorp certifications", url: "https://developer.hashicorp.com/certifications" },
        { label: "Levels.fyi for compensation data", url: "https://www.levels.fyi/" }
      ],
      fullstack: "Everything in this path was designed to produce artifacts. This module is where you collect them into a case that a stranger can evaluate quickly.",
      quiz: [
        {
          q: "The strongest evidence of DevOps capability for a hiring manager is usually:",
          options: ["A list of certifications", "Working systems and write-ups with measured outcomes, such as cutting deploy time or cost by a specific amount", "Years of experience", "Knowing the most tools"],
          answer: 1,
          explain: "Certifications open doors and prove breadth; measurable outcomes prove you can actually do the job."
        },
        {
          q: "A strong CV bullet looks like:",
          options: ["Responsible for CI/CD pipelines", "Cut PR feedback time from 22 to 6 minutes by caching and test sharding, raising deploy frequency from weekly to daily", "Expert in Kubernetes, Terraform and AWS", "Worked in an agile team"],
          answer: 1,
          explain: "Action, mechanism, measured result. Responsibility statements say nothing about competence."
        }
      ]
    }
  ]
});

DEVOPS.registerProjects([
  {
    id: "p1",
    title: "Capstone 1: Ship a Product Alone, End to End",
    after: "Stage 4",
    weeks: "2-3 weeks",
    summary: "Prove you can take a real web application from empty repository to production on your own, with everything automated. This is the smallest complete version of the goal 'build web, app and webapp by myself'.",
    requirements: [
      "A real application: web frontend, API, database, background jobs",
      "Everything in code: no console clicking, provable by rebuilding from scratch",
      "CI on every pull request, CD to production on merge",
      "Custom domain with automatic TLS",
      "Secrets in a secret manager, no credentials in the repository",
      "Basic monitoring, an uptime alert and one dashboard",
      "A README a stranger could follow to deploy their own copy",
      "Documented monthly cost"
    ],
    stretch: [
      "Destroy the entire environment and rebuild from git in under 30 minutes",
      "Add a preview environment per pull request",
      "Add a mobile client or PWA consuming the same API"
    ],
    proves: "Autonomy. You are not blocked by anyone to deliver a product."
  },
  {
    id: "p2",
    title: "Capstone 2: Production-Grade Kubernetes Platform",
    after: "Stage 6",
    weeks: "4-5 weeks",
    summary: "Run multiple services on Kubernetes with GitOps, progressive delivery and full automation. This is the artifact that most directly matches senior DevOps job descriptions.",
    requirements: [
      "GKE cluster provisioned with IaC, private nodes, workload identity",
      "Three services deployed via Argo CD from a config repository",
      "Helm or Kustomize with a single chart per service across three environments",
      "Canary deployments with automated metric analysis and automatic rollback",
      "Signed images, admission policy rejecting unsigned or unapproved images",
      "Default-deny network policies, restricted pod security standards",
      "Secrets via External Secrets from Secret Manager",
      "Full cluster rebuild from git, timed and documented"
    ],
    stretch: [
      "Add a service mesh with mTLS and measure the overhead",
      "Multi-cluster with ApplicationSets",
      "A custom operator managing an internal resource type"
    ],
    proves: "You can operate the stack that most mid-to-large companies actually run."
  },
  {
    id: "p3",
    title: "Capstone 3: Observability and SRE Practice",
    after: "Stage 7",
    weeks: "3-4 weeks",
    summary: "Turn a running system into an observable, measured, defensible one with SLOs, alerting and rehearsed incident response.",
    requirements: [
      "OpenTelemetry instrumentation across all services with correlated logs, metrics and traces",
      "SLIs and SLOs for at least two user journeys with documented measurement queries",
      "Multi-burn-rate alerting wired to a real notification channel",
      "Golden signals dashboards with deploy annotations and runbook links",
      "Runbooks for the top five alerts",
      "One game day executed with a written blameless postmortem and completed action items",
      "A load test that identifies the system's breakpoint and the saturated resource"
    ],
    stretch: [
      "Automated rollback triggered by SLO burn rate",
      "Continuous profiling in production",
      "Cost analysis of the observability stack itself with a reduction plan"
    ],
    proves: "You can be trusted with production reliability, which is what SRE hiring tests for."
  },
  {
    id: "p4",
    title: "Capstone 4: Security and Compliance Hardening",
    after: "Stage 8",
    weeks: "3 weeks",
    summary: "Take the platform you built and make it defensible: least privilege, signed supply chain, contained blast radius, and evidence for an auditor.",
    requirements: [
      "Threat model with implemented and verified mitigations",
      "Zero long-lived cloud credentials anywhere, including CI",
      "SBOM and provenance for every artifact, verified at admission",
      "Default-deny ingress and egress with documented exceptions",
      "Ten automated compliance controls with an evidence report",
      "A tested restore drill and an immutable backup strategy",
      "A CVE drill: identify every affected service in under 15 minutes"
    ],
    stretch: [
      "Runtime detection with Falco and a tested detection rule",
      "Identity-aware proxy replacing all SSH access",
      "A written security questionnaire response for an imaginary enterprise customer"
    ],
    proves: "You reduce risk, which is what turns an engineer into a trusted one."
  },
  {
    id: "p5",
    title: "Capstone 5: Internal Platform and Golden Path",
    after: "Stage 9",
    weeks: "3-4 weeks",
    summary: "Build the paved road: a self-service path from idea to production that another engineer can use without asking you anything.",
    requirements: [
      "Service scaffolding template producing app, CI, IaC, dashboards, alerts and runbook",
      "One command or portal action from nothing to a deployed service",
      "Service catalog with ownership, dependencies and links",
      "Preview environment per pull request with automatic teardown and cost reporting",
      "Cost visibility per service and per environment",
      "Documentation following Diataxis with a clearly stated escape hatch",
      "Measured time-to-first-deploy for a new service, under one hour"
    ],
    stretch: [
      "Backstage portal with software templates",
      "A custom operator or Crossplane composition backing the golden path",
      "Adoption metrics and a feedback loop from real users"
    ],
    proves: "Platform engineering capability, which is the fastest-growing part of the market."
  },
  {
    id: "p6",
    title: "Capstone 6: The Evidence Package",
    after: "Stage 10",
    weeks: "1-2 weeks",
    summary: "Convert everything above into something a hiring manager or a client can evaluate in ten minutes.",
    requirements: [
      "Public repository with the infrastructure, pipelines and docs from the capstones",
      "Three technical write-ups with before and after numbers",
      "Ten system design documents using a consistent template",
      "A decision log with at least eight ADRs",
      "A CV where every bullet has a measured outcome",
      "Six prepared STAR stories drawn from your own labs and incidents"
    ],
    stretch: [
      "Publish the write-ups publicly and get feedback",
      "Give a talk or write a long-form article on one topic",
      "Complete one certification aligned with your target market"
    ],
    proves: "That everything else is real."
  }
]);

DEVOPS.registerGlossary([
  { term: "Blast radius", def: "How much is affected when something fails or a change goes wrong. Reducing it is the central goal of most infrastructure design decisions." },
  { term: "Idempotency", def: "Running an operation multiple times has the same effect as running it once. The property that makes automation safe to retry." },
  { term: "Reconciliation loop", def: "Continuously comparing desired state to actual state and acting to close the gap. The core pattern behind Kubernetes controllers and IaC." },
  { term: "Drift", def: "Divergence between the state described in code and the real state of the infrastructure, usually caused by manual changes." },
  { term: "SLI / SLO / SLA", def: "Indicator (the measurement), Objective (the internal target), Agreement (the contractual promise with consequences)." },
  { term: "Error budget", def: "The amount of unreliability allowed by an SLO, used as a currency to decide between shipping features and improving reliability." },
  { term: "RPO / RTO", def: "Recovery Point Objective is how much data you may lose; Recovery Time Objective is how long recovery may take." },
  { term: "DORA metrics", def: "Deployment frequency, lead time for changes, change failure rate and failed deployment recovery time. The standard delivery performance benchmark." },
  { term: "Toil", def: "Manual, repetitive, automatable work that scales with system size and produces no lasting value. Reducing it is the DevOps mandate." },
  { term: "Golden path", def: "The supported, opinionated, easiest way to build and ship something in an organisation." },
  { term: "GitOps", def: "Git as the single source of truth for declared system state, with an in-cluster agent continuously reconciling reality to it." },
  { term: "Progressive delivery", def: "Releasing to a growing subset of traffic or users with automated analysis and abort, rather than all at once." },
  { term: "Cardinality", def: "The number of unique label combinations on a metric. High cardinality is the most common way to overwhelm a metrics system." },
  { term: "Supply chain security", def: "Securing everything that goes into an artifact: dependencies, base images, build systems and CI, not just your own source code." },
  { term: "SBOM", def: "Software Bill of Materials: the machine-readable inventory of components in an artifact, used to answer impact questions during a CVE event." },
  { term: "Least privilege", def: "Granting the minimum permissions needed to do the job, for the shortest time necessary." },
  { term: "Zero trust", def: "Authorising every request based on verified identity rather than trusting anything because of its network location." },
  { term: "Immutable infrastructure", def: "Servers and images are replaced rather than modified in place, so running state always matches a known artifact." },
  { term: "Expand-contract migration", def: "Adding new schema, migrating with both present, then removing the old, so every intermediate deployment is backward compatible." },
  { term: "Backpressure", def: "Signalling upstream to slow down when a system is saturated, instead of accepting work it cannot complete." },
  { term: "Paved road / platform as product", def: "Treating internal developer tooling as a product with users, adoption metrics and a roadmap rather than a mandate." }
]);
