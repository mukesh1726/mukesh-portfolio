import { PROFILE } from "../data/profile.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[m]));
}

/* ---------- Theme Toggle ---------- */
function initTheme() {
  const btn = $("#themeToggle");
  btn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("mk-theme", next); } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "light" ? "#F8F7F4" : "#090B0E");
  });
}

/* ---------- Mobile Navigation ---------- */
function initNav() {
  const menuBtn = $("#mobileMenuBtn");
  const drawer = $("#mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.hasAttribute("hidden");
      if (open) drawer.removeAttribute("hidden");
      else drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", drawer).forEach((a) =>
      a.addEventListener("click", () => {
        drawer.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Scroll-spy + progress bar + back-to-top
  const navLinks = $$(".nav-links a");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const progress = $("#scrollProgress");
  const topBtn = $("#backToTop");

  const onScroll = () => {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && maxScroll > 0) {
      progress.style.width = `${Math.min(100, (scrollY / maxScroll) * 100)}%`;
    }
    topBtn?.classList.toggle("visible", scrollY > 420);

    let currentId = "";
    for (const sec of sections) {
      if (scrollY >= sec.offsetTop - 130) currentId = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`));
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Render Profile Content ---------- */
function renderSocialPills(container) {
  if (!container) return;
  container.innerHTML = Object.values(PROFILE.social).map((item) => {
    if (item.url) {
      return `<a class="social-pill mono" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)} ↗</a>`;
    }
    return `<button type="button" class="social-pill mono placeholder" data-social-pending="${escapeHtml(item.label)}">${escapeHtml(item.label)} · Add URL</button>`;
  }).join("");

  $$("[data-social-pending]", container).forEach((btn) =>
    btn.addEventListener("click", () => {
      showToast(`Add your ${btn.dataset.socialPending} URL in src/data/profile.js`);
    })
  );
}

function renderBasics() {
  $("#availabilityBadge").textContent = PROFILE.availability;
  $("#heroHeadline").textContent = PROFILE.headline;
  $("#aboutObjective").textContent = PROFILE.objective;
  $("#semesterMetric").textContent = PROFILE.education.currentSemester;
  $("#aboutSemester").textContent = PROFILE.education.currentSemester;
  $("#eduSemesterBadge").textContent = PROFILE.education.currentSemester;
  $("#eduDegree").textContent = PROFILE.education.degree;
  $("#eduInst").textContent = `${PROFILE.education.institution} · ${PROFILE.education.campus}`;
  $("#yearSpan").textContent = new Date().getFullYear();

  renderSocialPills($("#heroSocialLinks"));
  renderSocialPills($("#contactSocialLinks"));

  $("#languageChips").innerHTML = PROFILE.languages
    .map((l) => `<div class="lang-chip">${escapeHtml(l.name)} <span>${escapeHtml(l.level)}</span></div>`)
    .join("");

  $("#courseworkChips").innerHTML = PROFILE.education.coursework
    .map((c) => `<span class="course-chip">${escapeHtml(c)}</span>`)
    .join("");
}

/* ---------- Skills with Category Filter ---------- */
function initSkills() {
  const categories = ["All", ...new Set(PROFILE.skills.map((s) => s.category))];
  const filtersEl = $("#skillFilters");
  const gridEl = $("#skillsGrid");

  const renderGrid = (cat) => {
    const items = cat === "All" ? PROFILE.skills : PROFILE.skills.filter((s) => s.category === cat);
    gridEl.innerHTML = items.map((s) => `
      <article class="skill-card">
        <div class="skill-top">
          <span class="skill-cat mono">${escapeHtml(s.category)}</span>
          <span class="skill-level mono">${escapeHtml(s.level)}</span>
        </div>
        <h3 class="skill-name">${escapeHtml(s.name)}</h3>
        <p class="skill-detail">${escapeHtml(s.detail)}</p>
      </article>
    `).join("");
  };

  filtersEl.innerHTML = categories
    .map((c, idx) => `<button type="button" role="tab" aria-selected="${idx === 0}" class="filter-btn ${idx === 0 ? "active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
    .join("");

  $$(".filter-btn", filtersEl).forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".filter-btn", filtersEl).forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderGrid(btn.dataset.cat);
    })
  );

  renderGrid("All");
}

