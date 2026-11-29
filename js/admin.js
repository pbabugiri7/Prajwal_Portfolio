// ============================================================
// admin.js — Full CRUD admin panel logic
// ============================================================

// ============================================================
// PASSWORD PROTECTION
// Change ADMIN_PASSWORD below to your own secret password!
// ============================================================
const ADMIN_PASSWORD = "prajwal@2025";
const SESSION_KEY    = "admin_authenticated";

function initLogin() {
  const overlay  = document.getElementById("loginOverlay");
  const form     = document.getElementById("loginForm");
  const input    = document.getElementById("adminPassword");
  const errorEl  = document.getElementById("loginError");
  const toggleBtn = document.getElementById("togglePwd");

  // Already logged in this session?
  if (sessionStorage.getItem(SESSION_KEY) === "yes") {
    overlay.classList.add("hidden");
    setTimeout(() => overlay.remove(), 400);
    return;
  }

  // Show/hide password toggle
  toggleBtn.addEventListener("click", () => {
    const isText = input.type === "text";
    input.type = isText ? "password" : "text";
    toggleBtn.querySelector("i").className = isText ? "fas fa-eye" : "fas fa-eye-slash";
  });

  // Login form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value === ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "yes");
      overlay.classList.add("hidden");
      setTimeout(() => overlay.remove(), 400);
    } else {
      errorEl.classList.add("show");
      input.value = "";
      input.focus();
      // Shake animation
      overlay.querySelector(".login-box").style.animation = "none";
      setTimeout(() => {
        overlay.querySelector(".login-box").style.animation = "shake 0.4s ease";
      }, 10);
      setTimeout(() => errorEl.classList.remove("show"), 3000);
    }
  });
}

let data;

document.addEventListener("DOMContentLoaded", () => {
  initLogin();
  data = loadData();
  initSidebar();
  initProfileForm();
  renderAllLists();
  initAddButtons();
  initReset();
  initExport();
  initMobileSidebar();
});

// ---- Toast ----
function toast(msg = "Saved successfully!") {
  const t = document.getElementById("toast");
  const m = document.getElementById("toastMsg");
  m.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

// ---- Sidebar navigation ----
function initSidebar() {
  document.querySelectorAll(".sidebar-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".sidebar-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      const sec = link.dataset.section;
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      document.getElementById("panel-" + sec).classList.add("active");
      // close mobile sidebar
      document.getElementById("sidebar").classList.remove("open");
      const overlay = document.querySelector(".sidebar-overlay");
      if (overlay) overlay.classList.remove("active");
    });
  });
}

// ---- Mobile sidebar ----
function initMobileSidebar() {
  const toggle = document.getElementById("mobileToggle");
  const sidebar = document.getElementById("sidebar");

  // create overlay
  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  document.body.appendChild(overlay);

  toggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("active");
  });

  overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
  });
}

// ---- Profile form ----
function initProfileForm() {
  const f = document.getElementById("profileForm");
  const fields = ["name", "title", "tagline", "summary", "email", "phone", "location", "linkedin", "github"];
  fields.forEach((k) => {
    const el = document.getElementById("p_" + k);
    if (el) el.value = data.profile[k] || "";
  });

  f.addEventListener("submit", (e) => {
    e.preventDefault();
    fields.forEach((k) => {
      const el = document.getElementById("p_" + k);
      if (el) data.profile[k] = el.value;
    });
    saveData(data);
    toast("Profile saved!");
  });
}

// ---- Render all lists ----
function renderAllLists() {
  renderTimeline();
  renderSkills();
  renderExperience();
  renderProjects();
  renderEducation();
  renderCertifications();
}

