/* Part 1 — Foundations: Stage 0, 1, 2 */

DEVOPS.registerStage({
  id: 0,
  title: "Ground Zero: The Machine and the Network",
  tagline: "You cannot automate what you do not understand.",
  outcome: "You can explain what happens between a user typing a URL and bytes rendering, and you can operate a Linux box without a GUI.",
  weeks: "4-6 weeks part-time",
  modules: [

    {
      id: "0.1",
      title: "What DevOps Actually Is (and What the Market Buys)",
      hours: 6,
      level: "foundation",
      demand: 5,
      tags: ["career", "culture", "roles"],
      why: "Most people learn tools and never learn the job. DevOps is not a tool list; it is a way of shortening the distance between an idea and running, observable, reversible production software. Job titles differ wildly and knowing the map stops you from studying the wrong things.",
      outcomes: [
        "Explain DevOps, SRE, Platform Engineering and Cloud Engineering as distinct roles",
        "Read a job posting and correctly identify which role it really is",
        "Describe the four DORA metrics and why they are the industry scoreboard"
      ],
      concepts: [
        "The core loop: plan, build, test, release, operate, observe, feed back",
        "DORA metrics: deployment frequency, lead time for changes, change failure rate, failed deployment recovery time",
        "Role map: DevOps Engineer (delivery pipelines and cloud), SRE (reliability as an engineering problem, error budgets), Platform Engineer (internal product for developers), Cloud/Infra Engineer (the substrate), Security/DevSecOps",
        "Toil vs engineering work, and why toil reduction is the actual mandate",
        "Blameless culture, ownership, on-call, you build it you run it",
        "Where the money is: cloud + IaC + Kubernetes + CI/CD + observability + security is the repeating pattern in postings"
      ],
      checklist: [
        "Pull 15 real job postings for DevOps/SRE/Platform in your target market and tally every tool mentioned",
        "Write a one-page personal gap analysis against that tally",
        "Write your own definition of DevOps in 5 sentences without naming a single tool",
        "Measure the four DORA metrics for a project you work on today, even roughly",
        "Pick a target role for month 12 and write down what that job description will look like"
      ],
      lab: {
        title: "Market Scan and Baseline",
        steps: [
          "Create notes/00-market-scan.md in this repo",
          "Table: tool | how many postings mention it | do I know it (0-5)",
          "Record today's DORA numbers for your main project as a baseline you will beat",
          "List the top 10 tools you do not know, ranked by posting frequency",
          "Commit it. In 12 months this file is your proof of progress."
        ],
        proof: "notes/00-market-scan.md committed with a tool frequency table and a self-rating."
      },
      resources: [
        { label: "Google SRE Book (free, ch. 1-3)", url: "https://sre.google/sre-book/table-of-contents/" },
        { label: "DORA / DevOps Research state of DevOps reports", url: "https://dora.dev/" },
        { label: "Team Topologies (concepts summary)", url: "https://teamtopologies.com/key-concepts" }
      ],
      fullstack: "Senior full-stack engineers are trusted because they think about the whole delivery system, not just the feature. Knowing the DORA scoreboard lets you argue for engineering investment in business language, which is exactly what a lead is paid to do.",
      quiz: [
        {
          q: "Which set of metrics does the industry most commonly use to benchmark delivery performance?",
          options: ["Lines of code, story points, velocity, bug count", "Deployment frequency, lead time for changes, change failure rate, recovery time", "CPU, memory, disk, network", "Uptime, latency, traffic, saturation"],
          answer: 1,
          explain: "Those are the four DORA metrics. The last option lists the four golden signals, which are for observability, not delivery."
        },
        {
          q: "The clearest distinction between an SRE and a Platform Engineer is:",
          options: ["SRE writes code, Platform Engineer does not", "SRE owns reliability with error budgets; Platform Engineer builds an internal product used by developers", "They are the same role with different pay", "Platform Engineers only manage Kubernetes"],
          answer: 1,
          explain: "SRE is reliability-as-engineering with SLOs and error budgets. Platform Engineering treats internal developer experience as a product."
        }
      ]
    },

    {
      id: "0.2",
      title: "Linux Fundamentals",
      hours: 25,
      level: "foundation",
      demand: 5,
      tags: ["linux", "os", "cli"],
      why: "Every container, every VM, every CI runner, every Kubernetes node is Linux. When something breaks at 2am, the debugging happens on a shell, not in a console UI. This is the single highest-leverage foundation module.",
      outcomes: [
        "Navigate, diagnose and repair a Linux server with no GUI",
        "Explain processes, file descriptors, permissions, signals and systemd units",
        "Find why a box is slow using only standard tools"
      ],
      concepts: [
        "Filesystem hierarchy: /etc /var /proc /sys /dev /usr, and what actually lives where",
        "Processes: PID, parent/child, fork/exec, signals (TERM vs KILL vs HUP), zombies, orphans",
        "Permissions: user/group/other, setuid, umask, ACLs, and why 777 is a smell",
        "Users, groups, sudo, PAM basics, SSH keys and ssh config",
        "systemd: units, services, timers, journalctl, restart policies, dependency ordering",
        "Package management: apt/dnf, repositories, pinning",
        "Storage: mounts, fstab, LVM basics, inodes, df vs du",
        "Networking on the box: ip, ss, netstat, resolv.conf, iptables/nftables at a conceptual level",
        "Performance triage: top/htop, load average, vmstat, iostat, free, dmesg, strace, lsof",
        "Text processing: grep, sed, awk, cut, sort, uniq, xargs, jq"
      ],
      checklist: [
        "Install a Linux VM (or GCP e2-micro) and run it for a month with SSH only, no console UI",
        "Write a systemd unit that runs a small service, restarts on failure, and logs to journald",
        "Create a user with sudo rights and key-only SSH, then disable password auth",
        "Fill a disk on purpose and recover it, using du to find the offender",
        "Use strace or lsof to find which process holds a port and which files it has open",
        "Do 30 exercises of grep/sed/awk/jq on real log files",
        "Read a process tree and kill a stuck child without killing the parent"
      ],
      lab: {
        title: "Break It and Fix It",
        steps: [
          "Provision one small Linux VM",
          "Deploy any simple web app on it, run by systemd on port 8080 behind nginx on 80",
          "Write labs/00-linux-runbook.md: how to start, stop, check status, read logs, roll back",
          "Deliberately break it 5 ways (kill process, fill disk, wrong permissions, bad nginx config, DNS broken) and record the exact diagnostic path you used to find each fault",
          "Automate the whole setup as a shell script that can rebuild the box from scratch"
        ],
        proof: "A runbook plus a rebuild script that provisions a working host from a blank VM."
      },
      resources: [
        { label: "Linux Journey (free, structured)", url: "https://linuxjourney.com/" },
        { label: "The Linux Command Line (free PDF)", url: "https://linuxcommand.org/tlcl.php" },
        { label: "Brendan Gregg on Linux performance", url: "https://www.brendangregg.com/linuxperf.html" },
        { label: "systemd for administrators", url: "https://www.freedesktop.org/wiki/Software/systemd/" }
      ],
      fullstack: "You stop being the developer who says it works on my machine. Understanding processes, file descriptors and memory makes you dramatically better at debugging Node/Python/Go runtime issues, container crashes and mysterious CI failures.",
      quiz: [
        {
          q: "df reports a full disk but du -sh on the filesystem shows far less usage. Most likely cause?",
          options: ["Disk is failing", "A deleted file is still held open by a running process", "Inodes are exhausted", "The filesystem is mounted read-only"],
          answer: 1,
          explain: "Space is not freed until the last file descriptor closes. lsof +L1 finds deleted-but-open files. Inode exhaustion is real but shows as no space with free blocks available."
        },
        {
          q: "SIGTERM versus SIGKILL:",
          options: ["Identical, different numbers", "SIGTERM can be caught and handled for graceful shutdown; SIGKILL cannot be caught", "SIGKILL is graceful, SIGTERM is immediate", "SIGTERM only works on systemd services"],
          answer: 1,
          explain: "This matters enormously for containers and Kubernetes: your app gets SIGTERM first and has a grace period before SIGKILL."
        }
      ]
    },

    {
      id: "0.3",
      title: "Shell Scripting and CLI Mastery",
      hours: 15,
      level: "foundation",
      demand: 4,
      tags: ["bash", "automation", "cli"],
      why: "Bash is the glue of infrastructure. Container entrypoints, CI steps, cloud-init and thousands of production scripts are shell. You need to write shell that fails loudly and safely rather than shell that silently corrupts things.",
      outcomes: [
        "Write defensive, idempotent bash scripts fit for CI and production",
        "Compose Unix tools into pipelines instead of writing throwaway programs",
        "Know when bash stops being the right answer"
      ],
      concepts: [
        "set -Eeuo pipefail and why every serious script starts with it",
        "Quoting rules, word splitting, globbing, and the entire class of bugs they cause",
        "Exit codes, traps, cleanup handlers, signal handling",
        "Arguments, getopts, environment variables, here-docs",
        "Idempotency: scripts that can be run twice safely",
        "Process substitution, subshells, pipes, redirection, file descriptors",
        "ShellCheck as a linter, shfmt as a formatter",
        "The line where bash should become Python or Go: roughly 100 lines, arrays of structs, or anything needing tests"
      ],
      checklist: [
        "Rewrite three manual tasks you do at work as bash scripts with strict mode and usage output",
        "Add ShellCheck to a repo and clear every warning",
        "Write a script that is safe to run twice and prove it",
        "Write a script with a trap that cleans up temp files even when it fails",
        "Build a small CLI with getopts including -h, --dry-run and verbose logging"
      ],
      lab: {
        title: "A Real Ops CLI",
        steps: [
          "Create tools/ops.sh with subcommands: deploy, rollback, status, logs",
          "Strict mode, structured logging with timestamps, --dry-run on every mutating action",
          "Every function returns a meaningful exit code and prints to stderr on failure",
          "Add ShellCheck to CI so the script cannot regress",
          "Write a bats or plain-bash test file covering at least the argument parsing"
        ],
        proof: "tools/ops.sh passing ShellCheck with a dry-run mode and tests."
      },
      resources: [
        { label: "Google Shell Style Guide", url: "https://google.github.io/styleguide/shellguide.html" },
        { label: "ShellCheck", url: "https://www.shellcheck.net/" },
        { label: "Bash Pitfalls", url: "https://mywiki.wooledge.org/BashPitfalls" }
      ],
      fullstack: "Half of a senior developer's frustration with CI comes from not being able to read the shell in the pipeline. Fluency here makes build systems stop being magic.",
      quiz: [
        {
          q: "What does set -o pipefail change?",
          options: ["Stops the script on any error", "Makes the pipeline's exit code the first non-zero exit of any command in it, not just the last", "Prevents pipes entirely", "Enables verbose tracing"],
          answer: 1,
          explain: "Without pipefail, `false | true` exits 0 and your script cheerfully continues on broken data."
        },
        {
          q: "Why is `rm -rf $DIR/` dangerous even in a tested script?",
          options: ["rm is always dangerous", "If DIR is unset or empty it expands to `rm -rf /`; quoting plus set -u plus a guard is required", "It is slower than find -delete", "It does not follow symlinks"],
          answer: 1,
          explain: "Unquoted, unvalidated variable expansion in destructive commands has destroyed real production systems. Quote it, set -u, and validate."
        }
      ]
    },

    {
      id: "0.4",
      title: "Networking for Engineers",
      hours: 25,
      level: "foundation",
      demand: 5,
      tags: ["networking", "dns", "tls", "http"],
      why: "In cloud work, most hard bugs are network bugs: it cannot reach the database, TLS fails, DNS is stale, the load balancer health check fails, the pod cannot egress. Cloud networking is just classic networking with a new vocabulary, so learn the classic version once.",
      outcomes: [
        "Trace a request from browser to backend and name every hop",
        "Debug DNS, TLS and connectivity failures from first principles",
        "Design a VPC with correct subnetting and routing"
      ],
      concepts: [
        "OSI vs TCP/IP models, and which layer a given failure lives at",
        "IP addressing, CIDR, subnetting, private ranges (RFC1918), NAT",
        "Routing tables, default gateway, and why your subnets overlapping is a disaster",
        "TCP handshake, connection states, timeouts, keepalive, TIME_WAIT; UDP and QUIC",
        "DNS end to end: recursive vs authoritative, record types, TTL, propagation myths, split-horizon",
        "HTTP/1.1 vs HTTP/2 vs HTTP/3, headers, methods, status codes, caching semantics, keep-alive",
        "TLS: handshake, certificates, chain of trust, SNI, mTLS, cert rotation and expiry incidents",
        "Load balancing: L4 vs L7, health checks, sticky sessions, connection draining",
        "Proxies: forward vs reverse, nginx/Envoy, X-Forwarded-For, timeouts and buffering",
        "Firewalls, security groups, ingress/egress rules, default-deny thinking",
        "Diagnostic tools: dig, curl -v, openssl s_client, traceroute/mtr, tcpdump, ss"
      ],
      checklist: [
        "Draw the full path of a request to your own production app, every hop, on paper",
        "Use dig to resolve a name through the full chain including the authoritative server",
        "Inspect a certificate chain with openssl s_client and explain each cert in it",
        "Capture a TCP handshake with tcpdump and identify SYN, SYN-ACK, ACK",
        "Subnet a 10.0.0.0/16 into environments and zones on paper without a calculator, then check yourself",
        "Reproduce and fix a CORS failure, a TLS name mismatch, and a DNS TTL caching surprise"
      ],
      lab: {
        title: "Two Subnets, One Firewall",
        steps: [
          "In GCP, build a VPC with a public and a private subnet",
          "Put a web VM in public, a database VM in private with no external IP",
          "Make the database reachable only from the web VM using firewall rules, verified by testing from a third VM that must fail",
          "Give the private VM outbound internet through Cloud NAT and prove it with curl",
          "Put a managed certificate and HTTPS load balancer in front and document the whole path in labs/00-network-diagram.md"
        ],
        proof: "A working two-tier network with a diagram and firewall rules that provably deny what they should."
      },
      resources: [
        { label: "Computer Networking: A Top-Down Approach (concepts)", url: "https://gaia.cs.umass.edu/kurose_ross/index.php" },
        { label: "High Performance Browser Networking (free)", url: "https://hpbn.co/" },
        { label: "Julia Evans networking zines and posts", url: "https://jvns.ca/" },
        { label: "GCP VPC docs", url: "https://cloud.google.com/vpc/docs/vpc" }
      ],
      fullstack: "Front-end performance, API latency, cookie and CORS behaviour, websocket drops and caching bugs are all networking. This module quietly upgrades your entire full-stack debugging ability.",
      quiz: [
        {
          q: "A service works by IP but fails by hostname, and dig returns the correct record. Most likely?",
          options: ["The certificate is expired", "The client is caching an old resolution or using a different resolver than dig", "TCP is blocked", "The load balancer is down"],
          answer: 1,
          explain: "Application-level and OS-level DNS caches, plus containers using a different resolv.conf, cause exactly this. Always check which resolver the client actually uses."
        },
        {
          q: "What is the practical difference between an L4 and an L7 load balancer?",
          options: ["L4 is faster because it is newer", "L4 forwards TCP/UDP connections without understanding content; L7 understands HTTP and can route on path, host and headers", "L7 only works with HTTPS", "There is none in cloud environments"],
          answer: 1,
          explain: "Path-based routing, header manipulation and per-request retries require L7. Raw TCP protocols like Postgres need L4."
        }
      ]
    },

    {
      id: "0.5",
      title: "Git, Branching and Trunk-Based Delivery",
      hours: 12,
      level: "foundation",
      demand: 5,
      tags: ["git", "process", "collaboration"],
      why: "Git is the source of truth for infrastructure, not just code. GitOps, IaC review, policy as code and audit trails all assume you can model change properly in Git. Branching strategy directly caps how fast a team can deploy.",
      outcomes: [
        "Recover from any Git mistake without panic",
        "Choose and justify a branching model for a given team and release cadence",
        "Design a repository layout for infrastructure code"
      ],
      concepts: [
        "The object model: blobs, trees, commits, refs; why this makes Git predictable",
        "Rebase vs merge, fast-forward, squash, and what each does to history and review",
        "reflog, cherry-pick, bisect, revert vs reset, stash",
        "Branching models: trunk-based with short-lived branches, GitHub Flow, GitFlow and why it is usually wrong now",
        "Conventional commits, semantic versioning, changelogs, release tagging",
        "Monorepo vs polyrepo for infrastructure; environment-per-directory vs environment-per-branch (and why branch-per-env fails for IaC)",
        "Signed commits, protected branches, CODEOWNERS, required reviews",
        "Pre-commit hooks and keeping secrets out of history"
      ],
      checklist: [
        "Use git bisect to find a bug-introducing commit in a real repo",
        "Recover a lost commit with reflog after a hard reset",
        "Set up pre-commit with a secret scanner and a formatter in this repo",
        "Configure branch protection with required reviews and status checks",
        "Write an ADR choosing a branching model for a 5-person team deploying daily"
      ],
      lab: {
        title: "Repository Hygiene",
        steps: [
          "Add .pre-commit-config.yaml with gitleaks, shellcheck and a markdown linter",
          "Add CODEOWNERS and a PR template",
          "Configure conventional commits and generate a changelog from history",
          "Practise: commit a fake secret, then remove it from history properly and rotate it",
          "Document your branching decision in notes/adr-0001-branching.md"
        ],
        proof: "Pre-commit hooks running locally and an ADR justifying the branching model."
      },
      resources: [
        { label: "Pro Git (free book)", url: "https://git-scm.com/book/en/v2" },
        { label: "Trunk Based Development", url: "https://trunkbaseddevelopment.com/" },
        { label: "Conventional Commits", url: "https://www.conventionalcommits.org/" },
        { label: "pre-commit", url: "https://pre-commit.com/" }
      ],
      fullstack: "Leads own the branching strategy, the review culture and the release process. Being the person who can explain why long-lived branches slow the team down is a leadership move, not a Git trick.",
      quiz: [
        {
          q: "Why is branch-per-environment (dev/staging/prod branches) a bad pattern for infrastructure code?",
          options: ["Git cannot handle three branches", "It causes config drift and merge conflicts between environments, and makes promotion non-deterministic; directory or workspace per environment with one trunk is safer", "It is fine and widely recommended", "Cloud providers block it"],
          answer: 1,
          explain: "Environments should differ by input values, not by divergent code branches. Promotion should mean the same code with different variables."
        },
        {
          q: "You force-pushed and lost a commit. First tool to reach for?",
          options: ["git fsck only", "git reflog", "git revert", "Restore from backup"],
          answer: 1,
          explain: "reflog keeps local ref history for weeks; the commit is almost always still there."
        }
      ]
    }
  ]
});

