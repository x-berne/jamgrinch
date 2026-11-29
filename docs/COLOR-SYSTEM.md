# COLOR-SYSTEM.md
## JAM SESSION GRINCH
**Versión:** 0.2  
**Dirección:** Arcade Grinch — Acid / Orange / Black

---

# 01. Concepto cromático

La identidad cromática combina:

- Negro profundo: estructura y espacio visual.
- Verde ácido: identidad, energía e interacción.
- Naranja eléctrico: acento, contraste y personalidad.
- Tonos naturales claros: legibilidad y equilibrio.

La dirección visual está inspirada en videojuegos arcade de 8/16 bits, interfaces digitales retro y pantallas CRT.

El sistema debe sentirse oscuro, enérgico, lúdico y tecnológico.

El verde del Grinch es parte de su identidad como personaje, mientras que el verde ácido de la interfaz funciona como color de marca y de interacción. No es necesario que ambos sean exactamente iguales.

# 02. Paleta principal

| Nombre | Token | HEX | Función |
|---|---|---|---|
| Void | `--color-void` | `#090B08` | Fondo principal |
| Forest | `--color-forest` | `#172014` | Superficies |
| Canopy | `--color-canopy` | `#202B19` | Superficies elevadas |
| Border | `--color-border` | `#35432B` | Bordes y divisores |
| Acid | `--color-acid` | `#B6F23A` | Color primario |
| Acid Light | `--color-acid-light` | `#D1FF69` | Hover y destacados |
| Acid Soft | `--color-acid-soft` | `#DDF5B4` | Variaciones claras |
| Arcade Orange | `--color-orange` | `#FF7138` | Acento secundario |
| Orange Soft | `--color-orange-soft` | `#FFB078` | Variaciones del acento |
| Paper | `--color-paper` | `#F1F5E8` | Texto principal |
| Sage | `--color-sage` | `#AAB69A` | Texto secundario |
| Muted | `--color-muted` | `#828F76` | Información terciaria |
| Disabled | `--color-disabled` | `#4B5544` | Estados deshabilitados |

# 03. Variables CSS

```css
:root {
  /* Backgrounds */
  --color-void: #090B08;
  --color-forest: #172014;
  --color-canopy: #202B19;

  /* Borders */
  --color-border: #35432B;

  /* Primary — Acid Green */
  --color-acid: #B6F23A;
  --color-acid-light: #D1FF69;
  --color-acid-soft: #DDF5B4;

  /* Accent — Arcade Orange */
  --color-orange: #FF7138;
  --color-orange-soft: #FFB078;

  /* Typography */
  --color-paper: #F1F5E8;
  --color-sage: #AAB69A;
  --color-muted: #828F76;
  --color-disabled: #4B5544;

  /* External brand */
  --color-whatsapp: #25D366;
}
```

# 04. Tokens semánticos

Los componentes deben consumir tokens semánticos y no depender directamente de valores HEX.

```css
:root {
  /* Application */
  --bg-primary: var(--color-void);
  --bg-secondary: var(--color-forest);
  --bg-elevated: var(--color-canopy);

  /* Text */
  --text-primary: var(--color-paper);
  --text-secondary: var(--color-sage);
  --text-tertiary: var(--color-muted);
  --text-disabled: var(--color-disabled);

  /* Actions */
  --action-primary: var(--color-acid);
  --action-primary-hover: var(--color-acid-light);
  --action-primary-text: var(--color-void);

  --action-accent: var(--color-orange);
  --action-accent-hover: var(--color-orange-soft);

  /* Interactive states */
  --border-default: var(--color-border);
  --border-focus: var(--color-acid);
  --selection-bg: var(--color-forest);
  --selection-border: var(--color-acid);

  /* External action */
  --action-whatsapp: var(--color-whatsapp);
}
```

# 05. Aplicación por componente

## Background

- Fondo general: Void.
- Fondo de pantallas y contenedores principales: Void.
- Tarjetas y componentes: Forest.
- Elementos elevados o seleccionados: Canopy.