// ---- TIMELINE ----
function renderTimeline() {
  const list = document.getElementById("timelineList");
  list.innerHTML = data.timeline
    .map(
      (t, i) => `
    <div class="item-card" data-index="${i}">
      <div class="item-header" onclick="toggleItem(this)">
        <div class="item-title">
          <span>${esc(t.icon)} ${esc(t.title)}</span>
          <span class="badge">${esc(t.year)}</span>
        </div>
        <div class="item-actions">
          <button class="btn-move" title="Move up" onclick="event.stopPropagation();moveItem('timeline',${i},-1)"><i class="fas fa-arrow-up"></i></button>
          <button class="btn-move" title="Move down" onclick="event.stopPropagation();moveItem('timeline',${i},1)"><i class="fas fa-arrow-down"></i></button>
          <button class="btn-delete" title="Delete" onclick="event.stopPropagation();deleteItem('timeline',${i})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <div class="item-preview"><span><i class="fas fa-info-circle"></i> ${esc(t.detail)}</span></div>
      <div class="item-body">
        <form class="admin-form" onsubmit="saveTimeline(event,${i})">
          <div class="form-row">
            <div class="form-group"><label>Year / Period</label><input type="text" value="${esc(t.year)}" id="tl_year_${i}" required></div>
            <div class="form-group"><label>Icon (emoji)</label><input type="text" value="${esc(t.icon)}" id="tl_icon_${i}"></div>
          </div>
          <div class="form-group"><label>Title</label><input type="text" value="${esc(t.title)}" id="tl_title_${i}" required></div>
          <div class="form-group"><label>Detail</label><input type="text" value="${esc(t.detail)}" id="tl_detail_${i}"></div>
          <button type="submit" class="btn-save"><i class="fas fa-save"></i> Save</button>
        </form>
      </div>
    </div>`
    )
    .join("");
}

function saveTimeline(e, i) {
  e.preventDefault();
  data.timeline[i] = {
    year: document.getElementById("tl_year_" + i).value,
    icon: document.getElementById("tl_icon_" + i).value,
    title: document.getElementById("tl_title_" + i).value,
    detail: document.getElementById("tl_detail_" + i).value,
  };
  saveData(data);
  renderTimeline();
  toast("Timeline updated!");
}

// ---- SKILLS ----
function renderSkills() {
  const list = document.getElementById("skillsList");
  list.innerHTML = data.skills
    .map(
      (s, i) => `
    <div class="item-card" data-index="${i}">
      <div class="item-header" onclick="toggleItem(this)">
        <div class="item-title">
          <span>${esc(s.name)}</span>
          <span class="badge">${esc(s.category)}</span>
        </div>
        <div class="item-actions">
          <button class="btn-delete" title="Delete" onclick="event.stopPropagation();deleteItem('skills',${i})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <div class="item-body">
        <form class="admin-form" onsubmit="saveSkill(event,${i})">
          <div class="form-row">
            <div class="form-group"><label>Skill Name</label><input type="text" value="${esc(s.name)}" id="sk_name_${i}" required></div>
            <div class="form-group"><label>Category</label><input type="text" value="${esc(s.category)}" id="sk_cat_${i}" placeholder="e.g. Programming, Tools"></div>
          </div>
          <button type="submit" class="btn-save"><i class="fas fa-save"></i> Save</button>
        </form>
      </div>
    </div>`
    )
    .join("");
}

function saveSkill(e, i) {
  e.preventDefault();
  data.skills[i] = {
    name: document.getElementById("sk_name_" + i).value,
    category: document.getElementById("sk_cat_" + i).value,
  };
  saveData(data);
  renderSkills();
  toast("Skill updated!");
}

// ---- EXPERIENCE ----
function renderExperience() {
  const list = document.getElementById("experienceList");
  list.innerHTML = data.experience
    .map(
      (ex, i) => `
    <div class="item-card" data-index="${i}">
      <div class="item-header" onclick="toggleItem(this)">
        <div class="item-title">
          <span>${esc(ex.role)}</span>
          <span class="badge">${esc(ex.company)}</span>
        </div>
        <div class="item-actions">
          <button class="btn-move" title="Move up" onclick="event.stopPropagation();moveItem('experience',${i},-1)"><i class="fas fa-arrow-up"></i></button>
          <button class="btn-move" title="Move down" onclick="event.stopPropagation();moveItem('experience',${i},1)"><i class="fas fa-arrow-down"></i></button>
          <button class="btn-delete" title="Delete" onclick="event.stopPropagation();deleteItem('experience',${i})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <div class="item-preview"><span><i class="fas fa-calendar"></i> ${esc(ex.period)}</span></div>
      <div class="item-body">
        <form class="admin-form" onsubmit="saveExperience(event,${i})">
          <div class="form-row">
            <div class="form-group"><label>Role</label><input type="text" value="${esc(ex.role)}" id="ex_role_${i}" required></div>
            <div class="form-group"><label>Company</label><input type="text" value="${esc(ex.company)}" id="ex_company_${i}" required></div>
          </div>
          <div class="form-group"><label>Period</label><input type="text" value="${esc(ex.period)}" id="ex_period_${i}"></div>
          <div class="form-group"><label>Description</label><textarea id="ex_desc_${i}" rows="3">${esc(ex.description)}</textarea></div>
          <div class="form-group"><label>Highlights (one per line)</label><textarea id="ex_hl_${i}" rows="3">${esc(ex.highlights.join("\n"))}</textarea></div>
          <button type="submit" class="btn-save"><i class="fas fa-save"></i> Save</button>
        </form>
      </div>
    </div>`
    )
    .join("");
}

