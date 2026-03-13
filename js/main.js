/**
 * Mahanyra™ — Main JavaScript
 * Theme toggle, mobile menu, scroll effects, animations
 */

(function() {
  'use strict';

  // ===== THEME MANAGEMENT =====
  const THEME_KEY = 'mahanyra-theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    updateThemeIcon(theme);
  }

  function updateThemeIcon(theme) {
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.textContent = theme === 'dark' ? '\u2600' : '\u263E';
    }
  }

  function initTheme() {
    const theme = getPreferredTheme();
    applyTheme(theme);

    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  // ===== THEME TOGGLE CLICK =====
  // Use document-level delegation so it works regardless of when the button is rendered
  function initThemeToggle() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('#theme-toggle');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // ===== WAIT FOR HEADER TO RENDER, THEN INIT HEADER-DEPENDENT FEATURES =====
  function onHeaderReady(callback) {
    // If the nav already exists, run immediately
    if (document.getElementById('main-nav')) {
      callback();
      return;
    }
    // Otherwise, watch for it to appear
    const observer = new MutationObserver((mutations, obs) => {
      if (document.getElementById('main-nav')) {
        obs.disconnect();
        callback();
      }
    });
    observer.observe(document.body || document.documentElement, { childList: true, subtree: true });
  }

  // ===== MOBILE MENU =====
  function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (!toggle || !links) return;

    function closeMenu() {
      toggle.classList.remove('active');
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', (e) => {
      // Don't let this bubble to the document click handler that closes the menu
      e.stopPropagation();
      const isOpen = links.classList.toggle('open');
      toggle.classList.toggle('active');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu on link click
    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !links.contains(e.target)) {
        closeMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // ===== NAV SCROLL EFFECT =====
  function initNavScroll() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          nav.classList.toggle('scrolled', window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // ===== SCROLL ANIMATIONS =====
  function initScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  // ===== SMOOTH SCROLL FOR HASH LINKS =====
  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href*="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (href.startsWith('#') || (href.includes('#') && href.split('#')[0] === getCurrentPage())) {
        const hash = href.split('#')[1];
        const target = document.getElementById(hash);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', '#' + hash);
        }
      }
    });
  }

  function getCurrentPage() {
    return window.location.pathname.split('/').pop() || 'index.html';
  }

  // ===== INITIALIZATION =====
  // 1. Apply theme immediately to prevent FOUC (flash of unstyled content)
  initTheme();

  // 2. Theme toggle uses event delegation — safe to register early
  initThemeToggle();

  // 3. Wait for DOM and header component to be ready
  document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initSmoothScroll();

    // Wait for components.js to render the header before initializing header-dependent features
    onHeaderReady(() => {
      initMobileMenu();
      initNavScroll();
      // Sync icon now that the header element exists
      updateThemeIcon(getPreferredTheme());
    });
  });
})();
