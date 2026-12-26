(() => {
  "use strict";

  const config = window.JACX_CONFIG || {};
  const doc = document.documentElement;
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const panel = document.querySelector("[data-nav-panel]");
  const desktopQuery = window.matchMedia("(min-width: 60.063rem)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Download links: real URL when configured, otherwise the download section. */
  const downloadUrl = typeof config.downloadUrl === "string" ? config.downloadUrl.trim() : "";
  document.querySelectorAll("[data-download]").forEach((link) => {
    if (downloadUrl) {
      link.href = downloadUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });

  /* Telegram links: config invitation URL wins; the markup href stays as fallback. */
  const telegramUrl = typeof config.telegramUrl === "string" ? config.telegramUrl.trim() : "";
  if (/^https?:\/\//i.test(telegramUrl)) {
    document.querySelectorAll("[data-telegram]").forEach((link) => {
      link.href = telegramUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  /* One reveal for sections below the hero. Visible without script or with reduced motion. */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  if (revealItems.length) {
    if ("IntersectionObserver" in window && !reducedMotion.matches) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-in"));
    }
  }

  /* Mobile menu */
  const behindMenu = Array.from(document.querySelectorAll("main, .site-footer"));
  const menuIsOpen = () => Boolean(toggle && toggle.getAttribute("aria-expanded") === "true");
  const setMenu = (open, returnFocus) => {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    panel.classList.toggle("is-open", open);
    panel.toggleAttribute("inert", !open);
    panel.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    behindMenu.forEach((region) => region.toggleAttribute("inert", open));
    if (open) {
      const first = panel.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    } else if (returnFocus) {
      toggle.focus({ preventScroll: true });
    }
  };

  if (toggle && panel) {
    toggle.addEventListener("click", () => setMenu(!menuIsOpen(), false));
    panel.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false, true);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuIsOpen()) setMenu(false, true);
    });
    desktopQuery.addEventListener("change", (event) => {
      if (event.matches && menuIsOpen()) setMenu(false, false);
    });
  }

  /* Scroll progress on the masthead */
  const updateProgress = () => {
    if (!header) return;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    header.style.setProperty("--scroll-progress", progress.toFixed(4));
  };
  let progressFrame = 0;
  const queueProgress = () => {
    if (progressFrame) return;
    progressFrame = window.requestAnimationFrame(() => {
      progressFrame = 0;
      updateProgress();
    });
  };
  window.addEventListener("scroll", queueProgress, { passive: true });
  window.addEventListener("resize", queueProgress);
  updateProgress();

  /* Active section in the navigation */
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const sections = Array.from(document.querySelectorAll("main > section[id]"));
  const setActive = (id) => {
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* Showcase plate from config, so editors change scripts/config.js only */
  const plate = config.showcasePlate && typeof config.showcasePlate === "object" ? config.showcasePlate : null;
  const slot = document.querySelector('[data-slot="showcase-primary"]');
  const slotImage = slot ? slot.querySelector(":scope > img") : null;
  const plateCaption = document.querySelector("[data-plate-caption]");
  const preview = document.querySelector("[data-preview]");
  const previewTitle = document.querySelector("[data-preview-title]");
  const previewImage = document.querySelector("[data-preview-image]");
  const previewCaption = document.querySelector("[data-preview-caption]");
  const sentence = (value) => {
    const text = String(value || "").trim();
    if (!text) return "";
    return /[.!?]$/.test(text) ? text : text + ".";
  };
  if (plate) {
    const alt = String(plate.alt || "").trim();
    const caption = sentence(plate.caption);
    const title = String(plate.title || "").trim();
    const image = String(plate.image || "").trim();
    const position = String(plate.position || "").trim();
    [slotImage, previewImage].forEach((img) => {
      if (!img) return;
      if (image && img.getAttribute("src") !== image) img.setAttribute("src", image);
      if (alt) img.alt = alt;
      if (plate.width) img.setAttribute("width", String(plate.width));
      if (plate.height) img.setAttribute("height", String(plate.height));
    });
    if (slot && alt) slot.dataset.alt = alt;
    if (slot && position) slot.style.setProperty("--plate-position", position);
    if (plateCaption && caption) plateCaption.textContent = caption;
    if (previewTitle && title) previewTitle.textContent = title;
    if (previewCaption && caption) previewCaption.textContent = caption;
  }

  /* Full-size preview dialog for the Showcase image */
  const previewOpeners = Array.from(document.querySelectorAll("[data-preview-open]"));
  const previewClose = document.querySelector("[data-preview-close]");
  const previewIsOpen = () => Boolean(preview && preview.hasAttribute("open"));
  if (preview && previewOpeners.length) {
    previewOpeners.forEach((opener) => {
      opener.addEventListener("click", () => {
        if (typeof preview.showModal === "function") {
          if (!previewIsOpen()) preview.showModal();
        } else {
          preview.setAttribute("open", "");
        }
      });
    });
    if (previewClose) {
      previewClose.addEventListener("click", () => {
        if (typeof preview.close === "function" && previewIsOpen()) preview.close();
        else preview.removeAttribute("open");
      });
    }
    preview.addEventListener("click", (event) => {
      if (event.target === preview) {
        if (typeof preview.close === "function") preview.close();
        else preview.removeAttribute("open");
      }
    });
  }

  /* Download notice when no official URL is configured yet */
  const finalDownload = document.querySelector("[data-download-final]");
  const downloadNote = document.querySelector("[data-download-note]");
  if (finalDownload && downloadNote && !downloadUrl) {
    finalDownload.addEventListener("click", (event) => {
      event.preventDefault();
      downloadNote.textContent = "The official download link has not been published yet.";
    });
  }

  /* Footer social links: only real URLs become links */
  const socialList = document.querySelector("[data-social-list]");
  if (socialList && Array.isArray(config.socialLinks)) {
    socialList.textContent = "";
    if (!config.socialLinks.length) {
      const group = socialList.closest(".footer__social");
      if (group) group.hidden = true;
    }
    config.socialLinks.forEach((entry) => {
      const label = String((entry && entry.label) || "").trim();
      const url = typeof (entry && entry.url) === "string" ? entry.url.trim() : "";
      if (!label) return;
      const item = document.createElement("li");
      if (/^(https?:\/\/|mailto:)/i.test(url)) {
        const link = document.createElement("a");
        link.href = url;
        link.textContent = label;
        if (/^https?:/i.test(url)) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        item.appendChild(link);
      } else {
        const pending = document.createElement("span");
        pending.className = "footer__pending";
        pending.textContent = label;
        item.appendChild(pending);
      }
      socialList.appendChild(item);
    });
  }

  /* FAQ accordion */
  const faqList = document.querySelector("[data-accordion]");
  if (faqList) {
    const items = Array.from(faqList.querySelectorAll("[data-faq-item]"));
    const triggers = items.map((item) => item.querySelector(".faq__trigger"));
    const hideDelay = reducedMotion.matches ? 0 : 420;

    const openItem = (item) => {
      const trigger = item.querySelector(".faq__trigger");
      const answer = item.querySelector(".faq__panel");
      if (!trigger || !answer) return;
      window.clearTimeout(answer._hideTimer);
      trigger.setAttribute("aria-expanded", "true");
      answer.hidden = false;
      item.classList.remove("is-open");
      void answer.offsetHeight;
      item.classList.add("is-open");
    };

    const closeItem = (item) => {
      const trigger = item.querySelector(".faq__trigger");
      const answer = item.querySelector(".faq__panel");
      if (!trigger || !answer) return;
      trigger.setAttribute("aria-expanded", "false");
      item.classList.remove("is-open");
      window.clearTimeout(answer._hideTimer);
      answer._hideTimer = window.setTimeout(() => {
        if (!item.classList.contains("is-open")) answer.hidden = true;
      }, hideDelay);
    };

    items.forEach((item, index) => {
      const trigger = triggers[index];
      const answer = item.querySelector(".faq__panel");
      if (!trigger || !answer) return;
      const isOpen = item.classList.contains("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      if (!isOpen) answer.hidden = true;
      trigger.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        items.forEach((other) => {
          if (other !== item && other.classList.contains("is-open")) closeItem(other);
        });
        if (willOpen) openItem(item);
        else closeItem(item);
      });
      trigger.addEventListener("keydown", (event) => {
        let target = null;
        if (event.key === "ArrowDown") target = triggers[(index + 1) % triggers.length];
        else if (event.key === "ArrowUp") target = triggers[(index - 1 + triggers.length) % triggers.length];
        else if (event.key === "Home") target = triggers[0];
        else if (event.key === "End") target = triggers[triggers.length - 1];
        if (!target) return;
        event.preventDefault();
        target.focus();
      });
    });
  }
})();
