/**
 * Dynamic Gradient & Spotlight Controller
 * Executive Midnight Navy (#0B1120 / #0F172A) & Subtle Steel Blue / Champagne Aura
 * 
 * Visual Principle:
 * - Inner layer: Subtle specular highlight for executive depth and glass clarity
 * - Outer layer: Deep Midnight Slate (#0F172A / #1E293B) with subtle Steel Blue (#38BDF8)
 *   atmospheric wash transitioning seamlessly into #0B1120.
 * - Fluid requestAnimationFrame lerp tracking for desktop mouse movements.
 * - Smooth touch tracking for mobile and tablet screens.
 * - Organic ambient breathing drift when idle or on mobile before interaction.
 * - Respects prefers-reduced-motion for complete accessibility.
 */

(function () {
  'use strict';

  function initDynamicGradient() {
    const spotlight = document.getElementById('dynamic-spotlight');
    if (!spotlight) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Viewport dimensions
    let width = window.innerWidth;
    let height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = window.innerWidth;
      height = window.innerHeight;
    }, { passive: true });

    // Target position and current interpolated position
    let targetX = width * 0.5;
    let targetY = height * 0.35;
    let currentX = targetX;
    let currentY = targetY;

    let isUserInteracting = false;
    let idleTimer = null;
    let animTime = 0;

    function resetIdleTimer() {
      isUserInteracting = true;
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        isUserInteracting = false;
      }, 3500);
    }

    // Mouse tracking on desktop
    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      resetIdleTimer();
    }, { passive: true });

    // Touch tracking on mobile/tablet
    window.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
        resetIdleTimer();
      }
    }, { passive: true });

    window.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
        resetIdleTimer();
      }
    }, { passive: true });

    // If reduced motion is requested, render static center gradient and return
    if (prefersReducedMotion) {
      applySpotlight(targetX, targetY);
      return;
    }

    // Animation frame loop with smooth lerp physics
    function updateFrame() {
      animTime += 0.015;

      // When user is idle (or on mobile before touch), apply subtle organic ambient drift
      if (!isUserInteracting) {
        const driftRadiusX = width * 0.22;
        const driftRadiusY = height * 0.18;
        const centerX = width * 0.5;
        const centerY = height * 0.42;

        targetX = centerX + Math.cos(animTime * 0.7) * driftRadiusX;
        targetY = centerY + Math.sin(animTime * 1.1) * driftRadiusY;
      }

      // Smooth linear interpolation (lerp)
      const ease = 0.09;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      applySpotlight(currentX, currentY);

      requestAnimationFrame(updateFrame);
    }

    function applySpotlight(x, y) {
      const px = Math.round(x);
      const py = Math.round(y);
      spotlight.style.background = `
        radial-gradient(260px at ${px}px ${py}px, rgba(226, 184, 87, 0.055) 0%, rgba(56, 189, 248, 0.04) 40%, transparent 72%),
        radial-gradient(820px at ${px}px ${py}px, rgba(30, 41, 59, 0.42) 0%, rgba(15, 23, 42, 0.55) 38%, rgba(11, 17, 32, 0.78) 72%, transparent 88%)
      `;
    }

    requestAnimationFrame(updateFrame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDynamicGradient);
  } else {
    initDynamicGradient();
  }
})();