function saveExperience(e, i) {
  e.preventDefault();
  data.experience[i] = {
    role: document.getElementById("ex_role_" + i).value,
    company: document.getElementById("ex_company_" + i).value,
    period: document.getElementById("ex_period_" + i).value,
    description: document.getElementById("ex_desc_" + i).value,
    highlights: document
      .getElementById("ex_hl_" + i)
      .value.split("\n")
      .filter((l) => l.trim()),
  };
  saveData(data);
  renderExperience();
  toast("Experience updated!");
}

// ---- PROJECTS ----
function renderProjects() {
  const list = document.getElementById("projectsList");
  list.innerHTML = data.projects
    .map(
      (p, i) => {
        const gh = p.githubLink !== undefined ? p.githubLink : (p.link && p.link !== "#" ? p.link : "");
        const dr = p.driveLink || "";
        return `
    <div class="item-card" data-index="${i}">
      <div class="item-header" onclick="toggleItem(this)">
        <div class="item-title">
          <span>${esc(p.title)}</span>
        </div>
        <div class="item-actions">
          <button class="btn-move" title="Move up" onclick="event.stopPropagation();moveItem('projects',${i},-1)"><i class="fas fa-arrow-up"></i></button>
          <button class="btn-move" title="Move down" onclick="event.stopPropagation();moveItem('projects',${i},1)"><i class="fas fa-arrow-down"></i></button>
          <button class="btn-delete" title="Delete" onclick="event.stopPropagation();deleteItem('projects',${i})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <div class="item-preview"><span><i class="fas fa-tags"></i> ${p.tags.map(esc).join(", ")}</span></div>
      <div class="item-body">
        <form class="admin-form" onsubmit="saveProject(event,${i})">
          <div class="form-group"><label>Title</label><input type="text" value="${esc(p.title)}" id="pj_title_${i}" required></div>
          <div class="form-group"><label>Description</label><textarea id="pj_desc_${i}" rows="3">${esc(p.description)}</textarea></div>
          <div class="form-group"><label>Tags (comma-separated)</label><input type="text" value="${esc(p.tags.join(", "))}" id="pj_tags_${i}"></div>
          <div class="form-row">
            <div class="form-group"><label>GitHub Link</label><input type="url" placeholder="https://github.com/..." value="${esc(gh)}" id="pj_github_${i}"></div>
            <div class="form-group"><label>Google Drive Link</label><input type="url" placeholder="https://drive.google.com/..." value="${esc(dr)}" id="pj_drive_${i}"></div>
          </div>
          <button type="submit" class="btn-save"><i class="fas fa-save"></i> Save</button>
        </form>
      </div>
    </div>`;
      }
    )
    .join("");
}

function saveProject(e, i) {
  e.preventDefault();
  data.projects[i] = {
    title: document.getElementById("pj_title_" + i).value,
    description: document.getElementById("pj_desc_" + i).value,
    tags: document
      .getElementById("pj_tags_" + i)
      .value.split(",")
      .map((t) => t.trim())
      .filter((t) => t),
    githubLink: document.getElementById("pj_github_" + i).value.trim(),
    driveLink: document.getElementById("pj_drive_" + i).value.trim(),
  };
  saveData(data);
  renderProjects();
  toast("Project updated!");
}

