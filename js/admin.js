/**
 * HESED Painting of Georgia LLC — Admin Visual Prototype Interactions
 * In-memory media previews only (no backend persistence in Phase 1).
 */
(function () {
  "use strict";

  const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
  const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm"];
  const objectUrls = { before: null, after: null, video: null };

  function initAdminTabs() {
    const tabBtns = document.querySelectorAll("[data-admin-tab]");
    const panels = document.querySelectorAll("[data-admin-panel]");
    if (!tabBtns.length || !panels.length) return;

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-admin-tab");

        tabBtns.forEach(function (other) {
          other.setAttribute("aria-selected", other === btn ? "true" : "false");
        });

        panels.forEach(function (panel) {
          panel.classList.toggle("is-active", panel.getAttribute("data-admin-panel") === target);
        });
      });
    });
  }

  function revokePreviewUrl(slot) {
    if (objectUrls[slot]) {
      URL.revokeObjectURL(objectUrls[slot]);
      objectUrls[slot] = null;
    }
  }

  function showUploadFeedback(type, message) {
    const el = document.getElementById("admin-upload-feedback");
    if (!el) return;
    el.className = "form-feedback is-visible form-feedback--" + type;
    el.textContent = message;
  }

  function clearFeedback() {
    const el = document.getElementById("admin-upload-feedback");
    if (!el) return;
    el.className = "form-feedback";
    el.textContent = "";
  }

  function handleFileSelection(slot, file) {
    if (!file) return;

    const isVideo = slot === "video";
    const allowed = isVideo ? ALLOWED_VIDEO_TYPES : ALLOWED_IMAGE_TYPES;
    if (allowed.indexOf(file.type) === -1) {
      showUploadFeedback("error", window.HesedI18n.t("admin.uploadErrType"));
      return;
    }

    clearFeedback();
    revokePreviewUrl(slot);
    const url = URL.createObjectURL(file);
    objectUrls[slot] = url;

    if (slot === "before") {
      document.getElementById("img-before").src = url;
      document.getElementById("preview-before").classList.add("has-media");
    } else if (slot === "after") {
      document.getElementById("img-after").src = url;
      document.getElementById("preview-after").classList.add("has-media");
    } else if (slot === "video") {
      const vid = document.getElementById("vid-preview");
      vid.src = url;
      document.getElementById("preview-video").classList.add("has-media");
    }
  }

  function clearAllPreviews() {
    ["before", "after", "video"].forEach(function (slot) {
      revokePreviewUrl(slot);
    });
    const imgBefore = document.getElementById("img-before");
    const imgAfter = document.getElementById("img-after");
    const vid = document.getElementById("vid-preview");
    if (imgBefore) imgBefore.removeAttribute("src");
    if (imgAfter) imgAfter.removeAttribute("src");
    if (vid) vid.removeAttribute("src");

    ["preview-before", "preview-after", "preview-video"].forEach(function (id) {
      const box = document.getElementById(id);
      if (box) box.classList.remove("has-media");
    });

    ["input-before", "input-after", "input-video"].forEach(function (id) {
      const input = document.getElementById(id);
      if (input) input.value = "";
    });
  }

  function initUploadStudio() {
    const mediaTypeSelect = document.getElementById("media-type");
    const photoZones = document.getElementById("photo-upload-zones");
    const videoZone = document.getElementById("video-upload-zone");
    const uploadForm = document.getElementById("admin-upload-form");
    const clearBtn = document.getElementById("btn-clear-upload");

    if (mediaTypeSelect && photoZones && videoZone) {
      mediaTypeSelect.addEventListener("change", function () {
        const isVideo = mediaTypeSelect.value === "video";
        photoZones.hidden = isVideo;
        videoZone.hidden = !isVideo;
        clearFeedback();
      });
    }

    document.querySelectorAll("[data-pick-file]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const input = document.getElementById(btn.getAttribute("data-pick-file"));
        if (input) input.click();
      });
    });

    const inputMap = [
      { id: "input-before", slot: "before" },
      { id: "input-after", slot: "after" },
      { id: "input-video", slot: "video" }
    ];

    inputMap.forEach(function (item) {
      const input = document.getElementById(item.id);
      if (!input) return;
      input.addEventListener("change", function () {
        if (input.files && input.files[0]) {
          handleFileSelection(item.slot, input.files[0]);
        }
      });
    });

    document.querySelectorAll("[data-dropzone]").forEach(function (zone) {
      const slot = zone.getAttribute("data-dropzone");
      zone.addEventListener("dragover", function (event) {
        event.preventDefault();
        zone.classList.add("is-dragover");
      });
      zone.addEventListener("dragleave", function () {
        zone.classList.remove("is-dragover");
      });
      zone.addEventListener("drop", function (event) {
        event.preventDefault();
        zone.classList.remove("is-dragover");
        if (event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]) {
          handleFileSelection(slot, event.dataTransfer.files[0]);
        }
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        clearAllPreviews();
        clearFeedback();
      });
    }

    if (uploadForm) {
      uploadForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const title = (document.getElementById("proj-title").value || "").trim();
        const hasAnyMedia = Boolean(objectUrls.before || objectUrls.after || objectUrls.video);

        if (!title || !hasAnyMedia) {
          showUploadFeedback("error", window.HesedI18n.t("admin.uploadErrTitle"));
          return;
        }

        showUploadFeedback("success", window.HesedI18n.t("admin.uploadOk", { title: title }));
      });
    }

    window.addEventListener("beforeunload", function () {
      ["before", "after", "video"].forEach(revokePreviewUrl);
    });
  }

  function initMockModeration() {
    document.querySelectorAll("[data-demo-row-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const row = btn.closest("tr");
        const pill = row ? row.querySelector(".status-pill") : null;
        if (!pill) return;
        const isPublished = pill.classList.contains("status-pill--published");
        pill.className = isPublished
          ? "status-pill status-pill--hidden"
          : "status-pill status-pill--published";
        pill.setAttribute("data-i18n", isPublished ? "admin.statusHid" : "admin.statusPub");
        pill.textContent = window.HesedI18n.t(isPublished ? "admin.statusHid" : "admin.statusPub");
      });
    });

    document.querySelectorAll("[data-mod-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const card = btn.closest("[data-mod-card]");
        const statusEl = card ? card.querySelector("[data-mod-status]") : null;
        if (!statusEl) return;
        const action = btn.getAttribute("data-mod-action");
        if (action === "published") {
          statusEl.className = "status-pill status-pill--published";
          statusEl.setAttribute("data-i18n", "admin.statusPub");
          statusEl.textContent = window.HesedI18n.t("admin.statusPub");
        } else {
          statusEl.className = "status-pill status-pill--hidden";
          statusEl.setAttribute("data-i18n", "admin.statusHid");
          statusEl.textContent = window.HesedI18n.t("admin.statusHid");
        }
      });
    });
  }

  function init() {
    initAdminTabs();
    initUploadStudio();
    initMockModeration();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
