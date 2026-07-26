/* Part 3 — Delivery, Reliability, Security: Stage 6, 7, 8 */

DEVOPS.registerStage({
  id: 6,
  title: "CI/CD, Release Engineering and GitOps",
  tagline: "The pipeline is the product you give other engineers.",
  outcome: "You can build a pipeline that takes a commit to production safely, quickly, reversibly and with an audit trail.",
  weeks: "5-6 weeks part-time",
  modules: [

    {
      id: "6.1",
      title: "CI Fundamentals and Pipeline Design",
      hours: 12,
      level: "foundation",
      demand: 5,
      tags: ["ci", "pipelines"],
      why: "A slow, flaky pipeline poisons a team's entire engineering culture: people batch changes, skip tests and merge on faith. Pipeline design is genuinely a design discipline, not configuration copy-paste.",
      outcomes: [
        "Design a pipeline with correct stage ordering, caching and parallelism",
        "Diagnose and eliminate flaky tests and slow builds",
        "Define what must block a merge and what must not"
      ],
      concepts: [
        "Pipeline stages: lint, build, unit test, package, integration test, security scan, deploy, verify",
        "Fail fast ordering: cheapest and most likely to fail first",
        "Caching: dependency caches, build caches, container layer caching, cache keys and invalidation",
        "Parallelism, matrix builds, sharding tests, and the cost/latency trade-off",
        "Artifacts: build once, promote the same artifact through environments, never rebuild per environment",
        "Ephemeral versus persistent runners; self-hosted runners and their security implications",
        "Flakiness: quarantine, retry policy, and treating flaky tests as bugs",
        "Merge queues and keeping trunk green with many contributors",
        "Feedback time targets: PR feedback under 10 minutes is the goal",
        "Pipeline as code, reusable workflows, and avoiding copy-paste sprawl across repos"
      ],
      checklist: [
        "Measure your current pipeline: total time, time per stage, flake rate",
        "Cut PR feedback time by half using caching and parallelism",
        "Implement build-once-promote-many so the same artifact reaches production",
        "Quarantine flaky tests and track them as issues rather than retrying blindly",
        "Define and document the required checks for merge"
      ],
      lab: {
        title: "Pipeline Performance Rebuild",
        steps: [
          "Baseline the existing pipeline with per-stage timings",
          "Reorder for fail-fast, add dependency and layer caching",
          "Parallelise the test suite into shards",
          "Produce one immutable artifact tagged with the git SHA and promote it",
          "Record before and after numbers in labs/06-pipeline-report.md"
        ],
        proof: "A documented before/after with at least a 50 percent reduction in feedback time."
      },
      resources: [
        { label: "Continuous Delivery principles", url: "https://continuousdelivery.com/principles/" },
        { label: "GitHub Actions caching", url: "https://docs.github.com/en/actions/using-workflows/caching-dependencies-to-speed-up-workflows" },
        { label: "Google testing blog on flaky tests", url: "https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html" }
      ],
      fullstack: "Pipeline speed is the most direct lever on team throughput. Owning it is a visible, high-credibility contribution for a lead.",
      quiz: [
        {
          q: "Why build the artifact once and promote it rather than rebuilding per environment?",
          options: ["It is faster only", "Rebuilding can produce a different artifact, so what you tested is not what you shipped; promotion guarantees identity", "Registries charge per build", "It is required by GitOps"],
          answer: 1,
          explain: "Different dependency resolution, base image drift or timestamps can change a rebuild. Test one artifact, ship that artifact."
        },
        {
          q: "The correct response to a flaky test is:",
          options: ["Add automatic retries and move on", "Quarantine it out of the blocking path and fix it as a real bug, because silent retries hide genuine race conditions", "Delete it", "Increase the timeout"],
          answer: 1,
          explain: "Retry-on-fail is how real intermittent production bugs get masked for months."
        }
      ]
    },

    {
      id: "6.2",
      title: "GitHub Actions in Depth (and CI Ecosystem Awareness)",
      hours: 14,
      level: "core",
      demand: 5,
      tags: ["github-actions", "ci", "cloudbuild"],
      why: "GitHub Actions is now the most common CI system in postings, and it is also the one with the most security footguns. Deep knowledge here is directly employable and directly protects you.",
      outcomes: [
        "Write secure, reusable, composable workflows",
        "Deploy to GCP from Actions with no stored credentials",
        "Map your knowledge onto GitLab CI, Cloud Build and Jenkins when required"
      ],
      concepts: [
        "Workflow syntax: events, jobs, steps, needs, outputs, matrix, concurrency groups",
        "Reusable workflows versus composite actions; sharing across an organisation",
        "Environments, required reviewers, deployment protection rules",
        "OIDC federation to GCP and AWS; eliminating long-lived secrets",
        "Security: pull_request_target risks, untrusted input injection into run steps, pinning actions to SHAs, permissions: read-all by default",
        "Self-hosted runners: isolation, ephemeral runners, and why a shared persistent runner is dangerous",
        "Caching, artifacts, and passing data between jobs",
        "Concurrency control to prevent overlapping deploys",
        "Cost and queue-time management on large repos",
        "Ecosystem mapping: GitLab CI stages and rules, Cloud Build steps and substitutions, Jenkins declarative pipelines, Argo Workflows"
      ],
      checklist: [
        "Convert a duplicated workflow into a reusable workflow used by two repositories",
        "Deploy to GCP via Workload Identity Federation with zero secrets stored",
        "Pin every third-party action to a commit SHA and set minimal token permissions",
        "Add a concurrency group so two deploys cannot run at once",
        "Reimplement one pipeline in GitLab CI or Cloud Build to learn the mapping"
      ],
      lab: {
        title: "Secure Deployment Workflow",
        steps: [
          "Reusable workflow: build, scan, sign, push, deploy",
          "OIDC to GCP with a service account scoped to a single environment and branch",
          "Environment protection requiring manual approval for production",
          "All actions SHA-pinned, permissions minimised, secrets scanned",
          "Add a security review note in labs/06-actions-security.md listing each risk and mitigation"
        ],
        proof: "A production deploy from Actions with no stored cloud credentials and approval gating."
      },
      resources: [
        { label: "GitHub Actions documentation", url: "https://docs.github.com/en/actions" },
        { label: "Security hardening for GitHub Actions", url: "https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions" },
        { label: "Google Cloud auth action", url: "https://github.com/google-github-actions/auth" },
        { label: "Cloud Build documentation", url: "https://cloud.google.com/build/docs" }
      ],
      fullstack: "Owning CI security is a genuinely senior responsibility: a compromised pipeline is a compromised production environment, regardless of how good your application code is.",
      quiz: [
        {
          q: "Why is interpolating an untrusted value like a PR title directly into a run step dangerous?",
          options: ["It breaks YAML", "It allows shell command injection into the runner, which has access to tokens and possibly cloud credentials", "It slows the job", "It is not dangerous"],
          answer: 1,
          explain: "Pass untrusted values via environment variables and quote them; never interpolate directly into shell."
        },
        {
          q: "Best practice for third-party actions in a security-sensitive pipeline?",
          options: ["Use @main for latest fixes", "Pin to a full commit SHA and review updates, since tags are mutable and can be repointed to malicious code", "Use @v1 tags only", "Fork every action"],
          answer: 1,
          explain: "Tag mutability has been used in real supply chain attacks against CI systems."
        }
      ]
    },

    {
      id: "6.3",
      title: "Deployment Strategies and Progressive Delivery",
      hours: 12,
      level: "advanced",
      demand: 5,
      tags: ["deployment", "canary", "release"],
      why: "The ability to release without fear is the entire point of DevOps. Deployment strategy is what converts a risky big-bang release into a boring, reversible, incremental event.",
      outcomes: [
        "Choose and implement the right rollout strategy for a given risk profile",
        "Automate rollback based on real signals rather than a human noticing",
        "Separate deployment from release using feature flags"
      ],
      concepts: [
        "Rolling, blue-green, canary, shadow/dark traffic, A/B; the trade-offs of each",
        "Deploy versus release: shipping code dark and enabling with a flag",
        "Feature flags: lifecycle, cleanup debt, kill switches, per-tenant targeting",
        "Automated analysis: comparing canary metrics against baseline, promotion and abort criteria",
        "Progressive delivery tooling: Argo Rollouts, Flagger",
        "Database changes as the hard part: backward compatible migrations, dual writes, backfills",
        "Rollback versus roll forward, and why some changes cannot be rolled back",
        "Post-deploy verification: smoke tests, synthetic checks, error budget gating",
        "Deployment windows, freezes, and why continuous deployment beats a Friday ban",
        "Multi-region and multi-tenant rollout sequencing, canary by region or by cohort"
      ],
      checklist: [
        "Implement a canary release with automated metric analysis and automatic abort",
        "Do a blue-green deployment with an instant traffic switch and a tested rollback",
        "Ship one feature behind a flag, enable it for 1 percent, then everyone, then remove the flag",
        "Practise a rollback under time pressure and record how long it took",
        "Write the rule for what conditions automatically abort a rollout"
      ],
      lab: {
        title: "Automated Canary with Abort",
        steps: [
          "Deploy an app with Argo Rollouts or Flagger",
          "Canary steps: 5 percent, 25 percent, 50 percent, 100 percent with analysis between steps",
          "Analysis on error rate and p95 latency against the stable version",
          "Deploy a deliberately broken version and confirm it aborts automatically without human action",
          "Record the total exposure time of the bad version in labs/06-canary.md"
        ],
        proof: "A bad deployment automatically aborted, with the blast radius measured in requests affected."
      },
      resources: [
        { label: "Argo Rollouts", url: "https://argo-rollouts.readthedocs.io/" },
        { label: "Flagger", url: "https://docs.flagger.app/" },
        { label: "Martin Fowler on feature toggles", url: "https://martinfowler.com/articles/feature-toggles.html" }
      ],
      fullstack: "Progressive delivery is a product skill as much as an infrastructure one. It lets you ship to real users incrementally, which is how good products are actually built.",
      quiz: [
        {
          q: "Deploy and release are separated primarily so that:",
          options: ["Deployments happen faster", "Code can reach production inactive, and exposure is controlled independently by flags, making rollback instant and blast radius controllable", "You need fewer environments", "Tests can be skipped"],
          answer: 1,
          explain: "Turning a feature off is far faster and safer than redeploying, and it decouples engineering cadence from launch dates."
        },
        {
          q: "Which change usually cannot be rolled back by redeploying the previous version?",
          options: ["A CSS change", "A destructive database migration that dropped a column", "A new API endpoint", "A config value change"],
          answer: 1,
          explain: "This is why expand-contract migrations matter: never destroy until nothing references it and you are confident you will not roll back."
        }
      ]
    },

    {
      id: "6.4",
      title: "GitOps with Argo CD and Flux",
      hours: 12,
      level: "advanced",
      demand: 5,
      tags: ["gitops", "argocd", "kubernetes"],
      why: "GitOps has become the default deployment model for Kubernetes: git as the single source of truth, an agent continuously reconciling the cluster to it. It gives you audit trail, drift correction and disaster recovery almost for free.",
      outcomes: [
        "Run a GitOps deployment model for multiple clusters and environments",
        "Handle secrets, promotion and rollback within a pull-based model",
        "Explain honestly when GitOps adds ceremony without benefit"
      ],
      concepts: [
        "Push versus pull deployment; why pull removes cluster credentials from CI",
        "Argo CD: Applications, ApplicationSets, projects, sync policies, self-heal, prune",
        "Flux: sources, kustomizations, image automation controllers",
        "Repository structure: app repo versus config repo, and why separating them helps",
        "Promotion between environments as a commit or a PR, with full audit history",
        "Drift detection and auto-remediation; when auto-heal is dangerous",
        "Secrets in GitOps: sealed secrets, SOPS, External Secrets - never plaintext in git",
        "Sync waves, hooks and ordering dependencies",
        "Multi-cluster fleet management with ApplicationSets and cluster generators",
        "Disaster recovery: rebuilding an entire cluster from git"
      ],
      checklist: [
        "Bootstrap Argo CD and deploy an app from a config repository",
        "Make a manual change in the cluster and watch it be reverted automatically",
        "Promote a change from staging to production via a pull request",
        "Rebuild a deleted cluster's workloads entirely from git and time it",
        "Wire secrets through External Secrets so nothing sensitive is committed"
      ],
      lab: {
        title: "Cluster from Git",
        steps: [
          "Config repo with base and per-environment overlays for three apps",
          "Argo CD with ApplicationSets generating apps per environment",
          "Image updater or CI commit bumping the digest on new builds",
          "Delete the cluster entirely, recreate it, and restore all workloads from git",
          "Record the recovery time in labs/06-gitops-dr.md"
        ],
        proof: "A measured full-cluster rebuild from git alone."
      },
      resources: [
        { label: "Argo CD documentation", url: "https://argo-cd.readthedocs.io/" },
        { label: "Flux documentation", url: "https://fluxcd.io/flux/" },
        { label: "OpenGitOps principles", url: "https://opengitops.dev/" }
      ],
      fullstack: "Git as the declarative source of truth, with continuous reconciliation, is the same idea as IaC and Kubernetes controllers. Seeing the pattern for the third time is when it becomes instinct.",
      quiz: [
        {
          q: "A key security advantage of pull-based GitOps:",
          options: ["Git is encrypted", "CI never needs cluster admin credentials, because the in-cluster agent pulls changes itself", "It removes the need for RBAC", "Deploys are faster"],
          answer: 1,
          explain: "Push-based CI needs powerful cluster credentials stored outside the cluster; pull-based inverts that trust direction."
        },
        {
          q: "Auto-heal (self-heal) in Argo CD can be dangerous when:",
          options: ["Never, it is always correct", "An operator must make a genuine emergency manual change, which will be reverted within minutes unless the change is also committed", "It uses too much CPU", "The repo is private"],
          answer: 1,
          explain: "Teams need a documented break-glass process, otherwise the agent fights the humans during an incident."
        }
      ]
    },

    {
      id: "6.5",
      title: "Release Engineering, Versioning and Artifacts",
      hours: 8,
      level: "core",
      demand: 4,
      tags: ["release", "versioning", "artifacts"],
      why: "Once you have many services, releases need to be traceable: which commit, which artifact, which environment, which change caused the incident. Release engineering is how you answer that in seconds instead of hours.",
      outcomes: [
        "Trace any running container back to a commit and a build",
        "Automate versioning and changelogs",
        "Manage artifact retention, promotion and cost"
      ],
      concepts: [
        "Semantic versioning, calendar versioning, and when each fits",
        "Conventional commits driving automated version bumps and changelogs",
        "Immutable artifact identity: digests, not tags; embedding build metadata in the image",
        "Artifact repositories: container registries, package registries, retention and cleanup policies",
        "Provenance: build attestations linking artifact to source commit and builder (SLSA levels)",
        "Release notes and communication that non-engineers can read",
        "Monorepo release strategy: affected-only builds, dependency graph awareness",
        "Environment promotion records and deployment audit history",
        "Hotfix process that does not bypass all safety"
      ],
      checklist: [
        "Make every deployed artifact traceable to a commit via a label or endpoint",
        "Automate version bumping and changelog generation from commit messages",
        "Add a retention policy to your registry and measure the storage saved",
        "Generate a provenance attestation and verify it before deploy",
        "Write a hotfix procedure that keeps the critical safety checks"
      ],
      lab: {
        title: "Traceable Releases",
        steps: [
          "Embed git SHA, build time and version into the image and expose them at /version",
          "Automate releases with semantic-release or equivalent",
          "Add cosign attestations tying the image to its source commit",
          "Add registry retention keeping only referenced and recent images",
          "Build a small dashboard or command showing what version is running in each environment"
        ],
        proof: "A single command that reports what is running everywhere, with commit links."
      },
      resources: [
        { label: "SLSA framework", url: "https://slsa.dev/" },
        { label: "Semantic Versioning", url: "https://semver.org/" },
        { label: "Artifact Registry", url: "https://cloud.google.com/artifact-registry/docs" }
      ],
      fullstack: "During an incident, the first question is always what changed. Being the person whose systems can answer instantly is worth enormous credibility.",
      quiz: [
        {
          q: "Why deploy by image digest rather than by tag in production?",
          options: ["Digests are shorter", "Tags are mutable and can be repointed, so digest pinning guarantees the exact bytes you tested are what runs", "Tags cost more", "Digests deploy faster"],
          answer: 1,
          explain: "latest and even versioned tags can be overwritten. Digests are content-addressed and immutable."
        },
        {
          q: "SLSA provenance primarily gives you:",
          options: ["Faster builds", "Verifiable evidence of how and from what source an artifact was built, so you can detect tampering in the supply chain", "Smaller images", "Automatic vulnerability fixes"],
          answer: 1,
          explain: "It answers 'can I prove this binary came from this commit built by this trusted builder'."
        }
      ]
    }
  ]
});

