'use strict';
// Interactive Magnetic Peek Strip for home page collection cards:
// - Hovering a card gently cycles through its featured frames (unless reduced motion).
// - Hovering, focusing, or clicking any thumbnail locks that frame onto the stage.
(function () {
  const panels = document.querySelectorAll('.panel[data-preview]');
  if (!panels.length) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  panels.forEach((panel) => {
    const mainImg = panel.querySelector('.pic img');
    const caption = panel.querySelector('.pic-caption');
    const thumbs = Array.from(panel.querySelectorAll('.peek-thumb'));
    if (!mainImg || thumbs.length < 2) return;

    let idx = 0;
    let timer = null;
    let manualLock = false;

    const show = (nextIdx, showCaption) => {
      idx = (nextIdx + thumbs.length) % thumbs.length;
      const btn = thumbs[idx];
      const src = btn.dataset.src;
      const label = btn.dataset.label || '';
      if (src && mainImg.getAttribute('src') !== src) {
        mainImg.classList.add('is-swapping');
        window.setTimeout(() => {
          mainImg.setAttribute('src', src);
          if (btn.dataset.alt) mainImg.setAttribute('alt', btn.dataset.alt);
          mainImg.classList.remove('is-swapping');
        }, 90);
      }
      if (caption) {
        caption.textContent = label;
        caption.classList.toggle('is-visible', Boolean(showCaption && label));
      }
      thumbs.forEach((b, i) => b.setAttribute('aria-pressed', i === idx ? 'true' : 'false'));
    };

    const stopCycle = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startCycle = () => {
      if (reducedMotion || manualLock || timer) return;
      timer = window.setInterval(() => show(idx + 1, true), 1800);
    };

    thumbs.forEach((btn, i) => {
      btn.addEventListener('mouseenter', () => {
        manualLock = true;
        stopCycle();
        show(i, true);
      });
      btn.addEventListener('focus', () => {
        manualLock = true;
        stopCycle();
        show(i, true);
      });
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        manualLock = true;
        stopCycle();
        show(i, true);
      });
    });

    panel.addEventListener('mouseenter', () => {
      manualLock = false;
      if (caption && thumbs[idx].dataset.label) {
        caption.textContent = thumbs[idx].dataset.label;
        caption.classList.add('is-visible');
      }
      startCycle();
    });

    panel.addEventListener('mouseleave', () => {
      stopCycle();
      manualLock = false;
      show(0, false);
    });
  });
})();
