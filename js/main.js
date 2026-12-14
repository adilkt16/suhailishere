/**
 * Main Controller
 * Handles interactive contact form validation, toast notifications,
 * and user interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
  initCopyEmail();
  initAudienceSelector();
  initHero3DProjection();
});

// --- Toast Notification Manager ---
function showToast(message, duration = 4000) {
  let toast = document.querySelector('.toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <div class="toast-icon">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <span class="toast-text"></span>
    `;
    document.body.appendChild(toast);
  }

  const toastText = toast.querySelector('.toast-text');
  toastText.textContent = message;
  toast.classList.add('show');

  if (window.toastTimeout) {
    clearTimeout(window.toastTimeout);
  }

  window.toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// --- Contact Form Interactive Validation ---
function initContactForm() {
  const form = document.getElementById('connect-form');
  if (!form) return;

  const nameInput = form.querySelector('input[name="name"]');
  const emailInput = form.querySelector('input[name="email"]');
  const enquirySelect = form.querySelector('select[name="enquiryType"]');
  const messageTextarea = form.querySelector('textarea[name="message"]');

  function validateField(input, condition, errorMsg) {
    const parent = input.closest('.form-control-wrap');
    if (!parent) return false;

    let errorEl = parent.querySelector('.form-error-msg');
    if (!condition) {
      parent.classList.add('has-error');
      if (errorEl) errorEl.textContent = errorMsg;
      return false;
    } else {
      parent.classList.remove('has-error');
      return true;
    }
  }

  // Real-time clearance on typing
  [nameInput, emailInput, enquirySelect, messageTextarea].forEach(el => {
    if (!el) return;
    el.addEventListener('input', () => {
      const parent = el.closest('.form-control-wrap');
      if (parent && parent.classList.contains('has-error')) {
        parent.classList.remove('has-error');
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Validate Name
    const nameVal = nameInput?.value.trim() || '';
    if (!validateField(nameInput, nameVal.length >= 2, 'Please enter your full name.')) {
      isValid = false;
    }

    // Validate Email
    const emailVal = emailInput?.value.trim() || '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!validateField(emailInput, emailRegex.test(emailVal), 'Please enter a valid email address.')) {
      isValid = false;
    }

    // Validate Enquiry Type
    const enquiryVal = enquirySelect?.value.trim() || '';
    if (!validateField(enquirySelect, enquiryVal !== '', 'Please select an enquiry category.')) {
      isValid = false;
    }

    // Validate Message
    const messageVal = messageTextarea?.value.trim() || '';
    if (!validateField(messageTextarea, messageVal.length >= 5, 'Please provide a brief message.')) {
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    // Submit animation & feedback
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: rotateSlow 1s linear infinite;">
        <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
        <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
      </svg>
      <span>Connecting...</span>
    `;

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      showToast('Thank you! Your message has been received.');
    }, 900);
  });
}

// --- Copy Email Helper ---
function initCopyEmail() {
  document.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-copy-email') || 'suhailsidheeq0@gmail.com';
      const defaultLabel = btn.textContent.trim();

      const markCopied = () => {
        showToast('Email copied to clipboard: ' + email);
        if (btn.classList.contains('channel-copy-btn')) {
          btn.textContent = 'Copied';
          setTimeout(() => {
            btn.textContent = defaultLabel || 'Copy';
          }, 2200);
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(markCopied).catch(() => {
          window.location.href = 'mailto:' + email;
        });
      } else {
        window.location.href = 'mailto:' + email;
      }
    });
  });
}

// --- Audience Role Selector ---
function initAudienceSelector() {
  const buttons = document.querySelectorAll('.audience-btn');
  const hintEl = document.getElementById('audience-context-hint');
  if (!buttons.length) return;

  const audienceHints = {
    recruiter: 'Viewing Experience Timeline & concurrent role labels — also check <a href="#credentials">Credentials</a> and <a href="#connect">Direct Channels</a>.',
    'hiring-ea': 'Viewing Core Operational Competencies — also inspect <a href="#frameworks">Downloadable SOP &amp; Briefing PDFs</a> and <a href="#experience">Experience</a>.',
    executive: 'Viewing Proof of Work &amp; Downloadable Briefing Templates — ready to connect via <a href="#connect">Direct Channels</a> or <a href="#testimonials">References</a>.'
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const roleKey = btn.getAttribute('data-audience');
      const targetId = btn.getAttribute('data-target');

      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (hintEl && audienceHints[roleKey]) {
        hintEl.innerHTML = audienceHints[roleKey];
      }

      if (targetId) {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.classList.remove('audience-target-highlight');
          void targetEl.offsetWidth;
          targetEl.classList.add('audience-target-highlight');
          setTimeout(() => targetEl.classList.remove('audience-target-highlight'), 1600);
        }
      }
    });
  });
}

// --- 3D Holographic Hero Prism Interactive Parallax ---
function initHero3DProjection() {
  const hero = document.getElementById('hero');
  const prism = document.getElementById('hero-3d-prism');
  if (!hero || !prism) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsPoly = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('clip-path', 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)');

  if (prefersReduced || !supportsPoly) return;

  const REST_RX = 3.5;
  const REST_RY = -7;

  let targetRx = REST_RX;
  let targetRy = REST_RY;
  let currentRx = REST_RX;
  let currentRy = REST_RY;
  let targetSheenX = 50;
  let targetSheenY = 35;
  let currentSheenX = 50;
  let currentSheenY = 35;
  let rafId = null;

  function renderFrame() {
    const ease = 0.12;
    currentRx += (targetRx - currentRx) * ease;
    currentRy += (targetRy - currentRy) * ease;
    currentSheenX += (targetSheenX - currentSheenX) * ease;
    currentSheenY += (targetSheenY - currentSheenY) * ease;

    prism.style.setProperty('--rx', `${currentRx.toFixed(2)}deg`);
    prism.style.setProperty('--ry', `${currentRy.toFixed(2)}deg`);
    prism.style.setProperty('--sheen-x', `${currentSheenX.toFixed(1)}%`);
    prism.style.setProperty('--sheen-y', `${currentSheenY.toFixed(1)}%`);

    if (
      Math.abs(targetRx - currentRx) > 0.04 ||
      Math.abs(targetRy - currentRy) > 0.04 ||
      Math.abs(targetSheenX - currentSheenX) > 0.2
    ) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  }

  function schedule() {
    if (!rafId && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  hero.addEventListener('mousemove', (e) => {
    const rect = prism.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width * 1.15)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height * 1.15)));

    targetRy = REST_RY + nx * 11;
    targetRx = REST_RX - ny * 8;
    targetSheenX = 50 + nx * 32;
    targetSheenY = 35 + ny * 28;
    schedule();
  }, { passive: true });

  hero.addEventListener('mouseleave', () => {
    targetRx = REST_RX;
    targetRy = REST_RY;
    targetSheenX = 50;
    targetSheenY = 35;
    schedule();
  }, { passive: true });
}

