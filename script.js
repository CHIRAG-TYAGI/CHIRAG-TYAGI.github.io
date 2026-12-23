(() => {
  // Sticky pill elevation & active nav highlight
  const navPill = document.getElementById("navPill");
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const navItems = document.querySelectorAll("[data-nav]");
  const sections = ["work", "principles", "experience", "skills", "connect"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    if (navPill) {
      navPill.classList.toggle("scrolled", window.scrollY > 24);
    }
    let current = "";
    const offset = window.scrollY + 140;
    sections.forEach((sec) => {
      if (offset >= sec.offsetTop) current = sec.id;
    });
    navItems.forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === current);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Smooth scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // Filter case studies
  const filterBtns = document.querySelectorAll(".pill-btn[data-filter]");
  const caseRows = document.querySelectorAll(".case-row");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      caseRows.forEach((row) => {
        const show = filter === "all" || row.dataset.category === filter;
        row.classList.toggle("hidden", !show);
      });
    });
  });

  // Architecture blueprint tabs
  const archTabs = document.querySelectorAll(".arch-tab");
  const archPanels = document.querySelectorAll(".arch-panel");
  const activateArch = (key) => {
    archTabs.forEach((t) => {
      const active = t.dataset.arch === key;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    archPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `arch-${key}`);
    });
  };
  archTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateArch(tab.dataset.arch));
  });

  document.querySelectorAll("[data-open-arch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateArch(btn.dataset.openArch);
      document.getElementById("blueprintBox")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  // Live Noida IST clock in footer
  const clockEl = document.getElementById("istClock");
  const updateClock = () => {
    if (!clockEl) return;
    try {
      const ist = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `Local time in Noida — ${ist} IST`;
    } catch {
      clockEl.textContent = "Noida, India — IST";
    }
  };
  updateClock();
  setInterval(updateClock, 1000);
})();
