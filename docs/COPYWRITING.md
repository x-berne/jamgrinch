# COPYWRITING.md
## JAM SESSION GRINCH
**Versión:** 0.2  
**Fecha:** 29.11.2026  
**Proyecto:** Web de inscripción — Nebulosa

---

## 01. Dirección de comunicación

### Tono y personalidad

- Informal, musical y descontracturado.
- Humor sutil, sin forzar referencias al Grinch.
- Español rioplatense.
- Frases cortas y directas.
- Evitar el lenguaje corporativo o excesivamente promocional.
- Mantener una identidad coherente con la estética pixel art, retro gaming y terminal.

La comunicación debe sentirse como una invitación entre músicos, no como un formulario institucional.

---

## 02. Datos del evento

**Nombre:** Jam Session Grinch  
**Lugar:** Nebulosa — casa de Enzo  
**Fecha:** 25.12.2026  
**Ensayo abierto:** 24.12.2026 por la tarde  
**Banda anfitriona:** Cementerio Groove

### Cementerio Groove

- Berne — Guitarra
- Enzo — Bajo
- Fran — Batería

---

## 03. Pantalla 01 — Welcome

### Contenido

**Título**
```text
JAM SESSION GRINCH
```

**Ubicación**
```text
NEBULOSA
```

**Fecha**
```text
25.12.2026
```

**Horario**
```text
16:20hs
```

**Descripción del evento**
```text
Una Jam Session para compartir música en vivo y encontrarnos alrededor de una zapada. Cementerio Groove será la banda anfitriona y habrá un repertorio preparado para quienes quieran sumarse a tocar.
```

**Información secundaria — Ensayo abierto**
```text
El 24/12 también vamos a estar ensayando con Cementerio Groove. Si querés probar los temas antes de la Jam, podés acercarte a Nebulosa.
```

**Botón principal**
```text
INSCRIPCIÓN →
```

### Indicaciones

- El Grinch pixel art es el protagonista visual.
- Mantener la pantalla limpia y centrada.
- La ubicación, la fecha, el horario, la descripción y el aviso de ensayo funcionan como información secundaria.
- No agregar indicadores de progreso ni etiquetas técnicas.

---

## 04. Pantalla 02 — Registro

### Título
```text
¿CÓMO TE LLAMÁS?
```

### Campo

**Label**
```text
NOMBRE/APODO
```

**Placeholder**
```text
¿Cómo te dicen?
```

### Navegación y progreso

- Mostrar indicador de paso visible (Paso 1 de 4).
- **No mostrar botón `← ATRÁS`** en esta pantalla (`← ATRÁS` aparece recién a partir de la Pantalla 03).

### Botón
```text
SEGUIR →
```

### Validación

Campo vacío:
```text
Este campo es obligatorio.
```

---

## 05. Pantalla 03 — Instrumentos

### Título
```text
¿QUÉ TOCÁS?
```

### Descripción
```text
Podés elegir todos los instrumentos que quieras. Indicanos si llevás tu instrumento.
```

### Opciones de instrumentos

- Guitarra
- Bajo
- Batería
- Teclado
- Voz
- Percusión
- Vientos
- Otros

### Campo condicional — Otros

Mostrar únicamente cuando el usuario seleccione la opción `Otros`.

**Label**
```text
¿QUÉ OTRO INSTRUMENTO TOCÁS?
```

**Placeholder**
```text
Contanos cuál...
```

### Checkbox independiente

```text
Voy a llevar mi propio instrumento.
```

El checkbox debe iniciar desactivado.

No solicitar información adicional sobre el instrumento que llevará.

### Navegación y progreso

- Mostrar indicador de paso visible (Paso 2 de 4).
- **Primera pantalla con botón `← ATRÁS`** (vuelve a Pantalla 02).

### Botón
```text
SEGUIR →
```

### Validaciones

Sin instrumentos seleccionados:
```text
Elegí al menos un instrumento para continuar.
```

Si selecciona `Otros` y no completa el campo:
```text
Contanos qué otro instrumento tocás.
```

---

## 06. Pantalla 04 — Repertorio

### Título
```text
ELEGÍ TU REPERTORIO
```

### Descripción

```text
Estos son los temas que vamos a tocar en la Jam. Elegí los que te gustaría tocar y empezá a prepararlos. ¡La idea es que llegues con alguno aprendido!
```

### Encabezado de lista

```text
SETLIST
```

```text
05 TRACKS
```

### Repertorio

| ID | Tema | Artista |
|---|---|---|
| 01 | El Anillo del Capitán Beto | LAS |
| 02 | Shipea2 | CA7RIEL |
| 03 | Aeroscopía | Huevo |
| 04 | Sábado | Divididos |
| 05 | Hottentot | John Scofield |

### Comportamiento

- Mostrar todos los temas en una única lista.
- Permitir seleccionar múltiples canciones.
- Cada tarjeta debe mostrar ID, título y artista.
- La selección debe tener un estado visual claramente diferenciado.
- Mantener los IDs originales aunque se modifique el orden o se eliminen canciones.

