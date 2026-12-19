document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme toggle with localStorage and system preference fallback
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#0F141C' : '#F9FBFD');
    }
  };

  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  let themeTransitionTimer = null;
  let themeToggleAnimTimer = null;

  const triggerClickEffect = (el, event) => {
    if (!el) return;

    el.classList.remove('is-clicked');
    void el.offsetWidth;
    el.classList.add('is-clicked');
    setTimeout(() => el.classList.remove('is-clicked'), 400);

    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.className = 'nav-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;

    const clickX = event && event.clientX ? event.clientX - rect.left : rect.width / 2;
    const clickY = event && event.clientY ? event.clientY - rect.top : rect.height / 2;
    ripple.style.left = `${clickX - size / 2}px`;
    ripple.style.top = `${clickY - size / 2}px`;

    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  };

  if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
      const currentTheme = htmlEl.getAttribute('data-theme') || 'light';
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

      themeToggle.classList.remove('is-toggling');
      void themeToggle.offsetWidth;
      themeToggle.classList.add('is-toggling');
      clearTimeout(themeToggleAnimTimer);
      themeToggleAnimTimer = setTimeout(() => {
        themeToggle.classList.remove('is-toggling');
      }, 500);

      const rect = themeToggle.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'nav-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      const clickX = e && e.clientX ? e.clientX - rect.left : rect.width / 2;
      const clickY = e && e.clientY ? e.clientY - rect.top : rect.height / 2;
      ripple.style.left = `${clickX - size / 2}px`;
      ripple.style.top = `${clickY - size / 2}px`;
      themeToggle.appendChild(ripple);
      setTimeout(() => ripple.remove(), 580);

      htmlEl.classList.add('theme-transitioning');
      clearTimeout(themeTransitionTimer);
      themeTransitionTimer = setTimeout(() => {
        htmlEl.classList.remove('theme-transitioning');
      }, 460);

      applyTheme(nextTheme);
    });
  }

  // Mobile navigation drawer with Escape focus return
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMobileMenu = (restoreFocus = false) => {
    if (!navMenu || !mobileToggle) return;
    const wasOpen = navMenu.classList.contains('open');
    navMenu.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.setAttribute('aria-label', 'Buka menu navigasi');
    if (restoreFocus && wasOpen) {
      mobileToggle.focus();
    }
  };

  let mobileToggleAnimTimer = null;

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');

      mobileToggle.classList.remove('is-toggling');
      void mobileToggle.offsetWidth;
      mobileToggle.classList.add('is-toggling');
      clearTimeout(mobileToggleAnimTimer);
      mobileToggleAnimTimer = setTimeout(() => {
        mobileToggle.classList.remove('is-toggling');
      }, 500);

      const rect = mobileToggle.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'nav-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      const clickX = e && e.clientX ? e.clientX - rect.left : rect.width / 2;
      const clickY = e && e.clientY ? e.clientY - rect.top : rect.height / 2;
      ripple.style.left = `${clickX - size / 2}px`;
      ripple.style.top = `${clickY - size / 2}px`;
      mobileToggle.appendChild(ripple);
      setTimeout(() => ripple.remove(), 580);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => closeMobileMenu(false));
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        closeMobileMenu(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu(true);
    });
  }

  // Navbar active indicator, surface sync, and anchor scroll
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  let activeScrollAnimation = null;
  let isProgrammaticScroll = false;

  let navIndicator = null;
  if (navMenu) {
    navIndicator = document.createElement('span');
    navIndicator.className = 'nav-indicator';
    navIndicator.setAttribute('aria-hidden', 'true');
    navMenu.prepend(navIndicator);
  }

  const moveNavIndicator = (activeLink) => {
    if (!navIndicator || !navMenu || navMenu.classList.contains('open')) return;
    if (!activeLink || window.innerWidth < 860) {
      navIndicator.style.opacity = '0';
      return;
    }

    navIndicator.style.width = `${activeLink.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    navIndicator.style.opacity = '1';
  };

  const setActiveNavLink = (targetHref) => {
    let matchedLink = null;
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === targetHref;
      link.classList.toggle('active', isMatch);
      if (isMatch) matchedLink = link;
    });
    moveNavIndicator(matchedLink);
  };

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const smoothScrollTo = (targetEl) => {
    if (!targetEl) return;

    if (activeScrollAnimation) {
      cancelAnimationFrame(activeScrollAnimation);
      activeScrollAnimation = null;
    }

    const navOffset = (navbar ? navbar.offsetHeight : 70) + 20;
    const startY = window.scrollY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    let rawTargetY = 0;
    if (targetEl.id !== 'home') {
      const contentEl = targetEl.querySelector('.container') || targetEl;
      rawTargetY = contentEl.getBoundingClientRect().top + startY - navOffset;
    }

    const targetY = Math.min(maxScroll, Math.max(0, rawTargetY));
    const distance = targetY - startY;

    if (Math.abs(distance) < 4) return;

    const duration = Math.min(1050, Math.max(700, Math.abs(distance) * 0.5));
    const startTime = performance.now();
    isProgrammaticScroll = true;

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));

      if (progress < 1) {
        activeScrollAnimation = requestAnimationFrame(step);
      } else {
        activeScrollAnimation = null;
        isProgrammaticScroll = false;
      }
    };

    activeScrollAnimation = requestAnimationFrame(step);
  };

  // Stop programmatic scroll if user scrolls manually mid-flight
  const cancelAutoScroll = () => {
    if (activeScrollAnimation) {
      cancelAnimationFrame(activeScrollAnimation);
      activeScrollAnimation = null;
      isProgrammaticScroll = false;
    }
  };
  window.addEventListener('wheel', cancelAutoScroll, { passive: true });
  window.addEventListener('touchstart', cancelAutoScroll, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#' || targetId === '#main-content') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      if (
        anchor.classList.contains('nav-link') ||
        anchor.classList.contains('nav-cta') ||
        anchor.classList.contains('btn')
      ) {
        triggerClickEffect(anchor, e);
      }

      setActiveNavLink(targetId);
      closeMobileMenu(false);
      smoothScrollTo(targetEl);

      if (history.pushState) {
        history.pushState(null, '', targetId);
      }
    });
  });

  // Click ripple & pop feedback for non-anchor buttons (e.g., Unduh CV, Kirim Email, Kirim Pesan)
  document.querySelectorAll('.btn:not([href^="#"])').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (!btn.disabled) {
        triggerClickEffect(btn, e);
      }
    });
  });

  window.addEventListener('resize', () => {
    moveNavIndicator(document.querySelector('.nav-link.active'));
  });

  const updateNavSurface = (scrollY) => {
    if (!navbar) return;
    const probeY = scrollY + (navbar.offsetHeight || 70) * 0.55;
    let surface = 'hero';

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (probeY >= top && probeY < bottom) {
        if (section.classList.contains('hero') || section.classList.contains('contact-section')) {
          surface = 'hero';
        } else if (section.classList.contains('section-tinted')) {
          surface = 'tinted';
        } else {
          surface = 'page';
        }
      }
    });

    navbar.setAttribute('data-nav-surface', surface);
  };

  const updateNavOnScroll = () => {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 12);
    }

    updateNavSurface(scrollY);

    if (isProgrammaticScroll) return;

    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 130;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    setActiveNavLink(currentSectionId ? `#${currentSectionId}` : '');
  };

  window.addEventListener('scroll', updateNavOnScroll, { passive: true });
  updateNavOnScroll();

  // Per-element reveal animation on initial load and first scroll into view
  const revealSelector = [
    '.hero-title',
    '.hero-role',
    '.hero-bio',
    '.hero-actions',
    '.hero-card-wrap',
    '.section-index',
    '.section-title',
    '.section-subtitle',
    '.about-body > p',
    '.pillar-item',
    '.skill-col',
    '.skills-footer .block-label',
    '.tool-item',
    '.exp-item',
    '.education-card',
    '.credential-card',
    '.contact-lead',
    '.contact-item',
    '.contact-form h3',
    '.contact-form .form-group',
    '.contact-form button[type="submit"]',
    '.footer-copy',
  ].join(', ');

  const revealTargets = Array.from(document.querySelectorAll(revealSelector));

  if (!('IntersectionObserver' in window)) {
    htmlEl.classList.remove('reveal-ready');
    revealTargets.forEach((el) => el.classList.add('is-revealed'));
  } else if (revealTargets.length > 0) {
    htmlEl.classList.add('reveal-ready');

    const revealBatch = (elements) => {
      elements.forEach((el, idx) => {
        if (el.classList.contains('is-visible') || el.classList.contains('is-revealed')) return;
        const step = el.classList.contains('tool-item') ? 0.045 : 0.075;
        const delay = Math.min(idx * step, 0.42);
        el.style.setProperty('--reveal-delay', `${delay.toFixed(3)}s`);
        el.classList.add('is-visible');
        el.addEventListener(
          'animationend',
          () => {
            el.classList.remove('is-visible');
            el.classList.add('is-revealed');
            el.style.removeProperty('--reveal-delay');
          },
          { once: true }
        );
      });
    };

    const elementObserver = new IntersectionObserver(
      (entries, observer) => {
        const visibleBatch = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target);

        if (visibleBatch.length > 0) {
          visibleBatch.sort((a, b) => revealTargets.indexOf(a) - revealTargets.indexOf(b));
          revealBatch(visibleBatch);
          visibleBatch.forEach((el) => observer.unobserve(el));
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const initialBatch = [];
    revealTargets.forEach((el) => {
      el.classList.add('reveal-item');
      const rect = el.getBoundingClientRect();
      const inInitialView = rect.top < window.innerHeight - 24 && rect.bottom > 0;
      if (inInitialView) {
        initialBatch.push(el);
      } else {
        elementObserver.observe(el);
      }
    });

    if (initialBatch.length > 0) {
      revealBatch(initialBatch);
    }
  }

  // Copy email button
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const textToCopy = copyEmailBtn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        copyEmailBtn.textContent = 'Tersalin';
        copyEmailBtn.classList.add('copied');
      } catch {
        copyEmailBtn.textContent = 'Gagal';
      }

      setTimeout(() => {
        copyEmailBtn.textContent = 'Salin';
        copyEmailBtn.classList.remove('copied');
      }, 2000);
    });
  }

  // Contact form validation and FormSubmit AJAX submission
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const submitBtnText = submitBtn ? submitBtn.querySelector('span') : null;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (contactForm._honey && contactForm._honey.value) {
        return;
      }

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formFeedback.className = 'form-feedback';

      if (!name || !email || !message) {
        formFeedback.textContent = 'Perhatian: Mohon lengkapi nama, email, dan pesan terlebih dahulu.';
        formFeedback.classList.add('error');
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.textContent = 'Perhatian: Format alamat email belum valid.';
        formFeedback.classList.add('error');
        return;
      }

      if (window.location.protocol === 'file:') {
        formFeedback.textContent =
          'Perhatian: Form membutuhkan server HTTP/HTTPS (localhost atau hosting) untuk mengirim pesan.';
        formFeedback.classList.add('error');
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitBtnText) submitBtnText.textContent = 'Mengirim...';
      formFeedback.textContent = 'Sedang mengirim pesan...';

      try {
        const response = await fetch('https://formsubmit.co/ajax/techfazditt@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: 'Pesan Baru dari Portfolio Faizal',
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const result = await response.json();

        if (response.ok && (result.success === 'true' || result.success === true)) {
          formFeedback.textContent = `Berhasil: Terima kasih, ${name}. Pesan Anda sudah terkirim.`;
          formFeedback.classList.add('success');
          contactForm.reset();
        } else {
          throw new Error(result.message || 'Gagal mengirim pesan.');
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error && error.message && error.message !== 'Failed to fetch'
            ? error.message
            : 'Maaf, pesan gagal terkirim. Silakan coba lagi atau kirim langsung ke techfazditt@gmail.com.';
        formFeedback.textContent = `Gagal: ${errorMessage}`;
        formFeedback.classList.add('error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.textContent = 'Kirim Pesan';
      }
    });
  }
});
