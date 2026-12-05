(() => {
  // Mobile menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Lightbox preview modal for project cards on category pages
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCat = document.getElementById("lb-cat");
  const lbYear = document.getElementById("lb-year");
  const lbTitle = document.getElementById("lb-title");
  const lbRole = document.getElementById("lb-role");
  const lbSummary = document.getElementById("lb-summary");
  const lbLink = document.getElementById("lb-link");

  function openLightbox(card) {
    if (!lightbox || !card) return;
    lbImg.src = card.dataset.image || "";
    lbImg.alt = card.dataset.title || "Project preview";
    lbCat.textContent = card.dataset.category || "";
    lbYear.textContent = card.dataset.year || "";
    lbTitle.textContent = card.dataset.title || "";
    lbRole.textContent = card.dataset.role || "";
    lbSummary.textContent = card.dataset.summary || "";
    lbLink.href = card.dataset.url || "#";
    lbLink.textContent = `${card.dataset.cta || "Watch on Instagram"} ↗`;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".project-card").forEach((card) => {
    const qv = card.querySelector(".quick-view-btn");
    const media = card.querySelector(".card-media");
    if (qv) {
      qv.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(card);
      });
    }
    if (media) {
      media.addEventListener("click", () => openLightbox(card));
    }
  });

  if (lightbox) {
    lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }
})();
