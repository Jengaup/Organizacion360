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
