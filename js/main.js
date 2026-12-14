/**
 * Application Entrypoint
 * Initializes all interactive modules once the DOM is ready.
 */
(function () {
  const app = window.Portfolio || {};

  function bootstrap() {
    if (typeof app.initLoader === 'function') {
      app.initLoader();
    }
    if (typeof app.initWorkStage === 'function') {
      app.initWorkStage(app.projects || []);
    }
    if (typeof app.initAccordion === 'function') {
      app.initAccordion();
    }
    if (typeof app.initContactForm === 'function') {
      app.initContactForm();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
