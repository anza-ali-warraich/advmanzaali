const portfolioData = {
  person: {
    name: "Muhammad Anza Ali",
    location: "Rawalpindi / Islamabad, Pakistan",
    email: "warraichanza11@gmail.com",
    linkedin: "https://www.linkedin.com/",
  },

  expertise: [
    { title: "Corporate & Commercial Law", icon: "fa-solid fa-building-columns", desc: "Commercial awareness, contracts, and corporate legal fundamentals." },
    { title: "Family & Islamic Law", icon: "fa-solid fa-kaaba", desc: "Islamic jurisprudence focus with family-law research and analysis." },
    { title: "Constitutional Law", icon: "fa-solid fa-landmark", desc: "Rights, governance, and constitutional principles with strong research depth." },
    { title: "Criminal Law", icon: "fa-solid fa-gavel", desc: "Analytical approach to criminal liability, procedure, and legal reform." },
    { title: "Legal Research & Drafting", icon: "fa-solid fa-file-signature", desc: "Well-structured drafting, citations, and research-driven writing." },
    { title: "Dispute Resolution", icon: "fa-solid fa-handshake", desc: "Negotiation mindset with clarity, precision, and professionalism." },
    { title: "Advocacy & Legal Analysis", icon: "fa-solid fa-scale-balanced", desc: "Persuasive reasoning, issue-spotting, and argument construction." },
    { title: "Human Rights & Public Law", icon: "fa-solid fa-people-group", desc: "Public law principles, rights-based reasoning, and policy awareness." },
  ],

  skills: {
    tags: [
      { name: "Legal Research", icon: "fa-solid fa-magnifying-glass" },
      { name: "Case Analysis", icon: "fa-solid fa-layer-group" },
      { name: "Contract Drafting", icon: "fa-solid fa-file-contract" },
      { name: "Advocacy", icon: "fa-solid fa-scale-balanced" },
      { name: "Legal Writing", icon: "fa-solid fa-pen-nib" },
      { name: "Client Communication", icon: "fa-solid fa-comments" },
      { name: "Negotiation", icon: "fa-solid fa-handshake" },
      { name: "Critical Thinking", icon: "fa-solid fa-brain" },
      { name: "Statutory Interpretation", icon: "fa-solid fa-book-open" },
      { name: "Litigation Support", icon: "fa-solid fa-gavel" },
      { name: "Legal Documentation", icon: "fa-solid fa-folder-open" },
      { name: "Public Speaking", icon: "fa-solid fa-microphone-lines" },
      { name: "Analytical Reasoning", icon: "fa-solid fa-chart-line" },
      { name: "Professional Ethics", icon: "fa-solid fa-shield-halved" },
      { name: "Dispute Resolution", icon: "fa-solid fa-people-arrows" },
    ],
    bars: [
      { name: "Legal Research", pct: 92 },
      { name: "Legal Writing", pct: 90 },
      { name: "Case Analysis", pct: 88 },
      { name: "Contract Drafting", pct: 84 },
      { name: "Advocacy", pct: 82 },
      { name: "Client Communication", pct: 85 },
    ],
  },

  publications: [
    {
      title: "Curbing Crime",
      publishedIn: "The Nation Pakistan",
      date: "12-Apr-2025",
      link: "https://www.nation.com.pk/12-Apr-2025/curbing-crime?utm_source=chatgpt.com",
      excerpt: "A focused discussion on legal and social mechanisms to curb crime through effective policy and enforcement.",
      logoText: "TN",
    },
  ],

  experience: [
    {
      title: "Legal Intern / Associate",
      org: "KAM Law Associates",
      badge: "July 2024 – Present",
      icon: "fa-solid fa-briefcase",
      bullets: [
        "Assisted senior lawyers in legal research, case preparation, and drafting legal documents.",
        "Conducted research on constitutional law, family law, civil law, and corporate law matters.",
        "Drafted legal opinions, summaries, notices, and case briefs.",
        "Observed court proceedings and gained practical exposure to litigation strategy and courtroom procedures.",
        "Assisted in reviewing contracts, legal agreements, and supporting documentation.",
        "Developed professional skills in client communication, legal drafting, and dispute resolution.",
        "Worked in a fast-paced legal environment requiring analytical precision, confidentiality, and attention to detail.",
      ],
    },
    {
      title: "Legal Research & Academic Writing",
      org: "Academic & Independent Research",
      badge: "Research Focus",
      icon: "fa-solid fa-book-open-reader",
      bullets: [
        "Conducted advanced legal research on Islamic law, constitutional law, and family law.",
        "Drafted analytical legal essays and structured legal arguments.",
        "Performed comparative legal analysis and case interpretation.",
      ],
    },
    {
      title: "Advocacy & Legal Analysis",
      org: "Academic Training",
      badge: "Advocacy Skills",
      icon: "fa-solid fa-scale-balanced",
      bullets: [
        "Developed persuasive legal reasoning and argumentation skills.",
        "Engaged in legal drafting, legal writing, and case evaluation exercises.",
        "Strong focus on precision, clarity, and professional ethics.",
      ],
    },
  ],

  education: [
    {
      title: "Bachelor of Laws — LLB (Hons)",
      org: "University of London",
      badge: "LLB (Hons)",
      icon: "fa-solid fa-graduation-cap",
      courses: [
        "Constitutional Law",
        "Criminal Law",
        "Contract Law",
        "Tort Law",
        "Islamic Law",
        "Jurisprudence",
        "Company Law",
        "International Law",
      ],
    },
  ],

  achievements: [
    { label: "LLB (Hons) Graduate", value: 1, icon: "fa-solid fa-graduation-cap" },
    { label: "Legal Research Projects Completed", value: 12, icon: "fa-solid fa-book-open" },
    { label: "Published Legal Article", value: 1, icon: "fa-solid fa-newspaper" },
    { label: "Expertise in Islamic & Family Law", value: 1, icon: "fa-solid fa-kaaba" },
    { label: "Advanced Legal Writing Skills", value: 1, icon: "fa-solid fa-pen-nib" },
  ],

  testimonials: [
    "Exceptional analytical ability and legal reasoning.",
    "Professional, articulate, and detail-oriented.",
    "Demonstrates strong advocacy and research skills.",
  ],
};