/* ---------- Conceptual Diagrams for Project Cards ---------- */
function projectDiagramSvg(type) {
  if (type === "campus") {
    return `
      <svg class="project-diagram" viewBox="0 0 380 112" fill="none" aria-hidden="true">
        <rect x="6" y="16" width="84" height="80" rx="10" fill="var(--surface)" stroke="var(--border-strong)"/>
        <text x="16" y="42" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="8.5">CANTEEN</text>
        <text x="16" y="58" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="8">Live Stock</text>
        <text x="16" y="72" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="8">Skip Queues</text>
        <rect x="104" y="16" width="84" height="80" rx="10" fill="var(--surface)" stroke="var(--accent-border)"/>
        <text x="114" y="42" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="8.5">CAMPUS</text>
        <text x="114" y="58" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="8">Hub Stores</text>
        <text x="114" y="72" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="8">Digital Pay</text>
        <rect x="202" y="16" width="84" height="80" rx="10" fill="var(--surface)" stroke="var(--border-strong)"/>
        <text x="212" y="42" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="8.5">LOST&amp;FOUND</text>
        <text x="212" y="58" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="8">Report Item</text>
        <text x="212" y="72" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="8">Track Status</text>
        <path d="M90 56H104M188 56H202M286 56H302" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="3 3"/>
        <circle cx="336" cy="56" r="28" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
        <text x="319" y="59" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">HUB</text>
      </svg>`;
  }
  if (type === "ems") {
    return `
      <svg class="project-diagram" viewBox="0 0 380 112" fill="none" aria-hidden="true">
        <rect x="6" y="16" width="96" height="80" rx="10" fill="var(--surface)" stroke="var(--border-strong)"/>
        <text x="18" y="38" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9">INPUT / UI</text>
        <line x1="18" y1="50" x2="86" y2="50" stroke="var(--border-strong)" stroke-width="3" stroke-linecap="round"/>
        <line x1="18" y1="64" x2="72" y2="64" stroke="var(--border)" stroke-width="3" stroke-linecap="round"/>
        <line x1="18" y1="78" x2="80" y2="78" stroke="var(--border)" stroke-width="3" stroke-linecap="round"/>
        <path d="M104 56H140" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="3 3"/>
        <rect x="142" y="16" width="96" height="80" rx="10" fill="var(--surface)" stroke="var(--accent-border)"/>
        <text x="154" y="38" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9">CRUD LOGIC</text>
        <text x="154" y="57" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="9">+ Create</text>
        <text x="154" y="71" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="9">⌕ Retrieve</text>
        <text x="154" y="85" fill="var(--text-secondary)" font-family="JetBrains Mono, monospace" font-size="9">↻ Update</text>
        <path d="M240 56H276" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="3 3"/>
        <rect x="278" y="16" width="96" height="80" rx="10" fill="var(--surface)" stroke="var(--border-strong)"/>
        <ellipse cx="326" cy="40" rx="26" ry="9" stroke="var(--accent)" stroke-width="1.5"/>
        <path d="M300 40V76C300 81 312 85 326 85C340 85 352 81 352 76V40" stroke="var(--border-strong)" stroke-width="1.5"/>
        <path d="M300 58C300 63 312 67 326 67C340 67 352 63 352 58" stroke="var(--border-strong)" stroke-width="1.2"/>
      </svg>`;
  }
  return `
    <svg class="project-diagram" viewBox="0 0 380 112" fill="none" aria-hidden="true">
      <rect x="6" y="12" width="368" height="88" rx="10" fill="var(--surface)" stroke="var(--border-strong)"/>
      <line x1="26" y1="82" x2="354" y2="82" stroke="var(--border)" stroke-width="1"/>
      <line x1="26" y1="58" x2="354" y2="58" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 4"/>
      <line x1="26" y1="34" x2="354" y2="34" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 4"/>
      <path d="M30 78 C74 74, 96 48, 134 56 C172 64, 206 24, 250 38 C294 52, 316 32, 350 26" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M30 78 C74 74, 96 48, 134 56 C172 64, 206 24, 250 38 C294 52, 316 32, 350 26 L350 82 L30 82 Z" fill="var(--accent-soft)"/>
      <circle cx="134" cy="56" r="3.5" fill="var(--accent)"/>
      <circle cx="250" cy="38" r="3.5" fill="var(--accent)"/>
      <circle cx="350" cy="26" r="4" fill="var(--accent)"/>
      <text x="26" y="94" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="8">CLEANING  →  EXPLORATORY ANALYSIS  →  TREND VISUALIZATION</text>
    </svg>`;
}

