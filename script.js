// Mobile menu toggle
const menuIcon = document.getElementById('menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// Hero content animation on load
window.addEventListener('load', () => {
  const homeContent = document.querySelector('.home-content');
  homeContent.style.opacity = '1';
  homeContent.style.transform = 'translateY(0)';
});

// Contact form submit alert
const form = document.querySelector('.contact form');
form.addEventListener('submit', e => {
  e.preventDefault();
  alert('Thank you! Your message has been sent.');
  form.reset();
});

// Scroll reveal effect
const revealElements = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;
    if (top < screenHeight - 100) {
      el.classList.add('show');
    }
  });
});
