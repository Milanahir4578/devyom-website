const DEVYOM_CONFIG = {
  apkDownloadUrl: "https://github.com/Milanahir4578/Devyom-apk-/releases/download/v1.0.1/DVYOM-v1.0.1.apk",
  appVersion: "1.0.1"};

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");

        navLinks.forEach((item) => {
          item.classList.remove("active");
        });

        link.classList.add("active");
      });
    });
  }

  // Reveal elements
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal").forEach((element) => {
      element.classList.add("visible");
    });
  }

  // Image fallback
  document.querySelectorAll("img.has-fallback").forEach((img) => {
    const showFallback = () => {
      img.classList.add("is-missing");
    };

    img.addEventListener("error", showFallback);

    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });

  // Reading font size
  const slider = document.getElementById("fontSizeSlider");
  const sizeValue = document.getElementById("fontSizeValue");
  const previewText = document.getElementById("simPreviewText");

  if (slider && sizeValue && previewText) {
    slider.addEventListener("input", () => {
      previewText.style.fontSize = `${slider.value}px`;
      sizeValue.textContent = `${slider.value} પોઇન્ટ`;
    });
  }

  // Day and night preview
  const themeBtn = document.getElementById("simThemeToggle");
  const simScreen = document.getElementById("simScreen");
  const themeLabel = document.getElementById("themeModeLabel");

  if (themeBtn && simScreen && themeLabel) {
    themeBtn.addEventListener("click", () => {
      const isDay = simScreen.classList.toggle("day-mode");

      themeLabel.textContent = isDay
        ? "દિવસની થીમ ચાલુ છે"
        : "રાત્રિ રાજસી થીમ ચાલુ છે";
    });
  }

  // Jaap language tabs
  const langTabs = document.querySelectorAll(".lang-tab");
  const mantraDisplay = document.getElementById("mantraDisplay");

  if (mantraDisplay) {
    const sanskritText = mantraDisplay.querySelector(".mantra-sa");
    const gujaratiText = mantraDisplay.querySelector(".mantra-gu");

    langTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        langTabs.forEach((item) => {
          item.classList.remove("active");
        });

        tab.classList.add("active");

        const mode = tab.dataset.lang;

        if (sanskritText) {
          sanskritText.style.display =
            mode === "gu" ? "none" : "block";
        }

        if (gujaratiText) {
          gujaratiText.style.display =
            mode === "sa" ? "none" : "block";
        }
      });
    });
  }

  // Jaap counter
  const jaapCountEl = document.getElementById("jaapCount");
  const jaapTargetEl = document.getElementById("jaapTarget");
  const jaapMalaDoneEl = document.getElementById("jaapMalaDone");

  const jaapIncBtn = document.getElementById("jaapIncrementBtn");
  const jaapResetBtn = document.getElementById("jaapResetBtn");
  const malaTapArea = document.getElementById("malaTapArea");
  const malaRing = document.getElementById("malaProgressRing");

  const targetPills = document.querySelectorAll(".target-pill");

  let count = 0;
  let target = 108;
  let malas = 0;
  let pulseTimer = null;

  function updateJaapDisplay() {
    if (jaapCountEl) {
      jaapCountEl.textContent = String(count);
    }

    if (jaapTargetEl) {
      jaapTargetEl.textContent = String(target);
    }

    if (jaapMalaDoneEl) {
      jaapMalaDoneEl.textContent = String(malas);
    }
  }

  function incrementJaap() {
    count += 1;

    if (count >= target) {
      malas += 1;
      count = 0;
    }

    updateJaapDisplay();

    if (malaRing) {
      malaRing.classList.add("pulse");

      if (pulseTimer) {
        clearTimeout(pulseTimer);
      }

      pulseTimer = setTimeout(() => {
        malaRing.classList.remove("pulse");
      }, 140);
    }
  }

  if (jaapIncBtn) {
    jaapIncBtn.addEventListener("click", incrementJaap);
  }

  if (malaTapArea) {
    malaTapArea.addEventListener("click", incrementJaap);
  }

  if (jaapResetBtn) {
    jaapResetBtn.addEventListener("click", () => {
      count = 0;
      malas = 0;
      updateJaapDisplay();
    });
  }

  targetPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const newTarget = Number(pill.dataset.target);

      if (!Number.isFinite(newTarget) || newTarget < 1) {
        return;
      }

      targetPills.forEach((item) => {
        item.classList.remove("active");
      });

      pill.classList.add("active");

      target = newTarget;
      count = 0;

      updateJaapDisplay();
    });
  });

  updateJaapDisplay();

  // APK download
  const apkBtn = document.getElementById("apkDownloadBtn");
  const apkNote = document.getElementById("apkStatusNote");

  if (DEVYOM_CONFIG.apkDownloadUrl.trim() !== "") {
    if (apkBtn) {
      apkBtn.href = DEVYOM_CONFIG.apkDownloadUrl.trim();
      apkBtn.removeAttribute("download");
    }

    if (apkNote) {
      apkNote.textContent =
        `DEVYOM v${DEVYOM_CONFIG.appVersion} · સુરક્ષિત ઓફિશિયલ Android APK ડાઉનલોડ`;
    }
  } else if (apkBtn) {
    apkBtn.addEventListener("click", (event) => {
      event.preventDefault();

      if (apkNote) {
        apkNote.textContent =
          "APK ડાઉનલોડ લિંક ટૂંક સમયમાં અહીં ઉપલબ્ધ થશે.";
      }
    });
  }
});