DEVOPS.registerStage({
  id: 7,
  title: "Observability and Site Reliability Engineering",
  tagline: "You cannot operate what you cannot see, and you cannot improve what you do not measure.",
  outcome: "You can instrument a system, define meaningful SLOs, run an incident calmly and drive reliability work with data.",
  weeks: "6-7 weeks part-time",
  modules: [

    {
      id: "7.1",
      title: "Observability Foundations and OpenTelemetry",
      hours: 14,
      level: "core",
      demand: 5,
      tags: ["observability", "otel", "monitoring"],
      why: "Monitoring tells you a known thing broke. Observability lets you ask new questions about unknown failures. Modern systems fail in ways nobody predicted, so the difference is the difference between guessing and knowing.",
      outcomes: [
        "Instrument an application with metrics, logs and traces that are actually useful",
        "Correlate a slow user request to the exact downstream call responsible",
        "Control observability cost, which is often larger than compute cost"
      ],
      concepts: [
        "Monitoring versus observability; known unknowns versus unknown unknowns",
        "The three signals: metrics (aggregate, cheap), logs (detail, expensive), traces (causality across services)",
        "Structured logging with consistent fields; log levels that mean something; no PII",
        "Cardinality: why high-cardinality labels destroy metric systems, and where high cardinality belongs instead",
        "Distributed tracing: spans, context propagation, sampling strategies (head, tail, adaptive)",
        "OpenTelemetry: SDKs, auto-instrumentation, the Collector, and vendor neutrality",
        "Correlation: trace ID in logs, exemplars linking metrics to traces",
        "The four golden signals (latency, traffic, errors, saturation) and the RED and USE methods",
        "Cost control: sampling, retention tiers, dropping noisy fields, aggregating at the collector",
        "Cloud-native options: Cloud Monitoring/Logging/Trace, Prometheus, Grafana stack, and commercial vendors"
      ],
      checklist: [
        "Instrument one service end to end with OpenTelemetry traces, metrics and structured logs",
        "Put trace IDs into logs and jump from a slow trace to its logs in one click",
        "Deploy an OTel Collector and route data to two backends to prove portability",
        "Find and fix a high-cardinality metric label",
        "Calculate your current observability cost per month and reduce it without losing signal"
      ],
      lab: {
        title: "Full Signal Correlation",
        steps: [
          "Take a two or three service app and instrument it with OpenTelemetry",
          "Propagate context across HTTP and any async boundary such as Pub/Sub",
          "Deploy the Collector with tail sampling that keeps all errors and slow traces",
          "Introduce artificial latency in one downstream service and find it purely from telemetry",
          "Write labs/07-observability.md documenting the investigation path from alert to root cause"
        ],
        proof: "A written investigation that found an injected fault using telemetry alone, with screenshots."
      },
      resources: [
        { label: "OpenTelemetry documentation", url: "https://opentelemetry.io/docs/" },
        { label: "Google SRE book: monitoring distributed systems", url: "https://sre.google/sre-book/monitoring-distributed-systems/" },
        { label: "Honeycomb observability guide", url: "https://www.honeycomb.io/what-is-observability" }
      ],
      fullstack: "Instrumentation is application code. Being the engineer who makes services debuggable in production is one of the highest-value things a senior developer does.",
      quiz: [
        {
          q: "Adding a user ID label to a Prometheus metric is a bad idea because:",
          options: ["It is private data only", "Each unique label value creates a new time series, so unbounded cardinality can exhaust memory and take down the metrics system", "Prometheus does not support labels", "It slows scraping slightly"],
          answer: 1,
          explain: "High-cardinality identifiers belong in traces and logs, not metric labels."
        },
        {
          q: "The main advantage of OpenTelemetry over a vendor SDK:",
          options: ["It is faster", "Vendor-neutral instrumentation: you instrument once and can change backends without rewriting application code", "It is the only option for traces", "It removes the need for a collector"],
          answer: 1,
          explain: "Instrumentation is the expensive, long-lived investment; keeping it portable protects you from lock-in and pricing changes."
        }
      ]
    },

    {
      id: "7.2",
      title: "Metrics, Prometheus and Dashboards That Get Used",
      hours: 14,
      level: "core",
      demand: 5,
      tags: ["prometheus", "grafana", "promql"],
      why: "Prometheus is the de facto metrics standard and PromQL appears in interviews constantly. Most dashboards are decorative; learning to build ones that answer real questions during an incident is a differentiator.",
      outcomes: [
        "Write PromQL confidently for rates, percentiles, aggregation and alerting",
        "Build dashboards structured for incident response, not for decoration",
        "Run Prometheus at scale without it falling over"
      ],
      concepts: [
        "Metric types: counter, gauge, histogram, summary, and choosing correctly",
        "PromQL: rate and irate, increase, aggregation operators, by and without, histogram_quantile, offset, subqueries",
        "Recording rules for expensive queries; alerting rules and for duration",
        "Exporters: node, blackbox, cloud exporters; the pushgateway and why to avoid it",
        "Service discovery in Kubernetes; the Prometheus Operator, ServiceMonitor and PodMonitor",
        "Scaling: federation, remote write, Thanos, Mimir, Google Managed Prometheus",
        "Retention, downsampling and long-term storage cost",
        "Dashboard design: overview to drilldown, consistent time ranges, annotations for deploys, no wall of graphs",
        "Alertmanager: routing, grouping, inhibition, silences, escalation policies",
        "Alert quality: symptom-based alerts on user impact, not cause-based alerts on every metric"
      ],
      checklist: [
        "Write 15 PromQL queries covering error rate, p95 latency, saturation and traffic",
        "Convert three cause-based alerts into symptom-based ones and delete the noisy rest",
        "Build a service dashboard with the golden signals plus deploy annotations",
        "Set up recording rules and measure the query speed improvement",
        "Configure Alertmanager routing with severity levels and a real escalation path"
      ],
      lab: {
        title: "Incident-Ready Dashboards",
        steps: [
          "Deploy Prometheus (or Managed Prometheus) and Grafana against a real service",
          "Golden signals dashboard with drilldown, deploy annotations and links to logs and traces",
          "Recording rules for the expensive queries the dashboard uses",
          "Alerts on user-facing symptoms with runbook links in the annotation",
          "Run a game day: inject a fault and see whether the dashboard actually leads you to the cause"
        ],
        proof: "A game day write-up showing the dashboard led to the fault, or what you changed because it did not."
      },
      resources: [
        { label: "Prometheus documentation", url: "https://prometheus.io/docs/introduction/overview/" },
        { label: "PromQL basics", url: "https://prometheus.io/docs/prometheus/latest/querying/basics/" },
        { label: "Grafana dashboard best practices", url: "https://grafana.com/docs/grafana/latest/dashboards/build-dashboards/best-practices/" },
        { label: "My Philosophy on Alerting (Rob Ewaschuk)", url: "https://docs.google.com/document/d/199PqyG3UsyXlwieHaqbGiWVa8eMWi8zzAn0YfcApr8Q/edit" }
      ],
      fullstack: "Understanding percentiles, rates and saturation makes your performance conversations quantitative. Averages hide the users who are suffering; p99 does not.",
      quiz: [
        {
          q: "Why is rate() required on a counter before aggregating?",
          options: ["Counters are strings", "Counters only increase and reset on restart; rate computes per-second change and handles resets, whereas raw counter values are meaningless to sum across instances", "It reduces cardinality", "It is optional"],
          answer: 1,
          explain: "Summing raw counters across restarts and instances gives nonsense. rate() is the standard first step."
        },
        {
          q: "Best practice for alert design:",
          options: ["Alert on every metric threshold to catch things early", "Alert on user-visible symptoms tied to SLOs, with runbook links, and keep pages rare enough that each one matters", "Alert only on CPU", "Alert only during business hours"],
          answer: 1,
          explain: "Cause-based alerting produces noise and pager fatigue; people then ignore the one alert that mattered."
        }
      ]
    },

    {
      id: "7.3",
      title: "SLIs, SLOs and Error Budgets",
      hours: 10,
      level: "advanced",
      demand: 5,
      tags: ["sre", "slo", "reliability"],
      why: "This is the core intellectual contribution of SRE: turning reliability from an argument into a number. It is also the framework that lets you say no to a risky change with data rather than opinion.",
      outcomes: [
        "Define SLIs that reflect real user experience",
        "Set SLO targets that are achievable and meaningful",
        "Use error budgets to make prioritisation decisions between features and reliability"
      ],
      concepts: [
        "SLI, SLO, SLA: the differences and who each is for",
        "Choosing SLIs: request success rate, latency threshold, freshness, correctness, coverage",
        "Measuring from the user's perspective, at the right boundary, including the client where possible",
        "Setting targets: what the business actually needs, not 99.999 by reflex; the cost curve of each nine",
        "Error budgets: the allowed unreliability, and burn rate as the operational signal",
        "Multi-window multi-burn-rate alerting instead of naive threshold alerts",
        "Error budget policy: what the team actually does when the budget is exhausted",
        "Reliability as a feature competing for the same engineering time",
        "Composite SLOs across dependencies; realistic availability maths for chained services",
        "Reporting SLOs to stakeholders in language they understand"
      ],
      checklist: [
        "Define SLIs and SLOs for one real service, including the exact measurement query",
        "Compute the current error budget consumption for the last 30 days",
        "Implement multi-burn-rate alerting on that SLO",
        "Write an error budget policy stating what happens when it is exhausted",
        "Present the SLO to a non-engineer and check they understand the trade-off"
      ],
      lab: {
        title: "SLO Implementation End to End",
        steps: [
          "Pick a user journey, not a service: for example checkout completes in under 2 seconds",
          "Define the SLI query precisely and validate it against real traffic",
          "Set a target with justification and calculate the monthly error budget in minutes",
          "Implement burn-rate alerts at 2 percent budget in 1 hour and 5 percent in 6 hours",
          "Write labs/07-slo.md including the error budget policy signed off by you as the owner"
        ],
        proof: "A live SLO with burn-rate alerts and a written error budget policy."
      },
      resources: [
        { label: "Google SRE workbook: implementing SLOs", url: "https://sre.google/workbook/implementing-slos/" },
        { label: "Alerting on SLOs", url: "https://sre.google/workbook/alerting-on-slos/" },
        { label: "Sloth SLO generator", url: "https://sloth.dev/" }
      ],
      fullstack: "Error budgets give a lead a principled way to arbitrate between shipping features and paying down risk. That is a leadership tool, not a monitoring tool.",
      quiz: [
        {
          q: "A 99.9 percent monthly availability SLO permits roughly how much downtime?",
          options: ["About 4.4 hours", "About 43 minutes", "About 8 hours", "About 5 minutes"],
          answer: 1,
          explain: "43.2 minutes per 30-day month. 99.99 is about 4.3 minutes; knowing these numbers by heart is expected in SRE interviews."
        },
        {
          q: "The purpose of an error budget policy is to:",
          options: ["Punish the team for outages", "Pre-agree what changes when reliability targets are missed, such as freezing risky launches until the budget recovers", "Set the SLA with customers", "Calculate compensation credits"],
          answer: 1,
          explain: "Deciding in advance removes the political argument during a bad month."
        }
      ]
    },

    {
      id: "7.4",
      title: "Incident Response, On-Call and Postmortems",
      hours: 10,
      level: "advanced",
      demand: 5,
      tags: ["incident", "sre", "process"],
      why: "How a team handles its worst hour defines its engineering culture. Incident command is a learnable skill, and being visibly calm and structured during an outage is one of the fastest routes to being seen as senior.",
      outcomes: [
        "Run an incident as commander with clear roles and communication",
        "Write a blameless postmortem that produces real change",
        "Design an on-call rotation that does not burn people out"
      ],
      concepts: [
        "Incident severity levels and clear declaration criteria",
        "Roles: incident commander, communications lead, operations lead, scribe; separating command from hands-on debugging",
        "Communication cadence: internal updates, status page, stakeholder language",
        "Mitigate first, diagnose second: rollback, failover, feature flag off, traffic shift",
        "Timeline capture during the incident, not reconstructed afterwards",
        "Blameless postmortems, contributing factors versus root cause, systems thinking",
        "Action items that are specific, owned, dated and actually tracked to completion",
        "On-call design: rotation size, follow-the-sun, compensation, handover quality, alert load limits",
        "Runbooks that are tested, linked from alerts and kept current",
        "Game days and chaos exercises to practise before it is real",
        "Common cognitive traps: fixation, premature closure, ignoring the timeline"
      ],
      checklist: [
        "Write runbooks for your top five alerts and link them from the alert annotations",
        "Run a game day where you act as incident commander",
        "Write a blameless postmortem for a real or simulated incident",
        "Audit your alert volume: how many pages per week, how many were actionable",
        "Design an on-call rotation with explicit handover and escalation"
      ],
      lab: {
        title: "Game Day",
        steps: [
          "Choose a realistic failure: dependency latency spike, database failover, bad deploy, expired certificate",
          "Inject it in a staging environment without warning yourself of the specific fault",
          "Practise incident command: declare, communicate, mitigate, resolve, with a timeline",
          "Write a full postmortem with contributing factors and dated action items",
          "Complete at least one action item and record the improvement"
        ],
        proof: "A complete postmortem document with at least one action item finished."
      },
      resources: [
        { label: "Google SRE book: managing incidents", url: "https://sre.google/sre-book/managing-incidents/" },
        { label: "PagerDuty incident response guide", url: "https://response.pagerduty.com/" },
        { label: "Postmortem culture", url: "https://sre.google/sre-book/postmortem-culture/" }
      ],
      fullstack: "Incident command is leadership under pressure with incomplete information. It is one of the most transferable senior skills you can build.",
      quiz: [
        {
          q: "The incident commander's primary job is to:",
          options: ["Fix the bug fastest", "Coordinate: assign roles, drive communication, keep the timeline and make decisions, while others do hands-on debugging", "Write the postmortem", "Notify customers"],
          answer: 1,
          explain: "A commander who dives into debugging stops coordinating, and the incident loses its structure exactly when it needs it most."
        },
        {
          q: "Blameless postmortems exist because:",
          options: ["Nobody is ever responsible", "Blame suppresses the information you need; people hide mistakes, and the systemic causes that let a human error become an outage never get fixed", "They are faster to write", "Legal requires them"],
          answer: 1,
          explain: "Blameless means focusing on why the system allowed the failure, not excusing carelessness."
        }
      ]
    },

    {
      id: "7.5",
      title: "Performance, Load Testing and Capacity",
      hours: 10,
      level: "advanced",
      demand: 4,
      tags: ["performance", "load-testing", "capacity"],
      why: "Most teams discover their scaling limits during a traffic spike, in public. Load testing and capacity planning move that discovery to a Tuesday afternoon when you control the conditions.",
      outcomes: [
        "Design and run a load test that answers a specific question",
        "Find the actual bottleneck rather than guessing",
        "Plan capacity with headroom and a documented scaling limit"
      ],
      concepts: [
        "Test types: smoke, load, stress, soak, spike, breakpoint; each answers a different question",
        "Realistic workload modelling: think time, traffic mix, data shape, cache warmth",
        "Open versus closed workload models and why the difference changes your results",
        "Little's law, queueing theory basics, and why latency explodes near saturation",
        "Tools: k6, Locust, Gatling, and cloud-native distributed load generation",
        "Bottleneck analysis with the USE method: utilisation, saturation, errors per resource",
        "Profiling in production: continuous profilers, flame graphs",
        "Connection pool limits, thread pool exhaustion, database max connections as classic ceilings",
        "Capacity planning: growth projection, headroom targets, scaling limits and lead times",
        "Backpressure, load shedding, rate limiting and graceful degradation"
      ],
      checklist: [
        "Write a k6 test that models real user behaviour rather than hammering one endpoint",
        "Find the breakpoint of a service and identify the specific resource that saturates first",
        "Run a soak test long enough to reveal a memory leak or connection leak",
        "Implement load shedding or rate limiting and prove it protects the system",
        "Document the known scaling ceiling of one system and what to do when approaching it"
      ],
      lab: {
        title: "Find the Ceiling",
        steps: [
          "Model a realistic traffic mix for your app in k6",
          "Ramp until the error rate or latency SLO breaks; record the exact request rate",
          "Identify the saturated resource: CPU, database connections, thread pool, network",
          "Fix or mitigate one bottleneck and re-run to measure the improvement",
          "Write labs/07-capacity.md with the ceiling, the bottleneck and the scaling plan"
        ],
        proof: "A documented breakpoint with a measured improvement after fixing one bottleneck."
      },
      resources: [
        { label: "k6 documentation", url: "https://grafana.com/docs/k6/latest/" },
        { label: "Brendan Gregg USE method", url: "https://www.brendangregg.com/usemethod.html" },
        { label: "AWS builders library: using load shedding", url: "https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/" }
      ],
      fullstack: "Knowing where your system breaks, and being able to prove it, transforms performance discussions from opinion into engineering.",
      quiz: [
        {
          q: "Latency rises sharply as utilisation approaches 100 percent because:",
          options: ["CPUs throttle", "Queueing: as arrival rate approaches service capacity, queue length and therefore wait time grow non-linearly", "Networks slow down", "Garbage collection"],
          answer: 1,
          explain: "This is why capacity targets are typically 60-70 percent utilisation, not 95. Headroom buys latency stability."
        },
        {
          q: "Load shedding is preferable to unbounded queueing because:",
          options: ["It is simpler to implement", "Rejecting excess work fast keeps the accepted requests within SLO, whereas queueing everything makes all requests slow and eventually times everything out", "It reduces cost", "Clients prefer errors"],
          answer: 1,
          explain: "Serving 80 percent of traffic well beats serving 100 percent of traffic unusably slowly."
        }
      ]
    }
  ]
});

