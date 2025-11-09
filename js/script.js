// Mobile menu toggle & simple interactions
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if(menuBtn && nav){
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
      // simple accessible toggle
      menuBtn.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
  }

  // Contact form fake submit (frontend)
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('formMsg');
      msg.textContent = 'Sending...';
      setTimeout(() => {
        msg.textContent = 'Thanks — your message was sent (demo).';
        contactForm.reset();
      }, 900);
    });
  }

  // small: highlight current nav link
  const links = document.querySelectorAll('.nav a');
  links.forEach(a => {
    if(window.location.pathname.endsWith(a.getAttribute('href'))) {
      a.classList.add('active');
    }
  });
});