// ---- EDUCATION ----
function renderEducation() {
  const list = document.getElementById("educationList");
  list.innerHTML = data.education
    .map(
      (ed, i) => `
    <div class="item-card" data-index="${i}">
      <div class="item-header" onclick="toggleItem(this)">
        <div class="item-title">
          <span>${esc(ed.degree)}</span>
          <span class="badge">${esc(ed.institution)}</span>
        </div>
        <div class="item-actions">
          <button class="btn-move" title="Move up" onclick="event.stopPropagation();moveItem('education',${i},-1)"><i class="fas fa-arrow-up"></i></button>
          <button class="btn-move" title="Move down" onclick="event.stopPropagation();moveItem('education',${i},1)"><i class="fas fa-arrow-down"></i></button>
          <button class="btn-delete" title="Delete" onclick="event.stopPropagation();deleteItem('education',${i})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <div class="item-preview">
        <span><i class="fas fa-calendar"></i> ${esc(ed.year)}</span>
        <span><i class="fas fa-star"></i> ${esc(ed.grade)}</span>
      </div>
      <div class="item-body">
        <form class="admin-form" onsubmit="saveEducation(event,${i})">
          <div class="form-row">
            <div class="form-group"><label>Degree</label><input type="text" value="${esc(ed.degree)}" id="ed_degree_${i}" required></div>
            <div class="form-group"><label>Institution</label><input type="text" value="${esc(ed.institution)}" id="ed_inst_${i}" required></div>
          </div>
          <div class="form-row">
            <div class="form-group"><label>Year</label><input type="text" value="${esc(ed.year)}" id="ed_year_${i}"></div>
            <div class="form-group"><label>Grade</label><input type="text" value="${esc(ed.grade)}" id="ed_grade_${i}"></div>
          </div>
          <div class="form-group"><label>Description</label><textarea id="ed_desc_${i}" rows="2">${esc(ed.description)}</textarea></div>
          <button type="submit" class="btn-save"><i class="fas fa-save"></i> Save</button>
        </form>
      </div>
    </div>`
    )
    .join("");
}

function saveEducation(e, i) {
  e.preventDefault();
  data.education[i] = {
    degree: document.getElementById("ed_degree_" + i).value,
    institution: document.getElementById("ed_inst_" + i).value,
    year: document.getElementById("ed_year_" + i).value,
    grade: document.getElementById("ed_grade_" + i).value,
    description: document.getElementById("ed_desc_" + i).value,
  };
  saveData(data);
  renderEducation();
  toast("Education updated!");
}

// ---- CERTIFICATIONS ----
function renderCertifications() {
  const list = document.getElementById("certificationsList");
  list.innerHTML = data.certifications
    .map(
      (c, i) => `
    <div class="item-card" data-index="${i}">
      <div class="item-header" onclick="toggleItem(this)">
        <div class="item-title">
          <span>${esc(c.title)}</span>
          <span class="badge">${esc(c.issuer)}</span>
        </div>
        <div class="item-actions">
          <button class="btn-delete" title="Delete" onclick="event.stopPropagation();deleteItem('certifications',${i})"><i class="fas fa-trash"></i></button>
        </div>
      </div>
      <div class="item-preview"><span><i class="fas fa-calendar"></i> ${esc(c.year)}</span></div>
      <div class="item-body">
        <form class="admin-form" onsubmit="saveCertification(event,${i})">
          <div class="form-group"><label>Title</label><input type="text" value="${esc(c.title)}" id="ct_title_${i}" required></div>
          <div class="form-row">
            <div class="form-group"><label>Issuer</label><input type="text" value="${esc(c.issuer)}" id="ct_issuer_${i}"></div>
            <div class="form-group"><label>Year</label><input type="text" value="${esc(c.year)}" id="ct_year_${i}"></div>
          </div>
          <div class="form-group"><label>Description</label><textarea id="ct_desc_${i}" rows="2">${esc(c.description)}</textarea></div>
          <button type="submit" class="btn-save"><i class="fas fa-save"></i> Save</button>
        </form>
      </div>
    </div>`
    )
    .join("");
}

function saveCertification(e, i) {
  e.preventDefault();
  data.certifications[i] = {
    title: document.getElementById("ct_title_" + i).value,
    issuer: document.getElementById("ct_issuer_" + i).value,
    year: document.getElementById("ct_year_" + i).value,
    description: document.getElementById("ct_desc_" + i).value,
  };
  saveData(data);
  renderCertifications();
  toast("Certification updated!");
}

