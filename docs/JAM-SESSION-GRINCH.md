# JAM SESSION GRINCH
## Project Guide — Development Specification

**Project:** Jam Session Grinch  
**Venue:** Nebulosa — Casa de Enzo  
**Main event:** December 25, 2026  
**Open rehearsal:** December 24, 2026  
**Backing band:** Cementerio Groove  
**Version:** 1.0  
**Document type:** Product, UX/UI and Development Specification

---

# 01. PROJECT OVERVIEW

## 1.1. Project description

Jam Session Grinch is a private musical gathering organized at Nebulosa, a house and rehearsal space where independent musical events take place.

The event takes place on December 25, 2026, and is organized around a predefined list of songs that invited musicians can learn in advance and sign up to perform.

Cementerio Groove acts as the semi-permanent backing band:

- Berne — Guitar
- Enzo — Bass
- Fran — Drums

The event also encourages spontaneous musical interaction and improvisation (jam sessions).

An open rehearsal will take place on December 24, allowing the backing band and invited musicians to coordinate songs before the main event.

## 1.2. Product objective

Develop a lightweight, mobile-first web application that allows invited musicians to register their participation.

The application must allow users to:

1. Enter their name or nickname.
2. Select the instruments they play.
3. Indicate whether they will bring their own instrument.
4. Select the songs they intend to learn and perform.
5. Review their registration information.
6. Send their information to the organizers through WhatsApp.

The application is a registration interface, not an event management platform.

## 1.3. Core product principle

The registration process must encourage active musical participation.

**Selecting at least one song is mandatory to complete registration.**

The improvisational aspect of the event is complementary. It does not replace the requirement to prepare at least one song.

People who only want to attend and listen do not need to complete this registration process.

## 1.4. Project scope

### Included

- Static landing page.
- Multi-step interactive registration form.
- Multiple instrument selection.
- Conditional input for additional instruments.
- Own-instrument checkbox.
- Multiple song selection.
- Form validation.
- Registration summary.
- WhatsApp message generation.
- Final confirmation screen.
- Responsive design.

### Not included

- User accounts.
- Authentication.
- Database.
- Backend.
- Registration persistence.
- Administrative dashboard.
- Online registration management.
- Automatic confirmation of WhatsApp message delivery.
- Payment functionality.

---

# 02. EVENT CONFIGURATION

All event information must be centralized in a configuration file.

## 2.1. Event details

| Property | Value |
|---|---|
| Event name | Jam Session Grinch |
| Venue | Nebulosa |
| Location description | Casa de Enzo |
| Main event date | 25/12/2026 |
| Main event time | 16:20hs |
| Rehearsal date | 24/12/2026 |
| Rehearsal time | Afternoon |
| Backing band | Cementerio Groove |
| Registration channel | WhatsApp |
| Favicon | `favicon.png` (square transparent version of `fav-icon.jpg`) |
| Open Graph image (`og:image`) | `assets/images/og-image.jpg` (`1280×640`, URL absoluta en GitHub Pages) |

Exact event hours and additional location details are not yet defined. Do not invent them.

## 2.2. WhatsApp configuration

Destination number:

`5492477464726`

International format without spaces, parentheses or the leading plus sign.

WhatsApp integration must use the official click-to-chat URL format:

`https://wa.me/5492477464726?text=ENCODED_MESSAGE`

The message must be URL-encoded using JavaScript `encodeURIComponent()`.

---

# 03. REPERTOIRE DATA

The initial repertoire contains five songs.

| ID | Song | Artist |
|---|---|---|
| 01 | El Anillo del Capitán Beto | LAS |
| 02 | Shipea2 | CA7RIEL |
| 03 | Aeroscopía | Huevo |
| 04 | Sábado | Divididos |
| 05 | Hottentot | John Scofield |

## 3.1. Song identification

Each song must have a unique, stable numerical identifier.

The identifier is used to:

- Identify songs in the interface.
- Display the song selection.
- Generate the WhatsApp message.
- Facilitate communication between musicians and organizers.

Song IDs must not be automatically reassigned when the repertoire changes.

If a song is removed, its ID must not be reused for another song.

## 3.2. Repertoire expansion

The repertoire must be editable through the configuration file.

Adding a song should not require changes to the application logic.

Each song must contain:

- ID
- Title
- Artist

---

# 04. USER EXPERIENCE ARCHITECTURE

## 4.1. General interaction model

The application consists of seven sequential screens.

Only one screen is visible at a time.

The user advances through the registration process using primary action buttons.

Previous screens disappear when navigating forward.

User selections must remain available when navigating backward and forward.

The interface must not reload the page during navigation.

## 4.2. Navigation

The application must implement:

- Forward navigation.
- Backward navigation.
- Input validation before advancing.
- Preservation of form state.
- Final WhatsApp handoff.
- Confirmation screen.

Navigation & progress rules:

- The welcome screen (Screen 01) must not display a back button or progress indicators.
- Screen 02 (Registration) must not display a back button.
- The back button (`← ATRÁS`) appears starting from **Screen 03 (Instruments)** through **Screen 05 (Summary)**.
- Registration screens **02 to 05** must display a visible step/progress indicator (Steps 1 to 4).
- Screen 06 (WhatsApp handoff / return screen) and Screen 07 (Confirmation) must not display a back button or progress indicators.

## 4.3. Screen 01 — Welcome

### Objective

Introduce the event and provide access to the registration process.

### Content hierarchy

1. Centered Grinch image.
2. Main title: JAM SESSION GRINCH.
3. Venue information (`NEBULOSA`) with pixel art location icon.
4. Event date (`25.12.2026`) with pixel art calendar icon.
5. Event time (`16:20hs`) with pixel art clock icon.
6. Event description (see `# COPYWRITING.md`).
7. Secondary rehearsal information (`24/12` with Cementerio Groove at Nebulosa).
8. Main CTA button (`INSCRIPCIÓN →`).

### Visual requirements

- Grinch image is the main visual element.
- Main title must have strong visual hierarchy.
- Venue, date, time, description, and rehearsal notice are secondary information.
- Button includes a right-pointing arrow.
- Minimal decorative elements.

### Interaction

Button:

`INSCRIPCIÓN →`

Action: Navigate to Screen 02.

### Restrictions

Do not include:

- Progress indicators.
- Technical labels.
- Registration statistics.
- Unnecessary decorative elements.
- Additional navigation.

---

## 4.4. Screen 02 — Registration

### Objective

Collect the participant's name or nickname.

### Content

- Visible step indicator (Step 1 of 4).
- Main heading (`¿CÓMO TE LLAMÁS?`).
- Name input.
- Primary CTA.
- No back button on this screen.

### Input

Label:

`NOMBRE/APODO`

Placeholder:

`¿Cómo te dicen?`

The user can enter either their real name or a nickname.

### Validation

- The field is mandatory.
- Trim leading and trailing whitespace.
- Reject empty values (`Este campo es obligatorio.`).
- Preserve the entered value when navigating backward.

### Interaction

Button:

`SEGUIR →`

Action: Validate the name and navigate to Screen 03.

---

## 4.5. Screen 03 — Instruments

### Objective

Identify which instruments the participant can play.

### Available instruments

- Guitarra
- Bajo
- Batería
- Teclado
- Voz
- Percusión
- Vientos
- Otros

### Selection behavior

Use interactive cards or tiles with the pixel art instrument images (keeping their distinct backgrounds intentionally as part of the aesthetic).

Multiple instruments can be selected.

Selected cards must have a visually distinct state.

Each card must provide:

- Instrument name.
- Pixel art instrument image.
- Selected/unselected visual state.

### Special behavior: Otros

When the user selects "Otros", display a conditional text input.

Input label:

`¿QUÉ OTRO INSTRUMENTO TOCÁS?`