document.addEventListener("DOMContentLoaded", function () {
  AOS.init({ duration: 900, once: true, offset: 80 });
  initLoadingOverlay();
  initNavigation();
  initTheme();
  initScrollProgress();
  initBackToTop();
  initHeroName();
  initExpertise();
  initSkills();
  initPublications();
  initExperience();
  initEducation();
  initAchievements();
  initTestimonials();
  initContact();
  initContactForm();
  initParticles();
  initFooterYear();
});

function initLoadingOverlay() {
  window.addEventListener("load", function () {
    setTimeout(() => {
      const overlay = document.querySelector(".loading-overlay");
      if (overlay) {
        overlay.style.opacity = "0";
        overlay.style.transition = "opacity 0.6s ease";
        setTimeout(() => overlay.remove(), 600);
      }
    }, 800);
  });
}

function initNavigation() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // close mobile menu
        const navCollapse = document.querySelector(".navbar-collapse");
        if (navCollapse && navCollapse.classList.contains("show")) {
          const toggler = document.querySelector(".navbar-toggler");
          if (toggler) toggler.click();
        }
        document.querySelectorAll(".nav-link").forEach((a) => a.classList.remove("active"));
        this.classList.add("active");
      }
    });
  });

  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });

  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", function () {
    let scrollPosition = window.scrollY + 160;
    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop && scrollPosition < section.offsetTop + section.offsetHeight) {
        let sectionId = section.getAttribute("id");
        document.querySelectorAll(".nav-link").forEach((link) => link.classList.remove("active"));
        document.querySelector(`.nav-link[href="#${sectionId}"]`)?.classList.add("active");
      }
    });
  });

  // Subtle parallax on hero
  window.addEventListener("scroll", function () {
    const hero = document.querySelector(".hero");
    if (hero) {
      const scrollY = window.pageYOffset;
      hero.style.transform = `translateY(${scrollY * -0.18}px)`;
    }
  });

  // Typewriter effect
  setTimeout(function () {
    const heroTitle = document.querySelector(".hero-title .gradient-text");
    if (heroTitle) {
      typeEffect(heroTitle, portfolioData.person.name, 55);
    }
  }, 900);
}

