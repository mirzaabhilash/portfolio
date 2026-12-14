/**
 * MIRZA ABHILASH - Portfolio Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, prefersReducedMotion ? 0 : 350);
    });
    // Fallback in case load already fired
    setTimeout(() => preloader.classList.add('hidden'), 1200);
  }

  // 2. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. Typing Animation
  const typingEl = document.getElementById('typing-text');
  const subtitleText = 'B.Tech CSE Student | Aspiring Developer | Tech Enthusiast';
  if (typingEl) {
    if (prefersReducedMotion) {
      typingEl.textContent = subtitleText;
    } else {
      let idx = 0;
      const typeChar = () => {
        if (idx <= subtitleText.length) {
          typingEl.textContent = subtitleText.slice(0, idx);
          idx++;
          setTimeout(typeChar, 45);
        }
      };
      setTimeout(typeChar, 300);
    }
  }

  // 4. Mobile Navigation Toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 5. Header Scroll Shadow & Back-to-Top Button
  const header = document.getElementById('header');
  const backToTop = document.getElementById('back-to-top');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 20);
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 400);
    }

    // Active nav link highlight
    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navItems.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // 6. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 7. Project Filter Tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 8. Certificate Lightbox Modal
  const modal = document.getElementById('cert-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalOrg = document.getElementById('modal-org');
  const modalDate = document.getElementById('modal-date');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const certBtns = document.querySelectorAll('.view-cert-btn');

  const closeModal = () => {
    if (modal) modal.hidden = true;
  };

  certBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!modal) return;
      modalTitle.textContent = btn.dataset.certTitle || 'Certificate';
      modalOrg.textContent = btn.dataset.certOrg || '';
      modalDate.textContent = `Date: ${btn.dataset.certDate || ''}`;
      modal.hidden = false;
      modalClose?.focus();
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  // 9. Contact Form Validation
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');

      const nameErr = document.getElementById('name-error');
      const emailErr = document.getElementById('email-error');
      const subjectErr = document.getElementById('subject-error');
      const messageErr = document.getElementById('message-error');

      let isValid = true;

      [nameErr, emailErr, subjectErr, messageErr].forEach((el) => {
        if (el) el.textContent = '';
      });
      if (formStatus) formStatus.textContent = '';

      if (!name.value.trim()) {
        nameErr.textContent = 'Please enter your name.';
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) {
        emailErr.textContent = 'Please enter a valid email address.';
        isValid = false;
      }

      if (!subject.value.trim()) {
        subjectErr.textContent = 'Please enter a subject.';
        isValid = false;
      }

      if (message.value.trim().length < 10) {
        messageErr.textContent = 'Message should be at least 10 characters.';
        isValid = false;
      }

      if (isValid && formStatus) {
        formStatus.textContent =
          'Form validated! Connect an email service (e.g., Formspree or EmailJS) to enable live delivery.';
        contactForm.reset();
      }
    });
  }
});