Placeholder:

`Contanos cuál...`

The input must:

- Only appear when "Otros" is selected.
- Become mandatory when "Otros" is selected.
- Disappear when "Otros" is deselected.
- Preserve its value while navigating between screens.

### Own instrument checkbox

Display an independent checkbox:

`Voy a llevar mi propio instrumento.`

This is a boolean field.

Default state: false.

The checkbox must not depend on which instruments the user selected.

Do not ask which specific instrument the participant will bring.

### Validation

- At least one instrument must be selected (`Elegí al menos un instrumento para continuar.`).
- If "Otros" is selected, the additional instrument description is mandatory (`Contanos qué otro instrumento tocás.`).

### Interaction

- Visible step indicator (Step 2 of 4).
- Secondary navigation: `← ATRÁS` (first screen displaying the back button; returns to Screen 02).
- Primary button:

`SEGUIR →`

Action: Validate the selection and navigate to Screen 04.

---

## 4.6. Screen 04 — Repertoire

### Objective

Identify which songs the participant intends to learn and perform.

This is the most important functional screen of the application.

### Heading

- Visible step indicator (Step 3 of 4).
- Heading: `ELEGÍ TU REPERTORIO` (communicate that participants should select the songs they intend to prepare; see `# COPYWRITING.md`).
- List header: `SETLIST` / `05 TRACKS`.

### Song list

Display all available songs in a single list.

Each song card must include:

- Numerical ID.
- Song title.
- Artist.
- Selection state.

### Selection behavior

- Multiple songs can be selected.
- Selected cards must have a clear visual state.
- The selection must remain available when navigating backward.
- All songs must be visible in the same list.
- Song IDs must remain stable.

### Mandatory participation rule

At least one song must be selected to continue.

This is a fundamental product requirement.

A participant cannot complete the registration by selecting only an improvisation or jam option.

The purpose of the registration process is to encourage musicians to learn and prepare at least one song before attending.

### Jam participation

Improvisation is part of the event and can happen spontaneously.

It does not need to be a separate registration modality.

Do not create a "solo zapada" alternative that bypasses song selection.

### Validation

If the participant has not selected any song, prevent navigation and display:

`¡Elegí al menos un tema para tocar!`

### Interaction

- Secondary navigation: `← ATRÁS` (returns to Screen 03).
- Primary button:

`SEGUIR →`

Action: Validate that at least one song is selected and navigate to Screen 05.

---

## 4.7. Screen 05 — Summary

### Objective

Allow participants to review their information before sending it to the organizers.

### Required information

- Visible step indicator (Step 4 of 4).

#### MÚSICO

- Name or nickname.

#### INSTRUMENTOS

- Selected instruments.
- Additional instrument description, if applicable.

#### EQUIPO

- `SÍ — Lleva instrumento propio.` / `NO — No lleva instrumento propio.`

#### SETLIST

- Numerical ID.
- Song title.
- Artist.

### Interaction

The summary screen must provide a clear overview of all selected information.

Primary CTA:

`ENVIAR A WHATSAPP`

Secondary navigation:

`← ATRÁS`

The back button must preserve all previously entered information.

### Validation

Do not allow submission if required information is missing.

---

## 4.8. Screen 06 — WhatsApp handoff

### Objective

Transfer the registration information to the organizers through WhatsApp.

### Behavior

When the participant presses the WhatsApp button:

1. Generate the message using the current form data.
2. Encode the message.
3. Build the WhatsApp click-to-chat URL.
4. Open WhatsApp in a new tab or application.
5. Navigate to the return confirmation prompt on the original registration page.

Do not assume that opening WhatsApp means the message has been sent.

WhatsApp does not provide the static website with confirmation that the participant actually pressed Send.

The interface must clearly communicate that the participant needs to confirm they sent the prefilled message:

- Heading: `¿YA MANDASTE EL MENSAJE?`
- Primary button: `SÍ, YA LO ENVIÉ →`
- **No back button (`← ATRÁS`) is offered on this screen.**

