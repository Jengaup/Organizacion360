/* ============================================================
   Organiza360 — interacciones de la página
   ============================================================ */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var nav = document.getElementById('main-nav');
  var toggle = document.getElementById('nav-toggle');
  var floating = document.querySelector('.floating-cta');

  /* --- Header shadow + floating CTA on scroll --- */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('scrolled', y > 10);
    if (floating) floating.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Mobile menu --- */
  function closeMenu() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  /* --- Reveal on scroll --- */
  var revealEls = document.querySelectorAll(
    '.value-card, .audience-list li, .service-item, .exp-card, .tech-card, ' +
    '.why-card, .section-head, .spaces-copy, .contact-form, .hero-card'
  );
  revealEls.forEach(function (el) { el.classList.add('reveal'); });

  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    // Safety net: never leave content hidden if the observer misses an element.
    window.setTimeout(revealAll, 2600);
  } else {
    revealAll();
  }

  /* --- Current year --- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --- Contact form (opens email client with prefilled message) --- */
  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var nombre = encodeURIComponent(form.nombre.value.trim());
      var email = form.email.value.trim();
      var telefono = encodeURIComponent(form.telefono.value.trim());
      var mensaje = form.mensaje.value.trim();

      var subject = encodeURIComponent('Solicitud de consulta — ' + form.nombre.value.trim());
      var body = encodeURIComponent(
        'Hola Ana, me gustaría solicitar una consulta.\n\n' +
        'Nombre: ' + form.nombre.value.trim() + '\n' +
        'Correo: ' + email + '\n' +
        'Teléfono: ' + form.telefono.value.trim() + '\n\n' +
        'Mensaje:\n' + mensaje
      );

      window.location.href =
        'mailto:torresanamaris@yahoo.com?subject=' + subject + '&body=' + body;

      note.textContent = '¡Gracias! Se abrirá tu correo para enviar el mensaje.';
      form.reset();
    });
  }
})();
