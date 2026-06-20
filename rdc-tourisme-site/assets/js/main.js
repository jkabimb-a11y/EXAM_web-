document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
  }

  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });

  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  const prev = document.querySelector('[data-carousel="prev"]');
  const next = document.querySelector('[data-carousel="next"]');
  let index = 0;
  let timer = null;

  function showSlide(i) {
    if (!slides.length) return;
    index = (i + slides.length) % slides.length;
    slides.forEach((slide, idx) => slide.classList.toggle('active', idx === index));
    dots.forEach((dot, idx) => dot.classList.toggle('active', idx === index));
  }

  function startAuto() {
    if (!slides.length) return;
    stopAuto();
    timer = setInterval(() => showSlide(index + 1), 5200);
  }
  function stopAuto() { if (timer) clearInterval(timer); }

  if (slides.length) {
    prev?.addEventListener('click', () => { showSlide(index - 1); startAuto(); });
    next?.addEventListener('click', () => { showSlide(index + 1); startAuto(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); startAuto(); }));
    showSlide(0); startAuto();
  }

  const form = document.querySelector('#contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]').value.trim() || 'visiteur';
      alert(`Merci ${name}. Votre demande a été préparée. Pour un vrai site, il faudra connecter ce formulaire à PHP, Node.js ou un service email.`);
      form.reset();
    });
  }
});
