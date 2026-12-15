'use strict';
// Interactive Magnetic Peek Strip + optional ?preview=balconies mode for home page collection cards:
// - Peek strip reveals on card hover / keyboard focus-within so cards stay calm at rest.
// - Hovering a card gently cycles through its featured frames (unless reduced motion).
// - Hovering, focusing, or clicking any thumbnail locks that frame onto the stage.
// - Appending ?preview=balconies (or ?balconies=1) previews the prepared Catalan Balconies collection.
(function () {
  const params = new URLSearchParams(window.location.search);
  const previewVal = (params.get('preview') || '').toLowerCase();
  const showBalconies = previewVal === 'balconies' || previewVal === 'catalan' || params.get('balconies') === '1';

  if (showBalconies) {
    const showcase = document.querySelector('.showcase');
    if (showcase && !showcase.querySelector('.showcase-catalan')) {
      const heroItem = document.createElement('a');
      heroItem.className = 'showcase-frame showcase-catalan';
      heroItem.href = '#preview-catalan';
      heroItem.setAttribute('aria-label', 'Catalan Balconies preview');
      heroItem.innerHTML =
        '<img class="stuck" src="media/balcony-llibret-converted.webp" alt="Llibret Negre Catalan Balcony frame">';
      showcase.appendChild(heroItem);
    }

    const doors = document.querySelector('.doors');
    if (doors && !doors.querySelector('.panel-catalan')) {
      const card = document.createElement('article');
      card.className = 'panel panel-catalan';
      card.id = 'preview-catalan';
      card.dataset.preview = 'catalan';
      card.innerHTML =
        '<span class="preview-badge">Preview</span>' +
        '<span class="pic"><img class="stuck" src="media/balcony-llibret-converted.webp" alt="Llibret Negre Catalan Balcony frame" loading="lazy"><span class="pic-caption" aria-live="polite">Llibret Negre</span></span>' +
        '<div class="peek-strip" role="group" aria-label="Preview Catalan Balconies frames">' +
          '<button type="button" class="peek-thumb" aria-pressed="true" aria-label="Preview Llibret Negre" data-src="media/balcony-llibret-converted.webp" data-label="Llibret Negre" data-alt="Llibret Negre Catalan Balcony frame"><img src="media/balcony-llibret-converted.webp" alt="" loading="lazy"></button>' +
          '<button type="button" class="peek-thumb" aria-pressed="false" aria-label="Preview Persiana Mallorquina" data-src="media/balcony-persiana.webp" data-label="Persiana Mallorquina" data-alt="Persiana Mallorquina Catalan Balcony frame"><img src="media/balcony-persiana.webp" alt="" loading="lazy"></button>' +
          '<button type="button" class="peek-thumb" aria-pressed="false" aria-label="Preview Ochre Railing" data-src="media/balcony-ochre.webp" data-label="Ochre Railing" data-alt="Ochre Railing Catalan Balcony frame"><img src="media/balcony-ochre.webp" alt="" loading="lazy"></button>' +
          '<button type="button" class="peek-thumb" aria-pressed="false" aria-label="Preview Azulejo Balcony" data-src="media/balcony-azulejo.webp" data-label="Azulejo Balcony" data-alt="Azulejo Balcony frame"><img src="media/balcony-azulejo.webp" alt="" loading="lazy"></button>' +
          '<span class="peek-more" aria-label="Preview collection">Soon</span>' +
        '</div>' +
        '<span class="tile name">Catalan Balconies</span>' +
        '<p>Wrought-iron grilles, persiana shutters and limestone balconies from Eixample façades.</p>' +
        '<a class="button panel-cta" href="#preview-catalan">Coming soon</a>';
      doors.appendChild(card);
    }

    const navMenu = document.querySelector('.nav-menu');
    if (navMenu && !navMenu.querySelector('[data-swatch="catalan"]')) {
      const link = document.createElement('a');
      link.href = doors ? '#preview-catalan' : '../?preview=balconies#preview-catalan';
      link.setAttribute('data-swatch', 'catalan');
      link.textContent = 'Catalan Balconies (preview)';
      navMenu.appendChild(link);
    }

    // Subtle piece-count note in preview mode (Catalan Balconies assemble from a few extra parts)
    const heroNote = document.querySelector('.home-hero .paper.note');
    if (heroNote) {
      heroNote.innerHTML =
        'Most frames are two printed pieces and three small magnets (Catalan Balconies assemble from a few extra parts). The photo goes in untrimmed and slides back out when you want to change it. <a href="guide/?preview=balconies"><strong>Read the assembly guide</strong></a>';
    }
    const trioNote = document.querySelector('.trio .paper.note p');
    if (trioNote) {
      trioNote.textContent =
        'Each front has its own matching back with three 6 × 3 mm rear magnets; Catalan Balconies assemble from a few additional parts.';
    }
    document.querySelectorAll('a[href="guide/"]').forEach((a) => {
      a.setAttribute('href', 'guide/?preview=balconies');
    });

    // Guide page preview adjustments when navigated with ?preview=balconies
    const partsFirstSpan = document.querySelector('.parts-list li:first-child span');
    if (partsFirstSpan) {
      partsFirstSpan.textContent =
        'Print the two pieces separately (Catalan Balconies assemble from a few extra parts).';
    }
    const colorNotes = document.querySelector('.color-notes');
    if (colorNotes && !colorNotes.querySelector('[data-collection="catalan"]')) {
      const art = document.createElement('article');
      art.setAttribute('data-collection', 'catalan');
      art.innerHTML =
        '<h3>Catalan Balconies</h3>' +
        '<p>Multi-part façade assemblies pairing limestone walls, persiana shutters and wrought-iron railings. Preview collection, downloads in preparation.</p>';
      colorNotes.appendChild(art);
    }
  }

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

    const step = (delta, moveFocus) => {
      manualLock = true;
      stopCycle();
      show(idx + delta, true);
      if (moveFocus) thumbs[idx].focus();
    };

    panel.addEventListener('keydown', (e) => {
      const onThumb = document.activeElement && document.activeElement.classList.contains('peek-thumb');
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1, onThumb);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1, onThumb);
      } else if (e.key === 'Home' && onThumb) {
        e.preventDefault();
        manualLock = true;
        stopCycle();
        show(0, true);
        thumbs[0].focus();
      } else if (e.key === 'End' && onThumb) {
        e.preventDefault();
        manualLock = true;
        stopCycle();
        show(thumbs.length - 1, true);
        thumbs[thumbs.length - 1].focus();
      }
    });

    let hovered = false;
    panel.addEventListener('mouseenter', () => {
      hovered = true;
      manualLock = false;
      if (caption && thumbs[idx].dataset.label) {
        caption.textContent = thumbs[idx].dataset.label;
        caption.classList.add('is-visible');
      }
      startCycle();
    });

    panel.addEventListener('mouseleave', () => {
      hovered = false;
      stopCycle();
      manualLock = false;
      show(0, false);
    });

    document.addEventListener('keydown', (e) => {
      if (!hovered || panel.contains(document.activeElement)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        step(1, false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1, false);
      }
    });
  });
})();
