(() => {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG || {};

  const PROFILE = {
    name: "ROHIT KUMAR",
    role: "Frontend Web Developer",
    location: "West Champaran, Bihar, India",
    about: "I create modern, responsive and user-friendly websites.",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "MongoDB", "Git & GitHub"],
    education: "BCA – Graduation | Jagannath University, Jaipur, Rajasthan",
    experience: "Fresher",
    email: cfg.email || "rohitbth732285@gmail.com",
    github: cfg.githubUrl || "https://github.com/rohitbth732285-droid",
    githubUsername: cfg.githubUsername || "rohitbth732285-droid",
    instagram: cfg.instagramUrl || "https://instagram.com/rohit.dynasty_",
    linkedin: cfg.linkedinUrl || "",
  };

  const visitorState = {
    ip: "Unavailable",
    isp: "Unknown",
    city: "",
    region: "",
    country: "",
    locationText: "Detecting...",
    preciseCoords: null,
    mapsUrl: "",
    device: detectDevice(),
    browser: detectBrowser(),
    screen: `${window.screen.width}x${window.screen.height}`,
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const profilePhoto = $("#profilePhoto");
  const themeToggle = $("#themeToggle");
  const cursorGlow = $("#cursorGlow");
  const istClock = $("#istClock");
  const typewriterRole = $("#typewriterRole");
  const toastEl = $("#toast");

  const terminalOutput = $("#terminalOutput");
  const terminalForm = $("#terminalForm");
  const terminalInput = $("#terminalInput");

  const checkinModal = $("#checkinModal");
  const checkinForm = $("#checkinForm");
  const contactForm = $("#contactForm");
  const cmdPalette = $("#cmdPalette");
  const cmdSearchInput = $("#cmdSearchInput");
  const cmdList = $("#cmdList");

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     Safe Storage Helpers (works even on restricted file:// origins)
     ------------------------------------------------------------------------ */
  const memStore = {};
  function getStore(type, key) {
    try {
      const s = type === "local" ? window.localStorage : window.sessionStorage;
      return s.getItem(key);
    } catch {
      return memStore[`${type}:${key}`] ?? null;
    }
  }
  function setStore(type, key, val) {
    memStore[`${type}:${key}`] = val;
    try {
      const s = type === "local" ? window.localStorage : window.sessionStorage;
      s.setItem(key, val);
    } catch {
      // Ignore storage restrictions on file://
    }
  }

  /* ------------------------------------------------------------------------
     Photo Fallback & LinkedIn Config Hydration
     ------------------------------------------------------------------------ */
  if (profilePhoto) {
    const primarySrc = cfg.profilePhoto || "assets/profile.jpg";
    const fallbackSrc = cfg.fallbackPhoto || "assets/avatar.svg";
    const applyFallback = () => {
      if (!profilePhoto.dataset.fallbackApplied) {
        profilePhoto.dataset.fallbackApplied = "true";
        profilePhoto.src = fallbackSrc;
      }
    };
    profilePhoto.addEventListener("error", applyFallback);
    profilePhoto.src = primarySrc;
    if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
      applyFallback();
    }
  }

  const linkedinSocialLink = $("#linkedinSocialLink");
  const linkedinValue = $("#linkedinValue");
  const linkedinArrow = $("#linkedinArrow");
  if (linkedinSocialLink && PROFILE.linkedin) {
    linkedinSocialLink.href = PROFILE.linkedin;
    linkedinSocialLink.target = "_blank";
    linkedinSocialLink.rel = "noopener noreferrer";
    linkedinSocialLink.removeAttribute("data-linkedin-pending");
    if (linkedinValue) linkedinValue.textContent = "Rohit Kumar";
    if (linkedinArrow) linkedinArrow.textContent = "↗";
  } else if (linkedinSocialLink) {
    linkedinSocialLink.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("LinkedIn URL pending — add it in config.js anytime.");
    });
  }

  /* ------------------------------------------------------------------------
     Theme Toggle & Cursor Spotlight
     ------------------------------------------------------------------------ */
  const savedTheme = getStore("local", "rk_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    setStore("local", "rk_theme", next);
    showToast(`Switched to ${next} mode`);
  }

  if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  } else if (cursorGlow) {
    cursorGlow.style.display = "none";
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = $("#mobileMenuBtn");
  const mobileNav = $("#mobileNav");
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Live IST Clock & Typewriter Effect
     ------------------------------------------------------------------------ */
  function updateClock() {
    if (!istClock) return;
    try {
      const now = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      istClock.textContent = `IST ${now}`;
    } catch {
      istClock.textContent = "IST";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  const roles = [
    "Frontend Web Developer",
    "React.js UI Builder",
    "Responsive Web Crafter",
    "BCA Graduate (Fresher)",
  ];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = false;

  function tickRole() {
    if (!typewriterRole) return;
    const target = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      typewriterRole.textContent = target.slice(0, charIdx);
      if (charIdx >= target.length) {
        deleting = true;
        setTimeout(tickRole, 1800);
        return;
      }
      setTimeout(tickRole, 65);
    } else {
      charIdx--;
      typewriterRole.textContent = target.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickRole, 320);
        return;
      }
      setTimeout(tickRole, 35);
    }
  }
  setTimeout(() => {
    deleting = true;
    tickRole();
  }, 2200);

  /* ------------------------------------------------------------------------
     Copy Email
     ------------------------------------------------------------------------ */
  const copyEmailBtn = $("#copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", copyEmail);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied: ${PROFILE.email}`);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Developer Terminal
     ------------------------------------------------------------------------ */
  const cmdHistory = [];
  let historyPtr = -1;

  function appendTermLine(text, cls = "term-info") {
    if (!terminalOutput) return;
    const div = document.createElement("div");
    div.className = `term-line ${cls}`;
    div.textContent = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function runTerminalCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    cmdHistory.unshift(rawCmd.trim());
    historyPtr = -1;
    appendTermLine(`visitor@rohit:~$ ${rawCmd.trim()}`, "term-cmd");

    switch (cmd) {
      case "help":
        appendTermLine("Available commands:", "term-ok");
        appendTermLine("  whoami     - Developer identity & location", "term-info");
        appendTermLine("  about      - About Rohit & focus areas", "term-info");
        appendTermLine("  skills     - Frontend, Backend & Tools stack", "term-info");
        appendTermLine("  education  - Degree & university details", "term-info");
        appendTermLine("  projects   - Featured builds & GitHub", "term-info");
        appendTermLine("  contact    - Email, GitHub & Instagram", "term-info");
        appendTermLine("  location   - Your detected session telemetry", "term-info");
        appendTermLine("  checkin    - Open Visitor Check-In handshake", "term-info");
        appendTermLine("  theme      - Switch dark/light mode", "term-info");
        appendTermLine("  clear      - Clear terminal screen", "term-info");
        break;

      case "whoami":
        appendTermLine(`Name      : ${PROFILE.name}`, "term-ok");
        appendTermLine(`Role      : ${PROFILE.role}`, "term-info");
        appendTermLine(`Location  : ${PROFILE.location}`, "term-info");
        appendTermLine(`Status    : ${PROFILE.experience} (Open to Frontend Roles)`, "term-accent");
        break;

      case "about":
        appendTermLine(`"${PROFILE.about}"`, "term-accent");
        appendTermLine("Focus: Responsive UI, Clean Code, React.js & Full-Stack Basics.", "term-info");
        break;

      case "skills":
        appendTermLine("Frontend  : HTML, CSS, JavaScript, React.js", "term-ok");
        appendTermLine("Backend   : Node.js, MongoDB", "term-info");
        appendTermLine("Workflow  : Git & GitHub", "term-accent");
        break;

      case "education":
        appendTermLine("Degree     : BCA – Graduation", "term-ok");
        appendTermLine("University : Jagannath University, Jaipur, Rajasthan", "term-info");
        appendTermLine("Experience : Fresher", "term-accent");
        break;

      case "projects":
        appendTermLine("[1] My Portfolio (HTML, CSS, JavaScript)", "term-ok");
        appendTermLine("    Personal About Me Portfolio + Interactive Terminal + Telegram Alerts", "term-info");
        appendTermLine(`    GitHub: ${PROFILE.github}`, "term-accent");
        break;

      case "contact":
        appendTermLine(`Email     : ${PROFILE.email}`, "term-ok");
        appendTermLine(`GitHub    : ${PROFILE.github}`, "term-info");
        appendTermLine(`Instagram : @rohit.dynasty_`, "term-info");
        appendTermLine(`LinkedIn  : ${PROFILE.linkedin || "Pending URL"}`, "term-muted");
        break;

      case "location":
        appendTermLine(`Detected Location : ${visitorState.locationText}`, "term-ok");
        appendTermLine(`Device / Browser  : ${visitorState.device} (${visitorState.browser})`, "term-info");
        break;

      case "checkin":
        appendTermLine("Opening Visitor Handshake modal...", "term-ok");
        openCheckinModal();
        break;

      case "theme":
        toggleTheme();
        appendTermLine("Theme toggled.", "term-ok");
        break;

      case "clear":
        if (terminalOutput) terminalOutput.innerHTML = "";
        break;

      default:
        appendTermLine(`bash: ${cmd}: command not found. Type 'help' for commands.`, "term-muted");
    }
  }

  // Boot terminal welcome lines
  appendTermLine("Booting rohit-portfolio v2.0 ... OK", "term-muted");
  appendTermLine("Type 'help' or click any chip above to explore.", "term-accent");
  runTerminalCommand("whoami");

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runTerminalCommand(terminalInput.value);
      terminalInput.value = "";
    });

    terminalInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (cmdHistory.length && historyPtr < cmdHistory.length - 1) {
          historyPtr++;
          terminalInput.value = cmdHistory[historyPtr];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyPtr > 0) {
          historyPtr--;
          terminalInput.value = cmdHistory[historyPtr];
        } else {
          historyPtr = -1;
          terminalInput.value = "";
        }
      }
    });
  }

  $$(".cmd-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.dataset.cmd || "";
      runTerminalCommand(cmd);
    });
  });

  $$("[data-open-terminal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = btn.dataset.openTerminal || "projects";
      runTerminalCommand(cmd);
      terminalInput?.focus();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     Skills Filter
     ------------------------------------------------------------------------ */
  const filterTabs = $$(".filter-tab");
  const skillCards = $$(".skill-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter || "all";
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      skillCards.forEach((card) => {
        const cat = card.dataset.category;
        const show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Live GitHub Public Repositories Loader
     ------------------------------------------------------------------------ */
  async function loadGithubRepos() {
    const grid = $("#githubReposGrid");
    if (!grid || cfg.fetchLiveGithubRepos === false) return;

    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(PROFILE.githubUsername)}/repos?sort=updated&per_page=6`
      );
      if (!res.ok) throw new Error("GitHub API limit or error");
      const repos = await res.json();
      const publicRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork).slice(0, 3) : [];

      if (!publicRepos.length) {
        grid.innerHTML = `
          <article class="bento-card repo-card reveal visible">
            <div>
              <h4>More Builds Coming Soon</h4>
              <p class="card-text">Follow @${escapeHtml(PROFILE.githubUsername)} on GitHub to see new frontend &amp; React.js projects as they ship.</p>
            </div>
            <div class="repo-meta mono">
              <span>GitHub Profile</span>
              <a href="${escapeHtml(PROFILE.github)}" target="_blank" rel="noopener noreferrer">Open ↗</a>
            </div>
          </article>
        `;
        return;
      }

      grid.innerHTML = publicRepos
        .map(
          (repo) => `
          <article class="bento-card repo-card reveal visible">
            <div>
              <h4>${escapeHtml(repo.name)}</h4>
              <p class="card-text">${escapeHtml(repo.description || "Web development repository on GitHub.")}</p>
            </div>
            <div class="repo-meta mono">
              <span>${escapeHtml(repo.language || "Web")} • ★ ${Number(repo.stargazers_count || 0)}</span>
              <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">Code ↗</a>
            </div>
          </article>
        `
        )
        .join("");
    } catch {
      grid.innerHTML = `
        <article class="bento-card repo-card reveal visible">
          <div>
            <h4>GitHub Repositories</h4>
            <p class="card-text">Explore Rohit's code, commits, and upcoming frontend builds directly on GitHub.</p>
          </div>
          <div class="repo-meta mono">
            <span>@${escapeHtml(PROFILE.githubUsername)}</span>
            <a href="${escapeHtml(PROFILE.github)}" target="_blank" rel="noopener noreferrer">Visit ↗</a>
          </div>
        </article>
      `;
    }
  }
  loadGithubRepos();

  /* ------------------------------------------------------------------------
     Device Detection, IP Geolocation & Telegram Relay
     ------------------------------------------------------------------------ */
  function detectDevice() {
    const ua = navigator.userAgent || "";
    if (/Android/i.test(ua)) return "Android Mobile";
    if (/iPhone|iPad|iPod/i.test(ua)) return "iOS Device";
    if (/Windows/i.test(ua)) return "Windows PC";
    if (/Mac/i.test(ua)) return "macOS";
    if (/Linux/i.test(ua)) return "Linux";
    return "Unknown Device";
  }

  function detectBrowser() {
    const ua = navigator.userAgent || "";
    if (/Edg\//i.test(ua)) return "Edge";
    if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) return "Chrome";
    if (/Firefox\//i.test(ua)) return "Firefox";
    if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return "Safari";
    return "Browser";
  }

  function getIstTimestamp() {
    return new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "medium",
    });
  }

  async function detectApproxLocation() {
    const visLoc = $("#visLoc");
    const visDev = $("#visDev");
    const modalApproxLoc = $("#modalApproxLoc");

    if (visDev) visDev.textContent = `${visitorState.device} • ${visitorState.browser}`;

    try {
      const res = await fetch("https://ipwho.is/");
      const data = await res.json();
      if (data && data.success) {
        visitorState.ip = data.ip || "Unknown";
        visitorState.isp = data.connection?.isp || data.connection?.org || "Unknown";
        visitorState.city = data.city || "";
        visitorState.region = data.region || "";
        visitorState.country = data.country || "";
        visitorState.locationText = [data.city, data.region, data.country].filter(Boolean).join(", ") || "Unknown";
      } else {
        throw new Error("ipwho fallback");
      }
    } catch {
      try {
        const res2 = await fetch("https://ipapi.co/json/");
        const d2 = await res2.json();
        visitorState.ip = d2.ip || "Unknown";
        visitorState.isp = d2.org || "Unknown";
        visitorState.city = d2.city || "";
        visitorState.region = d2.region || "";
        visitorState.country = d2.country_name || "";
        visitorState.locationText = [d2.city, d2.region, d2.country_name].filter(Boolean).join(", ") || "Unavailable";
      } catch {
        visitorState.locationText = "Location blocked by browser/adblocker";
      }
    }

    if (visLoc) visLoc.textContent = visitorState.locationText;
    if (modalApproxLoc) modalApproxLoc.textContent = visitorState.locationText;
  }

  async function sendToTelegramRelay(payload) {
    const relayUrl = (cfg.telegramRelayUrl || "").trim();

    if (relayUrl) {
  try {
    const res = await fetch(relayUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!data.ok) throw new Error("Relay failed");
    return { sent: true, via: "telegram" };
  } catch (err) {
    console.warn("Telegram relay request failed:", err);
    return { sent: false, error: true };
  }
}

    // Option B: Web3Forms (fast, zero-524, public access_key safe on GitHub)
    const w3fKey = (cfg.web3formsAccessKey || "").trim();
    if (w3fKey && (payload.type === "checkin" || payload.type === "contact")) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: w3fKey,
            subject: `Portfolio ${payload.type === "checkin" ? "Visitor Check-In" : "Message"}: ${payload.name}`,
            from_name: payload.name,
            name: payload.name,
            role: payload.role,
            contact: payload.contact,
            company: payload.company,
            message: payload.message,
            location: payload.location,
            maps_link: payload.mapsUrl || "Not shared",
            device: payload.device,
            time_ist: payload.timestamp,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) throw new Error(data.message || "Web3Forms error");
        return { sent: true, via: "email" };
      } catch (err) {
        console.warn("Web3Forms request failed:", err);
        return { sent: false, error: true };
      }
    }

    // Zero-secret Email Fallback (FormSubmit) for Check-In & Contact submissions when neither Telegram nor Web3Forms is set
    if (cfg.enableEmailFallback !== false && (payload.type === "checkin" || payload.type === "contact")) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`, {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `Portfolio ${payload.type === "checkin" ? "Visitor Check-In" : "Message"}: ${payload.name}`,
            _template: "table",
            Name: payload.name,
            Role: payload.role,
            Contact: payload.contact,
            Company: payload.company,
            Message: payload.message,
            Location: payload.location,
            Maps_Link: payload.mapsUrl || "Not shared",
            Device: payload.device,
            Time_IST: payload.timestamp,
          }),
        });
        clearTimeout(timeoutId);
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || "Email fallback HTTP error");
        const ok = data.success === true || data.success === "true";
        if (!ok) {
          const msg = String(data.message || "");
          if (/activat/i.test(msg)) {
            return { sent: false, needsActivation: true, message: msg };
          }
          throw new Error(msg || "FormSubmit rejected submission");
        }
        return { sent: true, via: "email" };
      } catch (err) {
        clearTimeout(timeoutId);
        console.warn("Email fallback failed:", err);
        return { sent: false, error: true, isTimeout: err?.name === "AbortError" };
      }
    }

    console.info("[Portfolio Telemetry Preview — configure telegramRelayUrl in config.js]", payload);
    return { sent: false, demo: true };
  }

  async function initTelemetry() {
    await detectApproxLocation();

    if (cfg.enableAutoVisitPing !== false && !getStore("session", "rk_visit_pinged")) {
      setStore("session", "rk_visit_pinged", "1");
      await sendToTelegramRelay({
        type: "visit",
        location: visitorState.locationText,
        ip: visitorState.ip,
        isp: visitorState.isp,
        device: visitorState.device,
        browser: visitorState.browser,
        screen: visitorState.screen,
        referrer: document.referrer || "Direct / Bookmark",
        pageUrl: window.location.href,
        timestamp: getIstTimestamp(),
      });
    }
  }
  initTelemetry();

  /* ------------------------------------------------------------------------
     Optional Precise Browser Geolocation (Consent-based)
     ------------------------------------------------------------------------ */
  function requestPreciseLocation(statusEl) {
    if (!navigator.geolocation) {
      if (statusEl) statusEl.textContent = "Browser geolocation unavailable; using approximate city.";
      return;
    }
    if (statusEl) statusEl.textContent = "Requesting browser location permission...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(5);
        const lng = pos.coords.longitude.toFixed(5);
        visitorState.preciseCoords = `${lat}, ${lng}`;
        visitorState.mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        if (statusEl) statusEl.textContent = `Precise GPS attached (${lat}, ${lng}) ✓`;
        showToast("Precise location attached!");
      },
      () => {
        if (statusEl) statusEl.textContent = `Permission denied — using approx: ${visitorState.locationText}`;
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  $("#contactGeoBtn")?.addEventListener("click", () => {
    requestPreciseLocation($("#contactGeoStatus"));
  });

  $("#modalGeoBtn")?.addEventListener("click", () => {
    requestPreciseLocation($("#modalGeoStatus"));
  });

  /* ------------------------------------------------------------------------
     Visitor Check-In Modal & Contact Form Submissions
     ------------------------------------------------------------------------ */
  function openCheckinModal() {
    if (!checkinModal) return;
    checkinModal.hidden = false;
    checkinModal.setAttribute("aria-hidden", "false");
    setTimeout(() => $("#mName")?.focus(), 80);
  }

  function closeCheckinModal() {
    if (!checkinModal) return;
    checkinModal.hidden = true;
    checkinModal.setAttribute("aria-hidden", "true");
    setStore("session", "rk_checkin_dismissed", "1");
  }

  ["#navCheckinBtn", "#heroCheckinBtn", "#cardCheckinBtn", "#mobileCheckinBtn"].forEach((id) => {
    $(id)?.addEventListener("click", () => {
      if (mobileNav) mobileNav.hidden = true;
      openCheckinModal();
    });
  });

  $("#closeCheckinBtn")?.addEventListener("click", closeCheckinModal);
  $("#skipCheckinBtn")?.addEventListener("click", closeCheckinModal);
  checkinModal?.addEventListener("click", (e) => {
    if (e.target === checkinModal) closeCheckinModal();
  });

  // Gentle auto-prompt once per session if visitor hasn't checked in or dismissed
  if (cfg.enableAutoWelcomePrompt !== false) {
    setTimeout(() => {
      const done =
        getStore("session", "rk_checked_in") ||
        getStore("session", "rk_checkin_dismissed");
      if (!done && checkinModal?.hidden && cmdPalette?.hidden) {
        openCheckinModal();
      }
    }, cfg.welcomePromptDelayMs || 6500);
  }

  async function handleVisitorSubmit(form, type, submitBtn) {
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const role = String(fd.get("role") || "Visitor").trim();
    const contact = String(fd.get("contact") || "").trim();
    const company = String(fd.get("company") || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (!name) {
      showToast("Please enter your name.");
      return;
    }

    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    const locationCombined = visitorState.preciseCoords
      ? `${visitorState.locationText} (GPS: ${visitorState.preciseCoords})`
      : visitorState.locationText;

    const result = await sendToTelegramRelay({
      type,
      name,
      role,
      contact: contact || "Not provided",
      company: company || "Not provided",
      message: message || "Checked in from portfolio!",
      location: locationCombined,
      mapsUrl: visitorState.mapsUrl || "",
      device: `${visitorState.device} (${visitorState.browser})`,
      timestamp: getIstTimestamp(),
    });

    submitBtn.disabled = false;
    submitBtn.textContent = origText;

    if (result.needsActivation) {
      showToast("1-time activation pending: Rohit, open Gmail & click 'Activate Form'!");
      return;
    }

    if (result.error) {
      showToast(
        result.isTimeout
          ? "Server took too long. Please retry or email rohitbth732285@gmail.com directly."
          : "Network error while sending. Check internet or relay URL."
      );
      return;
    }

    setStore("session", "rk_checked_in", "1");
    const visStatus = $("#visStatus");
    if (visStatus) visStatus.textContent = `Checked in as ${name} ✓`;

    appendTermLine(`Handshake received from "${name}" (${role})`, "term-ok");
    form.reset();

    if (type === "checkin") closeCheckinModal();

    if (result.demo) {
      showToast(`Thanks ${name}! (Demo mode — add Telegram URL in config.js to receive live alerts)`);
    } else if (result.via === "email") {
      showToast(`Thanks ${name}! Details sent to Rohit's Email ✓`);
    } else {
      showToast(`Thanks ${name}! Sent to Rohit's Telegram ✓`);
    }
  }

  checkinForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleVisitorSubmit(checkinForm, "checkin", $("#modalSubmitBtn"));
  });

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleVisitorSubmit(contactForm, "contact", $("#contactSubmitBtn"));
  });

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  const commands = [
    { label: "Visitor Check-In (Introduce Yourself)", hint: "Telegram Ping", action: () => openCheckinModal() },
    { label: "Jump to About & Education", hint: "#about", action: () => scrollToSection("#about") },
    { label: "Jump to Technical Skills", hint: "#skills", action: () => scrollToSection("#skills") },
    { label: "Jump to Projects", hint: "#projects", action: () => scrollToSection("#projects") },
    { label: "Jump to Connect & Message", hint: "#connect", action: () => scrollToSection("#connect") },
    { label: "Copy Email Address", hint: PROFILE.email, action: () => copyEmail() },
    { label: "Toggle Dark / Light Theme", hint: "Theme", action: () => toggleTheme() },
    { label: "Open GitHub Profile", hint: "External", action: () => window.open(PROFILE.github, "_blank", "noopener") },
    { label: "Open Instagram (@rohit.dynasty_)", hint: "External", action: () => window.open(PROFILE.instagram, "_blank", "noopener") },
    { label: "Run 'skills' in Terminal", hint: "CLI", action: () => { runTerminalCommand("skills"); window.scrollTo({ top: 0, behavior: "smooth" }); } },
  ];

  function scrollToSection(id) {
    $(id)?.scrollIntoView({ behavior: "smooth" });
  }

  function renderCmdList(query = "") {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    cmdList.innerHTML = "";
    filtered.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = `cmd-item${idx === 0 ? " active" : ""}`;
      li.innerHTML = `<span>${escapeHtml(item.label)}</span><small>${escapeHtml(item.hint)}</small>`;
      li.addEventListener("click", () => {
        closeCmdPalette();
        item.action();
      });
      cmdList.appendChild(li);
    });
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    cmdPalette.hidden = false;
    cmdPalette.setAttribute("aria-hidden", "false");
    renderCmdList("");
    if (cmdSearchInput) {
      cmdSearchInput.value = "";
      setTimeout(() => cmdSearchInput.focus(), 40);
    }
  }

  function closeCmdPalette() {
    if (!cmdPalette) return;
    cmdPalette.hidden = true;
    cmdPalette.setAttribute("aria-hidden", "true");
  }

  $("#openCmdBtn")?.addEventListener("click", openCmdPalette);
  $("#closeCmdBtn")?.addEventListener("click", closeCmdPalette);
  cmdPalette?.addEventListener("click", (e) => {
    if (e.target === cmdPalette) closeCmdPalette();
  });

  cmdSearchInput?.addEventListener("input", (e) => {
    renderCmdList(e.target.value);
  });

  cmdSearchInput?.addEventListener("keydown", (e) => {
    const items = Array.from(cmdList?.querySelectorAll(".cmd-item") || []);
    if (!items.length) return;
    let activeIdx = items.findIndex((el) => el.classList.contains("active"));
    if (activeIdx < 0) activeIdx = 0;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[activeIdx].classList.remove("active");
      items[(activeIdx + 1) % items.length].classList.add("active");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[activeIdx].classList.remove("active");
      items[(activeIdx - 1 + items.length) % items.length].classList.add("active");
    } else if (e.key === "Enter") {
      e.preventDefault();
      items[activeIdx].click();
    }
  });

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdPalette?.hidden) openCmdPalette();
      else closeCmdPalette();
    } else if (e.key === "Escape") {
      if (!cmdPalette?.hidden) closeCmdPalette();
      if (!checkinModal?.hidden) closeCheckinModal();
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer (with guaranteed visibility fallback)
     ------------------------------------------------------------------------ */
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    $$(".reveal").forEach((el) => observer.observe(el));
    setTimeout(() => {
      $$(".reveal:not(.visible)").forEach((el) => el.classList.add("visible"));
    }, 900);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
})();
