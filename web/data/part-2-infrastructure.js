/* Part 2 — Infrastructure: Stage 3, 4, 5 */

DEVOPS.registerStage({
  id: 3,
  title: "Infrastructure as Code",
  tagline: "Your existing Pulumi skill, taken from working to production-grade, plus the Terraform the market demands.",
  outcome: "You can design multi-environment, multi-team infrastructure codebases with state safety, testing, policy and a sane review workflow.",
  weeks: "6-7 weeks part-time",
  modules: [

    {
      id: "3.1",
      title: "IaC Principles, State and Drift",
      hours: 10,
      level: "foundation",
      demand: 5,
      tags: ["iac", "state", "concepts"],
      why: "State is the thing that bites. Nearly every serious IaC incident is a state incident: corrupted state, lost state, two people applying at once, or a resource changed by hand. Understanding state deeply is what makes you safe to give production access to.",
      outcomes: [
        "Explain what state is, why it exists, and every way it can go wrong",
        "Recover from state corruption, drift and accidental deletion",
        "Set up remote state with locking and encryption correctly"
      ],
      concepts: [
        "Declarative desired state versus imperative provisioning",
        "What state files contain, why they contain secrets, and how to protect them",
        "Remote backends, state locking, concurrent apply hazards",
        "Drift: how it happens (console changes, other automation, provider defaults) and how to detect it continuously",
        "Import, refresh, move/rename operations, and taints/replacements",
        "Resource graphs, dependency ordering, implicit versus explicit dependencies",
        "Immutable versus mutable infrastructure; cattle not pets",
        "Blast radius: splitting state by lifecycle and by team, and the cost of one giant state",
        "Plan review as the core safety mechanism; reading a plan properly is a skill",
        "Destroy protection, prevent_destroy, and guarding stateful resources"
      ],
      checklist: [
        "Deliberately create drift by changing something in the console, then detect and reconcile it",
        "Import an existing manually-created resource into code without recreating it",
        "Rename a resource in code without destroying it",
        "Configure remote state with locking and encryption, and try two simultaneous applies",
        "Split one large stack into three by lifecycle and document why"
      ],
      lab: {
        title: "State Surgery",
        steps: [
          "Create a stack with a database, a network and an app",
          "Import an existing hand-created bucket into it",
          "Refactor: move the database into its own stack, referencing outputs, with no resource destroyed",
          "Simulate state loss and recover using import plus refresh",
          "Add a scheduled drift detection job that opens an issue when drift is found"
        ],
        proof: "A refactor that provably destroyed nothing (plan showing zero destroys) plus a working drift detector."
      },
      resources: [
        { label: "Pulumi state and backends", url: "https://www.pulumi.com/docs/concepts/state/" },
        { label: "Terraform state docs", url: "https://developer.hashicorp.com/terraform/language/state" },
        { label: "Terraform import and refactoring", url: "https://developer.hashicorp.com/terraform/cli/import" }
      ],
      fullstack: "The concepts here (desired state, reconciliation, immutability, blast radius) transfer directly to how you should think about deployments and database migrations in application work.",
      quiz: [
        {
          q: "Why must IaC state be treated as sensitive?",
          options: ["It is large", "It can contain secrets, connection strings and full resource attributes in plaintext", "It is only metadata, so it is not sensitive", "It contains billing data"],
          answer: 1,
          explain: "Many providers write resource attributes including generated passwords into state. Encrypt at rest, restrict access, never commit it."
        },
        {
          q: "Two engineers run apply at the same time against the same state without locking. Likely result?",
          options: ["The second waits automatically", "State corruption or resources created twice / orphaned, because both wrote from stale state", "Nothing, applies are atomic", "The provider rejects it"],
          answer: 1,
          explain: "This is exactly why remote backends with locking are mandatory for team use."
        }
      ]
    },

    {
      id: "3.2",
      title: "Pulumi in Depth",
      hours: 18,
      level: "core",
      demand: 3,
      tags: ["pulumi", "iac", "gcp"],
      why: "This is the tool you already use, so it is your fastest route to production-grade IaC skill. Pulumi's advantage is real programming languages; its risk is that developers write clever code where boring declarations belonged. Learn where the line is.",
      outcomes: [
        "Structure a Pulumi codebase for many stacks, environments and teams",
        "Use component resources, dynamic providers and the automation API deliberately",
        "Test Pulumi code and enforce policy with CrossGuard"
      ],
      concepts: [
        "Projects, stacks, config and secrets (pulumi config set --secret, secret providers with KMS)",
        "Inputs and Outputs, apply, all, and why you cannot treat Outputs as plain values",
        "Component resources: building your own reusable abstractions with a clean interface",
        "Stack references and cross-stack outputs; keeping the dependency direction one-way",
        "Providers, explicit provider instances, aliases, and multi-region/multi-project deployments",
        "Automation API: running Pulumi programmatically for self-service platforms",
        "Testing: unit tests with mocks, property tests, and integration tests against ephemeral stacks",
        "CrossGuard policy as code for guardrails",
        "Pulumi ESC / environments for shared config and secrets",
        "Deciding when a loop is helpful abstraction versus unreviewable magic"
      ],
      checklist: [
        "Refactor a real stack into component resources with clear typed interfaces",
        "Move secrets from plaintext config to a KMS-backed secret provider",
        "Write unit tests that assert on resource properties using Pulumi mocks",
        "Write a CrossGuard policy blocking a non-compliant resource and prove it fails",
        "Build a tiny self-service tool with the Automation API that provisions a preview environment"
      ],
      lab: {
        title: "Reusable Platform Components",
        steps: [
          "Create a component resource: WebService (Cloud Run + IAM + LB mapping + DNS + monitoring alerts) exposed as a small typed interface",
          "Create a second: PostgresDatabase (Cloud SQL + private IP + backups + user secrets)",
          "Compose them into dev, staging and prod stacks with different sizing from config",
          "Add unit tests asserting encryption, private networking and required labels",
          "Add CrossGuard policies enforcing those same rules at apply time"
        ],
        proof: "Two reusable components deployed across three stacks with tests and policies passing."
      },
      resources: [
        { label: "Pulumi documentation", url: "https://www.pulumi.com/docs/" },
        { label: "Pulumi component resources", url: "https://www.pulumi.com/docs/concepts/resources/components/" },
        { label: "Pulumi testing guide", url: "https://www.pulumi.com/docs/using-pulumi/testing/" },
        { label: "Pulumi CrossGuard", url: "https://www.pulumi.com/docs/using-pulumi/crossguard/" }
      ],
      fullstack: "Component design in Pulumi is API design. The same instincts about clear interfaces, hidden complexity and sensible defaults that make good libraries make good infrastructure abstractions.",
      quiz: [
        {
          q: "Why can you not use a Pulumi Output directly in a string concatenation?",
          options: ["Performance", "Outputs are promises of values not known until the resource exists, so you must use apply or interpolation helpers", "They are always secret", "They are typed as any"],
          answer: 1,
          explain: "Outputs model values resolved during deployment. Treating them as plain values is the most common beginner Pulumi bug."
        },
        {
          q: "The main advantage of a component resource over a plain function that creates resources:",
          options: ["It runs faster", "It creates a logical parent in the resource graph, giving clean naming, grouping and a reusable typed interface", "It avoids state", "It bypasses providers"],
          answer: 1,
          explain: "Components give structure to the graph and encapsulate defaults, which is what makes them reviewable and reusable."
        }
      ]
    },

    {
      id: "3.3",
      title: "Terraform and OpenTofu",
      hours: 20,
      level: "core",
      demand: 5,
      tags: ["terraform", "iac", "market"],
      why: "Terraform is the single most demanded infrastructure skill in job postings. Even if you prefer Pulumi, you will inherit Terraform, interview on Terraform, and need to read modules written in it. This module is pure market value.",
      outcomes: [
        "Write, review and refactor production Terraform confidently",
        "Design reusable modules with sensible interfaces and versioning",
        "Explain the differences and trade-offs versus Pulumi credibly in an interview"
      ],
      concepts: [
        "HCL: resources, data sources, variables, locals, outputs, expressions, functions",
        "Meta-arguments: count vs for_each (and why for_each is usually right), depends_on, lifecycle, provider aliasing",
        "Modules: composition, versioning, registry, thin root modules and fat reusable modules",
        "Workspaces vs directory-per-environment; why most teams choose directories",
        "Remote backends (GCS/S3 with locking), Terraform Cloud/Enterprise, and Atlantis-style PR automation",
        "State operations: import blocks, moved blocks, state mv/rm, targeted applies and their danger",
        "Provider versioning, dependency lock file, upgrade discipline",
        "Testing: terraform test, Terratest, plan assertions; policy with Sentinel, OPA or checkov",
        "OpenTofu: why the fork exists, licensing, compatibility, and how to choose",
        "Terragrunt: what problem it solves and whether you need it"
      ],
      checklist: [
        "Rebuild one of your Pulumi stacks in Terraform and compare line count, readability and refactor cost",
        "Publish a reusable module with versioned releases and a documented interface",
        "Use moved blocks to rename resources with no destruction",
        "Set up PR-based plan output as an automated comment on pull requests",
        "Write a checkov or conftest policy and add it as a required check"
      ],
      lab: {
        title: "Terraform Monorepo with PR Plans",
        steps: [
          "Structure: modules/ (network, service, database), envs/dev, envs/staging, envs/prod",
          "Remote state in GCS with locking, one state per environment per component",
          "GitHub Actions: fmt, validate, tflint, checkov, then plan posted as a PR comment",
          "Apply only on merge to main, with manual approval for prod",
          "Write labs/03-terraform-vs-pulumi.md with an honest comparison from your own experience"
        ],
        proof: "A merged PR showing an automated plan comment, followed by a gated apply."
      },
      resources: [
        { label: "Terraform documentation", url: "https://developer.hashicorp.com/terraform/docs" },
        { label: "Terraform module best practices", url: "https://developer.hashicorp.com/terraform/language/modules/develop" },
        { label: "OpenTofu", url: "https://opentofu.org/docs/" },
        { label: "Checkov", url: "https://www.checkov.io/" }
      ],
      fullstack: "Reading other people's Terraform is a daily reality on most teams. Fluency removes the single biggest barrier between you and infrastructure ownership at a new job.",
      quiz: [
        {
          q: "Why is for_each usually preferred over count for collections of resources?",
          options: ["It is faster", "count keys resources by index, so removing a middle item shifts and recreates subsequent resources; for_each keys by a stable string", "count does not support modules", "for_each supports more providers"],
          answer: 1,
          explain: "Index-keyed resources causing accidental recreation is one of the most common Terraform production incidents."
        },
        {
          q: "Most accurate summary of Terraform versus Pulumi?",
          options: ["Pulumi is always better", "Terraform uses a purpose-built declarative DSL with a huge ecosystem and hiring pool; Pulumi uses general-purpose languages, giving stronger abstraction and testing at the cost of enabling over-engineering", "They are identical apart from syntax", "Terraform cannot do policy as code"],
          answer: 1,
          explain: "This balanced framing is what an interviewer wants to hear: trade-offs, not tribalism."
        }
      ]
    },

    {
      id: "3.4",
      title: "Environment and Module Architecture",
      hours: 12,
      level: "advanced",
      demand: 4,
      tags: ["architecture", "iac", "design"],
      why: "Anyone can write a working stack. Designing a codebase that ten engineers can change safely for three years, across many environments, is the actual senior skill and it is where most teams fail.",
      outcomes: [
        "Design repository and state layout for a growing organisation",
        "Define promotion between environments that is deterministic and auditable",
        "Balance abstraction against explicitness so reviews stay meaningful"
      ],
      concepts: [
        "Layered architecture: bootstrap, org/landing zone, shared platform, per-service infrastructure",
        "Lifecycle-based state splitting: things that change hourly should not share state with things that change yearly",
        "Environment parity, and which differences are legitimate (size, scale, data) versus dangerous (topology, feature flags)",
        "Promotion: same artifact and same code, different inputs; pinned module versions per environment",
        "Monorepo versus polyrepo for infrastructure; ownership via CODEOWNERS",
        "Naming and labelling conventions that make cost and ownership queryable",
        "The abstraction trap: wrappers around wrappers where nobody can read the plan",
        "Self-service: golden paths, templates, and letting product teams deploy without filing tickets",
        "Documentation as part of the module contract: inputs, outputs, examples, upgrade notes"
      ],
      checklist: [
        "Draw your target layered architecture with state boundaries and who owns each layer",
        "Define a naming and labelling standard and enforce it with policy",
        "Implement version-pinned module promotion from dev to prod",
        "Write a golden-path template so a new service gets infrastructure in under an hour",
        "Review your own code and remove one abstraction that hurts readability"
      ],
      lab: {
        title: "Golden Path Service Template",
        steps: [
          "Create a template repository: application skeleton, Dockerfile, CI, IaC using your platform components, dashboards and alerts",
          "Make it parameterised by service name and team",
          "Deploy two fake services from it in under an hour each",
          "Document ownership: what the platform owns versus what the service team owns",
          "Write labs/03-architecture.md with a diagram of layers, states and ownership"
        ],
        proof: "Two services created from one template with correct infrastructure, monitoring and CI."
      },
      resources: [
        { label: "Google Cloud Foundation Fabric (reference architectures)", url: "https://github.com/GoogleCloudPlatform/cloud-foundation-fabric" },
        { label: "Terraform recommended repository structure", url: "https://developer.hashicorp.com/terraform/cloud-docs/recommended-practices" },
        { label: "Team Topologies platform-as-product", url: "https://teamtopologies.com/key-concepts" }
      ],
      fullstack: "This is the same skill as designing a codebase for a growing product team: boundaries, ownership, interfaces and the discipline to keep them.",
      quiz: [
        {
          q: "Splitting state by lifecycle primarily reduces:",
          options: ["Cloud cost", "Blast radius and plan time, because a frequent app change cannot accidentally alter or destroy long-lived network and data resources", "Number of repositories", "Provider API calls only"],
          answer: 1,
          explain: "Coupling a daily-changing service to a yearly-changing VPC in one state means every routine change risks the foundation."
        },
        {
          q: "Deterministic promotion between environments means:",
          options: ["Every environment auto-deploys on merge", "The same code and module versions are applied with different input values, so staging genuinely predicts prod", "Prod always uses the newest module version", "Environments are separate git branches"],
          answer: 1,
          explain: "If prod runs different code than staging, staging tested nothing."
        }
      ]
    },

    {
      id: "3.5",
      title: "Configuration Management and Image Building",
      hours: 10,
      level: "core",
      demand: 3,
      tags: ["ansible", "packer", "vm"],
      why: "Containers did not delete VMs. Databases, legacy systems, CI runners, network appliances and regulated workloads still run on machines that need configuring and patching. Ansible remains extremely common in enterprise postings.",
      outcomes: [
        "Configure fleets of servers idempotently with Ansible",
        "Build golden images with Packer and roll them out safely",
        "Choose between baking an image and configuring at boot"
      ],
      concepts: [
        "Ansible: inventory, playbooks, roles, handlers, variables, templates, vault",
        "Idempotency in configuration management and why check mode matters",
        "Dynamic inventory from cloud APIs; tags as the source of truth",
        "Packer: templates, provisioners, build pipelines, image versioning and cleanup",
        "Baking versus booting: immutable images versus cloud-init configuration at start",
        "Patch management, OS upgrade strategy, CVE response for a VM fleet",
        "Rolling updates with instance groups and health checks",
        "Where Ansible still wins: network devices, on-prem, orchestrating multi-step operational procedures",
        "Awareness only: Chef, Puppet, Salt exist in older estates"
      ],
      checklist: [
        "Write an Ansible role that hardens a Linux host and run it in check mode first",
        "Build a golden image with Packer that includes your agent, hardening and app runtime",
        "Roll out a new image version through a managed instance group with zero downtime",
        "Set up dynamic inventory from GCP labels",
        "Write a patch procedure with a documented rollback"
      ],
      lab: {
        title: "Golden Image Pipeline",
        steps: [
          "Packer template building a hardened base image with monitoring agent and CIS-style tweaks",
          "CI job that rebuilds the image weekly and tags it with date and git SHA",
          "Ansible role applied during build, tested with a smoke test after boot",
          "MIG rolling update to the new image with health checks and automatic rollback on failure",
          "Document the patch SLA and the rollout procedure"
        ],
        proof: "An automated weekly image build feeding a zero-downtime rolling update."
      },
      resources: [
        { label: "Ansible documentation", url: "https://docs.ansible.com/ansible/latest/index.html" },
        { label: "Packer documentation", url: "https://developer.hashicorp.com/packer/docs" },
        { label: "CIS Benchmarks overview", url: "https://www.cisecurity.org/cis-benchmarks" }
      ],
      fullstack: "Understanding image baking clarifies why container images should be built the same way: deterministic, versioned, scanned and immutable.",
      quiz: [
        {
          q: "Main advantage of baking a golden image over configuring at boot?",
          options: ["Smaller images", "Faster, more deterministic startup and fewer failure modes at scale-out time, since configuration is already validated", "It avoids needing IaC", "It is required by cloud providers"],
          answer: 1,
          explain: "Configuring at boot means every autoscale event repeats work that can fail, often exactly when you are under load."
        },
        {
          q: "Ansible check mode exists to:",
          options: ["Run faster", "Preview changes without applying them, which is the configuration-management equivalent of a plan", "Validate YAML syntax only", "Test connectivity"],
          answer: 1,
          explain: "Any tool that changes production should have a trustworthy dry run, and you should use it."
        }
      ]
    }
  ]
});

