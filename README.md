# Organiza360 · Sitio web

Página de aterrizaje (landing page) para **Organiza360** — soluciones integrales de
organización administrativa, tecnológica y digital para profesionales y negocios en
todo Puerto Rico.

> _Del desorden a la productividad._

## ¿Qué incluye?

- **`index.html`** — estructura de la página (una sola página, secciones con anclas).
- **`styles.css`** — estilos con la identidad de marca (azul marino + verde).
- **`script.js`** — menú móvil, animaciones al hacer scroll, CTA flotante y formulario de contacto.
- **`assets/logo-mark.svg`** — versión vectorial del logo (folder 360°).

## Secciones

1. **Hero** — propuesta de valor y llamados a la acción.
2. **Beneficios** — más orden, ahorro de tiempo, cumplimiento y confidencialidad.
3. **Para quiénes** — público objetivo (oficinas médicas, legales, hogares de ancianos, etc.).
4. **Servicios** — lista completa de servicios.
5. **Experiencia** — área legal, médica y hogares de ancianos.
6. **Soluciones tecnológicas** — apps a la medida, páginas web, sistemas, automatización.
7. **Espacios** — decoración, armonización y transformación.
8. **Testimonios** — reseñas de clientes _(ejemplos: reemplázalos por reales)_.
9. **Por qué elegirnos** — organización integral, sistemas eficientes, compromiso y resultados.
10. **Preguntas frecuentes** — acordeón accesible.
11. **Contacto** — formulario, WhatsApp y datos de contacto.

## Detalles técnicos

- **Modo claro/oscuro** con tokens de diseño semánticos (estilo shadcn/ui) — se guarda la
  preferencia en `localStorage` y respeta el tema del sistema.
- **Iconos SVG** (estilo lucide) en vez de emojis, para consistencia entre dispositivos.
- **Accesibilidad**: acordeón de FAQ y menú móvil con atributos ARIA.
- **SEO local**: datos estructurados JSON-LD (`ProfessionalService`) y etiquetas Open Graph.
- **Botón de WhatsApp** flotante y en la sección de contacto.

> **Nota:** los testimonios son ejemplos ilustrativos. Sustitúyelos por reseñas reales
> de tus clientes en la sección `#testimonios` de `index.html`.

## Seguridad

Medidas aplicadas (endurecimiento real, sin trucos que estorben al usuario):

- **Content-Security-Policy (CSP)** estricta: solo se permiten recursos del propio
  sitio más las tipografías de Google. Bloquea inyección de scripts (XSS), objetos y
  orígenes no autorizados. El JS de inicio va en `theme-init.js` para evitar
  `'unsafe-inline'`.
- **Anti-clickjacking**: `theme-init.js` impide que la página se muestre incrustada
  en un `<iframe>` de otro sitio (protección contra *UI redressing*).
- **Ofuscación del correo**: el email no aparece en texto plano en `index.html` ni en
  `script.js`; se arma con JavaScript, lo que dificulta la recolección por bots de spam.
- **Referrer-Policy** `strict-origin-when-cross-origin` y enlaces externos con
  `rel="noopener noreferrer nofollow"`.
- **`robots.txt`**: permite a Google/Bing/DuckDuckGo indexar (para que te encuentren
  clientes) y bloquea rastreadores de IA/scraping masivo (GPTBot, CCBot, ClaudeBot,
  PerplexityBot, Bytespider, etc.).
- **HTTPS/HSTS**: lo aplica GitHub Pages automáticamente en `*.github.io`.

### Límites honestos

- Una página **pública no se puede volver imposible de copiar**: el navegador de cada
  visitante descarga el contenido, así que un scraper decidido que ejecute JavaScript
  siempre podrá leer lo público. Estas medidas **elevan la barrera** y bloquean los
  ataques comunes, pero no existe el 100 %.
- `robots.txt` es una norma de **cortesía**: los buscadores serios la respetan; un bot
  malicioso puede ignorarla. Además, en un *project site* (`usuario.github.io/repo/`) el
  `robots.txt` es plenamente efectivo solo con dominio propio o *user site*.
- No se incluyen bloqueos de clic derecho / DevTools: son inútiles (se saltan al
  instante), perjudican la accesibilidad y el SEO.
- Para contenido **realmente privado** hace falta autenticación y lógica de servidor
  (algo que GitHub Pages, al ser hosting estático, no ofrece).

## Cómo verlo

Abre `index.html` en cualquier navegador, o sirve la carpeta con un servidor estático:

```bash
python3 -m http.server 8000
# luego visita http://localhost:8000
```

## Personalización rápida

- **Colores:** variables CSS en `:root` dentro de `styles.css`.
- **Contacto:** correo y teléfono en `index.html` (secciones *Contacto* y *Footer*) y en `script.js`.

## Contacto

- ✉️ torresanamaris@yahoo.com
- 📞 (919) 440-6492
- 📍 Servicio en todo Puerto Rico