// ---- Add buttons ----
function initAddButtons() {
  document.getElementById("addTimeline").addEventListener("click", () => {
    data.timeline.push({ year: "20XX", title: "New Entry", detail: "Description", icon: "📌" });
    saveData(data);
    renderTimeline();
    toast("Timeline entry added!");
    scrollToLast("timelineList");
  });

  document.getElementById("addSkill").addEventListener("click", () => {
    data.skills.push({ name: "New Skill", category: "Other" });
    saveData(data);
    renderSkills();
    toast("Skill added!");
    scrollToLast("skillsList");
  });

  document.getElementById("addExperience").addEventListener("click", () => {
    data.experience.push({
      role: "New Role",
      company: "Company",
      period: "20XX – 20XX",
      description: "Description",
      highlights: ["Highlight 1"],
    });
    saveData(data);
    renderExperience();
    toast("Experience added!");
    scrollToLast("experienceList");
  });

  document.getElementById("addProject").addEventListener("click", () => {
    data.projects.push({
      title: "New Project",
      description: "Project description",
      tags: ["Tag1"],
      githubLink: "",
      driveLink: "",
    });
    saveData(data);
    renderProjects();
    toast("Project added!");
    scrollToLast("projectsList");
  });

  document.getElementById("addEducation").addEventListener("click", () => {
    data.education.push({
      degree: "New Degree",
      institution: "Institution",
      year: "20XX",
      grade: "N/A",
      description: "Description",
    });
    saveData(data);
    renderEducation();
    toast("Education added!");
    scrollToLast("educationList");
  });

  document.getElementById("addCertification").addEventListener("click", () => {
    data.certifications.push({
      title: "New Certification",
      issuer: "Issuer",
      year: "20XX",
      description: "Description",
    });
    saveData(data);
    renderCertifications();
    toast("Certification added!");
    scrollToLast("certificationsList");
  });
}

// ---- Generic helpers ----
function toggleItem(headerEl) {
  const body = headerEl.parentElement.querySelector(".item-body");
  body.classList.toggle("open");
}

function deleteItem(section, index) {
  if (!confirm("Delete this item?")) return;
  data[section].splice(index, 1);
  saveData(data);
  renderAllLists();
  toast("Item deleted!");
}

function moveItem(section, index, dir) {
  const arr = data[section];
  const newIdx = index + dir;
  if (newIdx < 0 || newIdx >= arr.length) return;
  [arr[index], arr[newIdx]] = [arr[newIdx], arr[index]];
  saveData(data);
  renderAllLists();
  toast("Item moved!");
}

function scrollToLast(listId) {
  const list = document.getElementById(listId);
  const cards = list.querySelectorAll(".item-card");
  if (cards.length) {
    const last = cards[cards.length - 1];
    last.scrollIntoView({ behavior: "smooth", block: "center" });
    // auto-open it
    setTimeout(() => {
      const body = last.querySelector(".item-body");
      if (body) body.classList.add("open");
    }, 400);
  }
}

function initReset() {
  document.getElementById("btnReset").addEventListener("click", () => {
    if (confirm("Reset ALL data to defaults? This cannot be undone.")) {
      data = resetData();
      initProfileForm();
      renderAllLists();
      toast("All data reset to defaults!");
    }
  });
}

function initExport() {
  const btn = document.getElementById("btnExport");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const content =
      "// ============================================================\n" +
      "// data.js — Central data store with localStorage persistence\n" +
      "// ============================================================\n\n" +
      "const DEFAULT_DATA = " +
      JSON.stringify(data, null, 2) +
      ";\n\n" +
      'const STORAGE_KEY = "portfolio_data";\n\n' +
      "function loadData() {\n" +
      "  try {\n" +
      "    const saved = localStorage.getItem(STORAGE_KEY);\n" +
      "    if (saved) return JSON.parse(saved);\n" +
      "  } catch (e) {\n" +
      '    console.warn("Could not load saved data, using defaults.", e);\n' +
      "  }\n" +
      "  return JSON.parse(JSON.stringify(DEFAULT_DATA));\n" +
      "}\n\n" +
      "function saveData(d) {\n" +
      "  try {\n" +
      "    localStorage.setItem(STORAGE_KEY, JSON.stringify(d));\n" +
      "  } catch (e) {\n" +
      '    console.error("Could not save data.", e);\n' +
      "  }\n" +
      "}\n\n" +
      "function resetData() {\n" +
      "  localStorage.removeItem(STORAGE_KEY);\n" +
      "  return JSON.parse(JSON.stringify(DEFAULT_DATA));\n" +
      "}\n";
    const blob = new Blob([content], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    a.click();
    URL.revokeObjectURL(url);
    toast("Exported data.js!");
  });
}

function esc(str) {
  if (str === undefined || str === null) return "";
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}
