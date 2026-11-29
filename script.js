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

  function showScreen(screenKey, updateHash = true) {
    if (isTransitioning) return;

    const validKey = screens[screenKey] ? screenKey : 'landing';

    if (screens[validKey].classList.contains('active')) {
      if (validKey === 'landing') {
        if (updateHash && window.location.hash) {
          history.pushState('', document.title, window.location.pathname + window.location.search);
        }
      } else {
        if (updateHash && window.location.hash !== `#${validKey}`) {
          history.pushState(null, '', `#${validKey}`);
        }
      }
      return;
    }

    isTransitioning = true;

    if (viewport.scrollTop > 0) {
      viewport.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setTimeout(() => {
      Object.keys(screens).forEach((key) => {
        if (key === validKey) {
          screens[key].classList.add('active');
        } else {
          screens[key].classList.remove('active');
        }
      });

      if (validKey === 'landing') {
        backBtn.classList.remove('visible');
        if (updateHash && window.location.hash) {
          history.pushState('', document.title, window.location.pathname + window.location.search);
        }
      } else {
        backBtn.classList.add('visible');
        if (updateHash && window.location.hash !== `#${validKey}`) {
          history.pushState(null, '', `#${validKey}`);
        }
      }

      setTimeout(() => {
        isTransitioning = false;
      }, 600);
    }, 100);
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.getAttribute('data-target');
      showScreen(target, true);
    });
  });

  backBtn.addEventListener('click', () => {
    showScreen('landing', true);
  });

  function handleHashChange() {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash && screens[hash]) {
      showScreen(hash, false);
    } else {
      showScreen('landing', false);
    }
  }

  window.addEventListener('popstate', handleHashChange);
  handleHashChange();

  // Handle contact form submission via Formspree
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
