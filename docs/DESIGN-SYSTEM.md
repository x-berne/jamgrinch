# DESIGN-SYSTEM.md
## JAM SESSION GRINCH

**Versión:** 0.1  
**Fecha:** 29.11.2026  
**Proyecto:** Jam Session Grinch — Nebulosa  
**Stack:** HTML5 · CSS3 · Vanilla JavaScript

---

# 01. Propósito del documento

Este documento define el sistema de diseño general de Jam Session Grinch.

Establece los criterios visuales y funcionales para construir una interfaz consistente, responsive y reutilizable.

El sistema se complementa con:

- `# COLOR-SYSTEM.md` — Paleta cromática y tokens de color.
- `# VISUAL IDENTITY.md` — Concepto visual, dirección creativa y referencias estéticas.
- `# COPYWRITING.md` — Contenido, textos, etiquetas y mensajes de la aplicación.

Este documento define el resto de las propiedades del sistema de diseño.

## Principios

1. Minimalismo funcional.
2. Minimal Pixel Art × Digital Minimalism (el pixel como lenguaje gráfico, no como nostalgia arcade).
3. Pixel art como lenguaje gráfico complementario.
4. Jerarquía tipográfica clara.
5. Consistencia entre componentes.
6. Diseño mobile-first.
7. Interacciones simples y previsibles.
8. Accesibilidad y legibilidad.

No agregar elementos visuales sin una función concreta.

---

# 02. Typography Foundation

## 2.1 Familias tipográficas

Las tres familias se cargan desde **Google Fonts** (`Geist`, `Geist Mono` y únicamente la variante básica de `Geist Pixel`).

```css
:root {
  /* Typography — Font Families */
  --font-display: "Geist Pixel", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Geist", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, monospace;
}
```

