document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const hero = document.getElementById("home");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navLinks = Array.from(document.querySelectorAll(".pill-nav .nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  // Switch floating pill navbar between hero glass and cream frosted pill
  function updateHeaderState() {
    if (!header || !hero) return;
    const heroBottom = hero.getBoundingClientRect().bottom;
    header.classList.toggle("is-scrolled", heroBottom <= 96);
  }

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // Mobile navigation drawer
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      menuToggle.setAttribute("aria-expanded", String(isHidden));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav highlight based on section in viewport
  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  // Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Profile 3D flip card interaction
  const profileFlipCard = document.getElementById("profileFlipCard");
  if (profileFlipCard) {
    const toggleFlip = () => {
      const flipped = profileFlipCard.classList.toggle("is-flipped");
      profileFlipCard.setAttribute("aria-pressed", String(flipped));
    };

    profileFlipCard.addEventListener("click", toggleFlip);
    profileFlipCard.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleFlip();
      }
    });
  }

  // Copy email button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "zulkarnain.dev@example.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email ${email} berhasil disalin.`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  // Project detail buttons
  document.querySelectorAll(".project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.project || "Proyek";
      showToast(`Preview detail "${name}" — silakan ganti dengan link demo/repo milikmu!`);
    });
  });

  // Contact form submit feedback (static site demo)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("senderName");
      const sender = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Teman";
      showToast(`Terima kasih, ${sender}! Pesanmu tercatat (mode demo statis).`);
      contactForm.reset();
    });
  }
});
