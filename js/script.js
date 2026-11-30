
const DEVYOM_CONFIG = {
  apkDownloadUrl: "",
  appVersion: "APK રિલીઝ મુજબ"
};

document.addEventListener("DOMContentLoaded", () => {
  // Current year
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

        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
      });
    });
  }

  // Scroll reveal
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
    const hideImage = () => img.classList.add("is-missing");

    img.addEventListener("error", hideImage);

    if (img.complete && img.naturalWidth === 0) {
      hideImage();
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

  // Day and night theme preview
  const themeBtn = document.getElementById("simThemeToggle");
  const simScreen = document.getElementById("simScreen");
  const themeLabel = document.getElementById("themeModeLabel");

  if (themeBtn && simScreen && themeLabel) {
    themeBtn.addEventListener("click", () => {
      const isDay = simScreen.classList.toggle("day-mode");

      themeLabel.textContent = isDay
        ? "દિવસ પત્ર થીમ ચાલુ છે"
        : "રાત્રિ રાજસી થીમ ચાલુ છે";
    });
  }

  // Jaap elements
  const langTabs = document.querySelectorAll(".lang-tab");
  const mantraDisplay = document.getElementById("mantraDisplay");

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

  // Mantra language selection
  langTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      langTabs.forEach((item) => item.classList.remove("active"));
      tab.classList.add("active");

      if (!mantraDisplay) return;

      const mode = tab.dataset.lang;
      const sanskrit = mantraDisplay.querySelector(".mantra-sa");
      const gujarati = mantraDisplay.querySelector(".mantra-gu");

      if (sanskrit) {
        sanskrit.style.display = mode === "gu" ? "none" : "block";
      }

      if (gujarati) {
        gujarati.style.display = mode === "sa" ? "none" : "block";
      }
    });
  });

  // Update Jaap display
  function updateJaapDisplay() {
    if (jaapCountEl) {
      jaapCountEl.textContent = count;
    }

    if (jaapTargetEl) {
      jaapTargetEl.textContent = target;
    }

    if (jaapMalaDoneEl) {
      jaapMalaDoneEl.textContent = malas;
    }
  }

  // Count one Jaap
  function incrementJaap() {
    count += 1;

    if (count >= target) {
      malas += 1;
      count = 0;
    }

    updateJaapDisplay();

    if (malaRing) {
      malaRing.classList.add("pulse");

      setTimeout(() => {
        malaRing.classList.remove("pulse");
      }, 120);
    }
  }

  if (jaapIncBtn) {
    jaapIncBtn.addEventListener("click", incrementJaap);
  }

  if (malaTapArea) {
    malaTapArea.addEventListener("click", incrementJaap);
  }

  // Reset Jaap
  if (jaapResetBtn) {
    jaapResetBtn.addEventListener("click", () => {
      count = 0;
      malas = 0;
      updateJaapDisplay();
    });
  }

  // Select Jaap target
  targetPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      targetPills.forEach((item) => item.classList.remove("active"));
      pill.classList.add("active");

      const selectedTarget = Number(pill.dataset.target);

      if (!Number.isFinite(selectedTarget) || selectedTarget <= 0) {
        return;
      }

      target = selectedTarget;
      count = 0;
      updateJaapDisplay();
    });
  });

  // APK download
  const apkBtn = document.getElementById("apkDownloadBtn");
  const apkNote = document.getElementById("apkStatusNote");
  const versionElement = document.getElementById("appVersionText");

  if (versionElement) {
    versionElement.textContent = DEVYOM_CONFIG.appVersion;
  }

  if (apkBtn) {
    const downloadUrl = DEVYOM_CONFIG.apkDownloadUrl.trim();

    if (downloadUrl !== "") {
      apkBtn.href = downloadUrl;
      apkBtn.setAttribute("download", "DEVYOM.apk");

      if (apkNote) {
        apkNote.textContent = "સુરક્ષિત ઓફિશિયલ Android APK ફાઇલ";
      }
    } else {
      apkBtn.addEventListener("click", (event) => {
        event.preventDefault();

        if (apkNote) {
          apkNote.textContent =
            "APK ડાઉનલોડ લિંક ટૂંક સમયમાં અહીં ઉપલબ્ધ થશે.";
        }
      });
    }
  }
});