### Carga desde Google Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;700&family=Geist+Mono:wght@400;500;700&family=Geist+Pixel&display=swap" rel="stylesheet">
```

### Funciones tipográficas

| Familia | Función | Aplicación |
|---|---|---|
| Geist Pixel | Display | Títulos protagonistas y elementos expresivos |
| Geist | Sans | Contenido, descripciones y elementos de interfaz |
| Geist Mono | Monospace | Fechas, números, IDs, etiquetas y datos |

### Reglas de utilización

**Geist Pixel**
- Uso expresivo y limitado.
- Prioridad en el título de bienvenida.
- Puede utilizarse en títulos destacados de pantallas.
- Evitar su aplicación en párrafos, instrucciones o mensajes extensos.
- Verificar la legibilidad de los caracteres en tamaños pequeños.

**Geist**
- Tipografía principal de la interfaz.
- Utilizar en descripciones, formularios, textos informativos y mensajes.
- Priorizar legibilidad y comodidad de lectura.

**Geist Mono**
- Utilizar para reforzar la estética de terminal y arcade.
- Fechas, IDs de canciones, numeración, etiquetas, metadatos y botones.
- No utilizar en párrafos largos salvo que exista una justificación visual.

Las tres familias deben estar correctamente cargadas y disponibles antes de aplicar el sistema tipográfico.

---

## 2.2 Escala tipográfica base

Base: `1rem = 16px`.

```css
:root {
  /* Typography — Base Scale */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;
  --text-6xl: 3.75rem;
  --text-7xl: 4.5rem;
  --text-8xl: 6rem;
  --text-9xl: 8rem;
}
```

La escala base se conserva como referencia general del sistema.

Para los componentes se priorizan los tokens semánticos fluidos.

---

## 2.3 Escala semántica fluida

Escala responsive diseñada para interpolar entre un viewport móvil de 375px y uno de escritorio de 1280px.

```css
:root {
  /* Display */
  --text-display-xl: clamp(3.75rem, 1.989rem + 7.514vw, 8rem);
  --text-display-lg: clamp(3rem, 2.171rem + 3.536vw, 5rem);
  --text-display-md: clamp(2.5rem, 1.982rem + 2.21vw, 3.75rem);
  --text-display-sm: clamp(2rem, 1.586rem + 1.768vw, 3rem);

  /* Heading */
  --text-heading-xl: clamp(2rem, 1.793rem + 0.884vw, 2.5rem);
  --text-heading-lg: clamp(1.75rem, 1.543rem + 0.884vw, 2.25rem);
  --text-heading-md: clamp(1.5rem, 1.345rem + 0.663vw, 1.875rem);
  --text-heading-sm: clamp(1.25rem, 1.146rem + 0.442vw, 1.5rem);

  /* Subheading */
  --text-subheading-xl: clamp(1.75rem, 1.439rem + 1.326vw, 2.5rem);
  --text-subheading-lg: clamp(1.5rem, 1.293rem + 0.884vw, 2rem);
  --text-subheading-md: clamp(1.25rem, 1.146rem + 0.442vw, 1.5rem);

  /* Body */
  --text-body-lg: clamp(1.125rem, 1.073rem + 0.221vw, 1.25rem);
  --text-body-md: 1rem;
  --text-body-sm: 0.875rem;

  /* Labels */
  --text-label-lg: 1rem;
  --text-label-md: 0.875rem;
  --text-label-sm: 0.75rem;

  /* Caption / Overline */
  --text-caption: 0.75rem;
  --text-overline: 0.625rem;

  /* Numeric */
  --text-numeric-lg: clamp(1.875rem, 1.72rem + 0.663vw, 2.25rem);
  --text-numeric-md: clamp(1.25rem, 1.146rem + 0.442vw, 1.5rem);
  --text-numeric-sm: clamp(0.875rem, 0.823rem + 0.221vw, 1rem);

  /* Code */
  --text-code-lg: 1rem;
  --text-code-md: 0.875rem;
  --text-code-sm: 0.75rem;
}
```

### Aplicación semántica

| Token | Aplicación |
|---|---|
| Display XL | Título protagonista de bienvenida |
| Display LG | Títulos gráficos destacados |
| Display MD | Títulos de gran jerarquía |
| Display SM | Títulos expresivos secundarios |
| Heading XL | Títulos principales de pantallas |
| Heading LG | Títulos de secciones |
| Heading MD | Subtítulos y encabezados de componentes |
| Heading SM | Encabezados pequeños |
| Subheading | Información introductoria |
| Body LG | Descripciones destacadas |
| Body MD | Texto principal |
| Body SM | Texto secundario |
| Label | Botones, controles y etiquetas |
| Caption | Metadatos y aclaraciones |
| Overline | Etiquetas técnicas |
| Numeric | Fechas, números e identificadores |
| Code | Información con apariencia de consola |

---

## 2.4 Pesos tipográficos

```css
:root {
  --font-weight-light: 300;
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-bold: 700;
}
```

### Aplicación

- Light (300): textos secundarios puntuales.
- Regular (400): contenido general.
- Medium (500): controles, etiquetas y encabezados.
- Bold (700): títulos y acciones principales.

Evitar utilizar múltiples pesos dentro de un mismo componente sin una justificación jerárquica.

---

## 2.5 Interlineados y tracking

```css
:root {
  /* Line Heights */
  --leading-tighter: 0.9;
  --leading-none: 1;
  --leading-tight: 1.15;
  --leading-snug: 1.375;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  --leading-loose: 2;

  /* Letter Spacing */
  --tracking-tighter: -0.05em;
  --tracking-tight: -0.025em;
  --tracking-normal: 0em;
  --tracking-wide: 0.025em;
  --tracking-wider: 0.05em;
  --tracking-widest: 0.1em;
}
```

### Criterios

- Display: leading tighter o none.
- Headings: leading tight.
- Subheadings: leading snug.
- Body: leading normal o relaxed.
- Labels: leading snug.
- Overline: tracking wider o widest.
- Títulos en mayúsculas: tracking normal o wide.
- Párrafos: tracking normal.

No utilizar tracking negativo en textos pequeños.

---

# 03. Spacing Foundation

## 3.1 Unidad base

La unidad base del sistema de espaciado es:

`1 unit = 4px`

Todos los espacios deben construirse utilizando múltiplos de 4px.

Esto permite mantener consistencia entre márgenes, paddings, gaps y dimensiones de componentes.

## 3.2 Escala de espaciado

```css
:root {
  /* Spacing — 4px Base Unit */
  --space-0: 0;
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-10: 2.5rem;  /* 40px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */
  --space-20: 5rem;    /* 80px */
  --space-24: 6rem;    /* 96px */
  --space-32: 8rem;    /* 128px */
}
```

## 3.3 Aplicación del espaciado

| Token | Aplicación |
|---|---|
| Space 1 | Separaciones mínimas |
| Space 2 | Icono y texto |
| Space 3 | Elementos relacionados |
| Space 4 | Padding interno pequeño |
| Space 5 | Separación entre controles |
| Space 6 | Padding de tarjetas |
| Space 8 | Separación entre bloques |
| Space 10 | Separación entre secciones |
| Space 12 | Padding de contenedores |
| Space 16 | Separación estructural |
| Space 20 | Espaciado amplio |
| Space 24 | Composición de grandes bloques |
| Space 32 | Separación excepcional |

No utilizar toda la escala indiscriminadamente. Seleccionar los valores necesarios para cada contexto.

---

# 04. Border Radius

La interfaz debe mantener una geometría predominantemente rectangular.

Evitar tarjetas excesivamente redondeadas o una estética visual de aplicación móvil genérica.

## Tokens

```css
:root {
  --radius-none: 0;
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-full: 9999px;
}
```

## Aplicación

| Token | Aplicación |
|---|---|
| None | Marcos y elementos pixelados |
| XS | Detalles y controles compactos |
| SM | Inputs y botones |
| MD | Tarjetas |
| LG | Contenedores y superficies |
| XL | Uso excepcional |
| Full | Indicadores circulares y pills |

### Regla general

- Botones: SM.
- Inputs: SM.
- Tarjetas: MD.
- Contenedores: LG.
- Elementos pixel art: preferentemente None.

No utilizar radius-xl como valor predeterminado.

---

# 05. Borders y dimensiones

## 5.1 Bordes

```css
:root {
  --border-width-thin: 1px;
  --border-width-default: 1px;
  --border-width-strong: 2px;
}
```

### Aplicación

- Bordes de tarjetas: 1px.
- Inputs: 1px.
- Estados seleccionados: 2px.
- Divisores: 1px.
- Contornos de focus: 2px.

Los bordes deben ser funcionales y discretos.

## 5.2 Alturas de controles

```css
:root {
  --control-height-sm: 36px;
  --control-height-md: 44px;
  --control-height-lg: 52px;
  --control-height-xl: 56px;
}
```

### Aplicación

| Elemento | Altura |
|---|---|
| Control compacto | 36px |
| Input estándar | 44px |
| Botón estándar | 52px |
| Acción principal móvil | 56px |

Los controles deben conservar áreas táctiles cómodas. En particular, las tarjetas de selección deben tener suficiente altura y espacio interno para facilitar la interacción.

---

# 06. Layout Foundation

## 6.1 Contenedores

La aplicación utiliza un layout centrado y de ancho controlado.

```css
:root {
  --container-sm: 480px;
  --container-md: 640px;
  --container-lg: 768px;

  --container-padding-mobile: 20px;
  --container-padding-desktop: 32px;
}
```

### Criterios

- Formularios: ancho máximo recomendado de 640px.
- Pantallas de bienvenida y confirmación: ancho máximo recomendado de 768px.
- Contenido siempre centrado.
- Márgenes laterales constantes.
- No extender párrafos a todo el ancho disponible.

## 6.2 Breakpoints

```css
:root {
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}
```

Los breakpoints son puntos de adaptación del layout, no límites rígidos para cada dispositivo.

### Mobile

Menos de 640px.

- Una columna.
- Contenedores con padding de 20px.
- Tarjetas adaptables.
- Botones de ancho completo cuando sean acciones principales.
- Evitar elementos pequeños o difíciles de tocar.

### Tablet

Desde 640px.

- Mantener el formulario centrado.
- Aprovechar el espacio horizontal adicional.
- No aumentar innecesariamente el ancho de lectura.

### Desktop

Desde 1024px.

- Mantener composición centrada.
- Utilizar espacios negativos para equilibrar la pantalla.
- Evitar interfaces demasiado anchas.
- Conservar la jerarquía visual de mobile.

---

# 07. Grid y distribución

## Principios

- Sistema de columnas flexible.
- Uso de Flexbox y CSS Grid.
- Preferir una columna para formularios y contenido textual.
- Utilizar dos columnas cuando mejore la selección o distribución.

## Instrumentos

En pantallas móviles:
- Dos columnas cuando el espacio lo permita.
- Una columna si el contenido o el tamaño de pantalla lo requiere.

En escritorio:
- Grid de dos o cuatro columnas según el componente.

## Repertorio

La lista de canciones debe permanecer en una sola columna.

Cada tarjeta debe tener una distribución clara:

1. ID numérico.
2. Título.
3. Artista.
4. Indicador de selección.

El título debe ser el elemento tipográfico dominante.

---

# 08. Component Foundation

## 8.1 Buttons

### Primary Button

Uso:
- Continuar.
- Confirmar.
- Enviar acciones principales.

Especificaciones:
- Altura: 52px.
- Padding horizontal: 24px.
- Tipografía: Geist Mono.
- Tamaño: Label MD.
- Peso: 500 o 700.
- Radius: SM.
- Ancho: 100% en mobile cuando sea acción principal.

### Secondary Button

Uso:
- Volver.
- Acciones alternativas.

Especificaciones:
- Altura: 44px.
- Padding horizontal: 16px.
- Tipografía: Geist Mono.
- Tamaño: Label MD.
- Borde visible.
- Fondo transparente.

### Estados

- Default.
- Hover.
- Active.
- Focus.
- Disabled.

Los estados deben tener feedback visual claro.

## 8.2 Inputs

Especificaciones:
- Altura mínima: 44px.
- Padding horizontal: 12px.
- Tipografía: Geist.
- Tamaño: Body MD.
- Radius: SM.
- Label siempre visible.
- Placeholder secundario.

No utilizar el placeholder como único reemplazo de la etiqueta.

## 8.3 Selection Cards

Aplicación:
- Instrumentos.
- Repertorio.

Especificaciones:
- Padding: 16px.
- Radius: MD.
- Border: 1px.
- Área interactiva amplia.
- Indicador de selección reconocible.

Estados:
- Default.
- Hover.
- Selected.
- Focus.
- Disabled.

La selección debe comunicarse mediante al menos dos señales visuales, por ejemplo borde e indicador.

## 8.4 Checkboxes

- Área táctil mínima cómoda.
- Estado checked visible.
- Label asociado.
- No depender únicamente del color.
- Permitir activar el control haciendo clic en el texto.

## 8.5 Dividers

- Grosor: 1px.
- Utilizar para separar secciones relacionadas.
- No crear divisiones innecesarias.
- Mantener consistencia con la geometría del sistema.

## 8.6 Cards y containers

- Padding interno: 16px o 24px.
- Radius: MD o LG.
- Borde discreto.
- Evitar sombras pesadas.
- No utilizar múltiples niveles de tarjetas anidadas.

---

# 09. Iconography Foundation

## Dirección

La iconografía utiliza estilo **pixel art** coherente con el lenguaje Minimal Pixel Art de la identidad.

### Criterios

- Utilizar íconos pixel art (especialmente para ubicación/lugar y fecha, además de indicadores de interfaz).
- Mantener una grilla de píxeles consistente y siluetas simples.
- Evitar mezclar familias visuales incompatibles.
- No utilizar emojis como sustitutos permanentes de iconografía funcional.
- Evitar iconos decorativos innecesarios.

### Tamaños

```css
:root {
  --icon-xs: 12px;
  --icon-sm: 16px;
  --icon-md: 20px;
  --icon-lg: 24px;
  --icon-xl: 32px;
  --icon-display: 48px;
}
```

### Aplicaciones

- Ubicación: icono de pin.
- Fecha: calendario.
- Confirmación: check.
- Selección: indicador visual.
- Navegación: flechas.

Utilizar una única familia de iconos en toda la aplicación.

---

# 10. Pixel Art Foundation

El pixel art es un lenguaje gráfico de identidad, no una obligación para todos los componentes.

## Personaje principal

El Grinch debe conservar una estética pixel art consistente.

### Reglas

- Evitar interpolación borrosa.
- Mantener bordes de píxel definidos.
- No aplicar filtros de suavizado que destruyan la estética.
- Mantener proporciones y escala del sprite.
- Evitar deformaciones al adaptar el tamaño.

Para sprites pixel art, evaluar:

```css
.pixel-art {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
```

Este tratamiento debe aplicarse solamente a imágenes pixel art.

## Interfaz

Los componentes funcionales pueden mantener una construcción CSS moderna.

No es necesario pixelar botones, inputs o tarjetas para que pertenezcan al mismo universo visual.

La relación entre ambos lenguajes debe estar en la tipografía, geometría, composición y detalles gráficos.

## Imágenes de instrumentos, favicon y Open Graph

- **Instrumentos**: las imágenes pixel art de cada instrumento (`guitar.jpg`, `bass.jpg`, `drum.jpg`, `piano.jpg`, `voice.jpg`, `percussion.jpg`, `winds.jpg`, `other.jpg`) mantienen sus fondos distintos de forma intencional como parte del carácter visual.
- **Favicon**: utiliza la versión cuadrada con fondo transparente (`favicon.png`).
- **Open Graph (`og:image`)**: permanece vacía durante el desarrollo inicial y se proveerá al final del proyecto.

---

# 11. Motion Foundation

Las animaciones deben ser breves, funcionales y discretas.

## Tokens

```css
:root {
  --duration-fast: 120ms;
  --duration-normal: 200ms;
  --duration-slow: 320ms;

  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-enter: cubic-bezier(0, 0, 0.2, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
}
```

## Aplicaciones

| Interacción | Duración |
|---|---|
| Hover | 120ms |
| Selección de tarjeta | 120ms |
| Feedback de botón | 120ms |
| Transición de pantalla | 200ms |
| Confirmación | 320ms |

## Reglas

- No utilizar animaciones permanentes.
- Evitar parallax.
- Evitar transiciones largas.
- No bloquear la interacción durante las animaciones.
- Priorizar feedback inmediato.
- Respetar `prefers-reduced-motion`.

---

# 12. Interaction Foundation

Todos los componentes interactivos deben contemplar:

- Estado normal.
- Estado hover cuando corresponda.
- Estado active.
- Estado focus.
- Estado disabled.
- Estado selected cuando corresponda.

## Feedback

Las interacciones deben ser inmediatas y comprensibles.

Ejemplos:
- Al seleccionar una canción, la tarjeta cambia de estado.
- Al seleccionar un instrumento, aparece un indicador.
- Al avanzar, la pantalla cambia sin perder los datos.
- Si existe un error, se muestra junto al campo correspondiente.
- Al confirmar, se muestra una pantalla final clara.

No utilizar feedback exclusivamente visual si existe una consecuencia importante para el usuario.

---

# 13. Accessibility Foundation

## Reglas

- Contraste suficiente entre texto y fondo.
- Navegación mediante teclado.
- Estados focus visibles.
- Etiquetas asociadas a los inputs.
- Botones con nombres accesibles.
- Áreas táctiles cómodas.
- Estados de selección reconocibles sin depender exclusivamente del color.
- Mensajes de error asociados a los controles correspondientes.
- Jerarquía semántica correcta de encabezados.

## Movimiento

Respetar:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

# 14. CSS Architecture

## Organización recomendada

```text
css/
├── variables.css
├── reset.css
├── typography.css
├── layout.css
├── components.css
├── animations.css
└── styles.css
```

### Responsabilidades

**variables.css**
- Tipografía.
- Espaciado.
- Radios.
- Dimensiones.
- Breakpoints.
- Duraciones.
- Referencias a tokens cromáticos de COLOR-SYSTEM.md.

**reset.css**
- Normalización.
- Box sizing.
- Márgenes predeterminados.
- Comportamiento base.

**typography.css**
- Familias.
- Escalas.
- Pesos.
- Interlineados.
- Tracking.
- Clases tipográficas.

**layout.css**
- Contenedores.
- Grid.
- Flexbox.
- Responsive.
- Espaciado estructural.

**components.css**
- Botones.
- Inputs.
- Tarjetas.
- Checkboxes.
- Divisores.
- Estados de interacción.

**animations.css**
- Transiciones.
- Keyframes.
- Feedback visual.

**styles.css**
- Archivo de entrada.
- Importación de los módulos.

---

# 15. Reglas para Antigravity

1. Utilizar este documento como referencia principal del sistema de diseño.
2. Mantener la paleta cromática definida exclusivamente en `COLOR-SYSTEM.md`.
3. Mantener la dirección visual definida en `VISUAL-IDENTITY.md`.
4. Mantener los textos de interfaz definidos en `COPYWRITING.md`.
5. Implementar los tokens tipográficos sin alterar sus valores.
6. Utilizar la escala semántica fluida para los componentes.
7. Utilizar múltiplos de 4px para el espaciado.
8. Centralizar las variables CSS.
9. Evitar valores arbitrarios en componentes individuales.
10. Mantener una geometría predominantemente rectangular.
11. Evitar sombras, degradados y efectos glow innecesarios.
12. No incorporar librerías visuales externas sin necesidad.
13. Mantener HTML5, CSS3 y Vanilla JavaScript.
14. Priorizar mobile-first.
15. Mantener consistencia entre las siete pantallas de la aplicación.

---

# 16. Estado del sistema

| Área | Estado |
|---|---|
| Familias tipográficas | Definidas |
| Escala tipográfica base | Definida |
| Escala semántica fluida | Definida |
| Pesos tipográficos | Definidos |
| Interlineados y tracking | Definidos |
| Unidad de espaciado | Definida |
| Escala de espaciado | Definida |
| Border radius | Propuesto |
| Anchos de contenedor | Propuestos |
| Breakpoints | Propuestos |
| Alturas de controles | Propuestas |
| Grid y layout | Definidos conceptualmente |
| Componentes UI | Especificados |
| Iconografía | Criterios definidos |
| Pixel art | Criterios definidos |
| Motion | Definido |
| Accesibilidad | Criterios definidos |
| Arquitectura CSS | Propuesta |

Los valores marcados como propuestos constituyen la primera especificación de implementación. Pueden ajustarse durante la construcción visual, pero cualquier cambio debe actualizar los tokens centrales.

---

**FIN DEL DOCUMENTO — DESIGN SYSTEM v0.1**