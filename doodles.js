/* ==========================================================================
   doodles.js — Touch / Tap Hand-Drawn Doodle Pop-Ups
   Inspired by Reference Image 2 (stars, sparkles, hearts, clouds, swirls, bursts).
   Appears ONLY on user click / tap / touch — zero idle or automatic loops.
   ========================================================================== */

(function () {
  const PALETTE = [
    '#68AED6', // Soft sky blue
    '#D8A93E', // Warm mustard
    '#E87A82', // Coral pink
    '#2B2622'  // Charcoal ink
  ];

  // Hand-drawn SVG doodle templates matching Reference Image 2's charming pen lines
  const DOODLES = [
    // 1. Four-point sparkle + mini pluses
    (color) => `
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 8 C25 18 28 21 38 22 C28 23 25 26 24 36 C23 26 20 23 10 22 C20 21 23 18 24 8 Z"/>
        <path d="M11 11 V15 M9 13 H13"/>
        <circle cx="37" cy="12" r="1.6" fill="${color}" stroke="none"/>
        <circle cx="36" cy="34" r="1.8"/>
      </svg>`,

    // 2. Cute smiling puffy cloud + motion ticks
    (color) => `
      <svg width="52" height="44" viewBox="0 0 56 46" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M15 32 H40 C45 32 48 28 47 23 C46 19 42 17 39 18 C37 12 31 9 25 11 C20 12 18 16 17 19 C12 19 9 22 10 27 C10 30 12 32 15 32 Z"/>
        <circle cx="24" cy="22" r="1.3" fill="${color}" stroke="none"/>
        <circle cx="32" cy="22" r="1.3" fill="${color}" stroke="none"/>
        <path d="M26 25 Q28 27.5 30 25"/>
        <path d="M44 10 L47 7 M11 12 L8 9"/>
      </svg>`,

    // 3. Swirly double-accent heart
    (color) => `
      <svg width="48" height="46" viewBox="0 0 48 46" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 35 C14 28 10 22 10 16 C10 12 13.5 9 17.5 9 C20.5 9 22.8 10.8 24 13 C25.2 10.8 27.5 9 30.5 9 C34.5 9 38 12 38 16 C38 22 34 28 24 35 Z"/>
        <path d="M38 28 C41 30 40 34 36 33"/>
        <circle cx="11" cy="31" r="1.6"/>
        <path d="M36 9 V13 M34 11 H38"/>
      </svg>`,

    // 4. Hand-drawn 5-point star with shooting trail
    (color) => `
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M25 10 L28.5 18 L37 19 L30.8 24.8 L32.5 33 L25 28.8 L17.5 33 L19.2 24.8 L13 19 L21.5 18 Z"/>
        <path d="M10 34 L14 31 M12 39 L16 36"/>
        <circle cx="38" cy="12" r="1.5" fill="${color}" stroke="none"/>
      </svg>`,

    // 5. Spiral swirl with sparkles
    (color) => `
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 24 C24 21 27 20 29 22 C31 25 28 30 24 30 C18 30 15 24 17 18 C19 12 27 10 33 14"/>
        <path d="M12 13 V17 M10 15 H14"/>
        <circle cx="35" cy="31" r="1.7" fill="${color}" stroke="none"/>
        <circle cx="13" cy="33" r="1.8"/>
      </svg>`,

    // 6. Five-petal doodle flower + burst lines
    (color) => `
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M24 17 C22 11 27 9 29 14 C33 11 38 16 33 20 C38 23 36 30 30 28 C30 34 22 35 22 29 C16 32 12 26 17 22 C13 18 18 12 24 17 Z"/>
        <circle cx="24" cy="23" r="2.2"/>
        <path d="M38 11 L41 9 M11 36 L8 39"/>
      </svg>`,

    // 7. Radiating starburst lines
    (color) => `
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round">
        <path d="M24 8 V16 M24 32 V40 M8 24 H16 M32 24 H40"/>
        <path d="M13 13 L18 18 M30 30 L35 35 M35 13 L30 18 M18 30 L13 35"/>
        <circle cx="24" cy="24" r="2.4" fill="${color}" stroke="none"/>
      </svg>`
  ];

  let layer = null;

  function ensureLayer() {
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'doodle-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    return layer;
  }

  function spawnDoodle(x, y) {
    const container = ensureLayer();
    const pick = DOODLES[Math.floor(Math.random() * DOODLES.length)];
    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];

    const el = document.createElement('div');
    el.className = 'tap-doodle';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;

    const rotStart = Math.round(Math.random() * 26 - 13);
    el.style.setProperty('--doodle-rot-start', `${rotStart}deg`);
    el.style.setProperty('--doodle-rot-mid', `${rotStart + 8}deg`);
    el.style.setProperty('--doodle-rot-end', `${rotStart + 14}deg`);

    el.innerHTML = pick(color);
    container.appendChild(el);

    el.addEventListener('animationend', () => {
      el.remove();
    }, { once: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    ensureLayer();

    // Appear ONLY when the user clicks/taps/touches anywhere on the page
    document.addEventListener('pointerdown', (event) => {
      // Skip right-clicks
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      spawnDoodle(event.clientX, event.clientY);
    }, { passive: true });
  });
})();