DEVOPS.registerStage({
  id: 4,
  title: "Containers",
  tagline: "Understand the box before you orchestrate a thousand of them.",
  outcome: "You can build small, secure, fast, reproducible images and debug a container that will not start.",
  weeks: "3-4 weeks part-time",
  modules: [

    {
      id: "4.1",
      title: "Container Internals",
      hours: 10,
      level: "foundation",
      demand: 5,
      tags: ["docker", "linux", "internals"],
      why: "A container is not a lightweight VM; it is a process with restricted visibility. Almost every confusing container behaviour - networking, permissions, signals, memory limits, PID 1 - makes immediate sense once you know the primitives.",
      outcomes: [
        "Explain namespaces, cgroups and union filesystems accurately",
        "Debug why a container cannot start, cannot reach the network, or gets OOM killed",
        "Reason about container security boundaries honestly"
      ],
      concepts: [
        "Namespaces: pid, net, mnt, uts, ipc, user - what each isolates",
        "cgroups v2: CPU shares and quota, memory limits, OOM kill behaviour",
        "Union filesystems, layers, copy-on-write, and why layer order determines cache hits",
        "OCI: image spec, runtime spec, containerd, runc; why Docker is not the only runtime",
        "PID 1 problem: signal handling, zombie reaping, init processes like tini",
        "Container networking: bridge, host, none, port publishing, DNS inside containers",
        "Volumes, bind mounts, and where data actually lives",
        "The security boundary: shared kernel, capabilities, seccomp, AppArmor, rootless containers, gVisor",
        "Resource limits versus requests, and how a JVM or Node process misreads container memory"
      ],
      checklist: [
        "Create a namespace manually with unshare and observe the isolation",
        "Set a memory limit and trigger an OOM kill deliberately, then read the evidence",
        "Run a container as non-root with a read-only root filesystem and dropped capabilities",
        "Debug a container that exits immediately, using logs, exit codes and an override entrypoint",
        "Explain to someone else why a container is not a VM"
      ],
      lab: {
        title: "Container Forensics",
        steps: [
          "Take a container that fails on start and diagnose it without changing the image (override entrypoint, inspect layers, check exit code)",
          "Demonstrate CPU throttling with a cgroup quota and measure the effect",
          "Show that SIGTERM is not forwarded without a proper init and then fix it",
          "Compare the same app running as root versus non-root with dropped capabilities",
          "Write labs/04-container-internals.md documenting each experiment"
        ],
        proof: "A write-up with real command output for each of the five experiments."
      },
      resources: [
        { label: "OCI specifications", url: "https://opencontainers.org/" },
        { label: "cgroups v2 documentation", url: "https://docs.kernel.org/admin-guide/cgroup-v2.html" },
        { label: "Docker networking overview", url: "https://docs.docker.com/network/" }
      ],
      fullstack: "Every 'works locally, fails in the container' problem you have ever hit is explained in this module. It removes a whole category of wasted days.",
      quiz: [
        {
          q: "Your app ignores SIGTERM in a container and gets killed hard on every deploy. Most likely cause?",
          options: ["Kubernetes is misconfigured", "The app runs as a child of a shell entrypoint, so PID 1 is the shell and never forwards the signal; use exec form or an init", "Containers cannot receive signals", "The image is too large"],
          answer: 1,
          explain: "Shell-form CMD makes /bin/sh PID 1. Use exec form or tini so your process receives SIGTERM and can drain."
        },
        {
          q: "A container is 'isolated' primarily by:",
          options: ["A hypervisor", "Linux namespaces limiting visibility plus cgroups limiting resources, sharing the host kernel", "A separate kernel per container", "Filesystem permissions alone"],
          answer: 1,
          explain: "The shared kernel is why container escape via a kernel vulnerability is a real risk class, unlike with VMs."
        }
      ]
    },

    {
      id: "4.2",
      title: "Building Production Images",
      hours: 12,
      level: "core",
      demand: 5,
      tags: ["docker", "build", "security"],
      why: "Image quality determines build speed, deploy speed, attack surface and cost. The difference between a naive 1.2GB image and a well-built 60MB image is felt on every single deploy, forever.",
      outcomes: [
        "Write multi-stage Dockerfiles producing minimal, non-root, reproducible images",
        "Cut build times dramatically with correct layer and cache design",
        "Scan, sign and publish images with provenance"
      ],
      concepts: [
        "Multi-stage builds: build tools never ship to production",
        "Base image choice: distroless, alpine and its musl pitfalls, slim variants, chainguard-style hardened bases",
        "Layer caching: dependency manifests copied before source, cache mounts, .dockerignore",
        "BuildKit features: cache mounts, secrets that never land in a layer, multi-platform builds",
        "Non-root user, read-only rootfs, dropped capabilities, no shell in the final image",
        "Reproducibility, pinned versions, digest pinning over floating tags",
        "Tagging strategy: immutable tags with git SHA, plus semantic aliases",
        "Vulnerability scanning with Trivy/Grype, and triaging findings rather than chasing zero",
        "SBOM generation, image signing with cosign, provenance attestations",
        "Registries: Artifact Registry, retention policies, and cost of hoarding images",
        "Alternative builders: Cloud Build, Kaniko, Buildpacks, ko"
      ],
      checklist: [
        "Take an existing image and reduce it by at least 70 percent without losing function",
        "Reorder layers to cut rebuild time on a code-only change to under 15 seconds",
        "Ship a final image that has no shell and runs as non-root",
        "Add Trivy scanning to CI with a failure threshold and a documented exception process",
        "Sign an image with cosign and verify the signature at deploy time"
      ],
      lab: {
        title: "Image Diet and Supply Chain",
        steps: [
          "Baseline: record size, build time and vulnerability count of a current image",
          "Rewrite as multi-stage with distroless final stage, non-root, digest-pinned base",
          "Add BuildKit cache mounts and a proper .dockerignore",
          "Generate an SBOM, scan it, sign the image with cosign",
          "Record before and after numbers in labs/04-image-report.md"
        ],
        proof: "A before/after table showing size, build time and CVE count, plus a signed image."
      },
      resources: [
        { label: "Docker build best practices", url: "https://docs.docker.com/build/building/best-practices/" },
        { label: "Distroless images", url: "https://github.com/GoogleContainerTools/distroless" },
        { label: "Trivy scanner", url: "https://trivy.dev/" },
        { label: "Sigstore cosign", url: "https://docs.sigstore.dev/cosign/signing/overview/" }
      ],
      fullstack: "Fast builds are a developer productivity feature. A lead who cuts CI time from 12 minutes to 3 gives every engineer on the team hours back per week.",
      quiz: [
        {
          q: "Why copy package manifests and install dependencies before copying application source?",
          options: ["Alphabetical order", "So the expensive dependency layer stays cached when only source code changes", "It reduces image size", "It is required by BuildKit"],
          answer: 1,
          explain: "Layer cache invalidates from the first changed instruction onward. Put slow, rarely-changing steps first."
        },
        {
          q: "Best reason to use a distroless or shell-less final image?",
          options: ["Smaller downloads only", "It removes shells and package managers, shrinking attack surface and making post-exploitation much harder, while also reducing size and CVE noise", "It builds faster", "It is required for Kubernetes"],
          answer: 1,
          explain: "Size is a benefit; the security posture is the bigger win. The trade-off is harder interactive debugging, solved with ephemeral debug containers."
        }
      ]
    },

    {
      id: "4.3",
      title: "Local Development and Compose",
      hours: 6,
      level: "core",
      demand: 3,
      tags: ["docker", "devex"],
      why: "Developer experience is a real part of the DevOps mandate. If running the stack locally takes an hour and a wiki page, the team pays that cost every day, and you will be the person who fixes it.",
      outcomes: [
        "Make a multi-service stack run locally with one command",
        "Keep local and production environments meaningfully consistent",
        "Give developers fast feedback loops with hot reload and seeded data"
      ],
      concepts: [
        "Docker Compose: services, networks, volumes, depends_on with healthchecks, profiles",
        "Environment parity: what should match production and what should not",
        "Seeding test data, fixtures, and a reset command",
        "Hot reload and bind mounts versus rebuilt images; the performance trade-off on macOS",
        "Local emulation of cloud services (Pub/Sub, Firestore, GCS emulators, LocalStack)",
        "Devcontainers and reproducible developer environments",
        "Alternatives at higher maturity: Tilt, Skaffold, and remote development environments",
        "Onboarding as a metric: time from clone to running stack"
      ],
      checklist: [
        "Get your main project from git clone to fully running in one command",
        "Add healthchecks so dependent services start in the right order reliably",
        "Add a seed and a reset command for local data",
        "Use a cloud emulator locally instead of a shared dev cloud resource",
        "Time a fresh onboarding and write down the number"
      ],
      lab: {
        title: "One Command Onboarding",
        steps: [
          "compose.yaml with app, database, cache, and one cloud emulator",
          "make dev brings everything up with healthchecks and seeded data",
          "make test runs the full test suite against the same stack",
          "make reset wipes and reseeds",
          "Document in README and measure clone-to-running time before and after"
        ],
        proof: "A measured reduction in onboarding time, documented in the repo README."
      },
      resources: [
        { label: "Docker Compose specification", url: "https://docs.docker.com/compose/" },
        { label: "Dev Containers specification", url: "https://containers.dev/" },
        { label: "GCP local emulators", url: "https://cloud.google.com/sdk/gcloud/reference/emulators" }
      ],
      fullstack: "This is the most immediately visible way to make a team faster, and it is usually the first thing a new lead is thanked for.",
      quiz: [
        {
          q: "depends_on without a healthcheck condition guarantees:",
          options: ["The dependency is ready", "Only start order, not readiness; the app can still fail connecting to a database that is starting", "Nothing at all", "Automatic retries"],
          answer: 1,
          explain: "Use condition: service_healthy with a real healthcheck, and make the app retry its connections anyway."
        },
        {
          q: "Best reason to use cloud emulators locally?",
          options: ["They are more accurate than the real service", "Developers get fast, isolated, free, offline feedback without contending over shared cloud resources", "They are required for CI", "They remove the need for tests"],
          answer: 1,
          explain: "Emulators are imperfect, so integration tests against real services still belong in CI, but daily loops should not need the cloud."
        }
      ]
    }
  ]
});

