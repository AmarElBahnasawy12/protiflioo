// Typing effect in the hero section
const typingElement = document.getElementById('typing-text');
const roles = ['Software Tester', 'Full Stack PHP Developer', 'UI/UX Designer'];
const TYPING_SPEED = 90;
const ERASING_SPEED = 55;
const DELAY_BETWEEN = 1300;
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (!isDeleting) {
    typingElement.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, DELAY_BETWEEN);
      return;
    }
  } else {
    typingElement.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  const speed = isDeleting ? ERASING_SPEED : TYPING_SPEED;
  setTimeout(typeLoop, speed);
}

// Smooth scroll helper
function smoothScrollTo(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;
  const offset = document.querySelector('.navbar')?.offsetHeight || 0;
  const rect = target.getBoundingClientRect();
  const offsetTop = rect.top + window.scrollY - (offset - 8);

  window.scrollTo({
    top: offsetTop,
    behavior: 'smooth',
  });
}

// Intersection Observer for scroll reveal and timeline
function setupScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        } else {
          entry.target.classList.remove('in-view');
        }
      });
    },
    {
      threshold: 0.16,
    },
  );

  revealElements.forEach((el) => observer.observe(el));

  const timelineWrapper = document.querySelector('.timeline-wrapper');
  if (timelineWrapper) {
    const timelineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            timelineWrapper.classList.add('is-visible');
            timelineObserver.unobserve(timelineWrapper);
          }
        });
      },
      { threshold: 0.3 },
    );
    timelineObserver.observe(timelineWrapper);
  }
}

// Navbar active link on scroll
function setupActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-scroll]');

  const setActiveLink = () => {
    let currentSectionId = '';

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) {
        currentSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      const id = href.replace('#', '');
      if (id === currentSectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();
}

// Ripple effect for buttons
function setupRippleButtons() {
  const rippleButtons = document.querySelectorAll('.ripple');

  rippleButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const rect = btn.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      btn.style.setProperty('--x', `${x}%`);
      btn.style.setProperty('--y', `${y}%`);

      btn.classList.remove('is-rippling');
      // Force reflow to restart animation
      void btn.offsetWidth;
      btn.classList.add('is-rippling');

      setTimeout(() => {
        btn.classList.remove('is-rippling');
      }, 450);
    });
  });
}

// Theme toggle with localStorage
function setupThemeToggle() {
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const storedTheme = localStorage.getItem('amar-theme');
  const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');

  document.body.dataset.theme = initialTheme;

  const toggleBtn = document.querySelector('.theme-toggle');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = document.body.dataset.theme === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    document.body.dataset.theme = next;
    localStorage.setItem('amar-theme', next);
  });
}

// Navigation interactions (smooth scroll & mobile)
function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link[data-scroll]');
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        event.preventDefault();
        smoothScrollTo(href);

        const navMobile = document.querySelector('.nav-mobile');
        const navToggle = document.querySelector('.nav-toggle');
        if (navMobile && navToggle && navMobile.classList.contains('is-open')) {
          navMobile.classList.remove('is-open');
          navToggle.classList.remove('is-open');
        }
      }
    });
  });

  const projectButton = document.querySelector('[data-scroll-to="#projects"]');
  if (projectButton) {
    projectButton.addEventListener('click', () => smoothScrollTo('#projects'));
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navMobile = document.querySelector('.nav-mobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('is-open');
      navMobile.classList.toggle('is-open');
    });
  }
}

// Footer year
function setCurrentYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
}

// Background parallax tied to scroll
function setupBackgroundParallax() {
  const update = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    document.documentElement.style.setProperty('--scroll-offset', String(scrollY));
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  typeLoop();
  setupScrollAnimations();
  setupActiveNavLinks();
  setupRippleButtons();
  setupThemeToggle();
  setupNavigation();
  setCurrentYear();
  setupBackgroundParallax();
});

