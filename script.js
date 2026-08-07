/* ============================================================
   Organiza360 — interacciones de la página
   ============================================================ */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var nav = document.getElementById('main-nav');
  var toggle = document.getElementById('nav-toggle');
  var floating = document.querySelector('.floating-stack');

  /* ============================================================
     Traducción ES / EN
     ============================================================ */
  var I18N = {
    en: {
      "brand.tagline": "Organization · Administration · Efficiency",
      "nav.services": "Services",
      "nav.audience": "Who it's for",
      "nav.experience": "Experience",
      "nav.testimonials": "Testimonials",
      "nav.faq": "FAQ",
      "nav.contact": "Contact me",

      "hero.eyebrow": "360° organization solutions",
      "hero.h1": "We transform your office,<br><span class='accent'>optimize your time</span><br>and drive your success.",
      "hero.lead": "Comprehensive <strong>administrative, technological and digital</strong> organization solutions for professionals and businesses that want to grow.",
      "hero.cta1": "Request your free consultation",
      "hero.cta2": "View services",
      "hero.trust1": "✔ Service across Puerto Rico",
      "hero.trust2": "✔ Ethics, discretion and confidentiality",
      "hero.card1": "More order.",
      "hero.card2": "More efficiency.",
      "hero.card3": "More time for <span class='accent'>what really matters.</span>",
      "hero.stat1": "comprehensive services",
      "hero.stat2": "areas of expertise",
      "hero.stat3": "complete focus",

      "value.order.t": "More order",
      "value.order.d": "Find what you need exactly when you need it.",
      "value.time.t": "Time savings",
      "value.time.d": "Efficient processes that give you back valuable time.",
      "value.compliance.t": "Compliance",
      "value.compliance.d": "Organized systems that meet regulations.",
      "value.privacy.t": "Confidentiality",
      "value.privacy.d": "Safe and professional handling of your information.",

      "audience.eyebrow": "Who are my services for?",
      "audience.h2": "Built for those whose work depends on their time and information",
      "audience.p": "If your business depends on order, compliance and confidentiality, you're in the right place.",
      "audience.1": "Medical offices and clinics",
      "audience.2": "Lawyers and legal offices",
      "audience.3": "Elderly care homes",
      "audience.4": "Practices and independent professionals",
      "audience.5": "Small and medium businesses",

      "services.eyebrow": "My services include",
      "services.h2": "Everything your office needs, in one place",
      "service.1": "Organization of offices and workspaces",
      "service.2": "Classification and organization of physical and electronic files",
      "service.3": "Document digitization",
      "service.4": "Creation of physical and digital filing systems",
      "service.5": "Purging and organization of documents",
      "service.6": "Design of processes and procedures for information management",
      "service.7": "Payroll organization in digital programs",
      "service.8": "Knowledge of <strong>SULME</strong>",
      "service.9": "Staff training to maintain the system",
      "service.10": "Organization audits and continuous improvement",
      "service.11": "Backup, control and security of information",

      "exp.eyebrow": "Proven experience",
      "exp.h2": "Specialization in the areas that demand it most",
      "exp.legal.t": "Legal field",
      "exp.legal.d": "Organization of case files, legal documents, contracts and confidential records.",
      "exp.medical.t": "Medical field",
      "exp.medical.d": "Handling and organization of medical histories, patient records, billing and administrative documentation.",
      "exp.elderly.t": "Elderly care homes",
      "exp.elderly.d": "Organization of resident files, medical documentation, payroll, compliance and administrative processes.",

      "tech.eyebrow": "Technology solutions",
      "tech.h2": "We create and optimize your business technology",
      "tech.p": "From paper to the cloud: we modernize your processes with tools built for you.",
      "tech.apps.t": "Custom applications",
      "tech.apps.d": "Development of applications that adapt to your processes.",
      "tech.web.t": "Websites",
      "tech.web.d": "Design of modern, functional and responsive websites.",
      "tech.sys.t": "Administrative systems",
      "tech.sys.d": "Development and implementation of systems for information management and control.",
      "tech.auto.t": "Process automation",
      "tech.auto.d": "We optimize your processes with efficient technology tools.",
      "tech.int.t": "Integration and backup",
      "tech.int.d": "We connect, back up and protect your information in the cloud.",

      "spaces.eyebrow": "Decoration, harmonization and transformation of spaces",
      "spaces.h2": "Environments that reflect professionalism, order and well-being",
      "spaces.p": "I create functional, harmonious and aesthetically pleasing environments where it's a pleasure to work.",
      "spaces.1": "Office decoration",
      "spaces.2": "Space harmonization",
      "spaces.3": "Transformation into productive and welcoming environments",

      "testi.eyebrow": "What clients say",
      "testi.h2": "Results you feel from day one",
      "testi.note": "Illustrative examples — replace them with real testimonials from your clients.",
      "testi.1.q": "“She completely transformed our file archive. Now we find any document in seconds and comply with all regulations.”",
      "testi.1.r": "Medical office",
      "testi.2.q": "“Professional, discreet and extremely organized. She digitized our contracts and designed a system the staff maintains with ease.”",
      "testi.2.r": "Law firm",
      "testi.3.q": "“She organized payroll, resident files and compliance. We regained time and peace of mind. I highly recommend her.”",
      "testi.3.r": "Elderly care home",

      "why.1.t": "Comprehensive organization",
      "why.1.d": "360° solutions for your office and business.",
      "why.2.t": "Efficient systems",
      "why.2.d": "Clear processes that improve your productivity.",
      "why.3.t": "Commitment and trust",
      "why.3.d": "We work with ethics, discretion and dedication.",
      "why.4.t": "Results that make an impact",
      "why.4.d": "Less clutter, more growth.",

      "faq.eyebrow": "Frequently asked questions",
      "faq.h2": "We answer your questions before we start",
      "faq.1.q": "What areas do you have experience in?",
      "faq.1.a": "I work especially with legal offices, medical offices and clinics, and elderly care homes, as well as practices, independent professionals and small and medium businesses.",
      "faq.2.q": "Do you offer service across Puerto Rico?",
      "faq.2.a": "Yes. I provide service across the whole island, in person and with digital support depending on what your business needs.",
      "faq.3.q": "How do you protect the confidentiality of my information?",
      "faq.3.a": "I always work with ethics, discretion and maximum confidentiality. I design backup, control and security systems so your information is protected at all times.",
      "faq.4.q": "Do you handle both physical and digital documents?",
      "faq.4.a": "Both. I organize and purge physical files, digitize documents and create physical and digital filing systems so everything is accessible and organized.",
      "faq.5.q": "How do I start and how much does it cost?",
      "faq.5.a": "We start with a free initial consultation to get to know your office and your needs. From there I prepare a custom proposal. Write to me through the form or on WhatsApp and I'll gladly coordinate.",

      "contact.eyebrow": "Contact me today!",
      "contact.h2": "I'm ready to help you transform your office",
      "contact.p": "Tell me about your business and let's design the 360° solution you need together.",
      "contact.location": "Service across Puerto Rico",
      "contact.whatsapp": "Message me on WhatsApp",
      "form.title": "Request your free consultation",
      "form.name": "Name",
      "form.name.ph": "Your name",
      "form.email": "Email",
      "form.email.ph": "youremail@example.com",
      "form.phone": "Phone",
      "form.msg": "How can I help you?",
      "form.msg.ph": "Tell me about your office or project...",
      "form.submit": "Send message",
      "form.note.ok": "Thank you! Your email app will open to send the message.",

      "footer.slogan": "From clutter to productivity.",
      "footer.contact": "Contact",
      "footer.legal": "Organization · Administration · Efficiency · Service across Puerto Rico."
    }
  };

  // Guarda los textos originales en español para poder volver.
  var ES = {};
  function snapshotES() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      ES[el.getAttribute('data-i18n')] = el.textContent;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      ES['html:' + el.getAttribute('data-i18n-html')] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      ES['ph:' + el.getAttribute('data-i18n-ph')] = el.getAttribute('placeholder');
    });
    ES['form.note.ok'] = '¡Gracias! Se abrirá tu correo para enviar el mensaje.';
  }

  function applyLang(lang) {
    var dict = lang === 'en' ? I18N.en : null; // null => usar textos originales (ES)
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var v = dict ? dict[k] : ES[k];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      var v = dict ? dict[k] : ES['html:' + k];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      var v = dict ? dict[k] : ES['ph:' + k];
      if (v != null) el.setAttribute('placeholder', v);
    });

    document.documentElement.setAttribute('lang', lang);
    var lbl = document.getElementById('lang-label');
    if (lbl) lbl.textContent = lang === 'en' ? 'ES' : 'EN';
    try { localStorage.setItem('o360-lang', lang); } catch (e) {}
  }

  function currentLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'es';
  }

  snapshotES();
  // Aplica el idioma guardado al cargar (por defecto español).
  var savedLang = 'es';
  try { savedLang = localStorage.getItem('o360-lang') || 'es'; } catch (e) {}
  if (savedLang === 'en') applyLang('en');

  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(currentLang() === 'en' ? 'es' : 'en');
    });
  }

  /* --- Tema claro / oscuro --- */
  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('o360-theme', next); } catch (e) {}
    });
  }

  /* --- Header shadow + botones flotantes al hacer scroll --- */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('scrolled', y > 10);
    if (floating) floating.classList.toggle('show', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Menú móvil --- */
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

  /* --- Acordeón de preguntas frecuentes --- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    });
  });

  /* --- Reveal on scroll --- */
  var revealEls = document.querySelectorAll(
    '.value-card, .audience-list li, .service-item, .exp-card, .tech-card, ' +
    '.why-card, .section-head, .spaces-copy, .contact-form, .hero-card, ' +
    '.testimonial-card, .faq-item'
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
    window.setTimeout(revealAll, 2600);
  } else {
    revealAll();
  }

  /* --- Correo del negocio (ensamblado desde partes para no exponerlo en
         texto plano y dificultar la recolección por bots de spam). --- */
  var EMAIL_USER = 'torresanamaris';
  var EMAIL_DOMAIN = 'yahoo.com';
  function businessEmail() { return EMAIL_USER + '@' + EMAIL_DOMAIN; }

  // Convierte los marcadores .js-email en enlaces mailto reales.
  document.querySelectorAll('.js-email').forEach(function (a) {
    var u = a.getAttribute('data-u');
    var d = a.getAttribute('data-d');
    if (!u || !d) return;
    var addr = u + '@' + d;
    a.setAttribute('href', 'mailto:' + addr);
    a.textContent = addr;
    a.removeAttribute('data-u');
    a.removeAttribute('data-d');
  });

  /* --- Año actual --- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --- Formulario de contacto (abre el correo con el mensaje) --- */
  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var lang = currentLang();
      var email = form.email.value.trim();
      var mensaje = form.mensaje.value.trim();

      var subjectText = lang === 'en'
        ? 'Consultation request — ' + form.nombre.value.trim()
        : 'Solicitud de consulta — ' + form.nombre.value.trim();
      var greeting = lang === 'en'
        ? 'Hi Ana, I would like to request a consultation.'
        : 'Hola Ana, me gustaría solicitar una consulta.';
      var labels = lang === 'en'
        ? { n: 'Name', e: 'Email', p: 'Phone', m: 'Message' }
        : { n: 'Nombre', e: 'Correo', p: 'Teléfono', m: 'Mensaje' };

      var body = encodeURIComponent(
        greeting + '\n\n' +
        labels.n + ': ' + form.nombre.value.trim() + '\n' +
        labels.e + ': ' + email + '\n' +
        labels.p + ': ' + form.telefono.value.trim() + '\n\n' +
        labels.m + ':\n' + mensaje
      );

      window.location.href =
        'mailto:' + businessEmail() + '?subject=' + encodeURIComponent(subjectText) + '&body=' + body;

      note.textContent = lang === 'en' ? I18N.en['form.note.ok'] : ES['form.note.ok'];
      form.reset();
    });
  }
})();