/* ---------- Projects & Case Study Modal ---------- */
function initProjects() {
  const grid = $("#projectsGrid");
  const modal = $("#projectModal");
  const body = $("#projectModalBody");

  grid.innerHTML = PROFILE.projects.map((p) => `
    <article class="project-card reveal">
      <div class="project-visual">
        <div class="project-visual-head mono">
          <span class="project-num">PROJECT ${escapeHtml(p.index)}</span>
          <span>${escapeHtml(p.category)}</span>
        </div>
        ${projectDiagramSvg(p.diagram)}
      </div>
      <div class="project-body">
        <div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-subtitle">${escapeHtml(p.subtitle)}</p>
        </div>
        <p class="project-desc">${escapeHtml(p.summary)}</p>
        <div class="project-tags">
          ${p.technologies.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button type="button" class="btn btn-primary" data-open-project="${escapeHtml(p.id)}">Case Study</button>
          ${p.githubUrl
            ? `<a class="btn btn-secondary" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
            : `<button type="button" class="btn btn-ghost" data-link-todo="GitHub repository URL">GitHub (Pending)</button>`}
          ${p.demoUrl
            ? `<a class="btn btn-secondary" href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
            : `<button type="button" class="btn btn-ghost" data-link-todo="Live demo URL">Demo (Pending)</button>`}
        </div>
      </div>
    </article>
  `).join("");

  const openModal = (p) => {
    body.innerHTML = `
      <span class="mono section-index">CASE STUDY · ${escapeHtml(p.index)}</span>
      <h3 id="modalTitle" class="modal-title">${escapeHtml(p.title)}</h3>
      <p class="modal-subtitle">${escapeHtml(p.subtitle)}</p>
      ${projectDiagramSvg(p.diagram)}
      <div class="modal-section">
        <h4>Problem Addressed</h4>
        <p class="body-text">${escapeHtml(p.problem)}</p>
      </div>
      <div class="modal-section">
        <h4>Approach &amp; Implementation</h4>
        <p class="body-text">${escapeHtml(p.solution)}</p>
      </div>
      <div class="modal-section">
        <h4>Key Functionality &amp; Scope</h4>
        <ul class="modal-list">
          ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        ${p.repoNote ? `<div class="repo-note-box">${escapeHtml(p.repoNote)}</div>` : ""}
      </div>
      <div class="modal-section">
        <h4>Verified Technologies &amp; Concepts</h4>
        <div class="project-tags">
          ${p.technologies.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
      <div class="modal-actions">
        ${p.githubUrl ? `<a class="btn btn-primary" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer">Open Repository ↗</a>` : ""}
        ${p.demoUrl ? `<a class="btn btn-secondary" href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>` : ""}
        <button type="button" class="btn btn-secondary" id="modalDoneBtn">Close</button>
      </div>
    `;
    modal.removeAttribute("hidden");
    $("#modalDoneBtn", body)?.addEventListener("click", () => modal.setAttribute("hidden", ""));
  };

  $$("[data-open-project]", grid).forEach((btn) =>
    btn.addEventListener("click", () => {
      const p = PROFILE.projects.find((item) => item.id === btn.dataset.openProject);
      if (p) openModal(p);
    })
  );

  $$("[data-link-todo]", grid).forEach((btn) =>
    btn.addEventListener("click", () => showToast(`Editable placeholder — add ${btn.dataset.linkTodo} in src/data/profile.js`))
  );

  $("#closeProjectModal")?.addEventListener("click", () => modal.setAttribute("hidden", ""));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.setAttribute("hidden", "");
  });
}

/* ---------- Certifications ---------- */
function initCertifications() {
  const spec = PROFILE.specialization;
  const specEl = $("#specSpotlight");
  if (spec && specEl) {
    specEl.innerHTML = `
      <div class="spec-meta">
        <span class="mono spec-eyebrow">VERIFIED SPECIALIZATION · ${escapeHtml(spec.issuer)}</span>
        <h3 class="spec-title"><a href="${escapeHtml(spec.credentialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(spec.title)} ↗</a></h3>
        <p class="spec-desc">${escapeHtml(spec.description)}</p>
        <div class="spec-id mono">Credential ID: ${escapeHtml(spec.credentialId)}</div>
      </div>
      <a class="btn btn-primary" href="${escapeHtml(spec.credentialUrl)}" target="_blank" rel="noopener noreferrer">Verify Specialization ↗</a>
    `;
  }

  const grid = $("#certsGrid");
  grid.innerHTML = PROFILE.certificates.map((c) => {
    const hasUrl = Boolean(c.credentialUrl);
    return `
      <article class="cert-card reveal">
        <div class="cert-top mono">
          <span class="cert-slot">COURSE ${escapeHtml(c.slot)}</span>
          <span class="cert-issuer">Coursera</span>
        </div>
        <h3 class="cert-title">
          ${hasUrl
            ? `<a href="${escapeHtml(c.credentialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.title)}</a>`
            : escapeHtml(c.title)}
        </h3>
        <p class="cert-date mono">${escapeHtml(c.credentialId ? `ID: ${c.credentialId}` : c.completionDate)}</p>
        <span class="cert-status mono ${hasUrl ? "verified" : ""}">${hasUrl ? "Verified Link" : escapeHtml(c.status)}</span>
        ${hasUrl
          ? `<a class="cert-btn live" href="${escapeHtml(c.credentialUrl)}" target="_blank" rel="noopener noreferrer">View Certificate ↗</a>`
          : `<button type="button" class="cert-btn" data-cert-slot="${escapeHtml(c.slot)}">View Certificate</button>`}
      </article>
    `;
  }).join("");

  const recGrid = $("#recCertsGrid");
  if (recGrid && PROFILE.recommendedCertifications) {
    recGrid.innerHTML = PROFILE.recommendedCertifications.map((rc) => `
      <div class="rec-card">
        <div>
          <p class="rec-card-title">${escapeHtml(rc.title)}</p>
          <div class="rec-card-issuer mono">${escapeHtml(rc.issuer)} · Recommended</div>
        </div>
        <span class="rec-track mono">${escapeHtml(rc.track)}</span>
      </div>
    `).join("");
  }
}

/* ---------- Hackathons ---------- */
function initHackathons() {
  $("#hackathonsTimeline").innerHTML = PROFILE.hackathons.map((h) => `
    <li class="timeline-item reveal">
      <div class="timeline-head">
        <h3 class="timeline-title">${escapeHtml(h.title)}</h3>
        <div class="timeline-badges mono">
          <span class="role-badge">${escapeHtml(h.role)}</span>
          <span class="year-badge">${escapeHtml(h.year)}</span>
        </div>
      </div>
      <p class="timeline-meta mono">${escapeHtml(h.meta)}</p>
      <p class="timeline-desc">${escapeHtml(h.description)}</p>
      <div class="timeline-tags">
        ${h.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        ${h.repoUrl ? `<a class="tag" style="border-color:var(--accent-border);color:var(--accent);" href="${escapeHtml(h.repoUrl)}" target="_blank" rel="noopener noreferrer">View Repo ↗</a>` : ""}
      </div>
    </li>
  `).join("");
}

/* ---------- Resume Modal & Copy Buttons & Contact Form ---------- */
function initInteractions() {
  const resumeBtn = $("#downloadResumeBtn");
  const resumeModal = $("#resumeModal");

  resumeBtn?.addEventListener("click", () => {
    if (PROFILE.resume.publicPdfUrl) {
      const a = document.createElement("a");
      a.href = PROFILE.resume.publicPdfUrl;
      a.download = PROFILE.resume.filename;
      a.click();
    } else {
      resumeModal?.removeAttribute("hidden");
    }
  });

  $("#closeResumeModal")?.addEventListener("click", () => resumeModal?.setAttribute("hidden", ""));
  $("#dismissResumeModal")?.addEventListener("click", () => resumeModal?.setAttribute("hidden", ""));
  $("#printSummaryBtn")?.addEventListener("click", () => {
    resumeModal?.setAttribute("hidden", "");
    setTimeout(() => window.print(), 120);
  });
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) resumeModal.setAttribute("hidden", "");
  });

  // Escape closes any open modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $("#projectModal")?.setAttribute("hidden", "");
      $("#resumeModal")?.setAttribute("hidden", "");
    }
  });

  // Copy to clipboard buttons
  $$("[data-copy]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast(`Copied: ${btn.dataset.copy}`);
      } catch {
        showToast(`Select & copy: ${btn.dataset.copy}`);
      }
    })
  );

  // Contact form -> honest mailto draft launcher
  const form = $("#contactForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#senderName").value.trim();
    const email = $("#senderEmail").value.trim();
    const message = $("#senderMessage").value.trim();
    if (!name || !email || !message) {
      showToast("Please complete all fields before opening the email draft.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("Please enter a valid email address.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n—\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    showToast("Opening email draft in your mail client...");
  });
}

/* ---------- Reveal Observer ---------- */
function initReveal() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in-view"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  els.forEach((el) => obs.observe(el));
}

/* ---------- Subtle Hero Data-Lattice Canvas ---------- */
function initLatticeCanvas() {
  const canvas = $("#latticeCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0, h = 0, nodes = [];
  const resize = () => {
    w = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    h = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    const count = Math.min(48, Math.max(20, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 18000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35 * window.devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.35 * window.devicePixelRatio,
      r: (1.5 + Math.random() * 2) * window.devicePixelRatio,
    }));
  };

  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const styles = getComputedStyle(document.documentElement);
    const dotColor = styles.getPropertyValue("--canvas-dot").trim() || "rgba(45,212,191,0.3)";
    const lineColor = styles.getPropertyValue("--canvas-line").trim() || "rgba(148,163,184,0.12)";
    const maxDist = 155 * window.devicePixelRatio;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = (1 - dist / maxDist) * window.devicePixelRatio;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.fillStyle = dotColor;
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  draw();
}

/* ---------- Boot ---------- */
initTheme();
initNav();
renderBasics();
initSkills();
initProjects();
initCertifications();
initHackathons();
initInteractions();
initReveal();
initLatticeCanvas();
