/* =============================================
   KOUSALYA R J — PORTFOLIO JAVASCRIPT
   Premium Sky Blue Theme  |  2025
   ============================================= */
'use strict';

/* ══════════════════════════════════════════════
   PRELOADER
══════════════════════════════════════════════ */
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  setTimeout(() => {
    pre.classList.add('out');
    pre.addEventListener('transitionend', () => pre.remove(), { once: true });
    initAll();
  }, 1000);
});

function initAll() {
  spawnParticles();
  startTypewriter();
  initReveal();
  initSkillBars();
  initNavbar();
  initHamburger();
  initSmoothScroll();
  initActiveNav();
  initBTT();
  initContactForm();
  initThemeToggle();
}

/* ══════════════════════════════════════════════
   PARTICLES
══════════════════════════════════════════════ */
function spawnParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const palette = ['#38bdf8','#0284c7','#bae6fd','#7dd3fc','#0ea5e9','#e0f2fe'];

  for (let i = 0; i < 35; i++) {
    const p   = document.createElement('div');
    p.className = 'pt';
    const sz  = Math.random() * 5 + 1.5;
    const col = palette[Math.floor(Math.random() * palette.length)];
    Object.assign(p.style, {
      width  : sz + 'px',
      height : sz + 'px',
      background : col,
      left   : Math.random() * 100 + '%',
      bottom : '-6px',
      '--dur': (Math.random() * 12 + 8) + 's',
      '--del': (Math.random() * 10) + 's',
      '--op' : (Math.random() * 0.4 + 0.1).toFixed(2),
      animationDelay: (Math.random() * 10) + 's',
    });
    container.appendChild(p);
  }
}

/* ══════════════════════════════════════════════
   TYPEWRITER
══════════════════════════════════════════════ */
function startTypewriter() {
  const el = document.getElementById('typedRole');
  if (!el) return;

  const phrases = [
    'Engineering Student',
    'AI Enthusiast',
    'Java Developer',
    'Problem Solver',
    'Software Developer',
    'Future Engineer',
  ];

  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const word = phrases[pi];
    el.textContent = deleting ? word.slice(0, --ci) : word.slice(0, ++ci);

    let delay = deleting ? 55 : 95;
    if (!deleting && ci === word.length) { delay = 2200; deleting = true; }
    else if (deleting && ci === 0)       { deleting = false; pi = (pi + 1) % phrases.length; delay = 350; }

    setTimeout(tick, delay);
  }
  tick();
}

/* ══════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════ */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (!e.isIntersecting) return;
      // Stagger siblings
      const siblings = [...e.target.parentElement.querySelectorAll('.reveal')];
      const idx      = siblings.indexOf(e.target);
      setTimeout(() => e.target.classList.add('visible'), idx * 80);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
}

/* ══════════════════════════════════════════════
   SKILL BARS
══════════════════════════════════════════════ */
function initSkillBars() {
  const bars = document.querySelectorAll('.sk-fill');
  if (!bars.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      setTimeout(() => {
        e.target.style.width = e.target.dataset.w + '%';
      }, 200);
      io.unobserve(e.target);
    });
  }, { threshold: 0.4 });

  bars.forEach(b => io.observe(b));
}

/* ══════════════════════════════════════════════
   NAVBAR SCROLL
══════════════════════════════════════════════ */
function initNavbar() {
  const nav = document.getElementById('navbar');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ══════════════════════════════════════════════
   HAMBURGER
══════════════════════════════════════════════ */
function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('open');
    menu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      btn.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ══════════════════════════════════════════════
   SMOOTH SCROLL (offset for fixed nav)
══════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href   = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ══════════════════════════════════════════════
   ACTIVE NAV LINK
══════════════════════════════════════════════ */
function initActiveNav() {
  const links    = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function update() {
    const pos = window.scrollY + 100;
    sections.forEach(sec => {
      const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
      if (!link) return;
      const inView = pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight;
      link.classList.toggle('active', inView);
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ══════════════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════════════ */
function initBTT() {
  const btn = document.getElementById('btt');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 450);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══════════════════════════════════════════════
   CONTACT FORM
══════════════════════════════════════════════ */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const fields = [
    { id:'fname',    errId:'nameErr',    test: v => v.trim().length >= 2,         msg:'Please enter your full name.' },
    { id:'femail',   errId:'emailErr',   test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg:'Please enter a valid email address.' },
    { id:'fsubject', errId:'subjectErr', test: v => v.trim().length >= 3,         msg:'Please enter a subject.' },
    { id:'fmessage', errId:'messageErr', test: v => v.trim().length >= 10,        msg:'Message must be at least 10 characters.' },
  ];

  // Live clear on input
  fields.forEach(({ id, errId }) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      document.getElementById(errId).textContent = '';
      el.closest('.cform-field')?.classList.remove('err');
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    fields.forEach(({ id, errId, test, msg }) => {
      const el    = document.getElementById(id);
      const errEl = document.getElementById(errId);
      const field = el.closest('.cform-field');
      if (!test(el.value)) {
        errEl.textContent = msg;
        field?.classList.add('err');
        valid = false;
      } else {
        errEl.textContent = '';
        field?.classList.remove('err');
      }
    });

    if (!valid) return;

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    setTimeout(() => {
      form.reset();
      success.classList.add('show');
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1600);
  });
}

/* ══════════════════════════════════════════════
   DARK / LIGHT MODE TOGGLE
══════════════════════════════════════════════ */
function initThemeToggle() {
  const btn  = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  if (!btn) return;

  // Respect system preference or saved choice
  const saved = localStorage.getItem('krj-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (saved === 'dark' || (!saved && prefersDark)) {
    document.body.classList.add('dark');
    icon.className = 'fas fa-sun';
  }

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('krj-theme', isDark ? 'dark' : 'light');
  });
}

/* ══════════════════════════════════════════════
   NAVBAR TRANSPARENT → SOLID on hero exit
   (subtle parallax feel)
══════════════════════════════════════════════ */
(function heroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const ratio = Math.min(window.scrollY / (hero.offsetHeight * 0.4), 1);
    // Already handled by .scrolled class — no extra needed
    void ratio;
  }, { passive: true });
})();
