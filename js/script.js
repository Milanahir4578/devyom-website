const DEVYOM_CONFIG = {
  apkDownloadUrl: "", // અહીં તમારી વાસ્તવિક APK ડાઉનલોડ લિંક ઉમેરો
  appVersion: "APK રિલીઝ મુજબ"
};

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.forEach((l) => l.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.forEach((x) => x.classList.remove("active"));
      l.classList.add("active");
    }));
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  document.querySelectorAll("img.has-fallback").forEach((img) => {
    const hide = () => img.classList.add("is-missing");
    img.addEventListener("error", hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });

  const slider = document.getElementById("fontSizeSlider");
  const sizeVal = document.getElementById("fontSizeValue");
  const previewText = document.getElementById("simPreviewText");
  const themeBtn = document.getElementById("simThemeToggle");
  const simScreen = document.getElementById("simScreen");
  const themeLabel = document.getElementById("themeModeLabel");
  if (slider && previewText && sizeVal) {
    slider.addEventListener("input", () => {
      previewText.style.fontSize = `${slider.value}px`;
      sizeVal.textContent = `${slider.value} પોઇન્ટ`;
    });
  }
  if (themeBtn && simScreen && themeLabel) {
    themeBtn.addEventListener("click", () => {
      const isDay = simScreen.classList.toggle("day-mode");
      themeLabel.textContent = isDay ? "દિવસ પત્ર થીમ ચાલુ છે" : "રાત્રિ રાજસી થીમ ચાલુ છે";
    });
  }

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
  let count = 0, target = 108, malas = 0;

  langTabs.forEach((tab) => tab.addEventListener("click", () => {
    langTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const mode = tab.dataset.lang;
    mantraDisplay.querySelector(".mantra-sa").style.display = mode === "gu" ? "none" : "block";
    mantraDisplay.querySelector(".mantra-gu").style.display = mode === "sa" ? "none" : "block";
  }));

  function incrementJaap() {
    count += 1;
    if (count >= target) { malas += 1; count = 0; }
    jaapCountEl.textContent = count;
    jaapMalaDoneEl.textContent = malas;
    malaRing.classList.add("pulse");
    setTimeout(() => malaRing.classList.remove("pulse"), 120);
  }
  if (jaapIncBtn) jaapIncBtn.addEventListener("click", incrementJaap);
  if (malaTapArea) malaTapArea.addEventListener("click", incrementJaap);
  if (jaapResetBtn) jaapResetBtn.addEventListener("click", () => { count = 0; malas = 0; jaapCountEl.textContent = "0"; jaapMalaDoneEl.textContent = "0"; });
  targetPills.forEach((pill) => pill.addEventListener("click", () => {
    targetPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    target = Number(pill.dataset.target);
    jaapTargetEl.textContent = target;
    count = 0; jaapCountEl.textContent = "0";
  }));

  const cards = Array.from(document.querySelectorAll(".screenshot-card"));
  cards.forEach((card) => {
    const frame = card.querySelector(".screenshot-frame");
    const img = card.querySelector(".screenshot-img");
    const mark = () => frame.classList.add("placeholder-active");
    img.addEventListener("error", mark);
    if (img.complete && img.naturalWidth === 0) mark();
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  let idx = 0;

  function renderLightbox(i) {
    idx = (i + cards.length) % cards.length;
    const card = cards[idx];
    const frame = card.querySelector(".screenshot-frame");
    const img = card.querySelector(".screenshot-img");
    lightboxMedia.innerHTML = frame.classList.contains("placeholder-active")
      ? `<div class="royal-card" style="padding:36px 24px"><p style="color:#f9e39c;font-weight:600">આ સ્ક્રીનશૉટ હજુ અપલોડ થયો નથી</p><small style="color:#b6c2dd">${img.getAttribute("src")}</small></div>`
      : `<img src="${img.src}" alt="${img.alt}">`;
    lightboxCaption.textContent = card.querySelector("figcaption").innerText;
  }

  cards.forEach((c, i) => c.addEventListener("click", () => { renderLightbox(i); lightbox.classList.add("open"); document.body.style.overflow = "hidden"; }));
  const closeLb = () => { lightbox.classList.remove("open"); document.body.style.overflow = ""; };
  if (closeBtn) closeBtn.addEventListener("click", closeLb);
  if (prevBtn) prevBtn.addEventListener("click", () => renderLightbox(idx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderLightbox(idx + 1));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") renderLightbox(idx - 1);
      if (e.key === "ArrowRight") renderLightbox(idx + 1);
    });
  }

  const apkBtn = document.getElementById("apkDownloadBtn");
  const apkNote = document.getElementById("apkStatusNote");
  const verEl = document.getElementById("appVersionText");
  if (verEl) verEl.textContent = DEVYOM_CONFIG.appVersion;
  if (apkBtn) {
    if (DEVYOM_CONFIG.apkDownloadUrl.trim() !== "") {
      apkBtn.href = DEVYOM_CONFIG.apkDownloadUrl.trim();
      apkBtn.setAttribute("download", "DEVYOM.apk");
      if (apkNote) apkNote.textContent = "સુરક્ષિત ઓફિશિયલ Android APK ફાઇલ";
    } else {
      apkBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (apkNote) apkNote.textContent = "APK ડાઉનલોડ લિંક ટૂંક સમયમાં અહીં ઉપલબ્ધ થશે. (js/script.js માં લિંક ઉમેરો)";
      });
    }
  }
});
