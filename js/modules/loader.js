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
  const maxWaitMs = 1500;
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

  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    dismiss();
  } else {
    document.addEventListener('DOMContentLoaded', dismiss, { once: true });
    window.addEventListener('load', dismiss, { once: true });
    window.setTimeout(dismiss, maxWaitMs);
  }
};
