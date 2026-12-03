const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

// Scroll-linked depth movement gives the hero a gentle 3D parallax effect.
const scene = document.querySelector('.hero-scene');
let ticking = false;
window.addEventListener('scroll', () => {
  if (!scene || ticking || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  ticking = true;
  requestAnimationFrame(() => {
    const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    scene.style.setProperty('--scroll-depth', `${progress * 12}px`);
    scene.style.transform = `perspective(1200px) translateY(${progress * 24}px) rotateX(${progress * -2}deg)`;
    ticking = false;
  });
}, { passive: true });