DEVOPS.registerStage({
  id: 5,
  title: "Kubernetes and Orchestration",
  tagline: "The most demanded skill in the market, and the easiest to fake. Do not fake it.",
  outcome: "You can design, deploy, secure, scale, debug and upgrade production workloads on Kubernetes and justify when not to use it.",
  weeks: "8-10 weeks part-time",
  modules: [

    {
      id: "5.1",
      title: "Kubernetes Architecture and Core Objects",
      hours: 20,
      level: "core",
      demand: 5,
      tags: ["kubernetes", "gke"],
      why: "Kubernetes appears in a large share of DevOps job postings. More importantly, its control-plane design is the canonical implementation of declarative reconciliation, so learning it properly upgrades how you think about all systems.",
      outcomes: [
        "Explain what happens from kubectl apply to a running pod, component by component",
        "Model an application correctly with the right workload objects",
        "Debug a pod stuck in Pending, CrashLoopBackOff or ImagePullBackOff systematically"
      ],
      concepts: [
        "Control plane: API server, etcd, scheduler, controller manager; node: kubelet, kube-proxy, container runtime",
        "The declarative API model: spec versus status, controllers reconciling toward desired state",
        "Pods: the unit of scheduling, multi-container patterns (sidecar, init, adapter, ambassador)",
        "Workloads: Deployment, ReplicaSet, StatefulSet, DaemonSet, Job, CronJob and when each applies",
        "Services: ClusterIP, NodePort, LoadBalancer, headless; Endpoints and EndpointSlices",
        "Labels, selectors, annotations, namespaces as the organising primitives",
        "Configuration: ConfigMaps, Secrets (and their weak default protection), environment injection versus files",
        "Scheduling: requests and limits, QoS classes, node selectors, affinity, taints and tolerations, topology spread",
        "Health: liveness, readiness, startup probes and the outage caused by getting them wrong",
        "Rollouts: strategies, maxSurge/maxUnavailable, rollback, PodDisruptionBudgets",
        "kubectl fluency: describe, logs, events, exec, port-forward, debug ephemeral containers"
      ],
      checklist: [
        "Draw the full path of kubectl apply through the control plane from memory",
        "Deploy a stateful and a stateless workload and explain your object choices",
        "Deliberately misconfigure a readiness probe and observe the traffic impact",
        "Debug all three of: Pending due to resources, CrashLoopBackOff, ImagePullBackOff",
        "Use kubectl debug to inspect a distroless container that has no shell",
        "Set requests and limits based on measured usage, not guesses"
      ],
      lab: {
        title: "Deploy and Break a Real Workload",
        steps: [
          "Run a GKE cluster (Autopilot to start) and deploy a web app with a database",
          "Add probes, requests/limits, a PodDisruptionBudget and topology spread across zones",
          "Perform a rolling update, then a rollback, observing the process live",
          "Drain a node and confirm the app stays available",
          "Write labs/05-k8s-debug-playbook.md covering the 10 failure modes you triggered"
        ],
        proof: "A debug playbook written from failures you actually caused and fixed."
      },
      resources: [
        { label: "Kubernetes concepts documentation", url: "https://kubernetes.io/docs/concepts/" },
        { label: "Kubernetes the Hard Way", url: "https://github.com/kelseyhightower/kubernetes-the-hard-way" },
        { label: "GKE documentation", url: "https://cloud.google.com/kubernetes-engine/docs" }
      ],
      fullstack: "Kubernetes forces precision about health, startup order, resource usage and graceful shutdown - all things application developers routinely get wrong.",
      quiz: [
        {
          q: "A pod is Pending with FailedScheduling. Most common cause?",
          options: ["Image cannot be pulled", "No node satisfies its resource requests, node selectors, affinity or taints", "The app crashed", "The service has no endpoints"],
          answer: 1,
          explain: "Pending is a scheduling problem; CrashLoopBackOff is a runtime problem; ImagePullBackOff is a registry problem. Read the events."
        },
        {
          q: "Setting a liveness probe that is too aggressive causes:",
          options: ["Faster startup", "Healthy containers being restarted repeatedly under load, turning a slowdown into an outage", "Better resource usage", "Nothing, probes are advisory"],
          answer: 1,
          explain: "Liveness should detect deadlock only. Slow-start apps need startup probes; readiness handles temporary unavailability."
        }
      ]
    },

    {
      id: "5.2",
      title: "Kubernetes Networking, Ingress and Service Mesh",
      hours: 16,
      level: "advanced",
      demand: 5,
      tags: ["kubernetes", "networking", "istio"],
      why: "Cluster networking is where most Kubernetes debugging happens, and it is the area engineers most commonly hand-wave. Being genuinely good at it makes you the person the team escalates to.",
      outcomes: [
        "Trace a packet from the internet to a container and back",
        "Secure east-west traffic with network policies and mTLS",
        "Decide honestly whether a service mesh is worth its complexity"
      ],
      concepts: [
        "Cluster networking model: every pod gets an IP, no NAT between pods; CNI plugins",
        "kube-proxy modes, iptables versus IPVS, and eBPF-based dataplanes like Cilium",
        "DNS in cluster: CoreDNS, service discovery, ndots and the classic latency issue",
        "Ingress controllers versus Gateway API; the migration the ecosystem is making",
        "Load balancer integration on GKE, container-native load balancing with NEGs",
        "NetworkPolicy: default-deny east-west, and why almost nobody does it until an audit",
        "Service mesh: sidecar versus ambient mode, mTLS, retries, timeouts, circuit breaking, traffic splitting",
        "Istio and Linkerd, and the honest cost: latency, memory, upgrade burden, debugging difficulty",
        "Multi-cluster networking and when it is genuinely required",
        "Debugging tooling: kubectl port-forward, ephemeral debug pods, tcpdump in a sidecar, mesh telemetry"
      ],
      checklist: [
        "Implement default-deny NetworkPolicy in a namespace and open only required flows",
        "Expose a service with Gateway API instead of Ingress",
        "Debug a service with no endpoints and explain the selector mismatch",
        "Install a mesh in a test cluster, enable mTLS, and do a canary traffic split by percentage",
        "Measure the mesh's latency and memory overhead yourself and write down the number"
      ],
      lab: {
        title: "Zero Trust Inside the Cluster",
        steps: [
          "Namespace with three services: frontend, api, database proxy",
          "Default-deny NetworkPolicy, then explicit allows only for required paths",
          "Prove the denied paths fail from a test pod",
          "Add a mesh with strict mTLS and a 90/10 traffic split between two api versions",
          "Record overhead and write labs/05-mesh-decision.md recommending for or against adopting it, with reasons"
        ],
        proof: "Working default-deny policies plus a written, evidence-based mesh recommendation."
      },
      resources: [
        { label: "Kubernetes networking concepts", url: "https://kubernetes.io/docs/concepts/services-networking/" },
        { label: "Gateway API", url: "https://gateway-api.sigs.k8s.io/" },
        { label: "Istio documentation", url: "https://istio.io/latest/docs/" },
        { label: "Cilium documentation", url: "https://docs.cilium.io/" }
      ],
      fullstack: "Retries, timeouts, circuit breaking and traffic splitting are distributed systems fundamentals. Understanding them at the network layer makes your application-level resilience code much better.",
      quiz: [
        {
          q: "A Service exists but curl to it hangs, and kubectl get endpoints shows none. Cause?",
          options: ["DNS is broken", "The Service selector matches no ready pods (wrong labels, or all pods failing readiness)", "NetworkPolicy blocks it", "The node is down"],
          answer: 1,
          explain: "Empty endpoints is nearly always a selector mismatch or failing readiness probes. Check pod labels and readiness first."
        },
        {
          q: "The most honest argument against adopting a service mesh?",
          options: ["It does not provide mTLS", "It adds significant operational complexity, latency and upgrade burden that a small team may not be able to carry for the benefit gained", "It only works on AWS", "It cannot do traffic splitting"],
          answer: 1,
          explain: "Meshes are powerful and genuinely costly. Small deployments often get most of the benefit from ingress-level TLS plus good library defaults."
        }
      ]
    },

    {
      id: "5.3",
      title: "Packaging, Configuration and Multi-Environment Deploys",
      hours: 12,
      level: "core",
      demand: 5,
      tags: ["helm", "kustomize", "kubernetes"],
      why: "Raw YAML does not survive contact with three environments and twenty services. Every real team standardises on Helm, Kustomize or generated manifests, and you will need to be fluent in reading and maintaining whichever one you inherit.",
      outcomes: [
        "Package an application as a maintainable Helm chart",
        "Use Kustomize overlays for environment differences",
        "Manage secrets in Kubernetes without committing them"
      ],
      concepts: [
        "Helm: charts, values, templates, helpers, hooks, chart dependencies, repositories",
        "Helm release lifecycle, rollback, and the atomic and wait flags",
        "Kustomize: bases, overlays, patches, generators, and composition without templating",
        "Helm plus Kustomize together; rendered-manifest pattern for reviewable diffs",
        "Secrets: External Secrets Operator, Secret Manager integration, Sealed Secrets, SOPS",
        "ConfigMap and Secret rollout: why a config change does not restart pods unless you make it",
        "Chart testing, linting, schema validation with values.schema.json",
        "Versioning charts alongside application versions; appVersion versus chart version",
        "Per-environment values without duplicating the entire chart"
      ],
      checklist: [
        "Package one of your applications as a Helm chart with a values schema",
        "Deploy the same chart to three environments with different values only",
        "Add a checksum annotation so config changes trigger a rolling restart",
        "Wire External Secrets Operator to Google Secret Manager",
        "Produce and review a rendered-manifest diff for a change before applying it"
      ],
      lab: {
        title: "One Chart, Three Environments",
        steps: [
          "Chart with deployment, service, HPA, PDB, ingress/gateway, service account",
          "values.schema.json validating every input; helm lint in CI",
          "dev/staging/prod values files differing only in scale, domain and resource sizing",
          "Secrets pulled from Secret Manager via External Secrets, nothing sensitive in git",
          "CI renders the manifests and posts the diff on pull requests"
        ],
        proof: "A single chart deployed to three environments with a rendered diff in PR comments."
      },
      resources: [
        { label: "Helm documentation", url: "https://helm.sh/docs/" },
        { label: "Kustomize documentation", url: "https://kubectl.docs.kubernetes.io/references/kustomize/" },
        { label: "External Secrets Operator", url: "https://external-secrets.io/" }
      ],
      fullstack: "The rendered-diff habit - always see exactly what will change before it changes - is one of the strongest safety practices you can bring to any team.",
      quiz: [
        {
          q: "You update a ConfigMap that pods mount as environment variables. What happens?",
          options: ["Pods restart automatically", "Nothing; running pods keep the old values until they are restarted, so add a checksum annotation to trigger a rollout", "The Deployment fails", "Kubernetes reloads env vars live"],
          answer: 1,
          explain: "Env vars are set at container start. Mounted files update eventually, but env does not. This surprises teams constantly."
        },
        {
          q: "The rendered-manifest pattern means:",
          options: ["Writing YAML by hand", "Generating final manifests in CI and reviewing the concrete diff, rather than reviewing templates and hoping", "Using Helm without values", "Applying manifests directly with kubectl"],
          answer: 1,
          explain: "Reviewing templates hides the actual change. Reviewing rendered output makes the blast radius visible."
        }
      ]
    },

    {
      id: "5.4",
      title: "Operating Clusters: Scaling, Upgrades and Cost",
      hours: 16,
      level: "advanced",
      demand: 5,
      tags: ["gke", "operations", "scaling"],
      why: "Deploying to a cluster is a junior skill. Keeping a cluster healthy, current, right-sized and affordable for years is the senior job, and it is where most of the actual pain lives.",
      outcomes: [
        "Run a cluster upgrade with no user-visible impact",
        "Configure autoscaling that responds correctly to real traffic",
        "Cut cluster cost substantially without hurting reliability"
      ],
      concepts: [
        "Autoscaling layers: HPA (replicas), VPA (right-sizing), Cluster Autoscaler and Karpenter-style node provisioning",
        "Scaling on custom and external metrics; KEDA for event-driven scaling",
        "Capacity planning, headroom, overprovisioning pods for fast scale-up",
        "Node pools: machine types, spot pools, taints for workload separation, GPU pools",
        "GKE Autopilot versus Standard: control versus operational burden and cost model",
        "Upgrades: control plane and node pool strategy, surge upgrades, maintenance windows, deprecated API detection",
        "Version skew policy and staying within support windows",
        "Multi-zone and regional clusters, failure domains, PodDisruptionBudget interaction with drains",
        "Cost: bin packing, requests hygiene, idle node waste, cost visibility per namespace and team",
        "Cluster maintenance: certificate rotation, add-on upgrades, etcd health on self-managed clusters"
      ],
      checklist: [
        "Perform a full cluster and node pool upgrade on a workload under load with zero errors",
        "Configure HPA on a custom metric such as queue depth rather than CPU",
        "Move a batch workload to spot nodes with tolerations and prove it survives preemption",
        "Right-size requests across a namespace using observed usage and measure the cost saving",
        "Detect deprecated API usage before an upgrade and fix it"
      ],
      lab: {
        title: "Upgrade and Right-Size Under Load",
        steps: [
          "Run a sustained load test against a deployed app",
          "Upgrade the control plane and node pools while the test runs; record every error and the error budget consumed",
          "Add HPA on queue depth with KEDA and validate the scale curve",
          "Analyse requests versus actual usage and right-size; record the monthly saving",
          "Write labs/05-cluster-operations.md as a runbook for upgrades"
        ],
        proof: "An upgrade performed under load with measured impact, plus a documented cost reduction."
      },
      resources: [
        { label: "GKE cluster upgrades", url: "https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-upgrades" },
        { label: "KEDA", url: "https://keda.sh/docs/latest/concepts/" },
        { label: "Kubernetes autoscaling guidance", url: "https://kubernetes.io/docs/concepts/workloads/autoscaling/" },
        { label: "OpenCost", url: "https://www.opencost.io/docs/" }
      ],
      fullstack: "Capacity, cost and upgrade risk are business conversations. A lead who can express engineering choices as money and risk gets listened to by management.",
      quiz: [
        {
          q: "During a node pool upgrade, pods are evicted but your app goes down anyway. Most likely missing?",
          options: ["More CPU", "PodDisruptionBudget and multiple replicas spread across nodes, so a drain cannot remove all replicas at once", "A liveness probe", "A service mesh"],
          answer: 1,
          explain: "PDBs tell the drain how much disruption is acceptable. Without them, voluntary disruption can take every replica simultaneously."
        },
        {
          q: "The largest single source of wasted Kubernetes spend in most clusters is:",
          options: ["Control plane cost", "Resource requests set far above real usage, so nodes are paid for but idle", "Load balancer cost", "Storage snapshots"],
          answer: 1,
          explain: "The scheduler reserves based on requests, not usage. Inflated requests mean you pay for capacity nothing consumes."
        }
      ]
    },

    {
      id: "5.5",
      title: "Extending Kubernetes: CRDs, Operators and Platform APIs",
      hours: 14,
      level: "mastery",
      demand: 3,
      tags: ["kubernetes", "operators", "platform"],
      why: "This is the boundary between someone who uses Kubernetes and someone who builds platforms on it. It is also where the highest-paid Kubernetes work lives, and it makes you fully comfortable with the reconciliation model.",
      outcomes: [
        "Define a custom resource that models a domain concept for your teams",
        "Write a controller that reconciles it reliably",
        "Judge when an operator is the right answer versus over-engineering"
      ],
      concepts: [
        "CRDs, validation with OpenAPI schemas, printer columns, subresources and status",
        "The controller pattern in depth: informers, work queues, resync, idempotent reconcile, requeue with backoff",
        "controller-runtime and Kubebuilder; the operator SDK",
        "Operator maturity levels: install, upgrade, lifecycle, insights, autopilot",
        "Admission control: validating and mutating webhooks, Kyverno and Gatekeeper as policy engines",
        "Finalizers and safe deletion; the classic stuck-namespace problem",
        "Crossplane and Config Connector: managing cloud resources through the Kubernetes API",
        "Status conditions, events and making your resource debuggable by others",
        "The honest trade-off: an operator is software you now maintain forever"
      ],
      checklist: [
        "Define a CRD with a proper schema and status subresource",
        "Write a controller with Kubebuilder that reconciles it to a real effect",
        "Handle deletion correctly with a finalizer and prove no orphaned resources remain",
        "Write a Kyverno policy that enforces an organisational rule cluster-wide",
        "Deploy Config Connector or Crossplane and provision one cloud resource through Kubernetes"
      ],
      lab: {
        title: "Your Own Platform Resource",
        steps: [
          "Design a CRD called Environment: name, size, ttl, owner",
          "Controller creates a namespace, quota, network policy, and a database from the cloud provider",
          "TTL expiry triggers automatic cleanup via finalizer",
          "Status conditions report Ready, Provisioning, Failed with useful messages",
          "Write labs/05-operator.md including an honest assessment of maintenance cost"
        ],
        proof: "A working operator that provisions and reaps ephemeral environments on a TTL."
      },
      resources: [
        { label: "Kubebuilder book", url: "https://book.kubebuilder.io/" },
        { label: "Kubernetes extension patterns", url: "https://kubernetes.io/docs/concepts/extend-kubernetes/" },
        { label: "Crossplane", url: "https://docs.crossplane.io/" },
        { label: "Kyverno", url: "https://kyverno.io/docs/" }
      ],
      fullstack: "Designing a CRD is API design with a strong contract and a reconciliation guarantee. It will change how you think about designing any system's interface.",
      quiz: [
        {
          q: "A reconcile function must be idempotent because:",
          options: ["Kubernetes only calls it once", "It will be called repeatedly for the same object due to resyncs, retries and unrelated events, so it must converge rather than accumulate side effects", "It runs in parallel across nodes", "The API server requires it"],
          answer: 1,
          explain: "Level-triggered reconciliation means many calls for one logical change. Non-idempotent reconcilers create duplicates."
        },
        {
          q: "A namespace is stuck Terminating forever. Most likely cause?",
          options: ["etcd is full", "A finalizer on a resource is not being removed because its controller is gone or erroring", "Network policy blocks deletion", "RBAC denies delete"],
          answer: 1,
          explain: "Finalizers block deletion until cleared. Understanding them is essential before you write one."
        }
      ]
    }
  ]
});
