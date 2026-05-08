
const menuButton = document.querySelector('[data-menu-toggle]');
const sidebar = document.querySelector('[data-sidebar]');
if (menuButton && sidebar) {
  menuButton.addEventListener('click', () => sidebar.classList.toggle('open'));
}

document.querySelectorAll('[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const msg = form.querySelector('[data-form-message]');
    if (msg) msg.textContent = 'Demo saved successfully.';
    form.reset();
  });
});

document.querySelectorAll('[data-row-action]').forEach((button) => {
  button.addEventListener('click', () => {
    button.textContent = 'Done';
    button.classList.add('btn-primary');
  });
});