DEVOPS.registerStage({
  id: 1,
  title: "Programming for Infrastructure",
  tagline: "You already code. Now point it at machines.",
  outcome: "You can build tools, not just scripts: tested, typed, packaged automation that other engineers depend on.",
  weeks: "4-5 weeks part-time",
  modules: [

    {
      id: "1.1",
      title: "Python for Operations",
      hours: 18,
      level: "foundation",
      demand: 5,
      tags: ["python", "automation"],
      why: "Python is the default glue for cloud automation: SDK scripts, data munging, custom operators, CI helpers, Ansible modules. Even a JavaScript-first developer needs it because the ecosystem assumes it.",
      outcomes: [
        "Write packaged, tested Python CLIs that call cloud APIs",
        "Handle retries, pagination, rate limits and partial failure properly",
        "Read and modify existing Python automation confidently"
      ],
      concepts: [
        "Modern packaging: pyproject.toml, virtual environments, uv or poetry, pinned lockfiles",
        "Type hints and mypy; why typed automation is worth it",
        "Standard library for ops: pathlib, subprocess, argparse, logging, json, os.environ, dataclasses",
        "HTTP with requests/httpx: timeouts, retries with backoff and jitter, pagination, idempotency keys",
        "Cloud SDKs: google-cloud-* clients, auth via ADC and service accounts",
        "Error handling that surfaces cause rather than swallowing it, structured logging",
        "Testing: pytest, fixtures, mocking network calls, freezing time",
        "Packaging as a CLI with entry points, and distributing it in a container"
      ],
      checklist: [
        "Build a CLI that lists all resources of one type across every GCP project you can see",
        "Add exponential backoff with jitter and prove it works against a rate-limited endpoint",
        "Add mypy and pytest, reach a green run in CI",
        "Write a script that reconciles desired state versus actual state and reports a diff",
        "Package it and run it from a container image"
      ],
      lab: {
        title: "Cloud Inventory Tool",
        steps: [
          "Write tools/inventory/ that enumerates VMs, buckets, service accounts and public IPs across projects",
          "Output both human table and JSON",
          "Flag risky findings: public buckets, keys older than 90 days, VMs with external IPs",
          "Handle pagination and API errors with retries; never crash on one bad project",
          "Add tests with mocked API responses and run it nightly in CI, writing the report as an artifact"
        ],
        proof: "A tested Python CLI producing a JSON inventory with risk flags, running in CI."
      },
      resources: [
        { label: "Python docs: logging and argparse HOWTOs", url: "https://docs.python.org/3/howto/logging.html" },
        { label: "Google Cloud Python client libraries", url: "https://cloud.google.com/python/docs/reference" },
        { label: "pytest documentation", url: "https://docs.pytest.org/" }
      ],
      fullstack: "Being able to script against any API turns you into the person who can prototype integrations, migrations and data fixes in an afternoon. That speed is a large part of what senior means.",
      quiz: [
        {
          q: "Why add jitter to exponential backoff?",
          options: ["It looks more random in logs", "To prevent many clients retrying in lockstep and creating a thundering herd that keeps the service down", "It makes retries faster", "Required by HTTP spec"],
          answer: 1,
          explain: "Synchronised retries are a classic self-inflicted outage amplifier."
        },
        {
          q: "Best practice for authenticating a script to GCP running on a GCE VM or GKE pod?",
          options: ["Download a service account JSON key and commit it", "Use Application Default Credentials with an attached service account / Workload Identity, no long-lived key", "Use your personal user account", "Embed an API key in the image"],
          answer: 1,
          explain: "Long-lived JSON keys are the top cause of cloud credential leaks. Attached identities are short-lived and rotate automatically."
        }
      ]
    },

    {
      id: "1.2",
      title: "Go for Infrastructure Tooling",
      hours: 20,
      level: "core",
      demand: 4,
      tags: ["go", "tooling"],
      why: "Kubernetes, Docker, Terraform, Prometheus, Argo and most of the cloud-native ecosystem are written in Go. Reading Go lets you debug the tools you depend on; writing it lets you build controllers, operators and single-binary CLIs.",
      outcomes: [
        "Read the source of Kubernetes-ecosystem tools to answer your own questions",
        "Ship a static, cross-compiled CLI binary with no runtime dependencies",
        "Write a basic Kubernetes controller loop"
      ],
      concepts: [
        "Syntax essentials, structs, interfaces, embedding, error values and wrapping",
        "Goroutines, channels, context.Context for cancellation and timeouts",
        "Modules, vendoring, reproducible builds, cross-compilation and static binaries",
        "Standard library: net/http, encoding/json, os/exec, flag; and cobra for CLIs",
        "Testing: table-driven tests, httptest, golden files",
        "client-go basics: clientsets, informers, work queues, the reconcile loop",
        "Distributing a binary: goreleaser, minimal scratch/distroless container images"
      ],
      checklist: [
        "Rewrite one of your Python tools in Go and compare binary size, startup and deployability",
        "Read the source of a kubectl subcommand and explain what it does to the API server",
        "Write a service that exposes /healthz and /metrics and shuts down gracefully on SIGTERM",
        "Cross-compile for linux/amd64 and linux/arm64 and ship it in a distroless image",
        "Write a tiny controller that watches a resource and logs reconcile events"
      ],
      lab: {
        title: "Single-Binary Ops Agent",
        steps: [
          "Build a Go CLI with cobra: subcommands check, report, watch",
          "check performs HTTP and TCP probes against a target list from YAML",
          "Expose Prometheus metrics for probe results",
          "Handle SIGTERM with graceful shutdown and a context deadline on every request",
          "Release it with goreleaser to a distroless image under 20MB"
        ],
        proof: "A cross-compiled Go binary with metrics, graceful shutdown and a tiny container image."
      },
      resources: [
        { label: "A Tour of Go", url: "https://go.dev/tour/" },
        { label: "Effective Go", url: "https://go.dev/doc/effective_go" },
        { label: "Kubernetes client-go examples", url: "https://github.com/kubernetes/client-go/tree/master/examples" }
      ],
      fullstack: "Go teaches concurrency and explicit error handling in a way that improves how you write Node and Python. It also makes you the person who can fix the internal tool nobody else will touch.",
      quiz: [
        {
          q: "Why is context.Context so central in Go infrastructure code?",
          options: ["It stores global variables", "It propagates cancellation, deadlines and request-scoped values across API boundaries and goroutines", "It is required for imports", "It replaces error handling"],
          answer: 1,
          explain: "Without context propagation, cancelled requests leave goroutines and connections leaking, which is a common source of resource exhaustion."
        },
        {
          q: "Main practical advantage of a Go binary for ops tooling?",
          options: ["Fastest language available", "Single static binary with no runtime or dependency installation, trivially shipped in a scratch container", "Best standard library for machine learning", "Automatic memory safety guarantees like Rust"],
          answer: 1,
          explain: "Deployability is the point: no interpreter, no dependency hell, tiny images."
        }
      ]
    },

    {
      id: "1.3",
      title: "Config Languages, Templating and Data Formats",
      hours: 8,
      level: "foundation",
      demand: 4,
      tags: ["yaml", "json", "hcl", "templating"],
      why: "Infrastructure is expressed in YAML, JSON, HCL and increasingly typed languages. Most production incidents caused by config are caused by misunderstanding these formats, not by a hard concept.",
      outcomes: [
        "Avoid the classic YAML footguns that cause outages",
        "Choose between templating, overlays and real programming languages for config",
        "Validate configuration before it ever reaches an environment"
      ],
      concepts: [
        "YAML: anchors, aliases, multi-document, indentation rules, the Norway problem, unquoted version strings becoming floats",
        "JSON and JSON Schema for validation; jq for querying and transforming",
        "HCL and its expression language, for_each, dynamic blocks",
        "Templating with Go templates, Jinja2, and their failure mode: unreadable generated YAML",
        "Overlay approach with Kustomize versus templating with Helm versus code with Pulumi/CDK",
        "Schema validation, linting (yamllint, kubeconform, conftest) as a CI gate",
        "Environment configuration patterns: 12-factor, hierarchical values, secret references not secret values"
      ],
      checklist: [
        "Reproduce three YAML gotchas deliberately and write down the fix for each",
        "Write a JSON Schema for one of your config files and enforce it in CI",
        "Do 20 jq exercises against real cloud API output",
        "Convert one templated config to a typed program and compare readability",
        "Add yamllint and a schema check to a pipeline"
      ],
      lab: {
        title: "Config Validation Gate",
        steps: [
          "Take an existing set of environment config files",
          "Write a JSON Schema or CUE definition covering every required field and allowed value",
          "Add a CI job that fails the build on any invalid config",
          "Add a diff renderer that shows what a config change means in plain language",
          "Document the config contract in labs/01-config-contract.md"
        ],
        proof: "CI rejecting an intentionally invalid config change."
      },
      resources: [
        { label: "YAML spec pitfalls summary", url: "https://noyaml.com/" },
        { label: "jq manual", url: "https://jqlang.github.io/jq/manual/" },
        { label: "JSON Schema", url: "https://json-schema.org/learn" }
      ],
      fullstack: "Config bugs are the most common outage cause in modern stacks. Making config typed and validated is a senior-level habit that pays off in every project you touch.",
      quiz: [
        {
          q: "In YAML, the unquoted value `no` parses as:",
          options: ["The string 'no'", "A boolean false under YAML 1.1 parsers", "null", "An error"],
          answer: 1,
          explain: "The Norway problem: country code NO becomes false. Quote ambiguous scalars, always."
        },
        {
          q: "Main argument for Kustomize overlays over Helm templating?",
          options: ["Kustomize is faster", "Overlays patch structured YAML rather than generating text, so output stays valid and diffs are meaningful", "Helm cannot do environments", "Kustomize supports more clouds"],
          answer: 1,
          explain: "Text templating YAML can produce structurally invalid output; overlays operate on parsed objects. Both are used in practice, often together."
        }
      ]
    },

    {
      id: "1.4",
      title: "APIs, Automation Patterns and Idempotency",
      hours: 10,
      level: "core",
      demand: 4,
      tags: ["api", "patterns", "reliability"],
      why: "All cloud automation is API calls with failure. The patterns that make automation trustworthy - idempotency, reconciliation, eventual consistency handling - are the same patterns behind Terraform, Kubernetes and every controller you will use.",
      outcomes: [
        "Design automation that is safe to re-run after partial failure",
        "Explain the reconciliation loop that underpins Kubernetes and IaC",
        "Handle eventual consistency without sleep statements everywhere"
      ],
      concepts: [
        "Idempotency and why create-if-not-exists is not enough",
        "Declarative versus imperative automation, desired state versus current state",
        "The reconcile loop: observe, diff, act, repeat; level-triggered versus edge-triggered",
        "Eventual consistency, read-after-write surprises, polling with backoff versus waiting on operations",
        "Rate limits, quotas, request budgets, circuit breakers",
        "Webhooks and event-driven automation; at-least-once delivery and deduplication",
        "Dry-run, plan, and approval as first-class features of any tool you build",
        "Audit trails: who changed what, when, and from what commit"
      ],
      checklist: [
        "Take an existing script and make it fully idempotent, then run it 10 times in a row",
        "Implement a reconcile loop for a small resource with a desired-state file",
        "Add a --dry-run that prints an accurate plan",
        "Handle a 429 correctly, respecting Retry-After",
        "Add structured audit logging that records the actor and the source commit"
      ],
      lab: {
        title: "Mini Reconciler",
        steps: [
          "Define desired state in YAML: a list of GCS buckets with labels and retention",
          "Write a reconciler that computes create/update/delete actions",
          "Print a plan, require confirmation, then apply",
          "Introduce artificial API failures and confirm re-running converges",
          "Log every action with actor, timestamp and git SHA"
        ],
        proof: "A reconciler that produces a correct plan and converges after injected failures."
      },
      resources: [
        { label: "Kubernetes controller concepts", url: "https://kubernetes.io/docs/concepts/architecture/controller/" },
        { label: "AWS builders library: timeouts, retries and backoff", url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/" },
        { label: "Google API design guide", url: "https://cloud.google.com/apis/design" }
      ],
      fullstack: "This is the deepest transferable idea in the whole path. Reconciliation, idempotency and desired state apply equally to background jobs, payment flows and front-end state management.",
      quiz: [
        {
          q: "Level-triggered rather than edge-triggered reconciliation means:",
          options: ["Reacting only to change events", "Continuously comparing desired to actual state, so a missed event still self-heals", "Triggering on a schedule only", "Using webhooks instead of polling"],
          answer: 1,
          explain: "This is why Kubernetes recovers from missed events: it re-derives from current state rather than trusting an event stream."
        },
        {
          q: "Your automation crashed halfway through creating 20 resources. Safe design means:",
          options: ["Manually clean up and start over", "Re-running the same command converges to desired state without duplicating anything", "Adding sleep between calls", "Wrapping everything in a transaction"],
          answer: 1,
          explain: "Idempotent, convergent automation is the only thing that survives real-world partial failure."
        }
      ]
    },

    {
      id: "1.5",
      title: "Testing and Quality for Infrastructure Code",
      hours: 10,
      level: "core",
      demand: 4,
      tags: ["testing", "quality", "iac"],
      why: "Infrastructure code that is not tested is a production change waiting to fail. The testing pyramid for infra looks different from application testing and most engineers never learn it.",
      outcomes: [
        "Choose the right test type for a given infrastructure change",
        "Build a test suite that runs in minutes, not hours",
        "Gate merges on real signal rather than ceremony"
      ],
      concepts: [
        "The infra testing pyramid: static analysis, unit tests on synthesized output, contract/policy tests, integration tests on ephemeral environments, smoke tests post-deploy",
        "Static: linters, formatters, security scanners (tfsec/checkov/trivy), type checks",
        "Unit testing IaC: assert on the generated plan or synthesized resource graph, not on the cloud",
        "Policy as code: OPA/Rego, Conftest, Sentinel; encoding rules like no public buckets",
        "Ephemeral environments: create, test, destroy; Terratest and Pulumi automation API",
        "Smoke and post-deploy verification, health gates before promotion",
        "Cost of tests: what belongs in PR CI versus nightly",
        "Flakiness, test data, cleanup of orphaned cloud resources"
      ],
      checklist: [
        "Add a linter and a security scanner to an IaC repo and fix every finding",
        "Write a policy that blocks a public storage bucket and prove it fails a bad PR",
        "Write a plan-based unit test asserting a specific resource property",
        "Create and destroy a full ephemeral environment in CI in under 15 minutes",
        "Add a post-deploy smoke test that can trigger an automatic rollback"
      ],
      lab: {
        title: "Four-Layer Infra Test Suite",
        steps: [
          "Layer 1: fmt, lint, security scan on every commit",
          "Layer 2: unit tests over the synthesized/planned resources",
          "Layer 3: OPA policies for tagging, encryption, public access, region restrictions",
          "Layer 4: nightly ephemeral environment build, integration test, teardown with orphan cleanup",
          "Document how long each layer takes and what it catches in labs/01-test-strategy.md"
        ],
        proof: "A pipeline where each layer demonstrably blocks a different class of bad change."
      },
      resources: [
        { label: "Open Policy Agent", url: "https://www.openpolicyagent.org/docs/latest/" },
        { label: "Conftest", url: "https://www.conftest.dev/" },
        { label: "Terratest", url: "https://terratest.gruntwork.io/" }
      ],
      fullstack: "Knowing which test to write, and which not to, is one of the clearest markers of engineering seniority in any domain.",
      quiz: [
        {
          q: "Testing IaC most cheaply and quickly is done by:",
          options: ["Deploying to production and checking", "Asserting on the generated plan or synthesized resource model before anything is created", "Manual review only", "Deploying to a permanent staging environment"],
          answer: 1,
          explain: "Plan-level assertions are fast and free, and catch most misconfiguration. Real deployments are reserved for integration tests."
        },
        {
          q: "Policy as code is most valuable because:",
          options: ["It replaces code review", "It turns organisational rules into automated, consistently enforced checks that scale beyond human reviewers", "It is required for SOC2", "It speeds up terraform apply"],
          answer: 1,
          explain: "Humans forget rules; policies do not. It also gives auditors machine-verifiable evidence."
        }
      ]
    }
  ]
});

DEVOPS.registerStage({
  id: 2,
  title: "Cloud Foundations: GCP Deep, Multi-Cloud Aware",
  tagline: "Go deep on the cloud you use; learn the mapping to the ones you do not.",
  outcome: "You can design, secure and operate a production cloud environment on GCP, and translate the design to AWS or Azure in an interview.",
  weeks: "6-8 weeks part-time",
  modules: [

    {
      id: "2.1",
      title: "Cloud Mental Model and the GCP Resource Hierarchy",
      hours: 10,
      level: "foundation",
      demand: 5,
      tags: ["gcp", "cloud", "governance"],
      why: "Almost every cloud governance failure is a hierarchy failure: permissions granted too high, projects used as folders, quota and billing tangled. Getting the org structure right at the start is cheap; fixing it later is a migration.",
      outcomes: [
        "Design an organisation, folder, project and billing structure for a real company",
        "Explain the shared responsibility model precisely",
        "Choose project boundaries that make blast radius and billing sane"
      ],
      concepts: [
        "Shared responsibility model, and what the provider does not do for you",
        "Regions, zones, availability, and the latency and cost consequences of placement",
        "GCP hierarchy: Organization, Folders, Projects, Resources; policy inheritance",
        "Projects as the unit of isolation, quota, billing and IAM blast radius",
        "Organization policies (constraints) versus IAM: guardrails versus permissions",
        "Billing accounts, budgets, labels, cost attribution from day one",
        "Landing zone concept, environment separation (prod/nonprod), the shared services project",
        "Service enablement, APIs, quotas, and how quotas cause surprise outages",
        "The mapping: GCP project ~ AWS account ~ Azure subscription; folder ~ OU ~ management group"
      ],
      checklist: [
        "Draw a full org/folder/project structure for a fictional company with 3 environments and 2 products",
        "Apply an organization policy that blocks public IPs or external sharing and prove it blocks something",
        "Set a budget with alerts and label every resource for cost attribution",
        "Document the exact criteria you use to decide when something needs a new project",
        "Write the AWS and Azure equivalents of your design side by side"
      ],
      lab: {
        title: "Landing Zone Design",
        steps: [
          "Create the folder/project structure in code (Pulumi) for prod, staging, dev, and a shared services project",
          "Attach org policies: no external IPs by default, restrict regions, require OS Login",
          "Set budgets and mandatory labels enforced by policy",
          "Write labs/02-landing-zone.md explaining every boundary decision and its blast radius",
          "Add a one-page mapping table to AWS and Azure equivalents"
        ],
        proof: "A coded landing zone with guardrails and a written rationale for every boundary."
      },
      resources: [
        { label: "GCP resource hierarchy", url: "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy" },
        { label: "GCP landing zone design", url: "https://cloud.google.com/architecture/landing-zones" },
        { label: "Google Cloud Architecture Framework", url: "https://cloud.google.com/architecture/framework" }
      ],
      fullstack: "Understanding environment boundaries and blast radius is what lets a lead say confidently that a change cannot take down production.",
      quiz: [
        {
          q: "In GCP, the closest equivalent to an AWS account for isolation purposes is:",
          options: ["A folder", "A project", "A VPC", "A billing account"],
          answer: 1,
          explain: "Project is the isolation, quota, billing and IAM boundary. Folders map to AWS Organizational Units."
        },
        {
          q: "Organization policy constraints differ from IAM because:",
          options: ["They are the same thing", "IAM grants who can do what; org policies set what is allowed at all, regardless of permissions", "Org policies only apply to billing", "IAM is inherited, org policies are not"],
          answer: 1,
          explain: "A project owner still cannot create an external IP if an org policy forbids it. Guardrails beat permissions."
        }
      ]
    },

    {
      id: "2.2",
      title: "Identity and Access Management",
      hours: 14,
      level: "foundation",
      demand: 5,
      tags: ["iam", "security", "gcp"],
      why: "IAM is the number one source of both cloud breaches and cloud frustration. Least privilege is easy to say and hard to do; the engineers who can actually implement it are valuable everywhere.",
      outcomes: [
        "Design least-privilege access for humans, services and CI systems",
        "Eliminate long-lived credentials from your pipelines",
        "Debug a permission denied error methodically instead of granting Editor"
      ],
      concepts: [
        "Principals: users, groups, service accounts, workload identities, federated identities",
        "Roles: primitive (avoid), predefined, custom; permissions and the principle of least privilege",
        "Policy bindings, inheritance down the hierarchy, and how deny policies work",
        "Service accounts: impersonation, key-less auth, and why JSON keys are a liability",
        "Workload Identity Federation: letting GitHub Actions or another cloud assume a GCP identity with no stored secret",
        "Workload Identity for GKE: pods to Google service accounts",
        "Conditional access, IAM conditions, org policies as a second layer",
        "Auditing: Cloud Audit Logs, Policy Analyzer, recommender for over-permissioned accounts",
        "Break-glass accounts, privileged access management, separation of duties",
        "Cross-cloud mapping: IAM roles, AWS IAM roles and trust policies, Azure RBAC and managed identities"
      ],
      checklist: [
        "Replace one service account JSON key with Workload Identity Federation from GitHub Actions",
        "Build a custom role containing only the permissions a real workload uses, derived from audit logs",
        "Use the IAM recommender to strip excess permissions from three principals",
        "Set up group-based access rather than per-user bindings",
        "Practise the debugging path for a 403: identity, role, resource, condition, org policy"
      ],
      lab: {
        title: "Zero Long-Lived Keys",
        steps: [
          "Inventory every service account key in your projects",
          "Migrate CI to Workload Identity Federation with no stored keys",
          "Migrate any GKE workload to Workload Identity",
          "Add an org policy disabling service account key creation",
          "Write labs/02-iam-model.md: who can do what, in which environment, and how access is granted and revoked"
        ],
        proof: "A CI pipeline deploying to GCP with zero stored credentials and key creation disabled by policy."
      },
      resources: [
        { label: "GCP IAM overview", url: "https://cloud.google.com/iam/docs/overview" },
        { label: "Workload Identity Federation", url: "https://cloud.google.com/iam/docs/workload-identity-federation" },
        { label: "GKE Workload Identity", url: "https://cloud.google.com/kubernetes-engine/docs/how-to/workload-identity" }
      ],
      fullstack: "Access design is where security meets developer experience. A lead who can make the secure path also the easy path prevents years of workarounds.",
      quiz: [
        {
          q: "Best way for a GitHub Actions workflow to deploy to GCP?",
          options: ["Store a service account JSON key in repository secrets", "Use Workload Identity Federation so the workflow exchanges its OIDC token for short-lived credentials", "Use a personal access token", "Run the deploy manually"],
          answer: 1,
          explain: "OIDC federation removes the long-lived secret entirely, and scopes access to a specific repo, branch or environment."
        },
        {
          q: "A pod gets permission denied calling a Google API despite the node having permissions. Most likely fix?",
          options: ["Grant the node service account Owner", "Configure Workload Identity so the Kubernetes service account maps to a Google service account with the needed role", "Mount a JSON key into the pod", "Disable IAM for the cluster"],
          answer: 1,
          explain: "Relying on node-level permissions gives every pod on the node those rights. Workload Identity scopes per workload."
        }
      ]
    },

    {
      id: "2.3",
      title: "Cloud Networking in Practice",
      hours: 16,
      level: "core",
      demand: 5,
      tags: ["gcp", "networking", "vpc"],
      why: "This is where cloud designs succeed or become unmaintainable. Overlapping CIDR ranges, accidental public exposure and unreachable private services are the recurring nightmares, and all are preventable at design time.",
      outcomes: [
        "Design a VPC layout that supports growth, peering and hybrid connectivity",
        "Expose services safely with load balancers, TLS and WAF",
        "Reach managed services privately with no public egress"
      ],
      concepts: [
        "VPC, subnets, secondary ranges, and GCP's global VPC model versus AWS regional VPCs",
        "Firewall rules and hierarchical firewall policies; default-deny egress as a target state",
        "Cloud NAT for private egress; no external IPs as a baseline",
        "Private Google Access, Private Service Connect, VPC peering, Shared VPC",
        "Load balancers: global external HTTPS, regional internal, network (L4), and when to use each",
        "Cloud Armor / WAF, DDoS protection, rate limiting at the edge",
        "Cloud DNS: public and private zones, split-horizon, DNS peering",
        "CDN, cache keys, origin shielding, invalidation",
        "Hybrid: VPN, Interconnect, and what a real corporate network expects",
        "IP address planning that will not collide with future acquisitions or partners"
      ],
      checklist: [
        "Design an IP plan for 3 environments, 3 regions, and future GKE pod/service ranges without overlap",
        "Deploy a global HTTPS load balancer with a managed certificate and Cloud Armor rules",
        "Make a private GKE cluster or private VM reach the internet only through Cloud NAT",
        "Connect to Cloud SQL over private IP with no public endpoint",
        "Implement default-deny egress and open only what is needed, documenting each exception"
      ],
      lab: {
        title: "Production-Shaped Network",
        steps: [
          "Build a Shared VPC with host and service projects",
          "Private subnets for workloads, Cloud NAT for egress, no external IPs",
          "Global HTTPS LB with managed TLS, Cloud Armor rate limiting, and a health check",
          "Cloud SQL over private IP, plus Private Service Connect for one Google API",
          "Document the IP plan and every firewall rule with its justification"
        ],
        proof: "A private-by-default network where the only public entry point is the load balancer."
      },
      resources: [
        { label: "GCP VPC design best practices", url: "https://cloud.google.com/architecture/best-practices-vpc-design" },
        { label: "Cloud Load Balancing overview", url: "https://cloud.google.com/load-balancing/docs/load-balancing-overview" },
        { label: "Cloud Armor", url: "https://cloud.google.com/armor/docs/cloud-armor-overview" }
      ],
      fullstack: "Latency budgets, TLS termination points and caching behaviour all live here. Understanding them makes your architectural opinions about performance credible.",
      quiz: [
        {
          q: "A private VM with no external IP needs to download packages. Correct solution?",
          options: ["Give it an external IP", "Configure Cloud NAT for its subnet", "Open all egress firewall rules", "Use a bastion as an HTTP proxy"],
          answer: 1,
          explain: "Cloud NAT gives outbound-only internet access without making the instance reachable from outside."
        },
        {
          q: "Why is CIDR planning across environments and regions important early?",
          options: ["It affects billing", "Overlapping ranges break VPC peering, VPN and future mergers, and re-addressing a live network is extremely disruptive", "Cloud providers require unique ranges globally", "It determines latency"],
          answer: 1,
          explain: "Overlapping RFC1918 space is the classic irreversible mistake in cloud networking."
        }
      ]
    },

    {
      id: "2.4",
      title: "Compute: VMs, Containers, Serverless",
      hours: 14,
      level: "core",
      demand: 5,
      tags: ["gcp", "compute", "serverless"],
      why: "Choosing the wrong compute platform costs months. Most teams reach for Kubernetes when Cloud Run would have done, or reach for serverless when they needed stateful control. Being able to justify the choice is a senior skill.",
      outcomes: [
        "Pick the right compute abstraction for a given workload and team size",
        "Run production workloads on Cloud Run and on managed instance groups",
        "Explain the cost and operational trade-offs of each option with numbers"
      ],
      concepts: [
        "Compute Engine: machine families, custom machine types, preemptible/spot, sole tenancy",
        "Managed instance groups: templates, autoscaling, autohealing, rolling updates",
        "Container platforms: Cloud Run (request-driven, scale to zero), GKE Autopilot, GKE Standard",
        "Functions and event-driven compute; cold starts, concurrency, execution limits",
        "Batch and job workloads, Cloud Scheduler, Cloud Tasks, Pub/Sub triggers",
        "The decision framework: statefulness, traffic shape, latency needs, team maturity, compliance, cost",
        "Startup and image management: custom images, Packer, OS patching, MIG rollouts",
        "Spot/preemptible strategies and graceful handling of interruption",
        "Cross-cloud mapping: Cloud Run ~ App Runner/ECS Fargate ~ Container Apps; GKE ~ EKS ~ AKS"
      ],
      checklist: [
        "Deploy the same app three ways: VM with MIG, Cloud Run, and GKE; measure cost, latency, deploy time and operational effort",
        "Write a one-page decision matrix from your own measurements",
        "Build a custom VM image with Packer including your agent and hardening",
        "Configure autoscaling that responds to a load test correctly",
        "Run a workload on spot instances that survives preemption"
      ],
      lab: {
        title: "Three Platforms, One App",
        steps: [
          "Take one containerised web app",
          "Deploy to Cloud Run with min instances 0, then with min instances 1; measure cold start",
          "Deploy to a managed instance group behind a load balancer with autoscaling and rolling updates",
          "Deploy to GKE with a Deployment and HPA",
          "Write labs/02-compute-comparison.md with real numbers for cost per month, p95 latency, deploy duration and operational burden"
        ],
        proof: "A comparison document backed by your own measurements, not vendor marketing."
      },
      resources: [
        { label: "Choosing a compute option on GCP", url: "https://cloud.google.com/hosting-options" },
        { label: "Cloud Run docs", url: "https://cloud.google.com/run/docs" },
        { label: "Managed instance groups", url: "https://cloud.google.com/compute/docs/instance-groups" }
      ],
      fullstack: "As the person who ships the whole product, you will make this call yourself. Knowing that Cloud Run plus Cloud SQL runs a real business at low cost and low ops burden is directly the goal of building things alone.",
      quiz: [
        {
          q: "A low-traffic internal web app with spiky usage and a small team is usually best served by:",
          options: ["A GKE Standard cluster", "Cloud Run scaling to zero", "A fleet of always-on VMs", "Bare metal"],
          answer: 1,
          explain: "Scale-to-zero request-driven compute matches spiky low traffic and removes cluster operations entirely."
        },
        {
          q: "Main operational risk of spot/preemptible instances?",
          options: ["They are slower", "They can be reclaimed with short notice, so workloads must be interruption-tolerant and checkpointed", "They cost more under load", "They cannot use persistent disks"],
          answer: 1,
          explain: "They are excellent for stateless or checkpointable batch work and dangerous for anything that cannot tolerate sudden termination."
        }
      ]
    },

    {
      id: "2.5",
      title: "Storage, Databases and State",
      hours: 14,
      level: "core",
      demand: 5,
      tags: ["gcp", "storage", "database"],
      why: "State is where irreversible mistakes live. Compute can be rebuilt in minutes; data loss is permanent. Backup, restore, replication and migration are where infrastructure engineers earn trust.",
      outcomes: [
        "Choose the right storage service and explain the durability and consistency guarantees",
        "Design and actually test a backup and restore plan",
        "Run a schema migration with zero downtime"
      ],
      concepts: [
        "Object storage: buckets, storage classes, lifecycle policies, versioning, retention locks, signed URLs",
        "Block storage: persistent disks, snapshots, IOPS, resizing",
        "Relational: Cloud SQL, AlloyDB, read replicas, HA failover, connection pooling and connection limits",
        "NoSQL and scale-out: Firestore, Bigtable, Spanner; when each is genuinely justified",
        "Caching: Memorystore/Redis, cache invalidation, stampede protection",
        "Analytics: BigQuery basics, and the boundary between operational and analytical stores",
        "Backups versus snapshots versus replication versus archives; RPO and RTO defined properly",
        "Point-in-time recovery, restore testing, and the rule that an untested backup is not a backup",
        "Zero-downtime schema migration: expand-contract, backward compatible deploys, dual writes",
        "Data residency, encryption at rest, CMEK, and deletion guarantees"
      ],
      checklist: [
        "Define RPO and RTO for one real system and prove you meet them by doing a restore",
        "Restore a database to a point in time and record how long it took end to end",
        "Set lifecycle rules that move old objects to cold storage and delete after retention",
        "Run an expand-contract migration on a live table with no downtime",
        "Configure a read replica and measure replication lag under load"
      ],
      lab: {
        title: "The Restore Drill",
        steps: [
          "Take a database with real-shaped data",
          "Document the claimed RPO/RTO",
          "Delete a table (in a copy) and perform a full point-in-time restore, timing every step",
          "Automate the restore path as a script and add it to a runbook",
          "Schedule a recurring restore test in CI and alert if it fails"
        ],
        proof: "A timed, automated restore drill with measured RTO written into a runbook."
      },
      resources: [
        { label: "Cloud SQL HA and backups", url: "https://cloud.google.com/sql/docs/postgres/high-availability" },
        { label: "Cloud Storage classes and lifecycle", url: "https://cloud.google.com/storage/docs/storage-classes" },
        { label: "Spanner and database choice guidance", url: "https://cloud.google.com/architecture/dr-scenarios-planning-guide" }
      ],
      fullstack: "Zero-downtime migrations and cache strategy are exactly the areas where senior full-stack engineers are asked to lead. This module makes your data-layer opinions defensible.",
      quiz: [
        {
          q: "RPO of 15 minutes means:",
          options: ["Recovery takes 15 minutes", "You can lose at most 15 minutes of data", "Backups run every 15 minutes regardless of retention", "The system is down 15 minutes per year"],
          answer: 1,
          explain: "RPO is acceptable data loss; RTO is acceptable downtime. Confusing them leads to buying the wrong solution."
        },
        {
          q: "Expand-contract migration means:",
          options: ["Scaling the database up then down", "Adding the new schema alongside the old, migrating and dual-writing, then removing the old once nothing reads it", "Migrating during a maintenance window", "Sharding the table"],
          answer: 1,
          explain: "It keeps every intermediate deploy backward compatible, which is what makes zero-downtime and safe rollback possible."
        }
      ]
    },

    {
      id: "2.6",
      title: "Multi-Cloud Translation: AWS and Azure",
      hours: 12,
      level: "core",
      demand: 5,
      tags: ["aws", "azure", "career"],
      why: "The market is majority AWS. Deep GCP knowledge plus a fluent mental mapping to AWS and Azure roughly doubles the number of roles you can credibly apply for, and it makes you the person who can evaluate a migration.",
      outcomes: [
        "Translate any GCP design into its AWS and Azure equivalent",
        "Pass a technical screen for an AWS role using transferable concepts",
        "Explain where the clouds genuinely differ rather than just renaming things"
      ],
      concepts: [
        "Account and org structure: Project/Folder/Org vs Account/OU/Organizations vs Subscription/Management Group",
        "Identity: GCP IAM vs AWS IAM roles and trust policies vs Azure RBAC and Entra ID",
        "Networking: global VPC vs regional VPC and subnets/AZs, security groups vs firewall rules, NAT gateway vs Cloud NAT",
        "Compute: GCE/MIG vs EC2/ASG, Cloud Run vs App Runner and ECS Fargate, GKE vs EKS vs AKS",
        "Storage: GCS vs S3 vs Blob; Cloud SQL vs RDS vs Azure Database; Spanner vs Aurora vs Cosmos",
        "Messaging: Pub/Sub vs SNS+SQS vs Service Bus/Event Grid",
        "Observability: Cloud Monitoring vs CloudWatch vs Azure Monitor",
        "IaC support differences and provider maturity",
        "Real differences that matter: AWS AZ-centric design, GCP live migration and global LB, Azure enterprise identity integration"
      ],
      checklist: [
        "Build the same small three-tier app on AWS that you built on GCP",
        "Write a two-column translation table you can recall under interview pressure",
        "Deploy something with Terraform against AWS to learn provider differences",
        "Read one well-architected framework pillar from AWS and compare to Google's framework",
        "Note five places where a direct translation is wrong and explain why"
      ],
      lab: {
        title: "Same App, Second Cloud",
        steps: [
          "Take your Cloud Run + Cloud SQL app",
          "Deploy an equivalent on AWS: ECS Fargate or App Runner + RDS, in a VPC with private subnets",
          "Use IaC for both and compare code volume and concepts",
          "Measure cost difference for identical traffic",
          "Write labs/02-cloud-translation.md as your interview cheat sheet"
        ],
        proof: "The same application running on two clouds, both defined in code, with a written comparison."
      },
      resources: [
        { label: "GCP to AWS service comparison", url: "https://cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison" },
        { label: "AWS Well-Architected Framework", url: "https://aws.amazon.com/architecture/well-architected/" },
        { label: "Azure architecture center", url: "https://learn.microsoft.com/en-us/azure/architecture/" }
      ],
      fullstack: "Cloud-agnostic reasoning is what lets you say which constraints are fundamental and which are vendor detail. That distinction is the heart of architectural judgement.",
      quiz: [
        {
          q: "The closest AWS analogue to a GCP Shared VPC arrangement is:",
          options: ["VPC peering", "AWS Resource Access Manager sharing subnets across accounts", "Transit Gateway only", "There is no equivalent"],
          answer: 1,
          explain: "RAM subnet sharing lets multiple accounts run workloads in a central VPC, which is the same intent as Shared VPC."
        },
        {
          q: "A genuine architectural difference, not just naming, between GCP and AWS:",
          options: ["Both have identical VPC scoping", "GCP VPCs are global with regional subnets, while AWS VPCs are regional and design revolves around AZs", "AWS has no managed Kubernetes", "GCP has no object storage"],
          answer: 1,
          explain: "This changes multi-region designs, routing and failure domains substantially."
        }
      ]
    }
  ]
});
