/**
 * Contact Form Handler
 * Submits inquiries asynchronously to Formspree with loading, success, and error states.
 */
window.Portfolio = window.Portfolio || {};

window.Portfolio.initContactForm = function () {
  const contactForm = document.getElementById('contact-form');
  const contactStatus = document.getElementById('contact-status');
  if (!contactForm || !contactStatus) return;

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const submitLabel = submitBtn ? submitBtn.querySelector('span:last-child') : null;
  const endpoint = contactForm.getAttribute('action') || 'https://formspree.io/f/mjywbojz';

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const originalLabel = submitLabel ? submitLabel.textContent : '';
    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Sending...';

    contactStatus.classList.add('hidden');
    contactStatus.classList.remove('text-red-400');
    contactStatus.classList.add('text-acid-lime');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        contactStatus.textContent = 'Thank you! Your message has been received.';
        contactStatus.classList.remove('hidden');
        contactForm.reset();
      } else {
        contactStatus.textContent = 'Something went wrong. Please email manojsalunke98@gmail.com directly.';
        contactStatus.classList.remove('text-acid-lime', 'hidden');
        contactStatus.classList.add('text-red-400');
      }
    } catch (error) {
      contactStatus.textContent = 'Network error. Please email manojsalunke98@gmail.com directly.';
      contactStatus.classList.remove('text-acid-lime', 'hidden');
      contactStatus.classList.add('text-red-400');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = originalLabel;
    }
  });
};
