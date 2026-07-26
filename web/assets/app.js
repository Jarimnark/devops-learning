/* DevOps Path — interactive curriculum app (vanilla JS, no build step) */
(function () {
  "use strict";

  var STORAGE_KEY = "devops-path-progress-v1";
  var THEME_KEY = "devops-path-theme";

  /* ------------------------------------------------------------------ store */

  var store = load();

  function blank() {
    return { v: 1, modules: {}, projects: {}, settings: { hoursPerWeek: 10 } };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return blank();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return blank();
      parsed.modules = parsed.modules || {};
      parsed.projects = parsed.projects || {};
      parsed.settings = parsed.settings || { hoursPerWeek: 10 };
      return parsed;
    } catch (e) {
      return blank();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      /* private mode or quota: progress simply will not persist */
    }
    paintGlobal();
  }

  function mod(id) {
    if (!store.modules[id]) store.modules[id] = { status: "", tasks: {}, quiz: {}, notes: "", lab: false };
    var m = store.modules[id];
    m.tasks = m.tasks || {};
    m.quiz = m.quiz || {};
    return m;
  }

  function proj(id) {
    if (!store.projects[id]) store.projects[id] = { reqs: {}, stretch: {} };
    var p = store.projects[id];
    p.reqs = p.reqs || {};
    p.stretch = p.stretch || {};
    return p;
  }

  /* ------------------------------------------------------------- progress math */

  // A module's completion = weighted mix of checklist items, lab, and quiz.
  function moduleCompletion(m) {
    var s = store.modules[m.id];
    if (!s) return 0;
    if (s.status === "done") return 1;
    var total = 0, got = 0;
    var checks = (m.checklist || []).length;
    if (checks) {
      total += 60;
      var ticked = 0;
      for (var i = 0; i < checks; i++) if (s.tasks && s.tasks[i]) ticked++;
      got += 60 * (ticked / checks);
    }
    if (m.lab) {
      total += 25;
      if (s.lab) got += 25;
    }
    var qs = (m.quiz || []).length;
    if (qs) {
      total += 15;
      var right = 0;
      for (var j = 0; j < qs; j++) {
        if (s.quiz && s.quiz[j] !== undefined && s.quiz[j] === m.quiz[j].answer) right++;
      }
      got += 15 * (right / qs);
    }
    return total ? got / total : 0;
  }

  function isDone(m) {
    var s = store.modules[m.id];
    return !!(s && s.status === "done");
  }
  function isActive(m) {
    var s = store.modules[m.id];
    return !!(s && s.status === "active");
  }

  function stageStats(stage) {
    var done = 0, sum = 0, hoursDone = 0, hours = 0;
    stage.modules.forEach(function (m) {
      var c = moduleCompletion(m);
      sum += c;
      hours += m.hours || 0;
      hoursDone += (m.hours || 0) * c;
      if (isDone(m)) done++;
    });
    return {
      pct: stage.modules.length ? sum / stage.modules.length : 0,
      done: done,
      total: stage.modules.length,
      hours: hours,
      hoursDone: hoursDone
    };
  }

  function overall() {
    var mods = DEVOPS.allModules();
    var sum = 0, done = 0, hours = 0, hoursDone = 0;
    mods.forEach(function (m) {
      var c = moduleCompletion(m);
      sum += c;
      hours += m.hours || 0;
      hoursDone += (m.hours || 0) * c;
      if (isDone(m)) done++;
    });
    return {
      pct: mods.length ? sum / mods.length : 0,
      done: done,
      total: mods.length,
      hours: hours,
      hoursDone: hoursDone
    };
  }

  /* ------------------------------------------------------------------ helpers */

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function pct(n) { return Math.round(n * 100); }

  function demandStars(n) {
    var out = "";
    for (var i = 0; i < 5; i++) out += i < n ? "●" : "○";
    return out;
  }

  function levelBadge(level) {
    var info = DEVOPS.levels[level] || { label: level };
    return '<span class="badge ' + esc(level) + '" title="' + esc(info.note || "") + '">' + esc(info.label) + "</span>";
  }

  function bar(p, done) {
    return '<div class="bar' + (done ? " done" : "") + '"><div style="width:' + pct(p) + '%"></div></div>';
  }

  function ring(p) {
    var r = 58, c = 2 * Math.PI * r;
    var off = c * (1 - p);
    return '' +
      '<div class="ring">' +
      '<svg width="132" height="132" viewBox="0 0 132 132">' +
      '<circle cx="66" cy="66" r="' + r + '" fill="none" stroke="var(--line)" stroke-width="9"/>' +
      '<circle cx="66" cy="66" r="' + r + '" fill="none" stroke="url(#g1)" stroke-width="9" stroke-linecap="round" ' +
      'stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
      '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="var(--accent)"/><stop offset="100%" stop-color="var(--accent-2)"/>' +
      '</linearGradient></defs></svg>' +
      '<div class="ring-label"><b>' + pct(p) + "%</b><span>complete</span></div></div>";
  }

  function statusDot(m) {
    var cls = isDone(m) ? "done" : isActive(m) ? "active" : "";
    return '<span class="status-dot ' + cls + '"></span>';
  }

  /* -------------------------------------------------------------------- views */

  function viewDashboard() {
    var o = overall();
    var h = [];

    h.push('<section class="hero">');
    h.push("<div>");
    h.push("<h1>" + esc(DEVOPS.meta.title) + "</h1>");
    h.push('<p>A self-paced path from knowing nothing about DevOps to operating production infrastructure at an expert level. Starting point: <strong>' + esc(DEVOPS.meta.startingPoint) + "</strong>.</p>");
    h.push('<div class="hero-goals">');
    DEVOPS.meta.goals.forEach(function (g) { h.push('<span class="goal-chip">' + esc(g) + "</span>"); });
    h.push("</div></div>");
    h.push(ring(o.pct));
    h.push("</section>");

    h.push('<div class="grid grid-4" style="margin-top:1rem">');
    h.push(stat(o.done + " / " + o.total, "modules complete"));
    h.push(stat(Math.round(o.hoursDone) + " / " + o.hours + "h", "study hours"));
    h.push(stat(String(DEVOPS.stages.length), "stages"));
    h.push(stat(String(DEVOPS.projects.length), "capstone projects"));
    h.push("</div>");

    // next up
    var next = nextModules(4);
    if (next.length) {
      h.push('<div class="section-title"><h2>Next up</h2><span class="hint">continue where you left off</span></div>');
      h.push('<div class="next-up">');
      next.forEach(function (m) { h.push(moduleRow(m, true)); });
      h.push("</div>");
    }

    h.push('<div class="section-title"><h2>Stages</h2><span class="hint">work top to bottom</span></div>');
    h.push('<div class="grid grid-2">');
    DEVOPS.stages.forEach(function (s) {
      var st = stageStats(s);
      h.push('<a class="card card-link stage-card" href="#/stage/' + s.id + '">');
      h.push('<div class="stage-head"><span class="stage-num">STAGE ' + s.id + "</span><h3>" + esc(s.title) + "</h3></div>");
      h.push('<p class="tagline">' + esc(s.tagline) + "</p>");
      h.push(bar(st.pct, st.pct >= 1));
      h.push('<div class="stage-meta"><span>' + st.done + "/" + st.total + " modules</span><span>" + st.hours + "h</span><span>" + esc(s.weeks) + "</span><span>" + pct(st.pct) + "%</span></div>");
      h.push("</a>");
    });
    h.push("</div>");

    return h.join("");
  }

  function stat(big, label) {
    return '<div class="stat"><b>' + esc(big) + "</b><span>" + esc(label) + "</span></div>";
  }

  function nextModules(n) {
    var all = DEVOPS.allModules();
    var active = all.filter(isActive);
    var todo = all.filter(function (m) { return !isDone(m) && !isActive(m); });
    return active.concat(todo).slice(0, n);
  }

  function moduleRow(m, showStage) {
    var c = moduleCompletion(m);
    var h = [];
    h.push('<a class="module-row" href="#/module/' + esc(m.id) + '">');
    h.push('<span class="id">' + esc(m.id) + "</span>");
    h.push("<div><h4>" + statusDot(m) + " " + esc(m.title) + "</h4>");
    h.push('<div class="sub">' + (showStage ? esc(m.stageTitle) + " · " : "") + m.hours + "h · " + esc((m.tags || []).slice(0, 3).join(", ")) + "</div></div>");
    h.push('<div class="right">' + levelBadge(m.level) +
      '<span class="demand" title="Market demand">' + demandStars(m.demand) + "</span>" +
      '<span class="dim mono" style="min-width:3ch;text-align:right">' + pct(c) + "%</span></div>");
    h.push("</a>");
    return h.join("");
  }

  function viewStage(id) {
    var s = DEVOPS.findStage(id);
    if (!s) return '<p class="muted">Stage not found.</p>';
    var st = stageStats(s);
    var h = [];
    h.push('<div class="crumb"><a href="#/">Dashboard</a> / Stage ' + s.id + "</div>");
    h.push("<h1>" + esc(s.title) + "</h1>");
    h.push('<p class="muted">' + esc(s.tagline) + "</p>");
    h.push('<div class="card tight" style="margin:1rem 0">');
    h.push("<p><strong>Outcome:</strong> " + esc(s.outcome) + "</p>");
    h.push(bar(st.pct, st.pct >= 1));
    h.push('<div class="stage-meta" style="margin-top:.5rem"><span>' + st.done + "/" + st.total + " modules</span><span>" + st.hours + " hours</span><span>" + esc(s.weeks) + "</span><span>" + pct(st.pct) + "% complete</span></div>");
    h.push("</div>");

    s.modules.forEach(function (m) { h.push(moduleRow(Object.assign({ stageTitle: s.title }, m), false)); });

    var idx = DEVOPS.stages.indexOf(s);
    h.push('<div class="pager">');
    h.push(idx > 0 ? '<a href="#/stage/' + DEVOPS.stages[idx - 1].id + '">← ' + esc(DEVOPS.stages[idx - 1].title) + "</a>" : "<span></span>");
    h.push(idx < DEVOPS.stages.length - 1 ? '<a href="#/stage/' + DEVOPS.stages[idx + 1].id + '">' + esc(DEVOPS.stages[idx + 1].title) + " →</a>" : "<span></span>");
    h.push("</div>");
    return h.join("");
  }

  function viewModule(id) {
    var m = DEVOPS.findModule(id);
    if (!m) return '<p class="muted">Module not found.</p>';
    var s = mod(m.id);
    var h = [];

    h.push('<div class="crumb"><a href="#/">Dashboard</a> / <a href="#/stage/' + m.stageId + '">' + esc(m.stageTitle) + "</a> / " + esc(m.id) + "</div>");

    h.push('<div class="detail-head"><div>');
    h.push("<h1>" + esc(m.title) + "</h1>");
    h.push('<div class="meta">' + levelBadge(m.level) +
      '<span class="badge">' + m.hours + " hours</span>" +
      '<span class="demand" title="Market demand">demand ' + demandStars(m.demand) + "</span></div>");
    h.push('<div class="tags" style="margin-top:.45rem">' + (m.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>");
    h.push("</div>");
    h.push('<div class="status-picker" data-module="' + esc(m.id) + '">');
    h.push('<button data-status="active" class="' + (s.status === "active" ? "on" : "") + '">In progress</button>');
    h.push('<button data-status="done" class="' + (s.status === "done" ? "on done" : "") + '">Done</button>');
    h.push("</div></div>");

    h.push('<div class="block"><h3>Why this matters</h3><div class="why">' + esc(m.why) + "</div></div>");

    if (m.outcomes && m.outcomes.length) {
      h.push('<div class="block"><h3>You will be able to</h3><ul class="plain">');
      m.outcomes.forEach(function (o) { h.push("<li>" + esc(o) + "</li>"); });
      h.push("</ul></div>");
    }

    h.push('<div class="block"><h3>Concepts to master</h3><ul class="plain">');
    m.concepts.forEach(function (c) { h.push("<li>" + esc(c) + "</li>"); });
    h.push("</ul></div>");

    h.push('<div class="block"><h3>Hands-on checklist</h3><ul class="check-list" data-module="' + esc(m.id) + '">');
    m.checklist.forEach(function (c, i) {
      h.push('<li><label><input type="checkbox" data-task="' + i + '"' + (s.tasks[i] ? " checked" : "") + "><span>" + esc(c) + "</span></label></li>");
    });
    h.push("</ul></div>");

    if (m.lab) {
      h.push('<div class="block"><h3>Lab</h3><div class="lab">');
      h.push("<h4>" + esc(m.lab.title) + "</h4><ol>");
      m.lab.steps.forEach(function (st) { h.push("<li>" + esc(st) + "</li>"); });
      h.push("</ol>");
      h.push('<div class="proof">Proof of completion: ' + esc(m.lab.proof) + "</div>");
      h.push('<label style="display:flex;gap:.5rem;align-items:center;margin-top:.7rem;cursor:pointer;font-size:.87rem">' +
        '<input type="checkbox" id="labDone" data-module="' + esc(m.id) + '"' + (s.lab ? " checked" : "") + "> Lab completed</label>");
      h.push("</div></div>");
    }

    if (m.quiz && m.quiz.length) {
      h.push('<div class="block"><h3>Checkpoint</h3><div data-quiz="' + esc(m.id) + '">');
      m.quiz.forEach(function (q, qi) {
        var picked = s.quiz[qi];
        h.push('<div class="quiz-q"><p class="q">' + esc(q.q) + "</p>");
        q.options.forEach(function (opt, oi) {
          var cls = "quiz-opt";
          if (picked !== undefined) {
            if (oi === q.answer) cls += " correct";
            else if (oi === picked) cls += " wrong";
          }
          h.push('<button class="' + cls + '" data-q="' + qi + '" data-o="' + oi + '">' + esc(opt) + "</button>");
        });
        if (picked !== undefined) h.push('<div class="quiz-explain">' + esc(q.explain) + "</div>");
        h.push("</div>");
      });
      h.push("</div></div>");
    }

    h.push('<div class="block"><h3>Resources</h3><div class="res-list">');
    m.resources.forEach(function (r) {
      h.push('<a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.label) + "</a>");
    });
    h.push("</div></div>");

    h.push('<div class="block"><h3>How this makes you a stronger senior / lead</h3><div class="fullstack-note">' + esc(m.fullstack) + "</div></div>");

    h.push('<div class="block"><h3>Your notes</h3>' +
      '<textarea class="notes" data-notes="' + esc(m.id) + '" placeholder="What you learned, what broke, links to your own write-ups…">' + esc(s.notes || "") + "</textarea></div>");

    // pager across all modules
    var all = DEVOPS.allModules();
    var i = all.findIndex(function (x) { return x.id === m.id; });
    h.push('<div class="pager">');
    h.push(i > 0 ? '<a href="#/module/' + esc(all[i - 1].id) + '">← ' + esc(all[i - 1].title) + "</a>" : "<span></span>");
    h.push(i < all.length - 1 ? '<a href="#/module/' + esc(all[i + 1].id) + '">' + esc(all[i + 1].title) + " →</a>" : "<span></span>");
    h.push("</div>");

    return h.join("");
  }

  function viewRoadmap() {
    var h = [];
    h.push("<h1>Roadmap</h1>");
    h.push('<p class="muted">Eleven stages, ' + DEVOPS.allModules().length + " modules, roughly " + DEVOPS.totalHours() + " focused hours. Stages are ordered by dependency: each one assumes the previous.</p>");
    h.push('<div class="roadmap" style="margin-top:1.5rem">');
    DEVOPS.stages.forEach(function (s) {
      var st = stageStats(s);
      var cls = st.pct >= 1 ? "complete" : st.pct > 0 ? "started" : "";
      h.push('<div class="rm-stage ' + cls + '"><a class="card card-link" href="#/stage/' + s.id + '">');
      h.push('<div class="stage-head"><span class="stage-num">STAGE ' + s.id + "</span><h3>" + esc(s.title) + "</h3></div>");
      h.push('<p class="tagline">' + esc(s.tagline) + "</p>");
      h.push('<p class="small muted" style="margin:.4rem 0 .6rem"><strong>Outcome:</strong> ' + esc(s.outcome) + "</p>");
      h.push(bar(st.pct, st.pct >= 1));
      h.push('<div class="stage-meta" style="margin-top:.5rem"><span>' + st.total + " modules</span><span>" + st.hours + "h</span><span>" + esc(s.weeks) + "</span><span>" + pct(st.pct) + "%</span></div>");
      h.push("</a></div>");
    });
    h.push("</div>");

    h.push('<div class="section-title"><h2>Where the capstones fit</h2></div>');
    h.push('<div class="grid grid-2">');
    DEVOPS.projects.forEach(function (p) {
      h.push('<a class="card card-link" href="#/projects"><h3>' + esc(p.title) + '</h3><p class="after">Do this after ' + esc(p.after) + " · " + esc(p.weeks) + '</p><p class="small muted" style="margin-top:.5rem">' + esc(p.summary) + "</p></a>");
    });
    h.push("</div>");
    return h.join("");
  }

  function viewProjects() {
    var h = [];
    h.push("<h1>Capstone projects</h1>");
    h.push('<p class="muted">Modules teach; projects prove. Each capstone produces an artifact you can show a hiring manager or a client. Do them in order, and do not skip the write-up.</p>');
    DEVOPS.projects.forEach(function (p) {
      var s = proj(p.id);
      var totalReqs = p.requirements.length;
      var doneReqs = p.requirements.filter(function (_, i) { return s.reqs[i]; }).length;
      h.push('<div class="card project" style="margin-top:1.2rem">');
      h.push("<h3>" + esc(p.title) + "</h3>");
      h.push('<p class="after">After ' + esc(p.after) + " · " + esc(p.weeks) + " · " + doneReqs + "/" + totalReqs + " requirements</p>");
      h.push(bar(totalReqs ? doneReqs / totalReqs : 0, doneReqs === totalReqs));
      h.push('<p class="muted" style="margin-top:.7rem">' + esc(p.summary) + "</p>");
      h.push('<div class="block" style="margin-top:.8rem"><h3>Requirements</h3><ul class="check-list" data-project="' + esc(p.id) + '">');
      p.requirements.forEach(function (r, i) {
        h.push('<li><label><input type="checkbox" data-req="' + i + '"' + (s.reqs[i] ? " checked" : "") + "><span>" + esc(r) + "</span></label></li>");
      });
      h.push("</ul></div>");
      h.push('<div class="block"><h3>Stretch</h3><ul class="check-list" data-project="' + esc(p.id) + '">');
      p.stretch.forEach(function (r, i) {
        h.push('<li><label><input type="checkbox" data-stretch="' + i + '"' + (s.stretch[i] ? " checked" : "") + "><span>" + esc(r) + "</span></label></li>");
      });
      h.push("</ul></div>");
      h.push('<p class="proves"><strong>What it proves:</strong> ' + esc(p.proves) + "</p>");
      h.push("</div>");
    });
    return h.join("");
  }

  function viewPlan() {
    var hpw = store.settings.hoursPerWeek || 10;
    var mods = DEVOPS.allModules();
    var h = [];
    h.push("<h1>Study plan</h1>");
    h.push('<p class="muted">Set how many focused hours you can give this per week. The schedule below assumes you work through modules in order and counts anything already marked done as finished.</p>');
    h.push('<div class="plan-controls card tight">');
    h.push('<label class="small">Hours per week <input type="number" id="hpw" min="1" max="60" value="' + hpw + '"></label>');

    var remaining = 0;
    mods.forEach(function (m) { remaining += (m.hours || 0) * (1 - moduleCompletion(m)); });
    var weeksLeft = Math.ceil(remaining / hpw);
    h.push('<span class="small muted">Remaining: <strong>' + Math.round(remaining) + " hours</strong> ≈ <strong>" + weeksLeft + " weeks</strong> (" + (weeksLeft / 4.33).toFixed(1) + " months) at this pace.</span>");
    h.push("</div>");

    h.push('<table class="plan" style="margin-top:1rem"><thead><tr><th>Starts</th><th>Module</th><th>Stage</th><th>Hours</th><th>Status</th></tr></thead><tbody>');
    var cursor = 0, week = 1, weekLoad = 0;
    mods.forEach(function (m) {
      var c = moduleCompletion(m);
      var left = (m.hours || 0) * (1 - c);
      var startWeek;
      if (left <= 0.01) {
        startWeek = "—";
      } else {
        if (weekLoad >= hpw) { week += Math.floor(weekLoad / hpw); weekLoad = weekLoad % hpw; }
        startWeek = "W" + week;
        weekLoad += left;
        if (weekLoad >= hpw) { week += Math.floor(weekLoad / hpw); weekLoad = weekLoad % hpw; }
      }
      cursor += left;
      var statusText = isDone(m) ? "done" : c > 0 ? pct(c) + "%" : "not started";
      h.push('<tr class="' + (isDone(m) ? "done" : "") + '"><td class="mono dim">' + startWeek + '</td><td><a href="#/module/' + esc(m.id) + '">' + esc(m.id) + " " + esc(m.title) + "</a></td><td class=\"dim small\">" + esc(m.stageTitle) + "</td><td class=\"mono\">" + m.hours + "h</td><td class=\"small\">" + statusText + "</td></tr>");
    });
    h.push("</tbody></table>");
    return h.join("");
  }

  function viewGlossary() {
    var h = [];
    h.push("<h1>Glossary</h1>");
    h.push('<p class="muted">The vocabulary that appears in interviews and design discussions. If you cannot explain these in your own words, revisit the relevant module.</p>');
    h.push('<div style="margin-top:1rem">');
    DEVOPS.glossary.forEach(function (g) {
      h.push('<div class="gloss"><b>' + esc(g.term) + "</b> — " + esc(g.def) + "</div>");
    });
    h.push("</div>");
    return h.join("");
  }

  /* ------------------------------------------------------------------- router */

  function route() {
    var hash = location.hash.replace(/^#/, "") || "/";
    var parts = hash.split("/").filter(Boolean);
    var app = document.getElementById("app");
    var name = "dashboard";
    var html;

    if (parts.length === 0) { html = viewDashboard(); }
    else if (parts[0] === "stage") { html = viewStage(parts[1]); name = "roadmap"; }
    else if (parts[0] === "module") { html = viewModule(parts.slice(1).join("/")); name = "roadmap"; }
    else if (parts[0] === "roadmap") { html = viewRoadmap(); name = "roadmap"; }
    else if (parts[0] === "projects") { html = viewProjects(); name = "projects"; }
    else if (parts[0] === "plan") { html = viewPlan(); name = "plan"; }
    else if (parts[0] === "glossary") { html = viewGlossary(); name = "glossary"; }
    else { html = viewDashboard(); }

    app.innerHTML = html;
    window.scrollTo(0, 0);

    var links = document.querySelectorAll("#nav a");
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle("active", links[i].getAttribute("data-route") === name);
    }
    paintGlobal();
  }

  function paintGlobal() {
    var o = overall();
    var strip = document.getElementById("globalStrip");
    if (strip) strip.style.width = pct(o.pct) + "%";
    var fs = document.getElementById("footerStats");
    if (fs) fs.textContent = o.done + "/" + o.total + " modules · " + Math.round(o.hoursDone) + "/" + o.hours + " hours · " + pct(o.pct) + "%";
  }

  /* ------------------------------------------------------------------- events */

  document.addEventListener("change", function (e) {
    var t = e.target;

    if (t.matches('.check-list input[data-task]')) {
      var listEl = t.closest("[data-module]");
      var m = mod(listEl.getAttribute("data-module"));
      m.tasks[t.getAttribute("data-task")] = t.checked;
      save();
      return;
    }
    if (t.id === "labDone") {
      mod(t.getAttribute("data-module")).lab = t.checked;
      save();
      return;
    }
    if (t.matches("input[data-req], input[data-stretch]")) {
      var pEl = t.closest("[data-project]");
      var p = proj(pEl.getAttribute("data-project"));
      if (t.hasAttribute("data-req")) p.reqs[t.getAttribute("data-req")] = t.checked;
      else p.stretch[t.getAttribute("data-stretch")] = t.checked;
      save();
      route();
      return;
    }
    if (t.id === "hpw") {
      store.settings.hoursPerWeek = Math.max(1, parseInt(t.value, 10) || 10);
      save();
      route();
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target.matches("textarea[data-notes]")) {
      mod(e.target.getAttribute("data-notes")).notes = e.target.value;
      clearTimeout(window.__notesTimer);
      window.__notesTimer = setTimeout(save, 400);
    }
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;

    // status picker
    if (btn.matches(".status-picker button")) {
      var id = btn.closest(".status-picker").getAttribute("data-module");
      var m = mod(id);
      var want = btn.getAttribute("data-status");
      m.status = m.status === want ? "" : want;
      save();
      route();
      return;
    }

    // quiz
    if (btn.matches(".quiz-opt")) {
      var wrap = btn.closest("[data-quiz]");
      var qm = mod(wrap.getAttribute("data-quiz"));
      var qi = btn.getAttribute("data-q");
      if (qm.quiz[qi] !== undefined) return; // answered already
      qm.quiz[qi] = parseInt(btn.getAttribute("data-o"), 10);
      save();
      route();
      return;
    }

    // data menu
    if (btn.id === "dataBtn") {
      var menu = document.getElementById("dataMenu");
      menu.hidden = !menu.hidden;
      return;
    }
    if (btn.matches("#dataMenu button")) {
      document.getElementById("dataMenu").hidden = true;
      var action = btn.getAttribute("data-action");
      if (action === "export") exportProgress();
      if (action === "import") document.getElementById("importFile").click();
      if (action === "reset") {
        if (confirm("Erase all progress, notes and quiz answers? This cannot be undone.")) {
          store = blank();
          save();
          route();
        }
      }
      return;
    }
    if (btn.id === "themeBtn") { toggleTheme(); return; }
    if (btn.id === "searchBtn") { openSearch(); return; }
  });

  document.addEventListener("click", function (e) {
    var menu = document.getElementById("dataMenu");
    if (menu && !menu.hidden && !e.target.closest(".menu-wrap")) menu.hidden = true;
  });

  /* ------------------------------------------------------------- import/export */

  function exportProgress() {
    var blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "devops-path-progress.json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  document.getElementById("importFile").addEventListener("change", function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (!data || typeof data !== "object") throw new Error("bad file");
        store = {
          v: 1,
          modules: data.modules || {},
          projects: data.projects || {},
          settings: data.settings || { hoursPerWeek: 10 }
        };
        save();
        route();
        alert("Progress imported.");
      } catch (err) {
        alert("That file could not be read as progress data.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  /* -------------------------------------------------------------------- theme */

  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme");
    var next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  }

  (function initTheme() {
    var saved;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  })();

  /* ------------------------------------------------------------------- search */

  var searchIndex = null;
  function buildIndex() {
    if (searchIndex) return searchIndex;
    searchIndex = DEVOPS.allModules().map(function (m) {
      var text = [m.id, m.title, m.stageTitle, (m.tags || []).join(" "),
        (m.concepts || []).join(" "), (m.checklist || []).join(" "), m.why].join(" ").toLowerCase();
      return { id: m.id, title: m.title, stage: m.stageTitle, text: text };
    });
    return searchIndex;
  }

  function openSearch() {
    var ov = document.getElementById("searchOverlay");
    ov.hidden = false;
    var input = document.getElementById("searchInput");
    input.value = "";
    renderSearch("");
    input.focus();
  }
  function closeSearch() { document.getElementById("searchOverlay").hidden = true; }

  function renderSearch(q) {
    var box = document.getElementById("searchResults");
    q = q.trim().toLowerCase();
    if (!q) {
      box.innerHTML = '<div class="search-empty">Type to search across every module, concept and task. Try "terraform", "slo", "network policy", "cost".</div>';
      return;
    }
    var terms = q.split(/\s+/);
    var hits = buildIndex().filter(function (it) {
      return terms.every(function (t) { return it.text.indexOf(t) !== -1; });
    }).slice(0, 25);
    if (!hits.length) {
      box.innerHTML = '<div class="search-empty">Nothing found for "' + esc(q) + '".</div>';
      return;
    }
    box.innerHTML = hits.map(function (it, i) {
      return '<a href="#/module/' + esc(it.id) + '" class="' + (i === 0 ? "sel" : "") + '"><strong>' + esc(it.id) + " " + esc(it.title) + "</strong><small>" + esc(it.stage) + "</small></a>";
    }).join("");
  }

  document.getElementById("searchInput").addEventListener("input", function (e) { renderSearch(e.target.value); });
  document.getElementById("searchOverlay").addEventListener("click", function (e) {
    if (e.target.id === "searchOverlay") closeSearch();
    if (e.target.closest("a")) closeSearch();
  });

  document.addEventListener("keydown", function (e) {
    var typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    if (e.key === "Escape") { closeSearch(); return; }
    if (e.key === "/" && !typing) { e.preventDefault(); openSearch(); return; }
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch(); return; }
    if (e.key === "Enter" && document.activeElement.id === "searchInput") {
      var first = document.querySelector("#searchResults a");
      if (first) { location.hash = first.getAttribute("href").replace(/^#/, "#"); closeSearch(); }
    }
  });

  /* --------------------------------------------------------------------- boot */

  window.addEventListener("hashchange", route);
  route();
})();