function typeEffect(element, text, speed = 80) {
  let i = 0;
  element.textContent = "";
  element.style.borderRight = "3px solid rgba(255,255,255,0.7)";
  function typeWriter() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, speed);
    } else {
      // Remove cursor after typing
      setTimeout(() => { element.style.borderRight = "none"; }, 800);
    }
  }
  typeWriter();
}

function initHeroName() {
  const nameEl = document.getElementById("heroName");
  if (nameEl) nameEl.textContent = portfolioData.person.name;
}

function initExpertise() {
  const container = document.getElementById("expertise-container");
  if (!container) return;
  container.innerHTML = "";
  portfolioData.expertise.forEach((item, idx) => {
    const delay = 60 + idx * 35;
    container.innerHTML += `
      <div class="col" data-aos="fade-up" data-aos-delay="${delay}">
        <div class="expertise-card">
          <div class="expertise-card__inner">
            <div class="expertise-icon"><i class="${item.icon}" aria-hidden="true"></i></div>
            <div class="expertise-title">${item.title}</div>
            <p class="expertise-desc">${item.desc}</p>
          </div>
        </div>
      </div>
    `;
  });
}

function initSkills() {
  const tags = document.getElementById("skills-tags");
  const bars = document.getElementById("skills-bars");
  if (tags) {
    tags.innerHTML = "";
    portfolioData.skills.tags.forEach((s, idx) => {
      const delay = 40 + idx * 22;
      const floatDelay = (idx % 7) * 0.35;
      tags.innerHTML += `
        <span class="skill-tag" data-aos="zoom-in" data-aos-delay="${delay}" style="animation-delay:${floatDelay}s">
          <i class="${s.icon}" aria-hidden="true"></i>
          <span>${s.name}</span>
        </span>
      `;
    });
  }

  if (bars) {
    bars.innerHTML = "";
    portfolioData.skills.bars.forEach((b, idx) => {
      const delay = 80 + idx * 40;
      bars.innerHTML += `
        <div class="skill-bar" data-aos="fade-up" data-aos-delay="${delay}">
          <div class="skill-bar__top">
            <span>${b.name}</span>
            <span class="skill-bar__pct">${b.pct}%</span>
          </div>
          <div class="skill-bar__track">
            <div class="skill-bar__fill" data-pct="${b.pct}"></div>
          </div>
        </div>
      `;
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const fill = e.target;
        const pct = Number(fill.getAttribute("data-pct") || "0");
        requestAnimationFrame(() => { fill.style.width = `${pct}%`; });
        io.unobserve(fill);
      });
    }, { threshold: 0.35 });

    document.querySelectorAll(".skill-bar__fill").forEach((el) => io.observe(el));
  }
}