### Message structure

Aligned with `# COPYWRITING.md`:

```text
¡Hola! Soy [NOMBRE].

Me anoto a la Jam Session Grinch.

INSTRUMENTOS
[INSTRUMENTOS SELECCIONADOS]

OTRO INSTRUMENTO
[OTRO INSTRUMENTO, SI CORRESPONDE]

LLEVO INSTRUMENTO PROPIO
[SÍ / NO]

TEMAS
#01 — EL ANILLO DEL CAPITÁN BETO
#03 — AEROSCOPÍA
#05 — HOTTENTOT

¡Nos vemos en Nebulosa!
```

Only include the additional instrument field (`OTRO INSTRUMENTO`) when applicable.

The repertoire section must list the selected songs using their stable IDs.

---

## 4.9. Screen 07 — Confirmation

### Objective

Provide a final confirmation interface after the participant confirms sending the WhatsApp message.

### Content

Aligned with `# COPYWRITING.md`:

- Large confirmation check icon.
- Title: `¡ESTÁS ADENTRO!`
- Highlighted text: `NOS VEMOS EN LA JAM GRINCH`
- Description: `Andá preparando esos temas. Nos encontramos en Nebulosa.`
- Event info: `25.12.2026 · NEBULOSA`

### Interaction

Because the application cannot verify message delivery, confirmation is user-initiated from Screen 06 via `SÍ, YA LO ENVIÉ →`.

Screen 07 does not display a back button or progress indicator.

### Reset behavior

When the page is refreshed:

- Return to the initial welcome screen.
- Clear all form fields.
- Clear all selections.
- Reset navigation state.

No information must persist after refreshing the page.

---

# 05. FORM DATA MODEL

The application must maintain a single JavaScript state object.

Example:

```js
const registration = {
  name: "",

  instruments: [],

  otherInstrument: "",

  bringsInstrument: false,

  songs: []
};
```

## 5.1. Field definitions

| Field | Type | Required |
|---|---|---|
| name | String | Yes |
| instruments | Array of strings | Yes |
| otherInstrument | String | Conditional |
| bringsInstrument | Boolean | No |
| songs | Array of song IDs | Yes |

## 5.2. State management

Use a single source of truth for registration data.

Do not duplicate form values across independent components.

All screens must read and update the same state.

When navigating backward, previous selections must remain intact.

When navigating forward, validation must happen before changing the current screen.

Do not use localStorage, sessionStorage, cookies or a database.

The application only needs in-memory state.

---

# 06. WHATSAPP INTEGRATION

## 6.1. Destination

Centralize the destination number:

```js
export const WHATSAPP_NUMBER = "5492477464726";
```

## 6.2. Message generation

Create a dedicated function that receives the registration object and returns a formatted message.

Example:

```js
function generateWhatsAppMessage(registration, songs) {
  // Resolve selected song IDs.
  // Format participant information.
  // Return a readable WhatsApp message.
}
```

The function must:

- Format instruments.
- Include the additional instrument when applicable.
- Convert the checkbox into a readable Yes/No value.
- Resolve song IDs to song titles.
- Preserve song order.
- Avoid empty or undefined fields.

## 6.3. URL generation

```js
const message = generateWhatsAppMessage(
  registration,
  SONGS
);

const url =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${
    encodeURIComponent(message)
  }`;
```

Open the URL using a user-triggered action.

Do not attempt to send WhatsApp messages automatically.

---

# 07. DESIGN SYSTEM

The specialized documents are the authoritative source of truth for visual, typographic, color, and copy definitions:

- `# VISUAL IDENTITY.md` — Visual direction and Minimal Pixel Art concept.
- `# DESIGN-SYSTEM.md` — Typography, spacing, layout, components, iconography, and CSS architecture.
- `# COLOR-SYSTEM.md` — Color palette and semantic color tokens.
- `# COPYWRITING.md` — Final UI copy, labels, validation messages, and WhatsApp template.

