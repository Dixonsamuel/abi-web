const mobileToggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('nav');
const dropdown = document.querySelector('.dropdown');

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
  });
}

if (dropdown) {
  const button = dropdown.querySelector('.dropbtn');
  button.addEventListener('click', () => {
    dropdown.classList.toggle('open');
  });
}

window.addEventListener('click', (event) => {
  if (!dropdown.contains(event.target) && dropdown.classList.contains('open')) {
    dropdown.classList.remove('open');
  }
});
