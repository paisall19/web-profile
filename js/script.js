/* ==========================================================================
   PORTFOLIO SOFT PASTEL — SCRIPT.JS
   Vanilla JavaScript: Dark mode, mobile nav, scroll reveal, filter & form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Footer Year
  ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     2. Soft Dark Mode Toggle (with localStorage)
  ------------------------------------------------------------------------ */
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

  if (themeToggle) {
    themeToggle.addEventListener('click', (e) => {
      const currentTheme = htmlEl.getAttribute('data-theme') || 'light';
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

      // Animasi pop + ripple pada tombol dark/light mode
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

      // Aktifkan transisi warna serempak di seluruh elemen agar tidak kaku
      htmlEl.classList.add('theme-transitioning');
      clearTimeout(themeTransitionTimer);

      applyTheme(nextTheme);

      themeTransitionTimer = setTimeout(() => {
        htmlEl.classList.remove('theme-transitioning');
      }, 460);
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMobileMenu = () => {
    if (!navMenu || !mobileToggle) return;
    navMenu.classList.remove('open');
    mobileToggle.setAttribute('aria-expanded', 'false');
  };

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  /* ------------------------------------------------------------------------
     4. Navbar Sliding Indicator, Click Ripple & Smooth Scroll-Down
  ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  let activeScrollAnimation = null;
  let isProgrammaticScroll = false;

  // Buat elemen sliding pill indicator di dalam navbar desktop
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

    const left = activeLink.offsetLeft;
    const width = activeLink.offsetWidth;
    navIndicator.style.width = `${width}px`;
    navIndicator.style.transform = `translateX(${left}px)`;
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

  // Efek ripple & pop halus saat tombol navbar diklik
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

    // Durasi adaptif agar terasa jelas & halus (700ms - 1050ms)
    const duration = Math.min(1050, Math.max(700, Math.abs(distance) * 0.5));
    const startTime = performance.now();
    isProgrammaticScroll = true;

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * easedProgress);

      if (progress < 1) {
        activeScrollAnimation = requestAnimationFrame(step);
      } else {
        activeScrollAnimation = null;
        isProgrammaticScroll = false;
      }
    };

    activeScrollAnimation = requestAnimationFrame(step);
  };

  // Batalkan animasi jika user ikut scroll manual di tengah jalan
  const cancelAutoScroll = () => {
    if (activeScrollAnimation) {
      cancelAnimationFrame(activeScrollAnimation);
      activeScrollAnimation = null;
      isProgrammaticScroll = false;
    }
  };
  window.addEventListener('wheel', cancelAutoScroll, { passive: true });
  window.addEventListener('touchstart', cancelAutoScroll, { passive: true });

  // Terapkan pada semua link navigasi (#about, #skills, #experience, #education, #contact, #home)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      if (anchor.classList.contains('nav-link') || anchor.classList.contains('nav-cta')) {
        triggerClickEffect(anchor, e);
      }

      // Langsung geser pill aktif ke menu yang diklik
      setActiveNavLink(targetId);

      closeMobileMenu();
      smoothScrollTo(targetEl);

      // Update hash URL tanpa lompatan kasar
      if (history.pushState) {
        history.pushState(null, '', targetId);
      }
    });
  });

  window.addEventListener('resize', () => {
    const activeLink = document.querySelector('.nav-link.active');
    moveNavIndicator(activeLink);
  });

  /* ------------------------------------------------------------------------
     4b. Sticky Navbar Shadow & Active Link Highlight
  ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     5. Soft Scroll Reveal
  ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     6. Experience / Projects Category Filter (with Sliding Indicator)
  ------------------------------------------------------------------------ */
  const filterBar = document.querySelector('.filter-bar');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectGrid .exp-card');

  let filterIndicator = null;
  if (filterBar) {
    filterIndicator = document.createElement('span');
    filterIndicator.className = 'filter-indicator';
    filterIndicator.setAttribute('aria-hidden', 'true');
    filterBar.prepend(filterIndicator);
  }

  const moveFilterIndicator = (activeBtn) => {
    if (!filterIndicator || !activeBtn) return;
    filterIndicator.style.width = `${activeBtn.offsetWidth}px`;
    filterIndicator.style.height = `${activeBtn.offsetHeight}px`;
    filterIndicator.style.transform = `translate(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px)`;
    filterIndicator.style.opacity = '1';
  };

  // Posisikan indicator saat halaman selesai dimuat
  const initialActiveFilter = document.querySelector('.filter-btn.active');
  if (initialActiveFilter) {
    requestAnimationFrame(() => moveFilterIndicator(initialActiveFilter));
    window.addEventListener('load', () => moveFilterIndicator(document.querySelector('.filter-btn.active')));
  }

  window.addEventListener('resize', () => {
    moveFilterIndicator(document.querySelector('.filter-btn.active'));
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      const selectedFilter = button.getAttribute('data-filter');

      triggerClickEffect(button, e);

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      moveFilterIndicator(button);

      let visibleIndex = 0;
      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        const shouldShow = selectedFilter === 'all' || cardCategory === selectedFilter;

        card.classList.remove('is-entering');
        card.style.animationDelay = '';

        if (shouldShow) {
          card.classList.remove('is-hidden');
          // Pastikan kartu yang belum ter-reveal tetap tampil saat difilter
          card.classList.add('is-visible');
          void card.offsetWidth;
          card.style.animationDelay = `${visibleIndex * 55}ms`;
          card.classList.add('is-entering');
          visibleIndex += 1;
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Copy Email Micro-Interaction
  ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const textToCopy = copyEmailBtn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        copyEmailBtn.textContent = 'Tersalin!';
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

  /* ------------------------------------------------------------------------
     8. Contact Form Validation & FormSubmit AJAX Submission
  ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const submitBtnText = submitBtn ? submitBtn.querySelector('span') : null;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Abaikan jika field honeypot terisi (indikasi bot spam)
      if (contactForm._honey && contactForm._honey.value) {
        return;
      }

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formFeedback.className = 'form-feedback';

      if (!name || !email || !message) {
        formFeedback.textContent = 'Mohon lengkapi nama, email, dan pesan terlebih dahulu.';
        formFeedback.classList.add('error');
        return;
      }

      if (!emailPattern.test(email)) {
        formFeedback.textContent = 'Format alamat email belum valid.';
        formFeedback.classList.add('error');
        return;
      }

      if (window.location.protocol === 'file:') {
        formFeedback.textContent =
          'Form membutuhkan server HTTP/HTTPS (localhost atau hosting) untuk mengirim pesan.';
        formFeedback.classList.add('error');
        return;
      }

      // Loading state pada tombol kirim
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
          formFeedback.textContent = `Terima kasih, ${name}! Pesan Anda berhasil terkirim.`;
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
        formFeedback.textContent = errorMessage;
        formFeedback.classList.add('error');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.textContent = 'Kirim Pesan';
      }
    });
  }
});