## 7.1. Creative direction

**Minimal Pixel Art × Digital Minimalism** (see `# VISUAL IDENTITY.md`).

The visual identity combines:

- Minimal pixel art as a graphic language (not retro-gaming nostalgia).
- Digital minimalism and clean compositions with negative space.
- Deep dark backgrounds with acid green primary actions and electric orange accents.
- Crisp typography hierarchy (`Geist Pixel`, `Geist`, `Geist Mono`).

Avoid interfaces imitating video game consoles, arcade cabinets, or generic Christmas landing pages.

The Grinch is the main visual reference, while the interface remains minimal and functional.

## 7.2. Color palette

Definitive palette from `# COLOR-SYSTEM.md` (v0.2):

| Name | Token | Hex | Usage |
|---|---|---|---|
| Void | `--color-void` | `#090B08` | Main background |
| Forest | `--color-forest` | `#172014` | Surfaces / cards |
| Canopy | `--color-canopy` | `#202B19` | Elevated / selected surfaces |
| Border | `--color-border` | `#35432B` | Borders and dividers |
| Acid | `--color-acid` | `#B6F23A` | Primary actions |
| Acid Light | `--color-acid-light` | `#D1FF69` | Hover and highlights |
| Acid Soft | `--color-acid-soft` | `#DDF5B4` | Light accents |
| Arcade Orange | `--color-orange` | `#FF7138` | Secondary accent / error indicator |
| Orange Soft | `--color-orange-soft` | `#FFB078` | Soft accent variation |
| Paper | `--color-paper` | `#F1F5E8` | Primary text |
| Sage | `--color-sage` | `#AAB69A` | Secondary text |
| Muted | `--color-muted` | `#828F76` | Tertiary text |
| Disabled | `--color-disabled` | `#4B5544` | Disabled states |
| WhatsApp | `--color-whatsapp` | `#25D366` | WhatsApp CTA |

Use CSS variables and semantic tokens from `# COLOR-SYSTEM.md`.

Do not scatter raw color values throughout the stylesheet.

## 7.3. Typography

Loaded from **Google Fonts** (see `# DESIGN-SYSTEM.md` §02):

- **Geist Pixel** (basic variant only): expressive display titles.
- **Geist**: primary interface text, descriptions, and forms.
- **Geist Mono**: dates, song IDs, numbers, step indicators, labels, and buttons.

Typography must preserve readability on mobile devices.

## 7.4. Components

Reusable components should include:

- Primary button.
- Secondary/back button.
- Instrument card.
- Song card.
- Text input.
- Checkbox.
- Screen container.
- Section heading.
- Validation message.
- Summary item.

## 7.5. Visual states

Interactive elements must have:

- Default state.
- Hover state where applicable.
- Active state.
- Selected state.
- Disabled state.
- Focus-visible state.

Use clear contrast between selected and unselected cards.

## 7.6. Motion

Transitions should be subtle and functional.

Recommended behavior:

- Fade or short horizontal transition between screens.
- Smooth selection state changes.
- Subtle button feedback.
- No excessive animations.
- Respect `prefers-reduced-motion`.

Avoid animations that delay navigation or make the interface feel slow.

---

# 08. TECH STACK

## 8.1. Required stack

Use the minimum necessary technology.

- HTML5
- CSS3
- Vanilla JavaScript

No frontend framework is required.

Do not use:

- React
- Vue
- Angular
- Next.js
- Backend services
- Database systems

The application must work as a static website.

## 8.2. Project structure

Recommended file organization (aligned with `# DESIGN-SYSTEM.md` §14):

```text
jam-session-grinch/
│
├── index.html
│
├── assets/
│   ├── images/
│   │   ├── favicon.png
│   │   ├── grinch-gif-hero.gif
│   │   └── instruments/
│   │
│   └── icons/
│
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── typography.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   └── styles.css
│
├── js/
│   ├── app.js
│   ├── data.js
│   ├── state.js
│   ├── navigation.js
│   ├── validation.js
│   └── whatsapp.js
│
└── README.md
```

