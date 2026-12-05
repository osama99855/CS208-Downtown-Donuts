document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#comment-form');
  if (!form) return;

  const button = form.querySelector('button[type="submit"]');
  const status = document.querySelector('#submit-status');
  let submitting = false;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitting) return;

    submitting = true;
    button.disabled = true;
    status.textContent = 'Posting your comment…';

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new URLSearchParams(new FormData(form)),
        signal: controller.signal
      });

      if (!response.ok) {
        const html = await response.text();
        const parsed = new DOMParser().parseFromString(html, 'text/html');
        const error = parsed.querySelector('.error');
        status.textContent = error
          ? error.textContent
          : 'We could not save your comment. Please try again later.';
        return;
      }

      window.location.assign('/comments');
    } catch (error) {
      status.textContent =
        'We could not confirm your submission. Your text is still here. ' +
        'Check your connection and refresh the comments before retrying to avoid a duplicate.';
    } finally {
      clearTimeout(timeout);
      submitting = false;
      button.disabled = false;
    }
  });
});
