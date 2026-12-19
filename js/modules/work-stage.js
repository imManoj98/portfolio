/**
 * Featured Work Interactive Stage
 * Handles tab switching, keyboard navigation (Arrow/Home/End),
 * and sticky scroll-linked progress on desktop viewports.
 */
window.Portfolio = window.Portfolio || {};

window.Portfolio.initWorkStage = function (projects) {
  if (!Array.isArray(projects) || projects.length === 0) return;

  const buttons = Array.from(document.querySelectorAll('[data-project-btn]'));
  const runwayEl = document.getElementById('work-runway');
  const stageEl = document.getElementById('work-stage');
  const progressBarEl = document.getElementById('work-progress-bar');
  const stageImgs = Array.from(document.querySelectorAll('[data-stage-img]'));
  const panelEl = document.getElementById('work-stage-panel');
  const titleEl = document.getElementById('work-stage-title');
  const tagsEl = document.getElementById('work-stage-tags');
  const indexEl = document.getElementById('work-stage-index');
  const linkEl = document.getElementById('work-stage-link');
  const ctaEl = document.getElementById('work-stage-cta');

  if (!stageEl || !titleEl || !tagsEl || !indexEl || !linkEl || !ctaEl) return;

  let activeIndex = 0;
  let lastManualAction = 0;

  function activateTab(i, options = {}) {
    const project = projects[i];
    if (!project) return;

    if (progressBarEl) {
      const pct =
        typeof options.progress === 'number'
          ? Math.max(8, Math.min(100, options.progress * 100))
          : ((i + 1) / projects.length) * 100;
      progressBarEl.style.width = `${pct.toFixed(2)}%`;
    }

    if (i === activeIndex) return;
    activeIndex = i;

    if (!options.fromScroll) {
      lastManualAction = Date.now();
    }

    stageImgs.forEach((img, idx) => {
      const isCurrent = idx === i;
      img.classList.toggle('opacity-75', isCurrent);
      img.classList.toggle('opacity-0', !isCurrent);
      img.classList.toggle('pointer-events-none', !isCurrent);
    });

    titleEl.textContent = project.title;
    tagsEl.textContent = project.tags;
    ctaEl.textContent = project.cta;
    linkEl.href = project.href;
    const isExternal = /^https?:\/\//i.test(project.href);
    if (isExternal) {
      linkEl.target = '_blank';
      linkEl.rel = 'noopener noreferrer';
    } else {
      linkEl.removeAttribute('target');
      linkEl.removeAttribute('rel');
    }
    indexEl.innerHTML = `<span class="text-acid-lime">${project.index}</span> / 03`;

    if (panelEl) {
      panelEl.setAttribute('aria-labelledby', `work-tab-${i}`);
    }

    buttons.forEach((btn, idx) => {
      const active = idx === i;
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
      btn.classList.toggle('border-acid-lime', active);
      btn.classList.toggle('text-dark-on-surface', active);
      btn.classList.toggle('border-line-dark', !active);
      btn.classList.toggle('text-dark-on-surface-muted', !active);
    });
  }

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => activateTab(idx));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % buttons.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = buttons.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        buttons[nextIdx].focus();
        activateTab(nextIdx);
      }
    });
  });

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking || Date.now() - lastManualAction < 2000) return;
      scrollTicking = true;

      window.requestAnimationFrame(() => {
        scrollTicking = false;
        const runwayRect = runwayEl ? runwayEl.getBoundingClientRect() : null;
        const stageRect = stageEl.getBoundingClientRect();
        const scrollable = runwayRect ? runwayRect.height - stageRect.height : 0;

        if (runwayRect && scrollable > 40) {
          const progress = Math.max(0, Math.min(1, (96 - runwayRect.top) / scrollable));
          const targetIdx = progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2;
          activateTab(targetIdx, { fromScroll: true, progress });
        } else {
          const vh = window.innerHeight || 800;
          if (stageRect.top < vh * 0.65 && stageRect.bottom > vh * 0.2) {
            const start = vh * 0.55;
            const end = -stageRect.height * 0.15;
            const progress = Math.max(0, Math.min(1, (start - stageRect.top) / (start - end)));
            const targetIdx = progress < 0.33 ? 0 : progress < 0.66 ? 1 : 2;
            activateTab(targetIdx, { fromScroll: true, progress });
          }
        }
      });
    },
    { passive: true }
  );
};
