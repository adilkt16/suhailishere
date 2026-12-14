/**
 * Animations Controller
 * Handles scroll-triggered reveal animations and micro-interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
});

function initScrollAnimations() {
  // Check if reduced motion is requested
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('active');
    });
    return;
  }

  const revealElements = document.querySelectorAll('.reveal');

  // Immediately reveal elements inside or above the viewport on load/scroll
  function checkVisibility() {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
      if (el.classList.contains('active')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= windowHeight * 1.02) {
        el.classList.add('active');
      }
    });
  }
  checkVisibility();
  window.addEventListener('scroll', checkVisibility, { passive: true });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after revealing to prevent repeated reflows
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -30px 0px',
    threshold: 0.05
  });

  revealElements.forEach(el => {
    if (!el.classList.contains('active')) {
      revealObserver.observe(el);
    }
  });

  // Fallback timer: ensure all content becomes visible even if observer or scroll didn't fire
  setTimeout(() => {
    revealElements.forEach(el => el.classList.add('active'));
  }, 900);
}

