/**
 * Navigation Controller
 * Handles smooth scrolling, section tracking, sticky subnav pill states,
 * and mobile navigation drawers & dropdowns.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
});

function initNavigation() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const desktopSubnavBtns = document.querySelectorAll('.subnav-btn');
  const mobileMenuItems = document.querySelectorAll('.mobile-menu-item');
  const mobileDropdown = document.querySelector('.mobile-subnav-dropdown');
  const mobileTrigger = document.querySelector('.mobile-subnav-trigger');
  const mobileActiveLabel = document.querySelector('.mobile-subnav-trigger .active-label-text');
  
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileDrawerClose = document.querySelector('.mobile-drawer-close');
  const mobileDrawerLinks = document.querySelectorAll('.mobile-drawer-link');
  
  const speedDialWrap = document.querySelector('.speed-dial-wrap, .hex-quicknav-dock');
  const speedDialTrigger = document.querySelector('.speed-dial-trigger, .hex-quicknav-trigger');

  // --- Smooth Scroll to Target with Dynamic Sticky Header Offset ---
  function revealSectionContent(targetElement) {
    const scope = targetElement.closest('section') || targetElement;
    if (scope.classList.contains('reveal')) {
      scope.classList.add('active', 'reveal-instant');
    }
    scope.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('active', 'reveal-instant');
    });
  }

  function scrollToSection(targetId) {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    revealSectionContent(targetElement);

    const headerEl = document.querySelector('.header-wrapper, .pj-header-wrapper');
    const offset = headerEl ? Math.ceil(headerEl.getBoundingClientRect().height + 14) : 86;
    const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = Math.max(0, elementPosition - offset);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: offsetPosition,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  }

  // Handle initial hash in URL if present
  if (window.location.hash) {
    const initialTarget = window.location.hash.substring(1);
    if (document.getElementById(initialTarget)) {
      setTimeout(() => {
        scrollToSection(initialTarget);
      }, 100);
    }
  }

  // Bind clicks on all navigation triggers
  document.querySelectorAll('a[href^="#"], button[data-target]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const targetId = trigger.getAttribute('data-target') || trigger.getAttribute('href')?.substring(1);
      if (targetId && document.getElementById(targetId)) {
        e.preventDefault();
        scrollToSection(targetId);

        // Close mobile drawer if open
        if (mobileDrawer && mobileDrawer.classList.contains('open')) {
          closeMobileDrawer();
        }

        // Close mobile dropdown if open
        if (mobileDropdown && mobileDropdown.classList.contains('open')) {
          mobileDropdown.classList.remove('open');
        }

        // Close speed dial if open
        if (speedDialWrap && speedDialWrap.classList.contains('open')) {
          speedDialWrap.classList.remove('open');
        }
      }
    });
  });

  // --- Mobile Drawer Toggle ---
  function openMobileDrawer() {
    if (mobileDrawer) {
      mobileDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
      if (mobileDrawerClose) mobileDrawerClose.focus();
    }
  }

  function closeMobileDrawer() {
    if (mobileDrawer) {
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.focus();
      }
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openMobileDrawer);
  }

  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener('click', closeMobileDrawer);
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeMobileDrawer();
      }
      if (mobileDropdown && mobileDropdown.classList.contains('open')) {
        mobileDropdown.classList.remove('open');
      }
      if (speedDialWrap && speedDialWrap.classList.contains('open')) {
        speedDialWrap.classList.remove('open');
      }
    }
  });

  // --- Mobile Subnav Dropdown Toggle ---
  if (mobileTrigger && mobileDropdown) {
    mobileTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileDropdown.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!mobileDropdown.contains(e.target)) {
        mobileDropdown.classList.remove('open');
      }
    });
  }

  // --- Speed Dial Click Toggle (Mobile/Touch Friendly) ---
  if (speedDialTrigger && speedDialWrap) {
    speedDialTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      speedDialWrap.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!speedDialWrap.contains(e.target)) {
        speedDialWrap.classList.remove('open');
      }
    });
  }

  // --- IntersectionObserver for Active Section Indication ---
  let currentActiveId = '';

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -55% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        if (id && id !== currentActiveId) {
          currentActiveId = id;
          updateActiveNavState(id);
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  function updateActiveNavState(activeId) {
    // 1. Update Desktop Subnav Pill
    desktopSubnavBtns.forEach(btn => {
      const target = btn.getAttribute('data-target');
      if (target === activeId) {
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    });

    // 2. Update Mobile Subnav Dropdown
    mobileMenuItems.forEach(item => {
      const target = item.getAttribute('data-target');
      if (target === activeId) {
        item.classList.add('active');
        if (mobileActiveLabel) {
          const label = item.querySelector('.menu-label')?.textContent || item.textContent;
          mobileActiveLabel.textContent = label.trim();
        }
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Update Top Header Links & Quicknav Items
    document.querySelectorAll('.header-link, .mobile-drawer-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    document.querySelectorAll('.speed-dial-item, .hex-quicknav-item').forEach(item => {
      const target = item.getAttribute('data-target');
      if (target === activeId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }
}

