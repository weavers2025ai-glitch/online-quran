document.querySelectorAll('.card button').forEach((button) => {
  button.addEventListener('click', () => button.setAttribute('aria-pressed', 'true'));
});
