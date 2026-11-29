# Jam Session Grinch — Nebulosa

Web estática mobile-first de inscripción para músicos invitados a la **Jam Session Grinch** en **Nebulosa** (`25.12.2026 · 16:20hs`), con **Cementerio Groove** como banda anfitriona.

## Stack

- **HTML5** semántico (7 pantallas secuenciales, Popover API nativa)
- **CSS3** modular (`@layer`, CSS Custom Properties, Container Queries, `@starting-style`, animaciones `steps()`)
- **Vanilla JavaScript** (ES Modules, estado en memoria sin persistencia)
- **Google Fonts**: `Geist Pixel`, `Geist` y `Geist Mono`

Sin frameworks, sin backend y sin compilación.

## Estructura del proyecto

```text
├── index.html
├── assets/
│   └── images/
│       ├── favicon.png
│       ├── grinch-hero.webp
│       └── instruments/
├── css/
│   ├── styles.css
│   ├── variables.css
│   ├── reset.css
│   ├── typography.css
│   ├── layout.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── app.js
│   ├── data.js
│   └── whatsapp.js
└── docs/
    ├── JAM-SESSION-GRINCH.md
    ├── VISUAL-IDENTITY.md
    ├── DESIGN-SYSTEM.md
    ├── COLOR-SYSTEM.md
    └── COPYWRITING.md
```

## Cómo correrlo en local

Como utiliza módulos ES (`type="module"`), requiere un servidor estático local:

```bash
python -m http.server 8000
```

Luego abrir `http://localhost:8000`.

## Configuración del repertorio y WhatsApp

Todos los datos del evento, banda anfitriona, instrumentos, canciones y número de destino de WhatsApp están centralizados en `js/data.js`.
