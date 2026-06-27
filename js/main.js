/* ============================
   Abu Houraira Portfolio - JS
   ============================ */

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Typed effect
const roles = ['CSE Student.', 'Aspiring Developer.', 'Problem Solver.', 'Quick Learner.'];
const typedEl = document.getElementById('typed');
let r = 0, i = 0, deleting = false;
function tick() {
  const word = roles[r];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++i);
    if (i === word.length) { deleting = true; setTimeout(tick, 1400); return; }
  } else {
    typedEl.textContent = word.slice(0, --i);
    if (i === 0) { deleting = false; r = (r + 1) % roles.length; }
  }
  setTimeout(tick, deleting ? 40 : 90);
}
tick();

// Counter animation
const counters = document.querySelectorAll('.stat-num');
const animateCounter = (el) => {
  const target = +el.dataset.target;
  const step = Math.max(1, Math.ceil(target / 60));
  let cur = 0;
  const go = () => {
    cur += step;
    if (cur >= target) { el.textContent = target + (target === 100 ? '%' : '+'); return; }
    el.textContent = cur;
    requestAnimationFrame(go);
  };
  go();
};
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterObs.unobserve(e.target); } });
}, { threshold: 0.4 });
counters.forEach(c => counterObs.observe(c));

// Reveal on scroll
const revealEls = document.querySelectorAll('.section-title, .section-sub, .about-card, .stat-card, .skill-card, .timeline-item, .contact-card, .contact-form, .hero-text, .hero-photo');
revealEls.forEach(el => el.classList.add('reveal'));
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// Navbar shadow on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 30 ? '0 8px 30px rgba(0,0,0,0.4)' : 'none';
});
