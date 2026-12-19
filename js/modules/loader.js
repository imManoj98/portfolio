/**
 * Initial Page Loader
 * Smoothly dismisses the startup loader screen once assets are ready,
 * with a safety fallback timeout and prefers-reduced-motion support.
 */
window.Portfolio = window.Portfolio || {};

window.Portfolio.initLoader = function () {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startTime = performance.now();
  const minDisplayMs = prefersReduced ? 0 : 250;
  const maxWaitMs = 3500;
  let dismissed = false;

  function dismiss() {
    if (dismissed) return;
    dismissed = true;

    const elapsed = performance.now() - startTime;
    const delay = Math.max(0, minDisplayMs - elapsed);

    window.setTimeout(() => {
      loader.classList.add('is-loaded');
      loader.setAttribute('aria-hidden', 'true');
      window.setTimeout(() => {
        loader.remove();
      }, prefersReduced ? 0 : 450);
    }, delay);
  }

  function waitForImages() {
    const imgs = Array.from(document.querySelectorAll('img'));
    if (imgs.length === 0) return Promise.resolve();

    const tasks = imgs.map((img) => {
      if (img.loading === 'lazy') {
        img.loading = 'eager';
      }
      if (img.complete) {
        return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve();
      }
      return new Promise((resolve) => {
        const done = () => {
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(resolve);
          } else {
            resolve();
          }
        };
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', resolve, { once: true });
      });
    });

    return Promise.all(tasks);
  }

  const safetyTimer = window.setTimeout(dismiss, maxWaitMs);

  const ready = () => {
    waitForImages().finally(() => {
      window.clearTimeout(safetyTimer);
      dismiss();
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready, { once: true });
  } else {
    ready();
  }
};