Files must have clear responsibilities.

### index.html

Contains the semantic HTML structure, Google Fonts links (`Geist Pixel`, `Geist`, `Geist Mono`), favicon (`favicon.png`), Open Graph placeholders (`og:image` empty until final deployment), and screen containers.

### css/

Modular stylesheets defined in `# DESIGN-SYSTEM.md` §14: `variables.css`, `reset.css`, `typography.css`, `layout.css`, `components.css`, `animations.css`, and entry point `styles.css`.

### data.js

Contains:

- Event configuration.
- WhatsApp destination.
- Instrument list.
- Song list.
- Static content configuration.

### state.js

Manages the registration state.

### navigation.js

Manages screen transitions and navigation.

### validation.js

Contains validation rules for each screen.

### whatsapp.js

Generates the WhatsApp message and click-to-chat URL.

### app.js

Initializes the application and connects all modules.

---

# 09. RESPONSIVE DESIGN

## 9.1. Mobile-first

Most users will access the application through an invitation link sent via WhatsApp.

Mobile experience is the primary design target.

## 9.2. Mobile requirements

- Single-column layout when appropriate.
- Large interactive targets.
- Comfortable spacing.
- Readable typography.
- No horizontal scrolling.
- Inputs optimized for touch.
- Buttons positioned consistently.
- Cards arranged in a responsive grid.

## 9.3. Desktop requirements

The application must also work on desktop.

Avoid stretching the interface across the entire viewport.

Use a centered content container with a controlled maximum width.

Maintain the same visual hierarchy and navigation logic.

---

# 10. ACCESSIBILITY AND QUALITY

Implement:

- Semantic HTML.
- Accessible input labels.
- Keyboard navigation.
- Visible focus states.
- Sufficient color contrast.
- Proper button types.
- Accessible selection states.
- Clear validation feedback.
- Reduced-motion support.

All controls must be usable without relying exclusively on color.

---

# 11. FUNCTIONAL TESTING

Before publication, verify the following cases.

## Welcome

- [ ] Grinch image loads.
- [ ] Event title is visible.
- [ ] Venue and date are correct.
- [ ] Enter button navigates correctly.
- [ ] No progress indicators are displayed.

## Registration

- [ ] Name field accepts text.
- [ ] Empty name is rejected.
- [ ] Name or nickname is preserved.
- [ ] Rehearsal information is displayed.
- [ ] Step indicator is visible.
- [ ] No back button is displayed on Screen 02.

## Instruments

- [ ] Multiple instruments can be selected.
- [ ] Selected state is visually clear.
- [ ] At least one instrument is mandatory.
- [ ] Other reveals its additional input.
- [ ] Other input is mandatory when selected.
- [ ] Deselecting Other hides the additional input.
- [ ] Own-instrument checkbox works independently.
- [ ] Back button (`← ATRÁS`) appears starting on this screen and navigates to Screen 02.
- [ ] Step indicator is visible.

## Repertoire

- [ ] All songs are displayed.
- [ ] Song IDs are correct.
- [ ] Multiple songs can be selected.
- [ ] At least one song is mandatory.
- [ ] No song-only bypass exists through the jam option.
- [ ] Song selections are preserved.

## Summary

- [ ] Name is correct.
- [ ] Instruments are correct.
- [ ] Additional instrument is displayed when applicable.
- [ ] Own-instrument state is correct.
- [ ] Selected songs are correct.
- [ ] Back navigation preserves all data.

## WhatsApp

- [ ] Destination number is correct.
- [ ] Message contains the correct name.
- [ ] Instrument list is correct.
- [ ] Additional instrument is conditional.
- [ ] Own-instrument status is readable.
- [ ] Song IDs and titles are correct.
- [ ] Special characters are URL-encoded.
- [ ] WhatsApp opens correctly on mobile and desktop.
- [ ] The application does not falsely assume that the message was sent.

