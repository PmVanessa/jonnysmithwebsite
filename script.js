/* ==========================================================================
   Jonny Smith — Portfolio Interactive Logic
   ========================================================================== */

const CREDITS = [
  {
    year: "2025 – Present",
    title: "Bonny Lad Productions Ltd",
    client: "Founder & Creative Director",
    broadcaster: "PACT Member · North East BIC, Sunderland",
    category: "documentary",
    role: "Founder & Creative Director",
    note: "Independent North East production company creating distinctive factual, documentary, entertainment, and branded content from development through delivery."
  },
  {
    year: "2025",
    title: "Robson Green's Weekend Escapes",
    client: "Signpost Entertainment",
    broadcaster: "BBC",
    category: "documentary",
    role: "Shooting PD",
    note: "Directed episodes fronted by Robson Green and celebrity guests across Northumberland and Yorkshire — self-shooting key scenes, aerial drone cinematography, and warm character-led storytelling."
  },
  {
    year: "2025",
    title: "The World's Oldest Railway",
    client: "CHALK Productions TV",
    broadcaster: "BBC",
    category: "documentary",
    role: "Shooting PD",
    note: "Oversaw on-location filming for a BBC documentary celebrating steam heritage, engineering history, and personal regional stories."
  },
  {
    year: "2024 – 2025",
    title: "Crime Scene Cleaners",
    client: "Broadcast Factual",
    broadcaster: "Channel 4",
    category: "documentary",
    role: "Producer / Director",
    note: "Delivered sensitive, character-led factual storytelling for Channel 4."
  },
  {
    year: "2024 – 2025",
    title: "Red Bull Tyne Ride (2 Editions) & UFC Embedded",
    client: "Red Bull / UFC",
    broadcaster: "Red Bull TV / UFC",
    category: "sport",
    role: "Shooting PD / Sports Producer",
    note: "High-energy behind-the-scenes sports documentary access on UFC Embedded and two editions of Red Bull Tyne Ride on Newcastle Quayside."
  },
  {
    year: "2024",
    title: "Rightmove x Charlotte Crosby",
    client: "SMARTS Agency & Candle & Bell",
    broadcaster: "Rightmove Campaign",
    category: "branded",
    role: "Director",
    note: "Directed an energetic Sunderland property campaign starring Charlotte Crosby with an all-North East production crew."
  },
  {
    year: "2024",
    title: "International Automotive Obs-Doc Series",
    client: "Balance Pictures",
    broadcaster: "Global Streamer / Broadcast",
    category: "sport",
    role: "Series Producer / Director",
    note: "Stepped up from Shooting PD (Series 1) to Series PD, driving narrative creatively and managing crews across complex shoots in Europe and Asia."
  },
  {
    year: "2024",
    title: "Touring Comedian Guerrilla Documentary",
    client: "Candle & Bell",
    broadcaster: "Documentary Development",
    category: "documentary",
    role: "Series Producer / Director",
    note: "Operated as a nimble one-man-band filmmaker across the UK and Europe, forging rare contributor trust to capture intimate observational access."
  },
  {
    year: "2024",
    title: "Afghanistan War Documentary",
    client: "Kailash Films & Passion Docs",
    broadcaster: "Broadcast Documentary",
    category: "documentary",
    role: "Shooting PD",
    note: "Collaborated with the Director and DOP to shoot sensitive contributor testimony with warmth, empathy, and visual precision."
  },
  {
    year: "2021 – 2024",
    title: "The Duchess",
    client: "MGM & Channel 4",
    broadcaster: "Channel 4 / MGM",
    category: "entertainment",
    role: "Series Producer / Director",
    note: "Nearly three years as Series Producer/Director steering multi-series narrative, talent direction, and delivery for MGM and Channel 4."
  },
  {
    year: "2021 – 2022",
    title: "We Are England: One Night in Newcastle & Educating Blyth",
    client: "BBC",
    broadcaster: "BBC One",
    category: "documentary",
    role: "Shooting PD",
    note: "Directed two half-hour observational documentaries for the BBC's flagship regional strand — spotlighting Newcastle's after-dark workforce and school life in Blyth, Northumberland."
  },
  {
    year: "2021",
    title: "Coast to Coast",
    client: "IMG Studios",
    broadcaster: "Premier League Productions",
    category: "sport",
    role: "Producer / Director",
    note: "Produced and directed flagship Premier League Productions programming distributed to global broadcast rights holders."
  },
  {
    year: "2019 – 2021",
    title: "Angels of the North (Series 1, 2 & 3)",
    client: "Twenty Six 03",
    broadcaster: "BBC Three",
    category: "entertainment",
    role: "Shooting AP → Shooting PD",
    note: "Progressed across three consecutive series of BBC Three's hit North East observational reality series."
  },
  {
    year: "2021",
    title: "The One Show",
    client: "BBC Studios",
    broadcaster: "BBC One",
    category: "documentary",
    role: "Shooting PD & DV Director",
    note: "Directed and self-shot magazine and factual VTs for BBC One's prime-time evening flagship."
  },
  {
    year: "2020",
    title: "Max Clifford: The Fall of a Tabloid King",
    client: "Story Films",
    broadcaster: "Broadcast Documentary",
    category: "documentary",
    role: "Shooting AP",
    note: "Contributed location shooting and editorial support on the high-profile investigative documentary."
  },
  {
    year: "2019 – 2020",
    title: "WRC Rally Andalucía, Monte Carlo & Rally Finland",
    client: "Red Bull Media House",
    broadcaster: "Red Bull TV",
    category: "sport",
    role: "Producer · Edit Producer · Preditor",
    note: "International motorsport production across Spain, Monaco, and Finland — producing, shooting, and edit-producing fast-turnaround rally coverage."
  },
  {
    year: "2020",
    title: "Here Come the Gypsies!",
    client: "Firecracker Films",
    broadcaster: "Channel 5",
    category: "entertainment",
    role: "Casting AP",
    note: "Contributor casting and sensitive relationship-building for Channel 5 factual entertainment."
  },
  {
    year: "2019",
    title: "Digging Up Britain's Past",
    client: "Viacom",
    broadcaster: "Channel 5",
    category: "documentary",
    role: "Shooting AP",
    note: "Location filming and historical factual storytelling for Viacom and Channel 5."
  },
  {
    year: "2019",
    title: "Metro: A Rail Life Story",
    client: "Wise Owl Films",
    broadcaster: "ITV1",
    category: "documentary",
    role: "DV Director",
    note: "One of four DV teams travelling the Tyne & Wear Metro system, shooting, recording sound, and crafting character stories for ITV1."
  },
  {
    year: "2019",
    title: "UEFA Euro 2020 Qualifiers",
    client: "UEFA",
    broadcaster: "UEFA International Broadcast",
    category: "sport",
    role: "Assistant Producer",
    note: "Oversaw live international qualifier broadcasts for editorial, technical, and graphical quality while cueing live commentary teams."
  },
  {
    year: "2019",
    title: "Rocketman — Live Satellite Premiere Broadcast",
    client: "Paramount Pictures",
    broadcaster: "Paramount Live",
    category: "entertainment",
    role: "Live Producer",
    note: "Directed a live satellite broadcast unit in Gateshead feeding directly into London's blue carpet premiere."
  },
  {
    year: "2018 – 2019",
    title: "Premier League World Broadcast Programming",
    client: "IMG Studios",
    broadcaster: "Sky / BT / Global Rights Holders",
    category: "sport",
    role: "Assistant Producer",
    note: "Researched matches and players, interviewed Premier League talent, and designed broadcast features across the 2018–19 season."
  },
  {
    year: "2017 – 2018",
    title: "All or Nothing: Manchester City",
    client: "Grupo Mediapro",
    broadcaster: "Amazon Prime Video",
    category: "sport",
    role: "Senior Assistant Producer",
    note: "Senior AP on Amazon's landmark sports documentary chronicling Manchester City's record-breaking season."
  },
  {
    year: "2017",
    title: "Children in Need & Taxi Tales",
    client: "BBC",
    broadcaster: "BBC One / BBC Two",
    category: "documentary",
    role: "Assistant Producer / Production Coordinator",
    note: "Supported BBC Children in Need in London and coordinated production on BBC Two's Middlesbrough documentary Taxi Tales."
  },
  {
    year: "2015 – 2017",
    title: "Made Television Programmes & Live BT Sport Rugby",
    client: "Made Television · Perform Group",
    broadcaster: "Regional Broadcast / BT Sport",
    category: "sport",
    role: "Producer / Floor Manager",
    note: "Supervised broadcast programmes end-to-end at Made TV and floor managed live Newcastle Falcons Premiership Rugby matches for BT Sport."
  },
  {
    year: "2013 – 2025",
    title: "Branded & Social Impact Campaigns",
    client: "Adidas · Tesco Bank · Utilita Energy · Mr. Gay World · The Children's Society · Crimestoppers",
    broadcaster: "Commercial & UK Parliament",
    category: "branded",
    role: "Director / Self-Shooting PD",
    note: "Branded and impact films for Adidas, Newcastle United, Aston Villa FC, and equal rights campaign So What? (screened in UK Parliament)."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const views = document.querySelectorAll(".view");
  const navTriggers = document.querySelectorAll("[data-view-target]");
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const archiveContainer = document.getElementById("credits-archive-list");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const creditCountEl = document.getElementById("credits-count");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const portraitInput = document.getElementById("portrait-upload-input");
  const portraitCard = document.getElementById("hero-portrait-card");
  const portraitImg = document.getElementById("hero-portrait-img");
  const portraitBtnLabel = document.getElementById("portrait-upload-label");

  /* 1. Theme Switcher */
  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("jonny-smith-theme") || "light";
  } catch (_) {}
  applyTheme(savedTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    try {
      localStorage.setItem("jonny-smith-theme", theme);
    } catch (_) {}
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  /* 2. View Navigation */
  function showView(viewId, updateHash = true) {
    const targetId = document.getElementById(`view-${viewId}`) ? viewId : "home";

    views.forEach((v) => v.classList.toggle("is-active", v.id === `view-${targetId}`));

    document.querySelectorAll(".nav-link[data-view-target]").forEach((btn) => {
      if (btn.getAttribute("data-view-target") === targetId) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (mobileNav && mobileNav.classList.contains("is-open")) {
      mobileNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }

    if (updateHash) {
      try {
        history.replaceState(null, "", `#${targetId}`);
      } catch (_) {}
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      const target = trigger.getAttribute("data-view-target");
      if (target) {
        e.preventDefault();
        showView(target);
      }
    });
  });

  const initialHash = window.location.hash.replace("#", "");
  if (initialHash) showView(initialHash, false);

  /* 3. Mobile Drawer */
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
    });
  }

  /* 4. Credits Archive Filter */
  function renderCredits(category = "all") {
    if (!archiveContainer) return;
    const filtered =
      category === "all"
        ? CREDITS
        : CREDITS.filter((item) => item.category === category);

    if (creditCountEl) {
      creditCountEl.textContent = `${filtered.length} credit${filtered.length === 1 ? "" : "s"}`;
    }

    archiveContainer.innerHTML = filtered
      .map(
        (c) => `
      <article class="archive-row">
        <div class="archive-year">${c.year}</div>
        <div>
          <div class="archive-title">${c.title}</div>
          <div class="credit-role" style="margin:4px 0 0;font-size:0.8rem;color:var(--ink-muted);">${c.role}</div>
        </div>
        <div>
          <div class="archive-client">${c.broadcaster}</div>
          <div style="font-size:0.8rem;color:var(--ink-muted);margin-top:2px;">${c.client}</div>
        </div>
        <div class="archive-note">${c.note}</div>
      </article>`
      )
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderCredits(btn.getAttribute("data-filter") || "all");
    });
  });

  renderCredits("all");

  /* 5. Contact Form wired to hello@bonny-lad.com */
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inquiry-name")?.value.trim() || "";
      const email = document.getElementById("inquiry-email")?.value.trim() || "";
      const type = document.getElementById("inquiry-type")?.value || "Project Enquiry";
      const message = document.getElementById("inquiry-message")?.value.trim() || "";

      const subject = encodeURIComponent(`[Website Enquiry] ${type} — ${name}`);
      const body = encodeURIComponent(
        `Hi Jonny,\n\nName: ${name}\nEmail: ${email}\nEnquiry Type: ${type}\n\n${message}`
      );
      const mailtoUrl = `mailto:hello@bonny-lad.com?subject=${subject}&body=${body}`;

      formStatus.innerHTML = `Ready to send to <strong>hello@bonny-lad.com</strong>. <a href="${mailtoUrl}" style="text-decoration:underline;font-weight:600;margin-left:6px;">Open in your email app →</a>`;
      formStatus.classList.add("is-visible");
    });
  }

  /* 6. Photo Lightbox (mouse + keyboard accessible) */
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Production photograph";
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    const triggerOpen = () => {
      const img = el.tagName === "IMG" ? el : el.querySelector("img");
      if (!img) return;
      const caption = el.getAttribute("data-caption") || img.alt || "";
      openLightbox(img.src, caption);
    };
    el.addEventListener("click", triggerOpen);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});
