const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    // Replaying on exit and re-entry animates sections while scrolling up too.
    entry.target.classList.toggle('is-visible', entry.isIntersecting);
  });
}, { threshold: 0.08, rootMargin: '0px 0px -3% 0px' });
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

// Scroll-linked 3D depth follows the viewport position in either direction.
const depthItems = document.querySelectorAll('.hero-scene, .story-image, .scroll-depth');
let framePending = false;
function updateDepth() {
  depthItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    item.style.setProperty('--depth-y', `${((progress - 0.5) * 30).toFixed(1)}px`);
    item.style.setProperty('--depth-rotate', `${((progress - 0.5) * -5).toFixed(1)}deg`);
  });
  const hero = document.querySelector('.hero-scene');
  if (hero && !reduceMotion) {
    const rect = hero.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
    hero.style.transform = `perspective(1200px) translate3d(0, ${(progress - 0.5) * -18}px, 0) rotateX(${(progress - 0.5) * 5}deg) rotateY(${(progress - 0.5) * -3}deg)`;
  }
  framePending = false;
}
window.addEventListener('scroll', () => {
  if (reduceMotion || framePending) return;
  framePending = true;
  requestAnimationFrame(updateDepth);
}, { passive: true });
window.addEventListener('resize', updateDepth, { passive: true });
updateDepth();