function initPublications() {
  const container = document.getElementById("publications-container");
  if (!container) return;
  container.innerHTML = "";
  portfolioData.publications.forEach((p, idx) => {
    const delay = 80 + idx * 45;
    container.innerHTML += `
      <div class="col-lg-10" data-aos="fade-up" data-aos-delay="${delay}">
        <div class="publication-card">
          <div class="publication-top">
            <div class="pub-logo" aria-hidden="true">${p.logoText || "PUB"}</div>
            <div class="pub-meta">
              <div class="pub-title">${p.title}</div>
              <p class="pub-sub">Published in <strong>${p.publishedIn}</strong></p>
            </div>
          </div>
          <div class="pub-body">
            <div class="pub-date-row">
              <span class="pub-badge"><i class="fa-regular fa-calendar" aria-hidden="true"></i>${p.date}</span>
              <span class="pub-badge"><i class="fa-regular fa-newspaper" aria-hidden="true"></i>Legal Article</span>
            </div>
            <p class="pub-quote">“${p.excerpt}”</p>
            <div class="pub-actions">
              <a class="pub-read-btn" href="${p.link}" target="_blank" rel="noopener noreferrer">
                Read Article <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

function buildTimelineItem({ icon, title, subtitle, badge, bullets }, idx) {
  const delay = 70 + idx * 55;
  const list = (bullets || []).map((b) => `<li>${b}</li>`).join("");
  return `
    <div class="timeline-item" data-aos="fade-up" data-aos-delay="${delay}">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-card">
        <div class="timeline-card__inner">
          <div class="timeline-top">
            <div class="d-flex align-items-start gap-3">
              <div class="timeline-icon" aria-hidden="true"><i class="${icon}"></i></div>
              <div>
                <h3 class="timeline-title">${title}</h3>
                <p class="timeline-subtitle">${subtitle}</p>
              </div>
            </div>
            ${badge ? `<span class="timeline-badge"><i class="fa-regular fa-calendar" aria-hidden="true"></i>${badge}</span>` : ""}
          </div>
          ${bullets?.length ? `<ul class="timeline-list">${list}</ul>` : ""}
        </div>
      </div>
    </div>
  `;
}

function initExperience() {
  const container = document.getElementById("experience-timeline");
  if (!container) return;
  container.innerHTML = "";
  portfolioData.experience.forEach((e, idx) => {
    container.innerHTML += buildTimelineItem(
      { icon: e.icon, title: e.title, subtitle: e.org, badge: e.badge, bullets: e.bullets },
      idx
    );
  });
}

function initEducation() {
  const container = document.getElementById("education-timeline");
  if (!container) return;
  container.innerHTML = "";
  portfolioData.education.forEach((ed, idx) => {
    const delay = 70 + idx * 55;
    const pills = (ed.courses || []).map((c) => `<span class="course-pill"><i class="fa-solid fa-book" aria-hidden="true"></i>${c}</span>`).join("");
    container.innerHTML += `
      <div class="timeline-item" data-aos="fade-up" data-aos-delay="${delay}">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-card">
          <div class="timeline-card__inner">
            <div class="timeline-top">
              <div class="d-flex align-items-start gap-3">
                <div class="timeline-icon" aria-hidden="true"><i class="${ed.icon}"></i></div>
                <div>
                  <h3 class="timeline-title">${ed.title}</h3>
                  <p class="timeline-subtitle">${ed.org}</p>
                </div>
              </div>
              ${ed.badge ? `<span class="timeline-badge"><i class="fa-solid fa-award" aria-hidden="true"></i>${ed.badge}</span>` : ""}
            </div>
            <div class="course-grid">${pills}</div>
          </div>
        </div>
      </div>
    `;
  });
}

function initAchievements() {
  const container = document.getElementById("achievements-container");
  if (!container) return;
  container.innerHTML = "";
  portfolioData.achievements.forEach((a, idx) => {
    const delay = 70 + idx * 40;
    container.innerHTML += `
      <div class="col" data-aos="zoom-in" data-aos-delay="${delay}">
        <div class="achievement-card">
          <div class="achievement-inner">
            <div class="achievement-icon" aria-hidden="true"><i class="${a.icon}"></i></div>
            <div class="achievement-count" data-count="${a.value}">0</div>
            <p class="achievement-label">${a.label}</p>
          </div>
        </div>
      </div>
    `;
  });

  const counters = document.querySelectorAll(".achievement-count");
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.getAttribute("data-count") || "0");
      animateCounter(el, target, 950);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.35 });
  counters.forEach((c) => counterIO.observe(c));
}

function animateCounter(el, target, duration = 900) {
  const start = performance.now();
  const from = 0;
  const to = Math.max(0, target);
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = Math.round(from + (to - from) * eased);
    el.textContent = String(value);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initTestimonials() {
  const container = document.getElementById("testimonials-container");
  if (!container) return;
  container.innerHTML = "";
  portfolioData.testimonials.forEach((t, idx) => {
    const delay = 70 + idx * 55;
    container.innerHTML += `
      <div class="col" data-aos="fade-up" data-aos-delay="${delay}">
        <div class="testimonial-card">
          <div class="testimonial-inner">
            <p class="testimonial-quote">“${t}”</p>
            <div class="testimonial-meta">
              <span>Trusted Feedback</span>
              <span class="testimonial-stars" aria-hidden="true">★★★★★</span>
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

function initContact() {
  const contactContainer = document.getElementById("contact-container");
  if (!contactContainer) return;
  const items = [
    {
      type: "Email",
      value: portfolioData.person.email,
      icon: "fa-solid fa-envelope",
      link: `mailto:${portfolioData.person.email}`,
      delay: 0,
    },
    {
      type: "LinkedIn",
      value: "LinkedIn Profile",
      icon: "fa-brands fa-linkedin",
      link: portfolioData.person.linkedin,
      delay: 60,
    },
    {
      type: "Location",
      value: portfolioData.person.location,
      icon: "fa-solid fa-location-dot",
      link: "#hero",
      delay: 120,
    },
  ];

  contactContainer.innerHTML = "";
  items.forEach((c) => {
    contactContainer.innerHTML += `
      <div class="col-12" data-aos="zoom-in" data-aos-delay="${c.delay}">
        <a href="${c.link}" ${c.link.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="text-decoration-none">
          <div class="contact-card">
            <div class="contact-icon-wrap">
              <i class="${c.icon}" aria-hidden="true"></i>
            </div>
            <div class="contact-info">
              <h5>${c.type}</h5>
              <p>${c.value}</p>
            </div>
            <i class="fa-solid fa-arrow-up-right-from-square contact-arrow" aria-hidden="true"></i>
          </div>
        </a>
      </div>
    `;
  });
}

function initParticles() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement("div");
    dot.classList.add("hero-particle");
    dot.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${Math.random() * 4 + 2}px;
      height: ${Math.random() * 4 + 2}px;
      animation-delay: ${Math.random() * 8}s;
      animation-duration: ${Math.random() * 10 + 8}s;
      opacity: ${Math.random() * 0.4 + 0.1};
    `;
    hero.appendChild(dot);
  }
}

function initScrollProgress() {
  const bar = document.querySelector(".scroll-progress__bar");
  if (!bar) return;
  const onScroll = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const pct = (doc.scrollTop / max) * 100;
    bar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  const onScroll = () => {
    if (window.scrollY > 520) btn.classList.add("show");
    else btn.classList.remove("show");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  onScroll();
}

function initTheme() {
  const btn = document.getElementById("themeToggle");
  const root = document.documentElement;
  const key = "anza_theme";

  const apply = (theme) => {
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    if (btn) btn.innerHTML = `Theme <i class="fa-solid ${theme === "light" ? "fa-sun" : "fa-moon"} ms-1" aria-hidden="true"></i>`;
  };

  const saved = localStorage.getItem(key);
  const preferLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initial = saved || (preferLight ? "light" : "dark");
  apply(initial);

  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem(key, next);
    apply(next);
  });
}

function initFooterYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("contactStatus");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const subject = String(fd.get("subject") || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      if (status) status.textContent = "Please fill all fields.";
      return;
    }

    const mailto = portfolioData.person.email || "warraichanza11@gmail.com";
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
    const url = `mailto:${encodeURIComponent(mailto)}?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = url;
    if (status) status.textContent = "Opening your email client...";
  });

  // floating sidebar links
  const socialEmail = document.getElementById("socialEmail");
  const socialLinkedIn = document.getElementById("socialLinkedIn");
  if (socialEmail) socialEmail.setAttribute("href", `mailto:${portfolioData.person.email}`);
  if (socialLinkedIn) socialLinkedIn.setAttribute("href", portfolioData.person.linkedin);
}