DEVOPS.registerStage({
  id: 8,
  title: "Security, Compliance and Resilience",
  tagline: "The part that turns a good engineer into a trusted one.",
  outcome: "You can secure a cloud environment and its supply chain, pass an audit, and prove the system recovers from disaster.",
  weeks: "5-6 weeks part-time",
  modules: [

    {
      id: "8.1",
      title: "Secure by Design and Threat Modelling",
      hours: 10,
      level: "core",
      demand: 5,
      tags: ["security", "threat-modeling"],
      why: "Security bolted on later is expensive and ineffective. Threat modelling is a cheap, structured way to find the design flaws that scanners can never detect, and it is a skill leads are expected to have.",
      outcomes: [
        "Run a threat modelling session on a design and produce concrete mitigations",
        "Apply defence in depth and least privilege as design defaults",
        "Prioritise security work by real risk rather than scanner noise"
      ],
      concepts: [
        "STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege",
        "Trust boundaries, data flow diagrams, and where controls belong",
        "Defence in depth, least privilege, fail secure, secure defaults, blast radius reduction",
        "OWASP Top 10 for applications and the cloud-specific equivalents",
        "Risk = likelihood x impact; triaging findings rather than chasing every CVE",
        "Secure SDLC: where each control belongs in the pipeline",
        "Attack surface: public endpoints, credentials, third-party dependencies, CI systems, insiders",
        "Assume breach: detection, containment, and limiting lateral movement",
        "Common cloud attack paths: exposed storage, over-permissive service accounts, metadata service abuse, leaked keys in git"
      ],
      checklist: [
        "Threat model one of your real systems with a data flow diagram and STRIDE",
        "Identify the top five realistic attack paths and the control that stops each",
        "Review your public attack surface and remove anything not required",
        "Check for the classic cloud mistakes: public buckets, wide IAM, old keys, open firewall rules",
        "Write a one-page security design doc for a system you own"
      ],
      lab: {
        title: "Threat Model and Harden",
        steps: [
          "Draw the data flow diagram for your main system including every trust boundary",
          "Apply STRIDE to each boundary and list threats",
          "Rank by likelihood and impact and pick the top five",
          "Implement mitigations for at least three and verify them",
          "Write labs/08-threat-model.md and revisit it after any architecture change"
        ],
        proof: "A threat model document with three implemented and verified mitigations."
      },
      resources: [
        { label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
        { label: "Threat modelling guidance (OWASP)", url: "https://owasp.org/www-community/Threat_Modeling" },
        { label: "Google Cloud security best practices", url: "https://cloud.google.com/security/best-practices" }
      ],
      fullstack: "Threat modelling is architecture review with an adversarial lens. It makes your design reviews sharper even when security is not the topic.",
      quiz: [
        {
          q: "Defence in depth means:",
          options: ["Using the strongest possible firewall", "Layering independent controls so that a single failure does not lead to compromise", "Encrypting everything twice", "Hiring a security team"],
          answer: 1,
          explain: "Any single control will eventually fail; layered controls mean the failure is contained rather than total."
        },
        {
          q: "The most common root cause of large cloud data breaches has historically been:",
          options: ["Zero-day exploits in the hypervisor", "Misconfiguration and over-permissive access, such as public storage or leaked credentials", "Physical intrusion", "DDoS attacks"],
          answer: 1,
          explain: "Which is why IAM discipline and configuration guardrails matter far more than exotic defences."
        }
      ]
    },

    {
      id: "8.2",
      title: "Secrets Management",
      hours: 8,
      level: "core",
      demand: 5,
      tags: ["secrets", "security", "kms"],
      why: "Leaked credentials are the single most common serious incident in modern engineering. Getting secrets right is a small amount of work that prevents a category of catastrophe.",
      outcomes: [
        "Eliminate long-lived static secrets wherever possible",
        "Store, rotate, and audit the secrets that must exist",
        "Respond correctly when a secret leaks"
      ],
      concepts: [
        "The hierarchy: no secret at all (workload identity) beats short-lived beats rotated long-lived beats static",
        "Secret managers: Google Secret Manager, Vault, cloud KMS for encryption keys",
        "Encryption keys: envelope encryption, CMEK, key rotation, HSM-backed keys",
        "Injection patterns: environment variables versus mounted files versus runtime fetch, and their leak risks",
        "Kubernetes secrets: base64 is not encryption; encryption at rest, External Secrets, CSI driver",
        "Secret scanning in git history and pre-commit hooks; gitleaks and provider-side scanning",
        "Rotation: automated rotation, dual-secret windows, and rotation that does not cause an outage",
        "Dynamic secrets: short-lived database credentials issued per session",
        "Leak response: revoke first, then investigate; assume it was used",
        "Audit: who accessed which secret and when"
      ],
      checklist: [
        "Scan your git history for secrets and remediate anything found, including rotation",
        "Move every application secret out of environment configuration into a secret manager",
        "Implement automated rotation for one credential without downtime",
        "Add pre-commit and CI secret scanning that blocks the commit",
        "Write and test a leaked-credential response runbook"
      ],
      lab: {
        title: "Zero Static Secrets",
        steps: [
          "Inventory every secret in your systems and classify by type and blast radius",
          "Replace what can be replaced with workload identity or short-lived credentials",
          "Move the rest to Secret Manager with IAM-controlled access and audit logging",
          "Implement rotation for the database password with a dual-window so no request fails",
          "Document the response runbook and rehearse it once"
        ],
        proof: "A rotation performed with zero failed requests, plus an inventory showing no secrets in code."
      },
      resources: [
        { label: "Google Secret Manager", url: "https://cloud.google.com/secret-manager/docs" },
        { label: "HashiCorp Vault", url: "https://developer.hashicorp.com/vault/docs" },
        { label: "gitleaks", url: "https://github.com/gitleaks/gitleaks" }
      ],
      fullstack: "Every developer touches secrets. Being the person who made the secure path the easy path is a durable contribution.",
      quiz: [
        {
          q: "A Kubernetes Secret protects data by:",
          options: ["Strong encryption by default", "Only base64 encoding by default; real protection requires encryption at rest, tight RBAC, and ideally an external secret store", "Hardware isolation", "Network policy"],
          answer: 1,
          explain: "Anyone who can read Secrets in the namespace, or read etcd, has the plaintext unless you configure more."
        },
        {
          q: "A secret was committed to a public repo two hours ago. First action?",
          options: ["Rewrite git history to remove it", "Revoke and rotate the credential immediately, then clean history and investigate usage", "Make the repo private", "Delete the repository"],
          answer: 1,
          explain: "Public repos are scraped within seconds. Removal without rotation is theatre; assume it is already compromised."
        }
      ]
    },

    {
      id: "8.3",
      title: "Supply Chain Security and DevSecOps",
      hours: 12,
      level: "advanced",
      demand: 5,
      tags: ["supply-chain", "devsecops", "sbom"],
      why: "Your code is a minority of what you ship. Dependencies, base images, build tools and CI actions are the rest, and attackers know it. Supply chain security is one of the fastest-growing hiring areas in the field.",
      outcomes: [
        "Secure the path from dependency to running artifact",
        "Generate and use SBOMs and provenance meaningfully",
        "Build a security gate that developers can live with"
      ],
      concepts: [
        "Attack classes: typosquatting, dependency confusion, compromised maintainer, malicious CI action, build system compromise",
        "SBOM formats (SPDX, CycloneDX), generation, storage and actual use during a CVE event",
        "SLSA levels and build provenance; hermetic and reproducible builds",
        "Signing and verification with Sigstore cosign; admission policy that requires a valid signature",
        "Dependency management: lockfiles, pinning, allowlists, private mirrors, automated updates with Renovate or Dependabot",
        "Scanning layers: SCA for dependencies, SAST for code, DAST for running apps, IaC scanning, container scanning",
        "Triage: reachability analysis, severity versus exploitability, and avoiding alert fatigue",
        "CI hardening: least privilege tokens, ephemeral runners, no secrets in PR builds from forks",
        "Policy enforcement at admission: only signed images from approved registries",
        "Vulnerability response process with defined SLAs by severity"
      ],
      checklist: [
        "Generate SBOMs for every build and store them alongside artifacts",
        "Sign images and enforce signature verification at deploy time",
        "Enable automated dependency updates with grouped, tested PRs",
        "Set up scanning across all five layers and define a triage process with SLAs",
        "Simulate a critical CVE announcement and time how fast you can identify every affected service"
      ],
      lab: {
        title: "Signed and Verified Pipeline",
        steps: [
          "Build produces an SBOM and a provenance attestation",
          "Image is signed with cosign using keyless signing",
          "Admission controller rejects unsigned images or images from unapproved registries",
          "Renovate configured with automerge for patch updates that pass tests",
          "Run the CVE drill: given a CVE in a common library, list every affected running service in under 15 minutes"
        ],
        proof: "An unsigned image rejected at admission, plus a completed and timed CVE drill."
      },
      resources: [
        { label: "SLSA", url: "https://slsa.dev/spec/v1.0/levels" },
        { label: "Sigstore", url: "https://docs.sigstore.dev/" },
        { label: "CycloneDX SBOM", url: "https://cyclonedx.org/" },
        { label: "OpenSSF Scorecard", url: "https://github.com/ossf/scorecard" }
      ],
      fullstack: "When a major CVE lands, the team that can answer 'are we affected, and where' in minutes rather than days is the team with a lead who built this.",
      quiz: [
        {
          q: "The primary practical use of an SBOM is:",
          options: ["Licence compliance only", "Answering quickly and accurately which of your deployed artifacts contain a newly disclosed vulnerable component", "Reducing image size", "Speeding up builds"],
          answer: 1,
          explain: "Licence tracking is a bonus. The operational value is instant impact assessment during a CVE event."
        },
        {
          q: "Dependency confusion attacks work by:",
          options: ["Guessing passwords", "Publishing a public package with the same name as a private internal package and a higher version, so the resolver fetches the attacker's package", "Compromising the registry", "DNS hijacking"],
          answer: 1,
          explain: "Mitigation is scoped package names, explicit registry configuration and private mirrors that do not fall through to public."
        }
      ]
    },

    {
      id: "8.4",
      title: "Runtime, Network and Workload Security",
      hours: 10,
      level: "advanced",
      demand: 4,
      tags: ["security", "kubernetes", "zero-trust"],
      why: "Prevention fails eventually. Runtime security and network segmentation limit what an attacker can do after they get in, which is the difference between an incident and a breach.",
      outcomes: [
        "Harden workloads so a compromise stays contained",
        "Detect suspicious runtime behaviour",
        "Apply zero trust principles concretely rather than as a slogan"
      ],
      concepts: [
        "Pod security: non-root, read-only root filesystem, dropped capabilities, seccomp, Pod Security Standards",
        "Admission policy engines: Kyverno, Gatekeeper, and enforcing baseline and restricted profiles",
        "Network segmentation: default-deny, microsegmentation, egress control and why egress matters most for exfiltration",
        "Zero trust: identity-based access rather than network location; BeyondCorp and IAP for internal apps",
        "Runtime detection: Falco, eBPF-based tooling, detecting unexpected process execution or file access",
        "Audit logging: cloud audit logs, Kubernetes audit policy, retention for forensics",
        "SIEM and alerting on security signals; Security Command Center on GCP",
        "Host hardening, patch cadence, CIS benchmarks and automated compliance scanning",
        "Bastion-free access patterns: IAP tunnels, session recording, just-in-time elevation",
        "Data protection: encryption in transit everywhere, DLP scanning, tokenisation of sensitive fields"
      ],
      checklist: [
        "Enforce restricted Pod Security Standards in a namespace and fix the workloads that break",
        "Implement default-deny egress and allowlist only required destinations",
        "Deploy Falco or equivalent and trigger a detection deliberately",
        "Replace SSH bastion access with identity-aware proxy access",
        "Enable audit logging with a defined retention period and prove you can reconstruct who did what"
      ],
      lab: {
        title: "Contain the Breach",
        steps: [
          "Deploy a deliberately vulnerable app in an isolated test cluster",
          "Compromise it yourself with a simple exploit and see how far you can move laterally",
          "Apply hardening: restricted PSS, default-deny network policy, no egress, workload identity scoped narrowly",
          "Repeat the exploit and document exactly what is now blocked",
          "Write labs/08-containment.md as a before/after of attacker capability"
        ],
        proof: "A documented before/after showing lateral movement blocked by specific controls."
      },
      resources: [
        { label: "Kubernetes Pod Security Standards", url: "https://kubernetes.io/docs/concepts/security/pod-security-standards/" },
        { label: "Falco", url: "https://falco.org/docs/" },
        { label: "BeyondCorp / Identity-Aware Proxy", url: "https://cloud.google.com/security/products/iap" },
        { label: "MITRE ATT&CK for containers", url: "https://attack.mitre.org/matrices/enterprise/containers/" }
      ],
      fullstack: "Understanding how an attacker moves through a system changes how you design service boundaries and credentials, permanently.",
      quiz: [
        {
          q: "Egress network control matters because:",
          options: ["It reduces bandwidth cost", "It blocks data exfiltration and command-and-control callbacks after a workload is compromised", "It improves latency", "It is required for ingress to work"],
          answer: 1,
          explain: "Most teams control ingress carefully and leave egress wide open, which is exactly what an attacker needs."
        },
        {
          q: "Zero trust in practice means:",
          options: ["Trusting nothing and blocking everything", "Authenticating and authorising every request based on identity and device posture, rather than assuming anything inside the network perimeter is safe", "Using a VPN for all access", "Removing all firewalls"],
          answer: 1,
          explain: "Network location stops being a credential. Identity becomes the perimeter."
        }
      ]
    },

    {
      id: "8.5",
      title: "Compliance, Governance and Audit Automation",
      hours: 8,
      level: "advanced",
      demand: 4,
      tags: ["compliance", "governance", "policy"],
      why: "Compliance is where many engineers disengage, which is exactly why engineers who can automate it are valuable and well paid. It is also what unlocks enterprise customers for any product you build.",
      outcomes: [
        "Translate a compliance requirement into an automated technical control",
        "Produce audit evidence without a manual fire drill",
        "Design guardrails that make non-compliance structurally difficult"
      ],
      concepts: [
        "Frameworks: SOC 2, ISO 27001, PCI DSS, HIPAA, GDPR - what each actually requires of infrastructure",
        "Controls, evidence, and continuous compliance versus point-in-time audit",
        "Policy as code as the bridge: OPA, Kyverno, org policy constraints, CrossGuard",
        "Preventive versus detective controls; guardrails versus alerts",
        "Change management that satisfies auditors without blocking delivery: PR review as approval evidence",
        "Access reviews, separation of duties, privileged access records",
        "Data residency, retention, deletion guarantees and the right to erasure",
        "Audit logging as evidence: immutability, retention, and query-ability",
        "Automated evidence collection and compliance dashboards",
        "Vendor and subprocessor risk in your dependency chain"
      ],
      checklist: [
        "Pick five SOC 2 style controls and implement each as an automated check",
        "Produce evidence for one control automatically, without screenshots",
        "Implement a preventive guardrail that makes one class of violation impossible",
        "Automate quarterly access review reporting",
        "Document your change management process as an auditor would need to see it"
      ],
      lab: {
        title: "Continuous Compliance",
        steps: [
          "Choose 10 controls covering access, encryption, logging, change management and backup",
          "Implement each as either an org policy, an admission policy or a scheduled check",
          "Build a dashboard or report showing pass/fail per control over time",
          "Generate an evidence bundle automatically for one month",
          "Write labs/08-compliance.md mapping control to implementation to evidence"
        ],
        proof: "An automated evidence bundle for ten controls with a compliance status report."
      },
      resources: [
        { label: "GCP compliance resource center", url: "https://cloud.google.com/security/compliance" },
        { label: "OPA Gatekeeper", url: "https://open-policy-agent.github.io/gatekeeper/website/docs/" },
        { label: "CIS Google Cloud Benchmark", url: "https://www.cisecurity.org/benchmark/google_cloud_computing_platform" }
      ],
      fullstack: "If you want to sell software to businesses, someone has to answer the security questionnaire. Being that person makes you commercially valuable, not just technically.",
      quiz: [
        {
          q: "A preventive control differs from a detective control in that it:",
          options: ["Is cheaper", "Makes the violation impossible in the first place, rather than alerting after it has happened", "Runs on a schedule", "Requires manual review"],
          answer: 1,
          explain: "An org policy blocking public buckets is preventive; a nightly scan reporting public buckets is detective. Prefer preventive."
        },
        {
          q: "The most sustainable way to satisfy change management requirements is:",
          options: ["A change advisory board approving every deploy", "Pull request review plus automated checks plus an immutable deployment audit trail, which is both faster and better evidence", "Weekly deployment windows", "Manual approval spreadsheets"],
          answer: 1,
          explain: "Auditors accept peer review and automated gates; this is how high-performing teams stay both compliant and fast."
        }
      ]
    },

    {
      id: "8.6",
      title: "Disaster Recovery, Backups and Chaos Engineering",
      hours: 10,
      level: "advanced",
      demand: 4,
      tags: ["dr", "backup", "chaos"],
      why: "Everything above is theoretical until you prove the system survives losing a zone, a region, a database or an engineer's mistake. A tested recovery is the only kind that exists.",
      outcomes: [
        "Design a DR strategy matched to real business requirements and budget",
        "Prove recovery works with timed, rehearsed drills",
        "Use controlled failure injection to find weaknesses before they find you"
      ],
      concepts: [
        "RPO and RTO derived from business impact, not from engineering preference",
        "DR patterns: backup and restore, pilot light, warm standby, active-active; cost versus recovery time",
        "Multi-zone versus multi-region versus multi-cloud, and the real complexity cost of each",
        "Backup strategy: 3-2-1, immutability, offsite, separate credentials so ransomware cannot delete them",
        "Restore testing as a scheduled, automated activity",
        "Failure domains and correlated failure: the things you thought were independent but were not",
        "Chaos engineering: hypothesis, blast radius control, steady-state metric, automated abort",
        "Common experiments: instance termination, zone failure, dependency latency, DNS failure, certificate expiry",
        "Dependency risk: what happens when a third-party API is down, and does your system degrade gracefully",
        "Runbook-driven recovery and the humans-under-stress problem"
      ],
      checklist: [
        "Define RPO/RTO for every critical system with business justification",
        "Run a full restore drill and record the actual time versus the target",
        "Simulate a zone failure and observe whether the system self-heals",
        "Run a chaos experiment with a hypothesis, a steady-state metric and an abort condition",
        "Verify backups are immutable and cannot be deleted by the primary account"
      ],
      lab: {
        title: "Regional Failure Drill",
        steps: [
          "Document the current DR design and its claimed RTO",
          "Simulate the loss of a zone by cordoning nodes or disabling instances",
          "Then simulate the loss of the primary database with a failover",
          "Measure actual recovery time and identify every manual step that slowed it",
          "Automate the two slowest manual steps and re-run the drill"
        ],
        proof: "Two drill reports showing measured RTO improving after automation."
      },
      resources: [
        { label: "GCP disaster recovery planning guide", url: "https://cloud.google.com/architecture/dr-scenarios-planning-guide" },
        { label: "Principles of chaos engineering", url: "https://principlesofchaos.org/" },
        { label: "AWS builders library: static stability", url: "https://aws.amazon.com/builders-library/static-stability-using-availability-zones/" }
      ],
      fullstack: "Graceful degradation is a product decision as much as a technical one. Deciding what the app should still do when a dependency is down is exactly the kind of judgement a lead provides.",
      quiz: [
        {
          q: "Why must backups be immutable and separately credentialed?",
          options: ["For faster restores", "So that an attacker or a mistaken automation with production access cannot delete or encrypt the backups too", "To reduce storage cost", "For compliance formatting"],
          answer: 1,
          explain: "Ransomware routinely targets backups first. Same-credential backups are not a recovery plan."
        },
        {
          q: "A chaos experiment must always define:",
          options: ["A maintenance window", "A hypothesis, a steady-state metric, a limited blast radius and an abort condition", "Full production scope", "Executive approval"],
          answer: 1,
          explain: "Without a measurable steady state and an abort condition, it is not an experiment; it is an outage you caused."
        }
      ]
    }
  ]
});
