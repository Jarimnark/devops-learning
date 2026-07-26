/*
 * Curriculum registry.
 *
 * Every data file calls DEVOPS.registerStage(...) / registerProject(...) etc.
 * Plain globals (no ES modules, no fetch) so index.html works when opened
 * directly from disk with file:// as well as from a web server.
 */
window.DEVOPS = window.DEVOPS || {
  meta: {
    title: "DevOps / Infrastructure Path",
    subtitle: "Full-stack developer to infrastructure expert",
    version: "1.0.0",
    startingPoint: "GCP + Pulumi in production, no formal DevOps background",
    goals: [
      "Be hireable for DevOps / SRE / Platform / Cloud Infrastructure roles",
      "Ship and operate web, mobile and web-app products end to end, alone",
      "Reason like a senior/lead engineer about systems, cost, risk and delivery"
    ]
  },
  levels: {
    foundation: { label: "Foundation", note: "Non-negotiable. Everything else leaks without it." },
    core: { label: "Core", note: "The daily job of a DevOps engineer." },
    advanced: { label: "Advanced", note: "Separates mid-level from senior." },
    mastery: { label: "Mastery", note: "Lead / staff level. Judgement, not tools." }
  },
  stages: [],
  projects: [],
  glossary: [],
  registerStage: function (stage) {
    this.stages.push(stage);
    return stage;
  },
  registerProjects: function (projects) {
    this.projects = this.projects.concat(projects);
  },
  registerGlossary: function (entries) {
    this.glossary = this.glossary.concat(entries);
  },
  allModules: function () {
    var out = [];
    this.stages.forEach(function (s) {
      s.modules.forEach(function (m) {
        out.push(Object.assign({ stageId: s.id, stageTitle: s.title }, m));
      });
    });
    return out;
  },
  findModule: function (id) {
    return this.allModules().filter(function (m) { return m.id === id; })[0];
  },
  findStage: function (id) {
    return this.stages.filter(function (s) { return String(s.id) === String(id); })[0];
  },
  totalHours: function () {
    return this.allModules().reduce(function (sum, m) { return sum + (m.hours || 0); }, 0);
  }
};
