document.addEventListener("DOMContentLoaded", () => {
  initMobileDrawer();
  initHomeStageSwitcher();
  initSongsFilter();
  initStageGalleryLightbox();
  initContactInteractions();
});

/* =========================================
   MOBILE NAVIGATION DRAWER
   ========================================= */
function initMobileDrawer() {
  const menuToggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const closeBtn = document.getElementById("closeBtn");

  if (!menuToggle || !drawer || !overlay || !closeBtn) return;

  function setDrawerState(isOpen) {
    drawer.classList.toggle("active", isOpen);
    overlay.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";

    if (isOpen) {
      closeBtn.focus();
    } else {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener("click", () => setDrawerState(true));
  closeBtn.addEventListener("click", () => setDrawerState(false));
  overlay.addEventListener("click", () => setDrawerState(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("active")) {
      setDrawerState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && drawer.classList.contains("active")) {
      setDrawerState(false);
    }
  });
}

/* =========================================
   HOME: FEATURED RELEASE STAGE SWITCHER
   ========================================= */
function initHomeStageSwitcher() {
  const stageFrame = document.getElementById("featuredStageFrame");
  const stageTitle = document.getElementById("featuredStageTitle");
  const stageNote = document.getElementById("featuredStageNote");
  const stageLink = document.getElementById("featuredStageLink");
  const trackButtons = document.querySelectorAll("[data-video-src]");

  if (!stageFrame || !trackButtons.length) return;

  trackButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextSrc = button.dataset.videoSrc;
      const nextTitle = button.dataset.videoTitle;
      const nextNote = button.dataset.videoNote;
      const nextYoutubeUrl = button.dataset.videoUrl;

      trackButtons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");

      if (nextSrc && stageFrame.getAttribute("src") !== nextSrc) {
        stageFrame.setAttribute("src", nextSrc);
      }
      if (stageTitle && nextTitle) {
        stageTitle.textContent = nextTitle;
        stageFrame.setAttribute("title", nextTitle);
      }
      if (stageNote && nextNote) {
        stageNote.textContent = nextNote;
      }
      if (stageLink && nextYoutubeUrl) {
        stageLink.setAttribute("href", nextYoutubeUrl);
      }
    });
  });
}

/* =========================================
   SONGS: CATEGORY FILTER
   ========================================= */
function initSongsFilter() {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");

  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });
}

/* =========================================
   STAGE GALLERY LIGHTBOX
   ========================================= */
function initStageGalleryLightbox() {
  const triggers = document.querySelectorAll("[data-lightbox-src]");
  const dialog = document.getElementById("stageLightbox");
  const dialogImg = document.getElementById("lightboxImage");
  const dialogCaption = document.getElementById("lightboxCaption");
  const closeDialogBtn = document.getElementById("lightboxClose");

  if (!triggers.length || !dialog || !dialogImg || !closeDialogBtn) return;

  let lastTrigger = null;

  function openLightbox(trigger) {
    lastTrigger = trigger;
    dialogImg.src = trigger.dataset.lightboxSrc || "";
    dialogImg.alt = trigger.dataset.lightboxAlt || "Tushar Sharma live stage photograph";
    if (dialogCaption) {
      dialogCaption.textContent = trigger.dataset.lightboxCaption || "";
    }
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeLightbox() {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
    if (lastTrigger) {
      lastTrigger.focus();
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  closeDialogBtn.addEventListener("click", closeLightbox);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeLightbox();
    }
  });
  dialog.addEventListener("cancel", () => {
    if (lastTrigger) lastTrigger.focus();
  });
}

/* =========================================
   CONTACT: TOPIC CHIPS, EMAIL COPY & FORM UX
   ========================================= */
function initContactInteractions() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyStatus");
  const emailText = document.getElementById("directEmail")?.textContent?.trim();

  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(emailText);
        if (copyStatus) {
          copyStatus.textContent = "Email address copied";
          copyStatus.classList.add("is-visible");
          window.setTimeout(() => {
            copyStatus.classList.remove("is-visible");
          }, 2600);
        }
      } catch {
        if (copyStatus) {
          copyStatus.textContent = "Copy manually: " + emailText;
          copyStatus.classList.add("is-visible");
        }
      }
    });
  }

  const subjectInput = document.getElementById("subject");
  const topicChips = document.querySelectorAll("[data-inquiry-topic]");

  if (subjectInput && topicChips.length) {
    topicChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        topicChips.forEach((item) => item.classList.remove("is-selected"));
        chip.classList.add("is-selected");
        subjectInput.value = chip.dataset.inquiryTopic || "";
        subjectInput.focus();
      });
    });
  }

  const form = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (!form || !formFeedback) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = form.querySelector("#name")?.value.trim();
    const email = form.querySelector("#email")?.value.trim();
    const subject = form.querySelector("#subject")?.value.trim();
    const message = form.querySelector("#message")?.value.trim();
    const submitBtn = form.querySelector(".submit-btn");

    if (!name || !email || !subject || !message) {
      formFeedback.textContent =
        "Fill in your name, email, subject, and message before sending.";
      formFeedback.className = "form-feedback is-error";
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending message...";
    }

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        form.reset();
        topicChips.forEach((item) => item.classList.remove("is-selected"));
        formFeedback.textContent =
          "Message sent. Tushar will get back to you soon.";
        formFeedback.className = "form-feedback is-success";
      } else {
        formFeedback.textContent =
          "Delivery failed on the form service. Email tusharsharma812003@gmail.com directly.";
        formFeedback.className = "form-feedback is-error";
      }
    } catch {
      formFeedback.textContent =
        "Network error while sending. Email tusharsharma812003@gmail.com directly.";
      formFeedback.className = "form-feedback is-error";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message";
      }
    }
  });
}