La interfaz debe conservar una superficie predominantemente oscura.

## Primary actions

Aplicación:
- Botones de continuar.
- Botones de confirmación.
- Acciones principales del formulario.
- Indicadores de selección.
- Elementos interactivos destacados.

Configuración:
- Background: Acid.
- Text: Void.
- Hover: Acid Light.
- Focus: borde o outline Acid.

## Secondary actions

Aplicación:
- Botones de volver.
- Acciones de menor prioridad.
- Controles secundarios.

Configuración:
- Background: transparente.
- Border: Border.
- Text: Paper.
- Hover: Canopy.

## Arcade Orange

El naranja debe funcionar como un acento, no como un segundo color primario.

Aplicaciones recomendadas:
- Pequeños detalles gráficos.
- Indicadores puntuales.
- Elementos decorativos del universo arcade.
- Etiquetas especiales.
- Detalles de la ilustración del Grinch.
- Estados de advertencia cuando corresponda.

Evitar:
- Grandes superficies naranjas.
- Botones principales naranjas.
- Uso simultáneo de naranja y verde ácido en todos los componentes.
- Aplicarlo a todos los títulos o textos destacados.

## Typography

- Texto principal: Paper.
- Texto secundario: Sage.
- Texto terciario: Muted.
- Información deshabilitada: Disabled.
- Títulos expresivos: Acid cuando corresponda.

## Cards

Estado normal:
- Background: Forest.
- Border: Border.
- Text: Paper.

Estado seleccionado:
- Background: Canopy.
- Border: Acid.
- Indicador: Acid.

Estado hover:
- Background: Canopy.
- Border: Acid Soft.

## Inputs

Estado normal:
- Background: Forest.
- Border: Border.
- Text: Paper.
- Placeholder: Muted.

Estado focus:
- Border: Acid.
- Outline visible.

Estado error:
- Utilizar un indicador cromático de advertencia basado en Orange, acompañado siempre de un mensaje textual.

## WhatsApp

El botón de envío debe identificarse con el color oficial de WhatsApp:

`#25D366`

No reemplazarlo por Acid Green. Mantener la distinción entre la identidad cromática del evento y la identidad de la plataforma externa.

# 06. Jerarquía y proporciones

Distribución visual orientativa:

- 70% fondos oscuros.
- 20% superficies, bordes y variaciones oscuras.
- 8% verde ácido.
- 2% naranja.

Son proporciones orientativas, no restricciones matemáticas.

El naranja debe ser menos frecuente que el verde ácido.

La prioridad visual es:

1. Fondo oscuro.
2. Información y textos.
3. Acción primaria verde.
4. Acentos naranjas puntuales.

# 07. Reglas de consistencia

1. No incorporar nuevos colores sin justificación.
2. No utilizar el naranja como color primario de interacción.
3. No utilizar verde ácido para todos los textos.
4. Mantener contraste suficiente entre texto y fondo.
5. No utilizar Muted para información indispensable.
6. No confundir el verde del personaje con los tokens de la interfaz.
7. No utilizar degradados como recurso predeterminado.
8. Evitar sombras luminosas y efectos glow excesivos.
9. El color debe comunicar jerarquía y estado, no funcionar solamente como decoración.
10. Mantener el sistema cromático consistente en todas las pantallas.

# 08. Accesibilidad

- Verificar contraste de textos según WCAG 2.2.
- Objetivo mínimo: 4.5:1 para texto normal.
- Objetivo mínimo: 3:1 para texto grande.
- No comunicar selección únicamente mediante color.
- Mantener estados focus visibles.
- Acompañar los errores con texto.
- Verificar especialmente los textos secundarios sobre superficies oscuras.

# 09. Implementación

- Definir los colores en un único archivo global de variables.
- Utilizar tokens semánticos dentro de los componentes.
- No duplicar códigos HEX.
- No generar variantes de color arbitrarias.
- Mantener compatibilidad con CSS nativo y Tailwind CSS.
- Verificar los contrastes reales antes de cerrar la implementación.

---

**FIN — COLOR SYSTEM v0.2**