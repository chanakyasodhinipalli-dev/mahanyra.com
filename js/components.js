/**
 * Mahanyra™ — Reusable Components
 * Header and Footer rendered via JS to avoid duplication across pages.
 */

const SITE_NAV = [
  { label: 'Home', href: 'index.html' },
  { label: 'Programs', href: 'programs.html' },
  { label: 'Courses', href: 'courses.html' },
  { label: 'Why Us', href: 'index.html#differentiation' },
  { label: 'About', href: 'about.html' },
  { label: 'Careers', href: 'careers.html' },
  { label: 'Collaborations', href: 'collaborations.html' },
];

function getCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path;
}

function renderHeader() {
  const currentPage = getCurrentPage();
  const navLinksHTML = SITE_NAV.map(item => {
    const itemPage = item.href.split('#')[0];
    const isActive = currentPage === itemPage || (currentPage === '' && itemPage === 'index.html');
    return `<a href="${item.href}"${isActive ? ' class="active"' : ''}>${item.label}</a>`;
  }).join('');

  const headerHTML = `
    <a href="#main-content" class="skip-to-content">Skip to content</a>
    <nav class="nav" id="main-nav" role="navigation" aria-label="Main navigation">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo" aria-label="Mahanyra Home">MAHANYRA<span>&trade;</span></a>
        <div class="nav-links" id="nav-links" role="menubar">
          ${navLinksHTML}
          <button class="theme-toggle" id="theme-toggle" aria-label="Toggle dark/light theme" title="Toggle theme">
            <span id="theme-icon">&#9790;</span>
          </button>
        </div>
        <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  `;

  const headerEl = document.getElementById('site-header');
  if (headerEl) headerEl.innerHTML = headerHTML;
}

function renderFooter() {
  const currentYear = new Date().getFullYear();
  const footerHTML = `
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="logo">MAHANYRA<span>&trade;</span></div>
        <p>Elite AI & Future-Skills Academy</p>
        <p>Hyderabad, India &bull; Launching 2026</p>
      </div>
      <div class="footer-links" role="navigation" aria-label="Footer navigation">
        <h4>Quick Links</h4>
        <a href="index.html">Home</a>
        <a href="programs.html">Programs</a>
        <a href="courses.html">Courses</a>
        <a href="about.html">About</a>
        <a href="careers.html">Careers</a>
        <a href="collaborations.html">Collaborations</a>
      </div>
      <div class="footer-contact">
        <h4>Get in Touch</h4>
        <p>General: <a href="mailto:hello@mahanyra.com">hello@mahanyra.com</a></p>
        <p>Partnerships: <a href="mailto:partnerships@mahanyra.com">partnerships@mahanyra.com</a></p>
        <p>Careers: <a href="mailto:careers@mahanyra.com">careers@mahanyra.com</a></p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${currentYear} Mahanyra&trade;. All rights reserved. | Building India's AI Generation</p>
    </div>
  `;

  const footerEl = document.getElementById('site-footer');
  if (footerEl) footerEl.innerHTML = footerHTML;
}

// Initialize components
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
});
