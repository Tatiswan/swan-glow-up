/* ============================================================
   GLOW UP SWAN — script.js
   ============================================================ */

(function () {
  'use strict';

  /* ===== HEADER: transparente → sólido ao rolar ===== */
  const header    = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav       = document.getElementById('nav');

  function updateHeader() {
    const scrolled = window.scrollY > 60;
    if (scrolled) {
      header.classList.add('scrolled');
      header.classList.remove('header--hero');
    } else {
      header.classList.remove('scrolled');
      header.classList.add('header--hero');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader(); // executa ao carregar


  /* ===== MENU HAMBÚRGUER (mobile) ===== */
  hamburger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('is-open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Fecha o menu ao clicar em qualquer link
  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });


  /* ===== SCROLL SUAVE para links âncora ===== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var offset = header.offsetHeight + 8;
      var top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });


  /* ===== FILTRO DE PRODUTOS POR CATEGORIA ===== */
  var tabs  = document.querySelectorAll('.tab');
  var cards = document.querySelectorAll('.product-card');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      // Atualiza aba ativa
      tabs.forEach(function (t) {
        t.classList.remove('tab--active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('tab--active');
      tab.setAttribute('aria-selected', 'true');

      var filter = tab.dataset.filter;

      // Mostra / esconde cards
      cards.forEach(function (card) {
        var show = filter === 'todos' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });


  /* ===== ANIMAÇÕES AO ROLAR (AOS simples) ===== */
  function initAOS() {
    var elements = document.querySelectorAll('[data-aos]');
    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('aos-in');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(function (el) { observer.observe(el); });
  }


  /* ===== ANIMAÇÕES DE ENTRADA DO HERO ===== */
  function initHeroAnimations() {
    var items = document.querySelectorAll('[data-animate]');
    items.forEach(function (el) {
      var delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
      el.style.animationDelay = delay + 'ms';
    });
  }


  /* ===== INIT ===== */
  document.addEventListener('DOMContentLoaded', function () {
    initAOS();
    initHeroAnimations();
    updateHeader();
  });

})();
