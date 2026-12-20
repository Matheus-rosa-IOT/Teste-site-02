/**
 * HESED Painting of Georgia LLC — Public Prototype Interactions
 */
(function () {
  "use strict";

  function initMobileNav() {
    const toggleBtn = document.getElementById("nav-toggle");
    const navList = document.getElementById("primary-nav");
    if (!toggleBtn || !navList) return;

    function closeMenu() {
      navList.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    toggleBtn.addEventListener("click", function () {
      const willOpen = !navList.classList.contains("is-open");
      navList.classList.toggle("is-open", willOpen);
      toggleBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    navList.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navList.classList.contains("is-open")) {
        closeMenu();
        toggleBtn.focus();
      }
    });
  }

  function initBeforeAfterSliders() {
    document.querySelectorAll("[data-ba-compare]").forEach(function (container) {
      const range = container.querySelector(".ba-range");
      if (!range) return;

      function updateSplit(val) {
        const clamped = Math.max(5, Math.min(95, Number(val) || 50));
        container.style.setProperty("--split", clamped + "%");
      }

      updateSplit(range.value);
      range.addEventListener("input", function () {
        updateSplit(range.value);
      });
    });
  }

  function initGalleryFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const projectCards = document.querySelectorAll("#gallery-grid .project-card");
    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });

        projectCards.forEach(function (card) {
          const categories = (card.getAttribute("data-category") || "").split(/\s+/);
          const show = selected === "all" || categories.indexOf(selected) !== -1;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  function initVideoPreviewModal() {
    const modal = document.getElementById("video-modal");
    const closeBtn = document.getElementById("video-modal-close");
    const titleEl = document.getElementById("video-modal-title");
    const canvas = document.getElementById("reel-canvas");
    if (!modal || !closeBtn || !canvas) return;

    const ctx = canvas.getContext("2d");
    let animId = null;
    let frame = 0;
    let lastTrigger = null;

    function drawFrame() {
      if (!ctx) return;
      frame = (frame + 1) % 240;
      const progress = Math.min(1, Math.max(0, (frame % 180) / 150));

      ctx.fillStyle = "#181c23";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Before room background
      ctx.fillStyle = "#cfc5b2";
      ctx.fillRect(40, 35, 560, 290);

      // Animated freshly painted wipe
      const paintedWidth = 560 * progress;
      ctx.fillStyle = "#f4f1ea";
      ctx.fillRect(40, 35, paintedWidth, 290);

      // Accent wall wipe near end
      if (progress > 0.55) {
        const accentW = 190 * ((progress - 0.55) / 0.45);
        ctx.fillStyle = "#1d2430";
        ctx.fillRect(410, 35, accentW, 240);
      }

      // Baseboard & gold divider
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(40, 275, paintedWidth, 12);
      ctx.fillStyle = "#8b6b4a";
      ctx.fillRect(40, 287, 560, 38);

      ctx.fillStyle = "#d4af37";
      ctx.fillRect(40 + paintedWidth - 2, 35, 4, 290);

      // Simulated HUD bar
      ctx.fillStyle = "rgba(15, 17, 21, 0.8)";
      ctx.fillRect(40, 300, 560, 25);
      ctx.fillStyle = "#d4af37";
      ctx.fillRect(50, 310, 540 * (frame / 240), 5);

      ctx.fillStyle = "#ffffff";
      ctx.font = "600 13px sans-serif";
      ctx.fillText("HESED TIME-LAPSE PREVIEW", 52, 58);

      animId = window.requestAnimationFrame(drawFrame);
    }

    function openModal(triggerBtn) {
      lastTrigger = triggerBtn;
      const key = triggerBtn.getAttribute("data-video-title-key");
      if (titleEl && key && window.HesedI18n) {
        titleEl.textContent = window.HesedI18n.t(key);
      }
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      frame = 0;
      if (!animId) {
        animId = window.requestAnimationFrame(drawFrame);
      }
      closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
      }
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    document.querySelectorAll("[data-video-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal(btn);
      });
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  function showFeedback(el, type, message) {
    if (!el) return;
    el.className = "form-feedback is-visible form-feedback--" + type;
    el.textContent = message;
  }

  function initReviewForm() {
    const picker = document.getElementById("star-picker");
    const form = document.getElementById("review-form");
    const feedback = document.getElementById("review-feedback");
    if (!picker || !form || !feedback) return;

    let selectedStars = 5;
    const starBtns = picker.querySelectorAll(".star-btn[data-star]");

    function renderStars(count) {
      starBtns.forEach(function (btn) {
        const val = Number(btn.getAttribute("data-star"));
        btn.classList.toggle("is-active", val <= count);
      });
    }

    starBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedStars = Number(btn.getAttribute("data-star")) || 5;
        renderStars(selectedStars);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameVal = (document.getElementById("review-name").value || "").trim();
      const commentVal = (document.getElementById("review-comment").value || "").trim();

      if (!nameVal || !commentVal || selectedStars < 1) {
        showFeedback(feedback, "error", window.HesedI18n.t("reviews.feedbackErr"));
        return;
      }

      showFeedback(
        feedback,
        "info",
        window.HesedI18n.t("reviews.feedbackOk", { stars: selectedStars })
      );
      form.reset();
      selectedStars = 5;
      renderStars(selectedStars);
    });
  }

  function initEstimateForm() {
    const form = document.getElementById("estimate-form");
    const feedback = document.getElementById("estimate-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const nameVal = (document.getElementById("est-name").value || "").trim();
      const phoneVal = (document.getElementById("est-phone").value || "").trim();
      const emailVal = (document.getElementById("est-email").value || "").trim();

      if (!nameVal || (!phoneVal && !emailVal)) {
        showFeedback(feedback, "error", window.HesedI18n.t("contact.feedbackErr"));
        return;
      }

      showFeedback(feedback, "success", window.HesedI18n.t("contact.feedbackOk"));
      form.reset();
    });
  }

  function init() {
    initMobileNav();
    initBeforeAfterSliders();
    initGalleryFilters();
    initVideoPreviewModal();
    initReviewForm();
    initEstimateForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
