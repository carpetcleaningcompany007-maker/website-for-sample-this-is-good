document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  document.querySelectorAll('form[data-formspree]').forEach(form => {
    const status = form.querySelector('[data-form-status]');
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (status) {
        status.className = 'form-status is-visible';
        status.textContent = 'Sending your enquiry...';
      }
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error('Form submission failed');
        form.reset();
        if (status) status.textContent = 'Thank you. Your enquiry has been sent.';
      } catch (error) {
        if (status) {
          status.className = 'form-status is-visible is-error';
          status.textContent = 'Sorry, the form could not send. Please call or WhatsApp James.';
        }
      }
    });
  });
});
