/* ==========================================================
   RAVENFLOW AI — PREMIUM AGENCY LANDING PAGE
   script.js
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     ELEMENT REFERENCES
  ========================= */
  const header = document.getElementById("header");
  const scrollProgress = document.getElementById("scrollProgress");
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const revealElements = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll(".counter");

  /* =========================
     HEADER SCROLL EFFECT
  ========================= */
  function handleHeader() {
    if (!header) return;

    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  /* =========================
     SCROLL PROGRESS BAR
  ========================= */
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }
  }

  /* =========================
     MOBILE NAVIGATION
  ========================= */
  function toggleMobileMenu() {
    if (!navMenu || !mobileToggle) return;

    navMenu.classList.toggle("open");
    mobileToggle.classList.toggle("active");
    document.body.classList.toggle("menu-open");
  }

  function closeMobileMenu() {
    if (!navMenu || !mobileToggle) return;

    navMenu.classList.remove("open");
    mobileToggle.classList.remove("active");
    document.body.classList.remove("menu-open");
  }

  if (mobileToggle) {
    mobileToggle.addEventListener("click", toggleMobileMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* =========================
     ACTIVE NAVIGATION LINK
  ========================= */
  const sections = document.querySelectorAll("section[id]");

  function updateActiveNav() {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");

      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  /* =========================
     SCROLL REVEAL ANIMATIONS
  ========================= */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -60px 0px",
  });

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

  /* =========================
     CARD ANIMATIONS
  ========================= */
  const cards = document.querySelectorAll(
    ".service-card, .project-card, .timeline-card, .workflow-step, .analytics-stat, .testimonial-card, .feature-card"
  );

  const cardObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0px)";
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.2,
  });

  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition =
      "opacity 0.8s ease, transform 0.8s ease, box-shadow 0.35s ease";
    cardObserver.observe(card);
  });

  /* =========================
     COUNTERS
  ========================= */
  function animateCounter(counter) {
    const target = Number(counter.dataset.target) || 0;
    const duration = 2000;
    const startTime = performance.now();

    function update(time) {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(target * eased);

      counter.textContent =
        target === 24 ? `${value}/7` : `${value}%`;

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.6,
  });

  counters.forEach((counter) => {
    counterObserver.observe(counter);
  });

  /* =========================
     FAQ
  ========================= */
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    if (!question) return;

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      faqItems.forEach((f) => f.classList.remove("active"));

      if (!isOpen) item.classList.add("active");
    });
  });

  /* =========================
     CHART
  ========================= */
  const analyticsCanvas = document.getElementById("analyticsChart");

  if (analyticsCanvas && typeof Chart !== "undefined") {
    const ctx = analyticsCanvas.getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, "rgba(124, 58, 237, 1)");
    gradient.addColorStop(1, "rgba(6, 182, 212, 0.08)");

    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["2019","2020","2021","2022","2023","2024","2025","2027","2030"],
        datasets: [{
          label: "Global AI Adoption",
          data: [5,8,15,28,42,58,72,88,97],
          borderColor: "#7c3aed",
          backgroundColor: gradient,
          fill: true,
          tension: 0.4
        }]
      }
    });
  }

  /* =========================
     PARALLAX
  ========================= */
  const heroVisual = document.querySelector(".hero-visual");

  function handleParallax() {
    if (!heroVisual) return;
    heroVisual.style.transform =
      `translateY(${window.scrollY * 0.12}px)`;
  }

  /* =========================
     SMOOTH SCROLL
  ========================= */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;

      e.preventDefault();

      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth",
      });
    });
  });

  /* =========================
     SCROLL
  ========================= */
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleHeader();
        updateScrollProgress();
        updateActiveNav();
        handleParallax();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateActiveNav);

  handleHeader();
  updateScrollProgress();
  updateActiveNav();
});

/* =========================
   PRELOADER
========================= */
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => preloader.classList.add("hidden"), 2200);
  }
});

/* =========================
   CASE STUDIES
========================= */
async function loadCaseStudies() {
  const caseGrid = document.getElementById("caseGrid");

  console.log("caseGrid mila ya nahi:", caseGrid);

  if (!caseGrid) return;

  try {
    const res = await fetch("/.netlify/functions/case-studies");
    const data = await res.json();

    console.log("API RESPONSE:", data);

    if (!data?.records?.length) {
      console.log("No case studies found");
      return;
    }

    // clear grid
    caseGrid.innerHTML = "";

    // render cards (SAFE + FORCE VISIBLE)
    data.records.forEach((r) => {
      const f = r.fields;

      const card = document.createElement("div");
      card.className = "case-card glass";

      card.innerHTML = `
        <img src="${f['Image URL'] || ''}" alt="${f.Title || ''}">
        <div class="case-content">
          <h3>${f.Title || ''}</h3>
          <p>${f.Description || ''}</p>
        </div>
      `;

      caseGrid.appendChild(card);
    });

  } catch (err) {
    console.error("Case Studies Error:", err);
  }
}

/* RUN */
window.addEventListener("load", loadCaseStudies);