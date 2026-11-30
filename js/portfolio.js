// ============================================================
// portfolio.js — Renders portfolio from data store
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const data = loadData();
  renderPortfolio(data);
  initInteractions();
});

function renderPortfolio(d) {
  // ---- Hero ----
  setText("heroName", d.profile.name);
  setText("heroTitle", d.profile.title);
  setText("heroTagline", d.profile.tagline);

  // ---- About ----
  setText("aboutSummary", d.profile.summary);
  setText("aboutEmail", d.profile.email);
  setText("aboutLocation", d.profile.location);
  const initials = d.profile.name
    .split(" ")
    .filter((_, i, arr) => i === 0 || i === arr.length - 1)
    .map((w) => w[0])
    .join("");
  setText("avatarInitials", initials);

  // ---- Timeline ----
  const tlC = document.getElementById("timelineContainer");
  if (tlC) {
    tlC.innerHTML = d.timeline
      .map(
        (t) => `
      <div class="timeline-item">
        <div class="timeline-icon">${esc(t.icon)}</div>
        <span class="timeline-year">${esc(t.year)}</span>
        <h3 class="timeline-title">${esc(t.title)}</h3>
        <p class="timeline-detail">${esc(t.detail)}</p>
      </div>`
      )
      .join("");
  }

  // ---- Skills ----
  const categories = ["All", ...new Set(d.skills.map((s) => s.category))];
  const filterC = document.getElementById("skillsFilter");
  if (filterC) {
    filterC.innerHTML = categories
      .map(
        (c, i) =>
          `<button class="filter-btn${i === 0 ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`
      )
      .join("");
  }

  renderSkills(d.skills);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;
      const filtered = cat === "All" ? d.skills : d.skills.filter((s) => s.category === cat);
      renderSkills(filtered);
    });
  });

  // ---- Experience ----
  const expC = document.getElementById("experienceContainer");
  if (expC) {
    expC.innerHTML = d.experience
      .map(
        (e) => `
      <div class="exp-card">
        <div class="exp-header">
          <div>
            <div class="exp-role">${esc(e.role)}</div>
            <div class="exp-company">${esc(e.company)}</div>
          </div>
          <span class="exp-period">${esc(e.period)}</span>
        </div>
        <p class="exp-desc">${esc(e.description)}</p>
        <ul class="exp-highlights">
          ${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("");
  }

  // ---- Projects ----
  const projIcons = ["📊", "📈", "📋", "🔍", "💡"];
  const projC = document.getElementById("projectsContainer");
  if (projC) {
    projC.innerHTML = d.projects
      .map((p, i) => {
        const ghUrl = sanitizeUrl(p.githubLink || "");
        const driveUrl = sanitizeUrl(p.driveLink || "");
        const legacyUrl = !p.githubLink && !p.driveLink ? sanitizeUrl(p.link || "") : "#";
        const linksHtml = [
          ghUrl !== "#"
            ? `<a href="${esc(ghUrl)}" target="_blank" rel="noopener noreferrer" class="project-link-btn project-link-gh"><i class="fab fa-github"></i> GitHub</a>`
            : "",
          driveUrl !== "#"
            ? `<a href="${esc(driveUrl)}" target="_blank" rel="noopener noreferrer" class="project-link-btn project-link-drive"><i class="fab fa-google-drive"></i> Drive</a>`
            : "",
          legacyUrl !== "#"
            ? `<a href="${esc(legacyUrl)}" target="_blank" rel="noopener noreferrer" class="project-link-btn project-link-gh"><i class="fas fa-external-link-alt"></i> View Project</a>`
            : "",
        ]
          .filter(Boolean)
          .join("");

        return `
      <div class="project-card">
        <div class="project-icon">${projIcons[i % projIcons.length]}</div>
        <h3 class="project-title">${esc(p.title)}</h3>
        <p class="project-desc">${esc(p.description)}</p>
        <div class="project-tags">
          ${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>
        ${linksHtml ? `<div class="project-links">${linksHtml}</div>` : ""}
      </div>`;
      })
      .join("");
  }

  // ---- Education ----
  const eduC = document.getElementById("educationContainer");
  if (eduC) {
    eduC.innerHTML = d.education
      .map(
        (e) => `
      <div class="edu-card">
        <div class="edu-icon">🎓</div>
        <h3 class="edu-degree">${esc(e.degree)}</h3>
        <p class="edu-institution">${esc(e.institution)}</p>
        <p class="edu-year">${esc(e.year)}</p>
        <span class="edu-grade">${esc(e.grade)}</span>
        <p class="edu-desc">${esc(e.description)}</p>
      </div>`
      )
      .join("");
  }

  // ---- Certifications ----
  const certC = document.getElementById("certContainer");
  if (certC) {
    certC.innerHTML = d.certifications
      .map(
        (c) => `
      <div class="cert-card">
        <div class="cert-image">
          ${c.image
            ? `<a href="${esc(c.image).replace(/"/g, "&quot;")}" target="_blank" rel="noopener" title="Click to open full image"><img src="${esc(c.image).replace(/"/g, "&quot;")}" alt="${esc(c.title)} certificate" /></a>`
            : `<div class="cert-placeholder"><i class="fas fa-image"></i><span>Certificate image</span></div>`
          }
        </div>
        <h3 class="cert-title">${esc(c.title)}</h3>
        <p class="cert-issuer">${esc(c.issuer)}</p>
        <p class="cert-year">${esc(c.year)}</p>
        <p class="cert-desc">${esc(c.description)}</p>
      </div>`
      )
      .join("");
  }

  // ---- Contact & Footer ----
  setText("contactEmail", d.profile.email);
  setText("contactPhone", d.profile.phone);
  setText("contactLocation", d.profile.location);
  setSafeLink("socialLinkedin", d.profile.linkedin);
  setSafeLink("socialGithub", d.profile.github);
  setText("footerYear", new Date().getFullYear());
  setText("footerName", d.profile.name);
}

function renderSkills(skills) {
  const c = document.getElementById("skillsContainer");
  if (!c) return;
  c.innerHTML = skills
    .map(
      (s) => `
    <div class="skill-card">
      <div class="skill-header">
        <span class="skill-dot"></span>
        <span class="skill-name">${esc(s.name)}</span>
      </div>
      <span class="skill-category">${esc(s.category)}</span>
    </div>`
    )
    .join("");
  requestAnimationFrame(() => {
    document.querySelectorAll(".skill-card").forEach((el, i) => {
      setTimeout(() => el.classList.add("visible"), i * 60);
    });
  });
}

// ---- Interactions ----
function initInteractions() {
  const navbar = document.getElementById("navbar");
  const backBtn = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
    backBtn.classList.toggle("visible", window.scrollY > 400);
  });

  backBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Hamburger
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("open");
    })
  );

  // Intersection observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".timeline-item, .project-card, .skill-card").forEach((el) =>
    observer.observe(el)
  );

  createParticles();

  // Contact form (all fields required)
  const form = document.getElementById("contactForm");
  const popup = document.getElementById("successPopup");
  const closePopup = () => {
    popup.classList.remove("show");
    popup.setAttribute("aria-hidden", "true");
  };
  if (form) {
    const fields = form.querySelectorAll("input, textarea");
    const labels = { name: "name", email: "email", subject: "subject", message: "message" };

    const validate = (f) => {
      const v = f.value.trim();
      let msg = "";
      if (!v) msg = `Please enter your ${labels[f.name] || "details"}.`;
      else if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        msg = "Please enter a valid email address.";
      const group = f.closest(".form-group");
      let err = group.querySelector(".field-error");
      if (msg) {
        if (!err) {
          err = document.createElement("small");
          err.className = "field-error";
          group.appendChild(err);
        }
        err.textContent = msg;
        f.classList.add("invalid");
      } else {
        if (err) err.remove();
        f.classList.remove("invalid");
      }
      return !msg;
    };

    fields.forEach((f) => f.addEventListener("input", () => f.classList.contains("invalid") && validate(f)));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      let first = null;
      fields.forEach((f) => {
        if (!validate(f)) {
          ok = false;
          if (!first) first = f;
        }
      });
      if (!ok) {
        first.focus();
        return;
      }
      form.reset();
      popup.classList.add("show");
      popup.setAttribute("aria-hidden", "false");
    });
  }
  if (popup) {
    document.getElementById("popupClose").addEventListener("click", closePopup);
    popup.addEventListener("click", (e) => e.target === popup && closePopup());
    document.addEventListener("keydown", (e) => e.key === "Escape" && closePopup());
  }

  // Active nav on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 100;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const h = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) link.classList.toggle("active", scrollY >= top && scrollY < top + h);
    });
  });

  // Smooth reveal for all sections
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = "1";
          e.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.05 }
  );
  document.querySelectorAll(".section").forEach((sec) => {
    sec.style.opacity = "0";
    sec.style.transform = "translateY(30px)";
    sec.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    sectionObserver.observe(sec);
  });
}

function createParticles() {
  const c = document.getElementById("particles");
  if (!c) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 100 + 30;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      animation-delay:${Math.random() * 10}s;
      animation-duration:${18 + Math.random() * 15}s;
    `;
    c.appendChild(p);
  }
}

// ---- Helpers ----
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setSafeLink(id, url) {
  const el = document.getElementById(id);
  if (!el) return;
  const safe = sanitizeUrl(url);
  el.setAttribute("href", safe);
  if (safe !== "#") {
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  }
}

function sanitizeUrl(url) {
  if (!url || typeof url !== "string") return "#";
  const trimmed = url.trim();
  if (trimmed === "#") return "#";
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return "#";
}

function esc(str) {
  if (str === undefined || str === null) return "";
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}