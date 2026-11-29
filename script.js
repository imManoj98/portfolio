document.addEventListener('DOMContentLoaded', () => {
  const screens = {
    landing: document.getElementById('screen-landing'),
    works: document.getElementById('screen-works'),
    about: document.getElementById('screen-about'),
    contact: document.getElementById('screen-contact')
  };

  const backBtn = document.getElementById('back-btn');
  const navButtons = document.querySelectorAll('[data-target]');
  const viewport = document.querySelector('.viewport');

  let isTransitioning = false;

  function showScreen(screenKey, updateUrl = true) {
    if (isTransitioning) return;
    const targetKey = screens[screenKey] ? screenKey : 'landing';

    // Prevent re-triggering if already on this screen
    if (screens[targetKey] && screens[targetKey].classList.contains('active')) {
      if (updateUrl) {
        if (targetKey === 'landing' && window.location.hash) {
          history.pushState(null, '', window.location.pathname + window.location.search);
        } else if (targetKey !== 'landing' && window.location.hash !== '#' + targetKey) {
          history.pushState(null, '', '#' + targetKey);
        }
      }
      return;
    }

    isTransitioning = true;

    // Smoothly scroll back to top of viewport
    if (viewport && viewport.scrollTop > 0) {
      viewport.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setTimeout(() => {
      // Update active class on all screens
      Object.keys(screens).forEach((key) => {
        if (screens[key]) {
          if (key === targetKey) {
            screens[key].classList.add('active');
          } else {
            screens[key].classList.remove('active');
          }
        }
      });

      // Manage Back button visibility
      if (backBtn) {
        if (targetKey === 'landing') {
          backBtn.classList.remove('visible');
        } else {
          backBtn.classList.add('visible');
        }
      }

      // Update URL hash
      if (updateUrl) {
        if (targetKey === 'landing') {
          if (window.location.hash) {
            history.pushState(null, '', window.location.pathname + window.location.search);
          }
        } else {
          if (window.location.hash !== '#' + targetKey) {
            history.pushState(null, '', '#' + targetKey);
          }
        }
      }

      setTimeout(() => {
        isTransitioning = false;
      }, 350);
    }, 60);
  }

  // Nav buttons (Works, About, Contact)
  navButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.getAttribute('data-target');
      if (target) {
        showScreen(target, true);
      }
    });
  });

  // Back button click listener
  if (backBtn) {
    backBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showScreen('landing', true);
    });
  }

  // Handle browser Back / Forward buttons
  function handleUrlChange() {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash && screens[hash]) {
      showScreen(hash, false);
    } else {
      showScreen('landing', false);
    }
  }

  window.addEventListener('popstate', handleUrlChange);
  window.addEventListener('hashchange', handleUrlChange);

  // Initialize initial screen state based on URL hash
  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  if (initialHash && screens[initialHash]) {
    showScreen(initialHash, false);
  } else {
    showScreen('landing', false);
  }

  // 3D Tilt Micro-interaction for Work Cards
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    const cards = document.querySelectorAll('.work-card');
    const maxTilt = 5; // Subtle 5-degree maximum tilt

    cards.forEach((card) => {
      let rafId = null;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const px = (x / rect.width) * 2 - 1;
        const py = (y / rect.height) * 2 - 1;

        const rotateX = -py * maxTilt;
        const rotateY = px * maxTilt;

        const glareX = (x / rect.width) * 100;
        const glareY = (y / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${glareX}%`);
        card.style.setProperty('--mouse-y', `${glareY}%`);

        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          card.style.transition = 'transform 100ms ease-out, box-shadow 380ms ease, border-color 380ms ease';
          card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px) scale3d(1.015, 1.015, 1.015)`;
        });
      });

      card.addEventListener('mouseleave', () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transition = 'transform 600ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 380ms ease, border-color 380ms ease';
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)';
      });
    });
  }

  // Contact form submission via Formspree
  const emailForm = document.getElementById('email-form');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');

  if (emailForm) {
    const submitBtn = emailForm.querySelector('button[type="submit"]');

    emailForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      if (formError) formError.hidden = true;

      const formData = new FormData(emailForm);

      try {
        const response = await fetch('https://formspree.io/f/mjywbojz', {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          emailForm.hidden = true;
          if (formSuccess) formSuccess.hidden = false;
          emailForm.reset();
        } else {
          if (formError) formError.hidden = false;
        }
      } catch (error) {
        if (formError) formError.hidden = false;
      } finally {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }
});
