// shared.js: builds the nav and footer on every page and runs shared behavior.
// Site-wide link, name, address and hours changes go here.

const SITE = {
  name: "GloryBer's",
  sub: 'Learning Academy',
  fullName: "GloryBer's Learning Academy",
  street: '7408 Fairchild Dr',
  cityLine: 'Alexandria, VA 22306',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=7408+Fairchild+Dr+Alexandria+VA+22306',
  phone: '(571) 347-7360',
  phoneHref: 'tel:5713477360',
  email: 'info@gloryberacademy.com',
  hours: 'Mon to Fri, 7:30 AM to 5 PM'
};

function getNavHTML(activePage) {
  const pages = [
    { href: 'index.html',      label: 'Home' },
    { href: 'founders.html',   label: 'Our Founders' },
    { href: 'programs.html',   label: 'Programs' },
    { href: 'activities.html', label: 'Activities' },
    { href: 'gallery.html',    label: 'Gallery' },
  ];

  const current = (href) => href === activePage ? ' aria-current="page"' : '';
  const links = pages.map(p => `<li><a href="${p.href}"${current(p.href)}>${p.label}</a></li>`).join('');

  return `
  <a class="skip-link" lang="en" href="#main">Skip to main content</a>
  <header lang="en">
    <nav class="site-nav" aria-label="Main">
      <a href="index.html" class="nav-logo">
        <span class="logo-mark" aria-hidden="true">G</span>
        <span class="logo-text">
          <span class="logo-name">${SITE.name}</span>
          <span class="logo-sub">${SITE.sub}</span>
        </span>
        <span class="sr-only">, home</span>
      </a>
      <ul class="nav-links" id="nav-links">
        ${links}
        <li><a href="espanol.html" class="nav-esp" lang="es"${current('espanol.html')}>En Español</a></li>
        <li><a href="contact.html" class="nav-cta"${current('contact.html')}>Schedule a Visit</a></li>
      </ul>
      <button class="hamburger" id="hamburger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
  </header>

  <div class="mobile-menu" id="mobile-menu" lang="en" role="dialog" aria-modal="true" aria-label="Site menu">
    <button class="mobile-menu-close" id="mobile-menu-close" type="button" aria-label="Close menu">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>
    </button>
    <div class="mobile-menu-logo" aria-hidden="true">${SITE.name}<span>${SITE.sub}</span></div>
    <ul class="mobile-nav-links">
      ${pages.map(p => `<li><a href="${p.href}"${current(p.href)}>${p.label}</a></li>`).join('')}
      <li><a href="espanol.html" lang="es"${current('espanol.html')}>En Español</a></li>
      <li><a href="careers.html"${current('careers.html')}>Careers</a></li>
      <li><a href="contact.html" class="mobile-cta">Schedule a Visit</a></li>
    </ul>
    <div class="mobile-menu-contact">
      <a href="${SITE.phoneHref}">${SITE.phone}</a>
      <address>${SITE.street}, ${SITE.cityLine}</address>
      <span>${SITE.hours}</span>
    </div>
  </div>
  <div class="mobile-overlay" id="mobile-overlay"></div>`;
}

function getFooterHTML() {
  const year = new Date().getFullYear();
  return `
  <footer lang="en">
    <div class="footer-inner">
      <div class="footer-top">
        <div>
          <p class="footer-brand">${SITE.name}<span>${SITE.sub}</span></p>
          <p class="footer-desc">A bilingual early learning academy in Alexandria, VA, dedicated to nurturing the growth, development, and happiness of every child, in English and in Spanish.</p>
        </div>
        <div class="footer-col">
          <h2>Explore</h2>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="founders.html">Our Founders</a></li>
            <li><a href="programs.html">Programs</a></li>
            <li><a href="activities.html">Activities</a></li>
            <li><a href="gallery.html">Gallery</a></li>
            <li><a href="careers.html">Careers</a></li>
            <li><a href="espanol.html" lang="es">En Español</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h2>Visit Us</h2>
          <address>
            ${SITE.street}<br/>${SITE.cityLine}<br/>
            <a href="${SITE.mapsUrl}" target="_blank" rel="noopener">Get directions<span class="sr-only"> (opens in a new tab)</span></a>
          </address>
          <ul style="margin-top:18px;">
            <li><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li>${SITE.hours}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© ${year} ${SITE.fullName}. All rights reserved.</p>
        <p>Alexandria, Virginia</p>
      </div>
    </div>
  </footer>`;
}

