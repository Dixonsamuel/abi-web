const mobileToggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('header nav');
const dropdown = document.querySelector('.dropdown');

function closeMenu() {
  if (nav) {
    nav.classList.remove('nav-open');
  }

  if (mobileToggle) {
    mobileToggle.setAttribute('aria-expanded', 'false');
  }
}

if (mobileToggle && nav) {
  mobileToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = nav.classList.toggle('nav-open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a, .dropbtn').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 780) {
        closeMenu();
      }
    });
  });
}

if (dropdown) {
  const button = dropdown.querySelector('.dropbtn');
  if (button) {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      dropdown.classList.toggle('open');
    });
  }
}

document.addEventListener('click', (event) => {
  const clickedInsideNav = nav && nav.contains(event.target);
  const clickedToggle = mobileToggle && mobileToggle.contains(event.target);

  if (!clickedInsideNav && !clickedToggle && nav && nav.classList.contains('nav-open')) {
    closeMenu();
  }

  if (dropdown && !dropdown.contains(event.target)) {
    dropdown.classList.remove('open');
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 780) {
    closeMenu();
    if (dropdown) {
      dropdown.classList.remove('open');
    }
  }
});
