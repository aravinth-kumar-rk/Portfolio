/* --------------------------------------------------------------------------
   ARAVINTH KUMAR R — PORTFOLIO INTERACTIONS
   Plain JavaScript. Page copy and project data live in data.js.
   -------------------------------------------------------------------------- */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("Portfolio data could not be loaded. Check that data.js is included before script.js.");
    return;
  }

  const main = document.getElementById("main-content");
  const desktopNav = document.getElementById("desktop-nav-links");
  const drawerLinks = document.getElementById("drawer-links");
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const liveRegion = document.getElementById("copy-live-region");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const titleMarkup = (words, className = "display-title", id = "") => {
    const text = Array.isArray(words) ? words.join(" ") : String(words);
    const spans = text.split(/\s+/).map((word, index) =>
      `<span class="word" style="--word-index:${index}" aria-hidden="true">${escapeHTML(word)}</span>`
    ).join(" ");
    return `<h2${id ? ` id="${escapeHTML(id)}"` : ""} class="${className}" aria-label="${escapeHTML(text)}">${spans}</h2>`;
  };

  const footerMarkup = (id) => `
    <footer class="page-footer">
      <span>© ${new Date().getFullYear()} ${escapeHTML(DATA.footer.copyright)}</span>
      <span class="footer-middle">${escapeHTML(DATA.footer.note)}</span>
      <a class="footer-top" href="#${id === "home" ? "home" : "home"}">${escapeHTML(DATA.footer.backToTop)}</a>
    </footer>`;

  const primaryButton = (label, href, extra = "") => `
    <a class="button button-primary ${extra}" href="${escapeHTML(href)}">
      <span class="button-label">${escapeHTML(label)}</span><span class="button-arrow" aria-hidden="true">→</span>
    </a>`;

  const copyButton = (label, extra = "") => `
    <button class="button ${extra.includes("button-outline") ? "button-outline" : "button-primary"}" type="button" data-copy-email>
      <span class="button-label">${escapeHTML(label)}</span><span class="button-arrow" aria-hidden="true">→</span>
    </button>`;

  const outlineLink = (label, href, extra = "") => `
    <a class="button button-outline ${extra}" href="${escapeHTML(href)}"${href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>
      <span class="button-label">${escapeHTML(label)}</span><span class="button-arrow" aria-hidden="true">→</span>
    </a>`;

  function renderNavigation() {
    const links = DATA.navigation.map((item) => `
      <a class="nav-link" href="#${item.id}" data-nav-id="${item.id}">
        <span class="nav-number">${item.number}</span>
        <span class="nav-roll"><span>${escapeHTML(item.label)}</span><span aria-hidden="true">${escapeHTML(item.label)}</span></span>
      </a>`).join("");
    desktopNav.innerHTML = links;

    drawerLinks.innerHTML = DATA.navigation.map((item, index) => `
      <a class="drawer-link" href="#${item.id}" data-nav-id="${item.id}" style="--drawer-index:${index}">
        <span class="drawer-link-number">${item.number}</span>
        <span class="drawer-link-label">${escapeHTML(item.label)}</span>
      </a>`).join("");

    document.querySelectorAll("[data-email-link]").forEach((link) => {
      link.href = `mailto:${DATA.profile.email}`;
      const label = link.querySelector("[data-email-label]");
      if (label) label.textContent = DATA.ui.emailMe;
    });
    const wordmark = document.getElementById("mobile-wordmark");
    if (wordmark) {
      wordmark.setAttribute("aria-label", `${DATA.profile.name} — Home`);
      wordmark.querySelector(".mobile-wordmark-name").textContent = DATA.profile.name.toUpperCase();
      wordmark.querySelector(".mobile-wordmark-suffix").textContent = ` / ${DATA.ui.portfolio}`;
    }
    const menuLabel = document.querySelector(".menu-toggle-label");
    if (menuLabel) menuLabel.textContent = DATA.ui.menu;
    document.querySelector("[data-drawer-navigation]").textContent = DATA.ui.navigation;
    document.querySelector("[data-drawer-range]").textContent = DATA.ui.navigationRange;
    document.querySelector("[data-drawer-caption]").textContent = `${DATA.profile.role} · ${DATA.footer.note}`;
    document.getElementById("skip-link").textContent = DATA.ui.skip;
    document.title = `${DATA.profile.name} — ${DATA.profile.role}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", `${DATA.profile.name} — ${DATA.profile.headline}`);
  }

  function renderHome() {
    const home = DATA.home;
    const profile = DATA.profile;
    const facts = home.quickFacts.map((fact) => `
      <article class="fact-card" data-reveal>
        <span class="fact-label">${escapeHTML(fact.label)}</span>
        <div><strong>${escapeHTML(fact.value)}</strong><small>${escapeHTML(fact.detail)}</small></div>
      </article>`).join("");
    const tags = home.focusTags.map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`).join("");
    const marquee = `<span>${escapeHTML(home.marquee)}</span>`;

    return `
      <section class="page-section theme-home home-section" id="home" data-page-section="home" aria-labelledby="home-title">
        <div class="page-inner">
          <div class="hero-grid">
            <div class="hero-copy">
              <p class="eyebrow">${escapeHTML(home.eyebrow)}</p>
              <div class="status-pill"><span class="status-dot" aria-hidden="true"></span>${escapeHTML(profile.availability)}</div>
              <h1 class="hero-title" id="home-title"><span>${escapeHTML(home.title[0])}</span><span>${escapeHTML(home.title[1])}</span></h1>
              <p class="hero-headline">${escapeHTML(home.headline)}</p>
              <div class="hero-actions">
                ${primaryButton(home.primaryAction, "#projects")}
                ${copyButton(home.secondaryAction, "button-outline")}
              </div>
            </div>
            <div class="hero-visual" data-parallax-container aria-label="Portrait of ${escapeHTML(profile.name)}">
              <div class="hero-grid-backdrop" aria-hidden="true"></div>
              <div class="hero-shape hero-shape-orange" data-parallax="0.75" aria-hidden="true"></div>
              <div class="hero-shape hero-shape-outline" data-parallax="-0.45" aria-hidden="true"></div>
              <div class="hero-shape hero-shape-bar" data-parallax="0.35" aria-hidden="true"></div>
              <div class="hero-shape hero-shape-cross" data-parallax="-0.7" aria-hidden="true"></div>
              <img class="hero-portrait" src="${escapeHTML(profile.photo)}" alt="${escapeHTML(profile.name)} wearing a black T-shirt" width="1223" height="941" fetchpriority="high">
            </div>
          </div>

          <div class="marquee-strip" aria-label="Areas of interest">
            <div class="marquee-track">${marquee}${marquee}<span aria-hidden="true">${escapeHTML(home.marquee)}</span><span aria-hidden="true">${escapeHTML(home.marquee)}</span></div>
          </div>

          <div class="quick-facts">${facts}</div>

          <div class="focus-terminal-grid">
            <div class="focus-copy" data-reveal>
              <span class="mono-label">Current direction / 01</span>
              <h2>${escapeHTML(home.focusHeading)}</h2>
              <p>${escapeHTML(home.focusBody)}</p>
              <div class="tag-row">${tags}</div>
            </div>
            <div class="terminal-window" data-reveal>
              <div class="terminal-top"><span class="terminal-file">${escapeHTML(home.terminalTitle)}</span><span class="terminal-status">${escapeHTML(DATA.ui.terminalStatus)}</span></div>
              <div class="terminal-body">
                <pre class="terminal-code" id="terminal-code" aria-label="Python student profile dictionary"></pre>
                <div class="terminal-output">${escapeHTML(home.terminalOutput)}<span class="terminal-cursor" aria-hidden="true"></span></div>
              </div>
            </div>
          </div>
          ${footerMarkup("home")}
        </div>
      </section>`;
  }

  function renderAbout() {
    const about = DATA.about;
    const principles = about.workPrinciples.map((item) => `
      <article class="work-principle" data-reveal>
        <span class="work-principle-number">${escapeHTML(item.number)}</span>
        <div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.body)}</p></div>
      </article>`).join("");

    return `
      <section class="page-section theme-about about-section" id="about" data-page-section="about" aria-labelledby="about-title">
        <div class="page-inner">
          <div class="section-heading-row">
            <div><p class="eyebrow">${escapeHTML(about.eyebrow)}</p>${titleMarkup(about.title, "display-title", "about-title")}</div>
          </div>
          <div class="about-lead-grid">
            <div class="about-statement" data-reveal>${escapeHTML(about.note)}</div>
            <div class="about-copy-column" data-reveal>
              <span class="mono-label">${escapeHTML(about.introLabel)}</span>
              <p>${escapeHTML(about.bio)}</p>
              <span class="mono-label">${escapeHTML(about.focusLabel)}</span>
              <p>${escapeHTML(about.focus)}</p>
            </div>
          </div>
          <div class="work-heading" data-reveal>
            <h2>${escapeHTML(about.workHeading)}</h2>
            <p>${escapeHTML(about.workIntro)}</p>
          </div>
          <div class="work-principles">${principles}</div>
          ${footerMarkup("about")}
        </div>
      </section>`;
  }

  function projectIllustration(id) {
    if (id === "marks") {
      return `<svg class="project-art" viewBox="0 0 300 112" role="img" aria-label="A chart line drawing itself through data points">
        <path d="M12 91H288M12 59H288M12 27H288" stroke="rgba(255,255,255,.13)" stroke-width="1" fill="none"/>
        <path class="chart-path" d="M18 82 L65 67 L105 73 L145 42 L190 54 L236 19 L280 30" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="square"/>
        <g fill="#FFFFFF"><circle cx="18" cy="82" r="3"/><circle cx="65" cy="67" r="3"/><circle cx="105" cy="73" r="3"/><circle cx="145" cy="42" r="3"/><circle cx="190" cy="54" r="3"/><circle cx="236" cy="19" r="3"/><circle cx="280" cy="30" r="3"/></g>
      </svg>`;
    }
    if (id === "spam") {
      return `<svg class="project-art" viewBox="0 0 300 112" role="img" aria-label="Messages sorting into inbox and spam boxes">
        <rect x="14" y="22" width="118" height="73" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="1.5"/>
        <rect x="169" y="22" width="118" height="73" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="1.5"/>
        <text x="24" y="38" fill="#FFFFFF" font-size="8" font-family="JetBrains Mono">INBOX</text><text x="179" y="38" fill="#FFFFFF" font-size="8" font-family="JetBrains Mono">SPAM</text>
        <g class="sort-message" fill="none" stroke="#FFFFFF" stroke-width="1.4"><rect x="24" y="49" width="39" height="12"/><rect x="70" y="49" width="39" height="12"/></g>
        <g class="sort-message" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.4"><rect x="181" y="49" width="39" height="12"/><rect x="227" y="49" width="39" height="12"/></g>
        <path d="M137 58H160M154 52L160 58L154 64" stroke="#FFFFFF" stroke-width="1.5" fill="none"/>
        <path d="M24 76H108M181 76H265" stroke="rgba(255,255,255,.25)" stroke-width="1"/>
      </svg>`;
    }
    return `<svg class="project-art" viewBox="0 0 300 112" role="img" aria-label="A question bubble becoming an answer bubble">
      <g class="question-bubble"><rect x="22" y="20" width="128" height="62" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><path d="M48 82L40 95L72 82" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><text x="36" y="47" fill="#FFFFFF" font-size="10" font-family="JetBrains Mono">QUESTION ?</text><path d="M36 59H126" stroke="rgba(255,255,255,.35)" stroke-width="1"/></g>
      <g class="answer-bubble"><rect x="150" y="20" width="128" height="62" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="1.5"/><path d="M250 82L260 95L231 82" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="1.5"/><text x="165" y="47" fill="#141414" font-size="10" font-family="JetBrains Mono">ANSWER</text><path d="M165 59H260" stroke="rgba(20,20,20,.35)" stroke-width="1"/></g>
    </svg>`;
  }

  function renderBrief(project) {
    const steps = project.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("");
    const tags = project.tools.map((tool) => `<span class="tag">${escapeHTML(tool)}</span>`).join("");
    return `
      <div class="project-expanded-content">
        <div class="project-brief-panel anim-${escapeHTML(project.animation)}">
          <div class="project-brief-side">
            <p class="project-number">${escapeHTML(DATA.ui.plannedBuild)} / ${escapeHTML(project.id.toUpperCase())}</p>
            <h4 class="project-brief-title">${escapeHTML(project.title)}</h4>
            <p>${escapeHTML(project.summary)}</p>
          </div>
          <div class="brief-details">
            <div class="brief-block"><h4>[01] ${escapeHTML(DATA.projects.problemLabel)}</h4><p>${escapeHTML(project.problem)}</p></div>
            <div class="brief-block"><h4>[02] ${escapeHTML(DATA.projects.approachLabel)}</h4><p>${escapeHTML(project.approach)}</p></div>
            <div class="brief-block"><h4>[03] ${escapeHTML(DATA.projects.toolsLabel)}</h4><div class="brief-tags">${tags}</div></div>
            <div class="brief-block"><h4>${escapeHTML(DATA.projects.stepsLabel)}</h4><p>Planned sequence — to be refined during implementation.</p></div>
            <div class="build-steps"><ol>${steps}</ol></div>
          </div>
        </div>
        <div class="brief-close-row"><button class="button button-outline" type="button" data-close-brief="${escapeHTML(project.id)}" id="brief-close-${escapeHTML(project.id)}"><span class="button-label">${escapeHTML(DATA.projects.closeBrief)}</span><span class="button-close-icon" aria-hidden="true">×</span></button></div>
      </div>`;
  }

  function renderProjectCard(project, index, isExpanded) {
    const button = isExpanded
      ? ""
      : `<button class="button button-primary" type="button" data-open-brief="${escapeHTML(project.id)}" id="brief-trigger-${escapeHTML(project.id)}" aria-expanded="false" aria-controls="brief-${escapeHTML(project.id)}"><span class="button-label">${escapeHTML(DATA.projects.viewBrief)}</span><span class="button-arrow" aria-hidden="true">→</span></button>`;
    return `
      <article class="project-card${isExpanded ? " is-expanded" : ""}" data-project-card="${escapeHTML(project.id)}" id="brief-${escapeHTML(project.id)}">
        <div class="project-card-top"><span class="project-number">0${index + 1} / ${escapeHTML(DATA.ui.concept)}</span><span class="planned-badge">${escapeHTML(DATA.projects.planned)}</span></div>
        <div class="project-illustration"><span class="illustration-label">${escapeHTML(DATA.ui.illustration)}</span>${projectIllustration(project.id)}</div>
        <h3>${escapeHTML(project.title)}</h3>
        <p class="project-summary">${escapeHTML(project.summary)}</p>
        ${button}
        ${isExpanded ? renderBrief(project) : ""}
      </article>`;
  }

  function renderProjects(openId = null, showExtras = false) {
    const projects = DATA.projects.projects;
    const reordered = openId
      ? [projects.find((project) => project.id === openId), ...projects.filter((project) => project.id !== openId)]
      : projects;
    const cards = reordered.map((project, index) => renderProjectCard(project, projects.findIndex((item) => item.id === project.id), project.id === openId)).join("");
    const extra = showExtras ? `
      <div class="extra-ideas" id="extra-ideas" data-reveal>
        ${DATA.projects.extraIdeas.map((idea) => `<article class="extra-idea"><span class="planned-badge">${escapeHTML(DATA.projects.planned)}</span><h4>${escapeHTML(idea.title)}</h4><p>${escapeHTML(idea.summary)}</p></article>`).join("")}
      </div>` : `<div class="extra-ideas" id="extra-ideas" hidden></div>`;

    return `
      <section class="page-section theme-projects projects-section" id="projects" data-page-section="projects" aria-labelledby="projects-title">
        <div class="page-inner">
          <div class="section-heading-row">
            <div><p class="eyebrow">${escapeHTML(DATA.projects.eyebrow)}</p>${titleMarkup(DATA.projects.title, "display-title", "projects-title")}
              <p class="section-intro">${escapeHTML(DATA.projects.intro)}</p>
            </div>
          </div>
          <div class="project-grid" id="project-grid">${cards}</div>
          <div class="more-ideas-row"><button class="button button-primary" id="toggle-ideas" type="button" aria-expanded="${showExtras}"><span class="button-label">${escapeHTML(showExtras ? DATA.projects.hideIdeas : DATA.projects.showIdeas)}</span><span class="button-arrow" aria-hidden="true">→</span></button></div>
          ${extra}
          ${footerMarkup("projects")}
        </div>
      </section>`;
  }

  function renderSkills() {
    const skills = DATA.skills;
    const current = skills.current.map((item) => `<span class="tag">${escapeHTML(item)}</span>`).join("");
    const next = skills.next.map((item) => `<span class="tag">${escapeHTML(item)}</span>`).join("");
    const pipeline = skills.pipeline.map((item, index) => `
      <article class="pipeline-step" data-reveal>
        <span class="pipeline-number">${escapeHTML(item.number)}</span>
        <h3>${escapeHTML(item.title)}${index < skills.pipeline.length - 1 ? ' <span class="pipeline-arrow" aria-hidden="true">→</span>' : ""}</h3>
        <p>${escapeHTML(item.detail)}</p>
      </article>`).join("");

    return `
      <section class="page-section theme-skills skills-section" id="skills" data-page-section="skills" aria-labelledby="skills-title">
        <div class="page-inner">
          <div class="section-heading-row">
            <div><p class="eyebrow">${escapeHTML(skills.eyebrow)}</p>${titleMarkup(skills.title, "display-title", "skills-title")}<p class="section-intro">${escapeHTML(skills.intro)}</p></div>
          </div>
          <div class="skill-panels">
            <article class="skill-panel" data-reveal><h3>${escapeHTML(skills.currentTitle)}</h3><div class="skill-tags">${current}</div></article>
            <article class="skill-panel" data-reveal><h3>${escapeHTML(skills.nextTitle)}</h3><div class="skill-tags">${next}</div></article>
          </div>
          <div class="pipeline-heading" data-reveal><h2>${escapeHTML(skills.pipelineTitle)}</h2><p>${escapeHTML(skills.pipelineIntro)}</p></div>
          <div class="pipeline-grid">${pipeline}</div>
          ${footerMarkup("skills")}
        </div>
      </section>`;
  }

  function renderJourney() {
    const journey = DATA.journey;
    const cards = [journey.education, journey.leadership, journey.courses].map((item, index) => `
      <article class="journey-card" data-reveal>
        <span class="mono-label">0${index + 1} / ${escapeHTML(item.label)}</span>
        <div><h3>${escapeHTML(item.title)}</h3>${item.detail ? `<p>${escapeHTML(item.detail)}</p>` : ""}${item.todo ? `<p class="todo">${escapeHTML(item.todo)}</p>` : item.detail ? "" : `<p class="todo">[TODO]</p>`}</div>
      </article>`).join("");

    return `
      <section class="page-section theme-journey journey-section" id="journey" data-page-section="journey" aria-labelledby="journey-title">
        <div class="page-inner">
          <div class="section-heading-row">
            <div><p class="eyebrow">${escapeHTML(journey.eyebrow)}</p>${titleMarkup(journey.title, "display-title", "journey-title")}<p class="section-intro">${escapeHTML(journey.intro)}</p></div>
          </div>
          <div class="journey-cards">${cards}</div>
          <div class="journey-note"><span>${escapeHTML(journey.footerNote)}</span><span class="mono-label">${escapeHTML(DATA.ui.inProgress)}</span></div>
          ${footerMarkup("journey")}
        </div>
      </section>`;
  }

  function renderContact() {
    const contact = DATA.contact;
    const profile = DATA.profile;
    return `
      <section class="page-section theme-contact contact-section" id="contact" data-page-section="contact" aria-labelledby="contact-title">
        <div class="page-inner">
          <div class="contact-top">
            <p class="eyebrow">${escapeHTML(contact.eyebrow)}</p>
            ${titleMarkup(contact.title, "display-title contact-title", "contact-title")}
            <p class="section-intro">${escapeHTML(contact.intro)}</p>
          </div>
          <div class="contact-bottom">
            <div><p class="contact-copy" data-reveal>${escapeHTML(contact.closing)}</p></div>
            <div class="contact-email-box" data-reveal>
              <span class="contact-email-label">${escapeHTML(contact.emailLabel)}</span>
              <a class="contact-email" href="mailto:${escapeHTML(profile.email)}">${escapeHTML(profile.email)}</a>
              <div class="contact-actions">
                ${copyButton(contact.primaryAction)}
                ${outlineLink(contact.mailAction, `mailto:${profile.email}`)}
                ${outlineLink(contact.githubAction, profile.github)}
                ${outlineLink(contact.linkedinAction, profile.linkedin)}
              </div>
            </div>
          </div>
          ${footerMarkup("contact")}
        </div>
      </section>`;
  }

  function renderSite() {
    main.innerHTML = [renderHome(), renderAbout(), renderProjects(), renderSkills(), renderJourney(), renderContact()].join("");
    renderTerminal();
    observeReveals();
    observeSections();
    observeWordTitles();
    bindProjectInteractions();
    bindCopyButtons();
    bindParallax();
    bindToggleIdeas();
  }

  /* Nav and hash routing */
  function setCurrentPage(id, updateHash = false) {
    const known = DATA.navigation.some((item) => item.id === id);
    if (!known) id = "home";
    document.body.dataset.page = id;
    const section = document.getElementById(id);
    if (section) {
      const color = getComputedStyle(section).backgroundColor;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", rgbToHex(color));
    }
    document.querySelectorAll("[data-nav-id]").forEach((link) => {
      if (link.dataset.navId === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (updateHash && window.location.hash !== `#${id}`) {
      history.replaceState(null, "", `#${id}`);
    }
  }

  function rgbToHex(rgb) {
    const values = rgb.match(/[\d.]+/g);
    if (!values || values.length < 3) return "#0D0D0D";
    return `#${values.slice(0, 3).map((value) => Math.round(Number(value)).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
  }

  function routeTo(id, push = true) {
    const target = document.getElementById(id);
    if (!target) return;
    if (push) history.pushState(null, "", `#${id}`);
    setCurrentPage(id, false);
    header.classList.remove("is-hidden");
    closeDrawer(false);
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    const heading = target.querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id)) return;
    event.preventDefault();
    routeTo(id, true);
  });

  window.addEventListener("popstate", () => {
    const id = window.location.hash.slice(1) || "home";
    routeTo(id, false);
  });
  window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1) || "home";
    if (document.getElementById(id)) routeTo(id, false);
  });

  function observeSections() {
    const sections = [...document.querySelectorAll("[data-page-section]")];
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setCurrentPage(visible[0].target.id, true);
    }, { threshold: 0, rootMargin: "-38% 0px -42% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* Scroll direction controls the fixed top bar. */
  let lastScrollY = window.scrollY;
  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      const currentY = window.scrollY;
      if (!drawer.classList.contains("is-open")) {
        if (currentY > 130 && currentY > lastScrollY + 7) header.classList.add("is-hidden");
        else if (currentY < lastScrollY - 7 || currentY < 80) header.classList.remove("is-hidden");
      }
      lastScrollY = currentY;
      scrollTicking = false;
    });
  }, { passive: true });

  /* Mobile full-screen navigation */
  function openDrawer() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    main.inert = true;
    drawer.removeAttribute("inert");
    drawerBackdrop.classList.add("is-visible");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
    header.classList.remove("is-hidden");
    const firstLink = drawer.querySelector("a");
    window.setTimeout(() => firstLink?.focus(), reducedMotion ? 0 : 180);
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    main.inert = false;
    drawer.setAttribute("inert", "");
    drawerBackdrop.classList.remove("is-visible");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    if (restoreFocus) menuToggle.focus();
  }

  menuToggle.addEventListener("click", () => {
    if (drawer.classList.contains("is-open")) closeDrawer();
    else openDrawer();
  });
  drawerBackdrop.addEventListener("click", () => closeDrawer());

  /* Project briefs: one open at a time, expanded in-place above the other cards. */
  let openProjectId = null;
  let extrasVisible = false;

  function refreshProjectGrid(focusId = null) {
    const grid = document.getElementById("project-grid");
    if (!grid) return;
    const projects = DATA.projects.projects;
    const ordered = openProjectId
      ? [projects.find((item) => item.id === openProjectId), ...projects.filter((item) => item.id !== openProjectId)]
      : projects;
    grid.innerHTML = ordered.map((project) => renderProjectCard(project, projects.findIndex((item) => item.id === project.id), project.id === openProjectId)).join("");
    if (focusId) document.getElementById(focusId)?.focus({ preventScroll: true });
    observeReveals();
  }


  function closeProjectBrief(closingId) {
    const card = document.getElementById(`brief-${closingId}`);
    if (!card) return;
    card.classList.add("is-collapsing");
    const wait = reducedMotion ? 0 : 270;
    window.setTimeout(() => {
      if (openProjectId !== closingId) return;
      openProjectId = null;
      refreshProjectGrid(`brief-trigger-${closingId}`);
    }, wait);
  }

  function bindProjectInteractions() {
    const grid = document.getElementById("project-grid");
    if (!grid) return;
    grid.addEventListener("click", (event) => {
      const openButton = event.target.closest("[data-open-brief]");
      const closeButton = event.target.closest("[data-close-brief]");
      if (openButton) {
        openProjectId = openButton.dataset.openBrief;
        refreshProjectGrid(`brief-close-${openProjectId}`);
        const card = document.getElementById(`brief-${openProjectId}`);
        card?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
        return;
      }
      if (closeButton) {
        closeProjectBrief(closeButton.dataset.closeBrief);
      }
    });
  }

  /* Extra ideas toggle */
  function bindToggleIdeas() {
    const toggle = document.getElementById("toggle-ideas");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      extrasVisible = !extrasVisible;
      const box = document.getElementById("extra-ideas");
      if (extrasVisible) {
        box.innerHTML = DATA.projects.extraIdeas.map((idea) => `
          <article class="extra-idea"><span class="planned-badge">${escapeHTML(DATA.projects.planned)}</span><h4>${escapeHTML(idea.title)}</h4><p>${escapeHTML(idea.summary)}</p></article>`).join("");
        box.hidden = false;
        requestAnimationFrame(() => box.classList.add("is-visible"));
        toggle.setAttribute("aria-expanded", "true");
        toggle.querySelector(".button-label").textContent = DATA.projects.hideIdeas;
      } else {
        box.hidden = true;
        box.innerHTML = "";
        box.classList.remove("is-visible");
        toggle.setAttribute("aria-expanded", "false");
        toggle.querySelector(".button-label").textContent = DATA.projects.showIdeas;
      }
    });
  }

  /* Copy email with native clipboard support and a safe fallback. */
  async function copyEmail(button) {
    const email = DATA.profile.email;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      } else {
        const field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        copied = document.execCommand("copy");
        field.remove();
      }
    } catch (error) {
      console.error("Email copy failed:", error);
    }

    if (copied) {
      const label = button.querySelector(".button-label");
      const original = button.dataset.originalLabel || label?.textContent || "Copy email";
      button.dataset.originalLabel = original;
      if (label) label.textContent = "Copied!";
      liveRegion.textContent = "Email address copied to clipboard.";
      window.clearTimeout(button._copyFeedbackTimer);
      button._copyFeedbackTimer = window.setTimeout(() => {
        if (label?.isConnected) label.textContent = original;
      }, 1700);
    } else {
      liveRegion.textContent = `Copy unavailable. Email address: ${email}`;
    }
  }

  function bindCopyButtons() {
    document.querySelectorAll("[data-copy-email]").forEach((button) => {
      button.addEventListener("click", () => copyEmail(button));
    });
  }

  /* Typing terminal: reveal the dictionary line-by-line and character-by-character. */
  function renderTerminal() {
    const target = document.getElementById("terminal-code");
    if (!target) return;
    const lines = DATA.home.terminalLines;
    if (reducedMotion) {
      target.textContent = lines.join("\n");
      return;
    }
    let lineIndex = 0;
    let charIndex = 0;
    let currentLine = null;
    const typeNext = () => {
      if (lineIndex >= lines.length) return;
      if (!currentLine) {
        currentLine = document.createElement("span");
        currentLine.className = "code-line";
        currentLine.style.setProperty("--line-index", lineIndex);
        target.appendChild(currentLine);
      }
      const line = lines[lineIndex];
      currentLine.textContent = line.slice(0, charIndex + 1);
      charIndex += 1;
      if (charIndex >= line.length) {
        lineIndex += 1;
        charIndex = 0;
        currentLine = null;
        window.setTimeout(typeNext, 150);
      } else {
        window.setTimeout(typeNext, 16);
      }
    };

    const terminalObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        typeNext();
      }
    }, { threshold: 0.25 });
    terminalObserver.observe(target);
  }

  /* Subtle mouse parallax stays on decoration; it never covers the portrait. */
  function bindParallax() {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const container = document.querySelector("[data-parallax-container]");
    if (!container) return;
    const shapes = [...container.querySelectorAll("[data-parallax]")];
    container.addEventListener("pointermove", (event) => {
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      shapes.forEach((shape) => {
        const amount = Number(shape.dataset.parallax || 0);
        shape.style.setProperty("--parallax-x", `${x * amount * 17}px`);
        shape.style.setProperty("--parallax-y", `${y * amount * 17}px`);
      });
      const portrait = container.querySelector(".hero-portrait");
      portrait?.style.setProperty("--portrait-x", `${x * 3}px`);
    });
    container.addEventListener("pointerleave", () => {
      shapes.forEach((shape) => {
        shape.style.setProperty("--parallax-x", "0px");
        shape.style.setProperty("--parallax-y", "0px");
      });
      container.querySelector(".hero-portrait")?.style.setProperty("--portrait-x", "0px");
    });
  }

  /* Scroll reveals and word-by-word headings. */
  let revealObserver;
  function observeReveals() {
    if (reducedMotion) {
      document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    }
    document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((element) => revealObserver.observe(element));
  }

  function observeWordTitles() {
    const titles = [...document.querySelectorAll(".display-title")];
    if (reducedMotion) {
      titles.forEach((title) => title.classList.add("is-word-visible"));
      return;
    }
    const titleObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-word-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    titles.forEach((title) => titleObserver.observe(title));
  }

  /* Escape closes the most immediate open interaction. */
  document.addEventListener("keydown", (event) => {
    if (drawer.classList.contains("is-open") && event.key === "Tab") {
      const drawerFocusables = [menuToggle, ...drawer.querySelectorAll('a[href], button:not([disabled])')];
      const first = drawerFocusables[0];
      const last = drawerFocusables[drawerFocusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (event.key !== "Escape") return;
    if (drawer.classList.contains("is-open")) {
      closeDrawer(true);
      return;
    }
    if (openProjectId) {
      closeProjectBrief(openProjectId);
    }
  });

  renderNavigation();
  renderSite();
  const initialId = window.location.hash.slice(1);
  if (DATA.navigation.some((item) => item.id === initialId)) {
    setCurrentPage(initialId, false);
    requestAnimationFrame(() => document.getElementById(initialId)?.scrollIntoView({ behavior: "auto", block: "start" }));
  } else {
    setCurrentPage("home", false);
  }
})();
