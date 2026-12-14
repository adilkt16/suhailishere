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
    const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;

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

    let rafId = null;

    function applySpotlight(x, y) {
      const px = Math.round(x);
      const py = Math.round(y);
      spotlight.style.background = `
        radial-gradient(260px at ${px}px ${py}px, rgba(226, 184, 87, 0.055) 0%, rgba(56, 189, 248, 0.04) 40%, transparent 72%),
        radial-gradient(820px at ${px}px ${py}px, rgba(30, 41, 59, 0.42) 0%, rgba(15, 23, 42, 0.55) 38%, rgba(11, 17, 32, 0.78) 72%, transparent 88%)
      `;
    }

    // For reduced motion or touch/mobile devices, apply a crisp static ambient layer to save battery/FPS
    if (prefersReducedMotion || isCoarsePointer) {
      applySpotlight(targetX, targetY);
      return;
    }

    function stepLerp() {
      const ease = 0.1;
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * ease;
      currentY += dy * ease;

      applySpotlight(currentX, currentY);

      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        rafId = requestAnimationFrame(stepLerp);
      } else {
        rafId = null;
      }
    }

    function scheduleFrame() {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(stepLerp);
      }
    }

    // Mouse tracking on desktop (runs rAF only while interpolating)
    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      scheduleFrame();
    }, { passive: true });

    applySpotlight(targetX, targetY);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDynamicGradient);
  } else {
    initDynamicGradient();
  }
})();

