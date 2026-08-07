/* ============================================================
   Organiza360 — inicialización temprana (se carga en <head>)
   - Protección anti-clickjacking (evita que la página se muestre
     incrustada en un <iframe> de otro sitio).
   - Aplica el tema (claro por defecto) y el idioma guardados antes
     de pintar, para que no haya parpadeo.
   ============================================================ */
(function () {
  'use strict';

  // --- Anti-clickjacking: si NO estamos en la ventana superior, escapamos. ---
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location.href;
    }
  } catch (e) {
    // Si un marco de otro origen bloquea el acceso, ocultamos el contenido
    // para no permitir ataques de superposición (UI redressing).
    try { document.documentElement.style.display = 'none'; } catch (e2) {}
  }

  // --- Tema e idioma guardados (por defecto: claro / español). ---
  try {
    var t = localStorage.getItem('o360-theme') || 'light';
    document.documentElement.setAttribute('data-theme', t);
    var l = localStorage.getItem('o360-lang') || 'es';
    document.documentElement.setAttribute('lang', l);
  } catch (e) {}
})();
