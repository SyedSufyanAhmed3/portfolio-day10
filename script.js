/* ==========================================================================
   CONTACT PAGE — DAY 10 SCRIPT
   Vanilla JavaScript only — no frameworks/libraries
   Handles: loading screen, custom cursor, typing animation, particles,
   navbar state, scroll reveal, form validation, ripple effect, toast,
   back-to-top.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------ */
  /* 1. LOADING SCREEN                                                   */
  /* ------------------------------------------------------------------ */
  const loader = document.getElementById('loader');
  const hideLoader = () => {
    setTimeout(() => loader.classList.add('hidden'), 500);
  };
  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader);
  }


  /* ------------------------------------------------------------------ */
  /* 2. CUSTOM CURSOR                                                    */
  /* ------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (isFinePointer && cursorDot && cursorRing) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const animateRing = () => {
      // Lagged easing for a smooth trailing ring
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    const interactiveEls = document.querySelectorAll('a, button, input, textarea, .social-card');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  }


  /* ------------------------------------------------------------------ */
  /* 3. TYPING ANIMATION                                                 */
  /* ------------------------------------------------------------------ */
  const typingTextEl = document.getElementById('typingText');
  const phrases = ['Frontend Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Web Development Intern'];
  let phraseIndex = 0, charIndex = 0, isDeleting = false;

  const typeLoop = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typingTextEl.textContent = currentPhrase.substring(0, charIndex);

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = 1400;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(typeLoop, speed);
  };
  typeLoop();


  /* ------------------------------------------------------------------ */
  /* 4. FLOATING PARTICLES                                               */
  /* ------------------------------------------------------------------ */
  const particlesContainer = document.getElementById('particles');
  const PARTICLE_COUNT = 26;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    const size = (Math.random() * 3 + 2).toFixed(1);
    const left = (Math.random() * 100).toFixed(2);
    const duration = (Math.random() * 10 + 10).toFixed(1);
    const delay = (Math.random() * 12).toFixed(1);

    particle.style.setProperty('--size', `${size}px`);
    particle.style.left = `${left}%`;
    particle.style.setProperty('--duration', `${duration}s`);
    particle.style.setProperty('--delay', `-${delay}s`);

    particlesContainer.appendChild(particle);
  }


  /* ------------------------------------------------------------------ */
  /* 5. NAVBAR — scroll state + mobile hamburger menu                    */
  /* ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  const handleNavbarScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });


  /* ------------------------------------------------------------------ */
  /* 6. SCROLL REVEAL                                                    */
  /* ------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal-up');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('in-view'), delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el, index) => {
    if (el.classList.contains('social-card') || el.classList.contains('info-card')) {
      el.dataset.delay = (index % 8) * 80;
    }
    revealObserver.observe(el);
  });


  /* ------------------------------------------------------------------ */
  /* 7. RIPPLE EFFECT                                                    */
  /* ------------------------------------------------------------------ */
  document.querySelectorAll('.ripple-btn').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      ripple.classList.add('ripple');
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });


  /* ------------------------------------------------------------------ */
  /* 8. BACK TO TOP                                                      */
  /* ------------------------------------------------------------------ */
  const backToTop = document.getElementById('backToTop');
  const toggleBackToTop = () => backToTop.classList.toggle('show', window.scrollY > 480);
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


  /* ------------------------------------------------------------------ */
  /* 9. FOOTER YEAR                                                      */
  /* ------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  /* ------------------------------------------------------------------ */
  /* 10. FORM VALIDATION                                                 */
  /* ------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  const toast = document.getElementById('toast');

  const fields = {
    fullName: {
      input: document.getElementById('fullName'),
      error: document.getElementById('fullNameError'),
      validate: (value) => {
        if (!value.trim()) return 'Full name is required.';
        if (value.trim().length < 3) return 'Name must be at least 3 characters.';
        return '';
      },
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (value) => {
        if (!value.trim()) return 'Email address is required.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.';
        return '';
      },
    },
    phone: {
      input: document.getElementById('phone'),
      error: document.getElementById('phoneError'),
      validate: (value) => {
        const digitsOnly = value.trim();
        if (!digitsOnly) return 'Phone number is required.';
        if (!/^\d+$/.test(digitsOnly)) return 'Phone number must contain digits only.';
        if (digitsOnly.length < 10 || digitsOnly.length > 15) return 'Phone number must be 10–15 digits.';
        return '';
      },
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subjectError'),
      validate: (value) => {
        if (!value.trim()) return 'Subject is required.';
        return '';
      },
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (value) => {
        if (!value.trim()) return 'Message is required.';
        if (value.trim().length < 20) return 'Message must be at least 20 characters.';
        return '';
      },
    },
  };

  const setFieldState = (key, errorText) => {
    const { input, error } = fields[key];
    const group = input.closest('.input-group');

    if (errorText) {
      group.classList.add('has-error');
      group.classList.remove('has-success');
      error.textContent = errorText;
    } else {
      group.classList.remove('has-error');
      group.classList.add('has-success');
      error.textContent = '';
    }
  };

  const validateField = (key) => {
    const { input, validate } = fields[key];
    const errorText = validate(input.value);
    setFieldState(key, errorText);
    return !errorText;
  };

  // Live validation on blur, and re-validate on input once touched
  Object.keys(fields).forEach((key) => {
    const { input } = fields[key];
    let touched = false;

    input.addEventListener('blur', () => {
      touched = true;
      validateField(key);
    });

    input.addEventListener('input', () => {
      if (touched) validateField(key);
    });
  });

  // Live character counter for the message field
  const messageInput = fields.message.input;
  const charCount = document.getElementById('charCount');

  messageInput.addEventListener('input', () => {
    const len = messageInput.value.trim().length;
    charCount.textContent = len >= 20 ? `${len} characters — looks good!` : `${len} / 20 min characters`;
    charCount.classList.toggle('valid', len >= 20);
  });

  // Phone field: strip non-digit characters as the user types
  fields.phone.input.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^\d]/g, '');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const results = Object.keys(fields).map((key) => validateField(key));
    const allValid = results.every(Boolean);

    if (!allValid) {
      // Focus the first invalid field for accessibility
      const firstInvalidKey = Object.keys(fields).find(
        (key) => fields[key].input.closest('.input-group').classList.contains('has-error')
      );
      if (firstInvalidKey) fields[firstInvalidKey].input.focus();
      return;
    }

    // Simulate async submission
    sendBtn.classList.add('is-loading');
    sendBtn.disabled = true;

    setTimeout(() => {
      sendBtn.classList.remove('is-loading');
      sendBtn.disabled = false;

      // Reset form + field states
      form.reset();
      Object.keys(fields).forEach((key) => {
        const group = fields[key].input.closest('.input-group');
        group.classList.remove('has-error', 'has-success');
        fields[key].error.textContent = '';
      });
      charCount.textContent = '0 / 20 min characters';
      charCount.classList.remove('valid');

      // Show success toast
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3800);
    }, 1400);
  });

});
