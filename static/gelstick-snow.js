/* GelStick snowfall, adapted from the supplied user code.
   No inline JavaScript: respect the site's existing Content-Security-Policy. */
(function () {
  function initGelstickSnow() {
    const container = document.getElementById("gelstickSnow");
    if (!container || container.dataset.initialized === "1") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    container.dataset.initialized = "1";

    /* Количество частиц и распределение по слоям */
    const isMobile = window.innerWidth <= 768;
    const reading = container.classList.contains("gsReadingSnow");
    const snowCount = reading ? (isMobile ? 8 : 16) : (isMobile ? 36 : 80);
    const backCount = Math.round(snowCount * 0.30);
    const middleCount = Math.round(snowCount * 0.55);

    const colors = [
      "#587a90", "#6f90a3", "#7899aa", "#4f7188", "#87a3b2"
    ];

    /* Шесть форм хрустальных снежинок */
    const snowflakeForms = [
      "M0 0 V-16 M-4 -11 L0 -7 L4 -11",
      "M0 0 V-17 M-5 -13 L0 -8 L5 -13 M-3 -7 L0 -4 L3 -7",
      "M0 0 V-5 M0 -5 L-4 -11 L0 -17 L4 -11 Z",
      "M0 0 V-17 M-6 -13 L0 -7 L6 -13 M-6 -13 V-17 M6 -13 V-17",
      "M0 0 V-17 M-3 -14 L0 -11 L3 -14 M-5 -9 L0 -4 L5 -9",
      "M0 0 V-12 M0 -12 L-3 -15 L0 -18 L3 -15 Z M-5 -10 L0 -5 L5 -10"
    ];

    function createSnowflakeSVG(formIndex) {
      const form = snowflakeForms[formIndex];
      return `
        <svg viewBox="-20 -20 40 40"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true" focusable="false">
          <g fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round">
            ${Array.from({ length: 6 }, (_, i) => `
              <g transform="rotate(${i * 60})"><path d="${form}"/></g>
            `).join("")}
            ${formIndex === 2 || formIndex === 5
              ? `<path d="M0 -4 L3.46 -2 L3.46 2 L0 4 L-3.46 2 L-3.46 -2 Z"/>`
              : `<circle cx="0" cy="0" r="0.9" fill="currentColor" stroke="none"/>`}
          </g>
        </svg>`;
    }

    function random(min, max) {
      return min + Math.random() * (max - min);
    }

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < snowCount; i++) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      let size, opacity, duration, sway;

      if (i < backCount) {
        flake.classList.add("snowflakeBack");
        size = random(4, 8);
        opacity = random(0.45, 0.65);
        duration = random(25, 35);
        sway = random(5, 20);
      } else if (i < backCount + middleCount) {
        flake.classList.add("snowflakeMiddle");
        size = random(16, 26);
        opacity = random(0.65, 0.90);
        duration = random(18, 28);
        sway = random(12, 30);
        flake.innerHTML = createSnowflakeSVG(i % snowflakeForms.length);
      } else {
        flake.classList.add("snowflakeFront");
        size = random(26, 32);
        opacity = random(0.55, 0.80);
        duration = random(15, 22);
        sway = random(18, 40);
        flake.innerHTML = createSnowflakeSVG(i % snowflakeForms.length);
      }

      if (reading) { size *= 0.65; opacity *= 0.35; }
      if (isMobile) {
        size *= 0.85;
        sway *= 0.65;
      }

      flake.style.left = random(1, 98) + "%";
      flake.style.setProperty("--snow-size", size.toFixed(1) + "px");
      flake.style.setProperty("--snow-color", colors[Math.floor(Math.random() * colors.length)]);
      flake.style.setProperty("--snow-opacity", opacity.toFixed(2));
      flake.style.setProperty("--snow-duration", duration.toFixed(2) + "s");
      flake.style.setProperty("--snow-delay", (-Math.random() * duration).toFixed(2) + "s");

      const direction = Math.random() > 0.5 ? 1 : -1;
      flake.style.setProperty("--snow-sway", (sway * direction) + "px");
      flake.style.setProperty("--snow-sway-reverse", (-sway * direction * 0.7) + "px");
      flake.style.setProperty("--snow-drift", random(-40, 40) + "px");

      const rotation = direction * random(60, 240);
      flake.style.setProperty("--snow-rotate", rotation + "deg");
      flake.style.setProperty("--snow-rotate-quarter", rotation * 0.25 + "deg");
      flake.style.setProperty("--snow-rotate-half", rotation * 0.5 + "deg");
      flake.style.setProperty("--snow-rotate-three", rotation * 0.75 + "deg");
      fragment.appendChild(flake);
    }
    container.appendChild(fragment);

    function updateSnowVisibility() {
      container.classList.toggle("snowPaused", document.hidden);
    }
    document.addEventListener("visibilitychange", updateSnowVisibility);
    updateSnowVisibility();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGelstickSnow, { once: true });
  } else {
    initGelstickSnow();
  }
})();
