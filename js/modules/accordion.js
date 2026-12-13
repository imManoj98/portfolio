/**
 * Capabilities Accordion
 * Animates <details> open/close heights smoothly using the Web Animations API,
 * enforces single-open accordion behavior, and respects prefers-reduced-motion.
 */
window.Portfolio = window.Portfolio || {};

window.Portfolio.initAccordion = function () {
  const accordionGroup =
    document.getElementById('services-accordion') ||
    document.querySelector('[data-component-id="accordion-group"]');

  if (!accordionGroup) return;

  const items = Array.from(accordionGroup.querySelectorAll('details'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = prefersReduced ? 0 : 320;
  const easing = 'cubic-bezier(0.83, 0, 0.17, 1)';
  const animMap = new WeakMap();

  function finishAnim(el, isOpen) {
    el.open = isOpen;
    el.removeAttribute('data-closing');
    el.style.height = '';
    el.style.overflow = '';
    animMap.delete(el);
  }

  function closeItem(el) {
    const prev = animMap.get(el);
    if (prev) prev.cancel();
    if (!el.open && !el.hasAttribute('data-closing')) return;

    const summary = el.querySelector('summary');
    const cs = window.getComputedStyle(el);
    const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const startHeight = `${el.offsetHeight}px`;
    const endHeight = `${summary.offsetHeight + pad}px`;

    el.setAttribute('data-closing', 'true');
    if (duration === 0) {
      finishAnim(el, false);
      return;
    }

    el.style.overflow = 'hidden';
    const anim = el.animate({ height: [startHeight, endHeight] }, { duration, easing });
    animMap.set(el, anim);
    anim.onfinish = () => finishAnim(el, false);
    anim.oncancel = () => animMap.delete(el);
  }

  function openItem(el) {
    const prev = animMap.get(el);
    if (prev) prev.cancel();

    el.removeAttribute('data-closing');
    const startHeight = `${el.offsetHeight}px`;
    el.open = true;

    if (duration === 0) {
      finishAnim(el, true);
      return;
    }

    window.requestAnimationFrame(() => {
      const endHeight = `${el.scrollHeight}px`;
      el.style.overflow = 'hidden';
      const anim = el.animate({ height: [startHeight, endHeight] }, { duration, easing });
      animMap.set(el, anim);
      anim.onfinish = () => finishAnim(el, true);
      anim.oncancel = () => animMap.delete(el);
    });
  }

  items.forEach((el) => {
    const summary = el.querySelector('summary');
    if (!summary) return;

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      const isCurrentlyOpen = el.open && !el.hasAttribute('data-closing');
      if (isCurrentlyOpen) {
        closeItem(el);
      } else {
        items.forEach((other) => {
          if (other !== el && other.open) {
            closeItem(other);
          }
        });
        openItem(el);
      }
    });
  });
};