### Regla de participación

Seleccionar al menos una canción es obligatorio para completar la inscripción.

La selección implica que la persona tiene intención de preparar y aprender ese tema para tocarlo durante la Jam.

La zapada libre forma parte del evento, pero no constituye una modalidad alternativa de inscripción.

Quienes solamente quieran escuchar no necesitan completar el formulario.

### Navegación y progreso

- Mostrar indicador de paso visible (Paso 3 de 4).
- Incluir botón secundario `← ATRÁS` (vuelve a Pantalla 03).

### Botón
```text
SEGUIR →
```

### Validación

Sin canciones seleccionadas:
```text
¡Elegí al menos un tema para tocar!
```

---

## 07. Pantalla 05 — Resumen

### Título
```text
RESUMEN
```

### Descripción
```text
Así queda tu inscripción. Revisá que esté todo bien antes de enviarla.
```

### Secciones

**MÚSICO**

Mostrar el nombre o apodo ingresado.

**INSTRUMENTOS**

Mostrar todos los instrumentos seleccionados.

Si seleccionó `Otros`, mostrar también el instrumento especificado.

**EQUIPO**

Mostrar una de estas opciones:

- SÍ — Lleva instrumento propio.
- NO — No lleva instrumento propio.

**SETLIST**

Mostrar todas las canciones seleccionadas con su ID, título y artista.

### Navegación y progreso

- Mostrar indicador de paso visible (Paso 4 de 4).

### Acciones

**Botón principal**
```text
ENVIAR A WHATSAPP
```

**Botón secundario**
```text
← ATRÁS
```

---

## 08. Pantalla 06 — Envío por WhatsApp

### Acción principal

Al pulsar `ENVIAR A WHATSAPP`, generar un mensaje con los datos de inscripción y abrir WhatsApp.

**Número de destino**
```text
5492477464726
```

### Plantilla del mensaje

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
[#01 — EL ANILLO DEL CAPITÁN BETO]
[#03 — AEROSCOPÍA]
[#05 — HOTTENTOT]

¡Nos vemos en Nebulosa!
```

### Reglas para generar el mensaje

- Reemplazar los campos entre corchetes por los datos reales.
- Incluir `OTRO INSTRUMENTO` únicamente cuando corresponda.
- Incluir todas las canciones seleccionadas.
- Conservar los IDs originales.
- Codificar el mensaje utilizando `encodeURIComponent`.
- Abrir el enlace mediante `https://wa.me/5492477464726?text=...`.

### Pantalla de retorno

Al regresar desde WhatsApp, mostrar:

**Título**
```text
¿YA MANDASTE EL MENSAJE?
```

**Botón**
```text
SÍ, YA LO ENVIÉ →
```

**Restricción de navegación**

- **No ofrecer botón `← ATRÁS`** en esta pantalla.
- No mostrar indicador de paso.

### Consideración funcional

La web no puede verificar si el mensaje fue efectivamente enviado.

Por eso, el usuario debe confirmar manualmente el envío mediante el botón anterior.

No mostrar una confirmación automática al abrir WhatsApp.

---

## 09. Pantalla 07 — Confirmación

### Iconografía

Mostrar un icono de check de gran tamaño.

### Título
```text
¡ESTÁS ADENTRO!
```

### Texto destacado
```text
NOS VEMOS EN LA JAM GRINCH
```

### Descripción
```text
Andá preparando esos temas. Nos encontramos en Nebulosa.
```

### Información del evento
```text
25.12.2026 · NEBULOSA
```

Esta pantalla representa el final del proceso de inscripción.

---

## 10. Microcopy y estados

| Situación | Texto |
|---|---|
| Campo de nombre vacío | Este campo es obligatorio. |
| Sin instrumentos | Elegí al menos un instrumento para continuar. |
| Otros sin especificar | Contanos qué otro instrumento tocás. |
| Sin canciones | ¡Elegí al menos un tema para tocar! |
| Volver | ← ATRÁS |
| Continuar | SEGUIR → |
| Enviar | ENVIAR A WHATSAPP |
| Confirmar envío | SÍ, YA LO ENVIÉ → |

---

## 11. Criterios de implementación

1. Utilizar exactamente los textos definidos en este documento.
2. No inventar horarios para el evento ni para el ensayo.
3. Mantener el español rioplatense y el tono definido.
4. Evitar agregar textos explicativos innecesarios.
5. No introducir nuevas opciones de participación que contradigan las reglas del repertorio.
6. Los mensajes de validación deben aparecer cerca del campo o componente correspondiente.
7. Mantener consistencia en el uso de mayúsculas para títulos, etiquetas y botones.
8. Los textos secundarios deben tener menor jerarquía visual que los títulos y acciones principales.
9. No modificar nombres de canciones ni artistas.
10. El contenido debe funcionar correctamente en dispositivos móviles y escritorio.

---

**FIN DEL DOCUMENTO — COPYWRITING v0.2**