## Confirmation

- [ ] User can return from WhatsApp to Screen 06 (`¿YA MANDASTE EL MENSAJE?`).
- [ ] Screen 06 does not offer a back button.
- [ ] Manual confirmation (`SÍ, YA LO ENVIÉ →`) navigates to Screen 07.
- [ ] Final confirmation screen is displayed without back button or step indicator.
- [ ] Refresh resets the application.

---

# 12. DEVELOPMENT ROADMAP

Development must follow these stages.

## Phase 01 — Project setup

- Create project structure.
- Create HTML base.
- Define CSS variables.
- Configure typography.
- Prepare event data.

## Phase 02 — Interface development

- Build welcome screen.
- Build registration screen.
- Build instrument selection screen.
- Build repertoire screen.
- Build summary screen.
- Build WhatsApp interaction.
- Build confirmation screen.

## Phase 03 — Application logic

- Implement registration state.
- Implement navigation.
- Implement multiple selection.
- Implement conditional input.
- Implement validation.
- Implement summary generation.
- Implement WhatsApp message generation.

## Phase 04 — Visual refinement

- Apply pixel art direction.
- Refine typography.
- Implement transitions.
- Refine selected states.
- Optimize mobile layout.

## Phase 05 — Testing

- Test all navigation paths.
- Test all validation cases.
- Test WhatsApp integration.
- Test responsive behavior.
- Test refresh/reset behavior.

## Phase 06 — Deployment

- Add final Open Graph image (`og:image`, kept empty during initial development).
- Prepare static production build.
- Publish the website.
- Test the public URL.
- Test the invitation link on mobile devices.

---

# 13. DEVELOPMENT GUIDELINES FOR ANTIGRAVITY

These instructions govern how the project should be developed.

## 13.1. General approach

Work incrementally.

Do not attempt to build the entire application in a single step.

Complete each development phase before moving to the next.

Maintain the existing project architecture.

## 13.2. Code quality

- Prefer simple, readable JavaScript.
- Avoid unnecessary dependencies.
- Avoid unnecessary abstractions.
- Separate data from application logic.
- Use reusable functions.
- Avoid duplicated validation logic.
- Keep CSS organized and modular.
- Use semantic HTML.

## 13.3. Product consistency

The functional requirements in this document must be treated as the source of truth.

Do not introduce new features without a clear reason.

Do not change the registration logic without updating the specification.

Do not introduce a database or backend.

Do not add authentication.

Do not create a registration option that allows users to bypass mandatory song selection.

## 13.4. Visual consistency

The visual direction must remain:

- Minimal.
- Pixel-art inspired.
- Dark green.
- Technological.
- Playful.
- Mobile-first.

Avoid generic landing page templates.

Avoid excessive gradients, shadows and decorative elements.

## 13.5. Copywriting

The definitive copywriting is defined in `# COPYWRITING.md` (v0.2) and must be used verbatim.

Do not invent marketing text or alter labels, headings, validation messages, or the WhatsApp template defined in `# COPYWRITING.md`.

---

# 14. PROJECT COMPLETION CRITERIA

The project is considered complete when:

1. All seven screens are functional.
2. The complete registration flow works.
3. Instrument selection works correctly.
4. Conditional input for additional instruments works.
5. Own-instrument checkbox works.
6. At least one song is mandatory.
7. The summary reflects all selected data.
8. WhatsApp opens with a correctly formatted message.
9. The user can manually confirm returning from WhatsApp.
10. Refresh resets the application.
11. The interface works on mobile and desktop.
12. The website is published and accessible through a public URL.

---

# END OF PROJECT GUIDE

**Project:** Jam Session Grinch  
**Venue:** Nebulosa  
**Backing band:** Cementerio Groove  
**Main event:** December 25, 2026

This document is the functional, technical and visual reference for the development of the Jam Session Grinch web application.