function initShared(activePage) {
  document.documentElement.classList.remove('no-js');
  document.body.insertAdjacentHTML('afterbegin', getNavHTML(activePage));
  document.body.insertAdjacentHTML('beforeend', getFooterHTML());

  // If a page has no <main>, mark its content region so the skip link works
  if (!document.getElementById('main')) {
    const m = document.querySelector('main') || document.querySelector('section, .page-header');
    if (m) { m.id = 'main'; m.setAttribute('tabindex', '-1'); }
  }

  // ----- Mobile menu (accessible dialog) -----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const closeBtn = document.getElementById('mobile-menu-close');
  const focusable = () => mobileMenu.querySelectorAll('a[href], button:not([disabled])');

  function openMenu() {
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtn.focus(), 50);
  }
  function closeMenu(returnFocus = true) {
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (returnFocus) hamburger.focus();
  }

  hamburger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', () => closeMenu());
  mobileOverlay.addEventListener('click', () => closeMenu());
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu(false)));

  document.addEventListener('keydown', (e) => {
    if (!mobileMenu.classList.contains('open')) return;
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key === 'Tab') {
      const items = focusable();
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ----- Dynamic background (decorative, can be paused) -----
  initAmbient();

  // Stagger items that sit side by side in the same row or grid
  document.querySelectorAll('.reveal').forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    if (sibs.length > 1) el.style.setProperty('--i', Math.min(sibs.indexOf(el), 6));
  });

  // ----- Scroll reveal -----
  const reveals = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(el => observer.observe(el));
    // Anything reached by keyboard focus is shown right away
    document.addEventListener('focusin', (e) => {
      const r = e.target.closest && e.target.closest('.reveal');
      if (r) r.classList.add('visible');
    });
  }

  // ----- Star ratings: read as "5 out of 5 stars" -----
  document.querySelectorAll('.stars').forEach(s => {
    const n = (s.textContent.match(/★/g) || []).length;
    if (n) {
      const es = document.documentElement.lang === 'es';
      s.setAttribute('role', 'img');
      s.setAttribute('aria-label', es ? `${n} de 5 estrellas` : `${n} out of 5 stars`);
    }
  });

  // ----- Decorative emoji inside icon badges are hidden from screen readers -----
  document.querySelectorAll('.why-icon, .program-emoji, .icon, .sv-icon, .enroll-icon, .schedule-emoji, .contact-item-icon, .success-icon, .about-avatar, .founder-avatar')
    .forEach(el => el.setAttribute('aria-hidden', 'true'));

  // ----- Links that open a new tab say so -----
  document.querySelectorAll('a[target="_blank"]').forEach(a => {
    if (!a.querySelector('.sr-only')) {
      a.insertAdjacentHTML('beforeend', '<span class="sr-only"> (opens in a new tab)</span>');
    }
    if (!a.rel) a.rel = 'noopener';
  });

  // ----- Testimonial slider (if the page has one) -----
  initReviewSlider();
}

// Animated geometric background behind the hero, page headers and banners.
// Decorative only: hidden from screen readers, off for "reduce motion",
// and a visible button lets anyone pause it (WCAG 2.2.2).
function initAmbient() {
  const hosts = document.querySelectorAll('#hero, #inicio, .page-header, .slogan-banner, .cta-banner, .testimonials-section');
  if (!hosts.length) return;
  const es = document.documentElement.lang === 'es';
  hosts.forEach(h => {
    const dark = h.matches('.slogan-banner, .testimonials-section');
    h.classList.add('has-ambient');
    h.insertAdjacentHTML('afterbegin',
      `<div class="ambient${dark ? ' ambient-dark' : ''}" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b><b></b><b></b></div>`);
  });

  let paused = false;
  try { paused = localStorage.getItem('gla-motion') === 'paused'; } catch (e) {}
  const apply = () => document.documentElement.classList.toggle('motion-paused', paused);
  apply();

  const label = () => paused ? (es ? 'Reanudar movimiento del fondo' : 'Play background motion') : (es ? 'Pausar movimiento del fondo' : 'Pause background motion');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'motion-toggle';
  const draw = () => {
    btn.setAttribute('aria-pressed', String(paused));
    btn.innerHTML = (paused
      ? '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>')
      + `<span>${label()}</span>`;
  };
  draw();
  btn.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('gla-motion', paused ? 'paused' : 'playing'); } catch (e) {}
    apply(); draw();
  });
  hosts[0].appendChild(btn);
}

// Manual review slider: arrow buttons and keyboard scrolling, no autoplay
function initReviewSlider() {
  const viewport = document.getElementById('reviewCarousel');
  if (!viewport) return;
  const prev = document.getElementById('reviewPrev');
  const next = document.getElementById('reviewNext');
  const step = () => {
    const card = viewport.querySelector('.testimonial-card');
    return card ? card.getBoundingClientRect().width + 24 : 380;
  };
  const update = () => {
    if (!prev || !next) return;
    prev.disabled = viewport.scrollLeft <= 4;
    next.disabled = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 4;
  };
  if (prev) prev.addEventListener('click', () => viewport.scrollBy({ left: -step(), behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => viewport.scrollBy({ left: step(), behavior: 'smooth' }));
  viewport.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

// Expand or collapse the long featured review
function toggleReview(btn) {
  const id = btn.getAttribute('aria-controls') || 'review-more';
  const more = document.getElementById(id);
  const isOpen = more.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
  const es = document.documentElement.lang === 'es';
  btn.textContent = isOpen ? (es ? 'Mostrar menos' : 'Show less') : (es ? 'Leer reseña completa' : 'Read full review');
}

// Smooth scroll for in-page links (skipped when reduced motion is on)
document.addEventListener('click', (e) => {
  const link = e.target.closest && e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href');
  if (id.length < 2) return;
  const target = document.querySelector(id);
  if (!target) return;
  e.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});
