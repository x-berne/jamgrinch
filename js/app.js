import { BACKING_BAND_MEMBERS, INSTRUMENTS, SONGS } from "./data.js";
import { buildWhatsAppUrl } from "./whatsapp.js";

const registration = {
  name: "",
  instruments: [],
  otherInstrument: "",
  bringsInstrument: false,
  songs: [],
};

const SCREENS = {
  welcome: document.getElementById("screen-welcome"),
  registration: document.getElementById("screen-registration"),
  instruments: document.getElementById("screen-instruments"),
  repertoire: document.getElementById("screen-repertoire"),
  summary: document.getElementById("screen-summary"),
  whatsapp: document.getElementById("screen-whatsapp"),
  confirmation: document.getElementById("screen-confirmation"),
};

const SCREEN_ORDER = [
  "welcome",
  "registration",
  "instruments",
  "repertoire",
  "summary",
  "whatsapp",
  "confirmation",
];

const BACK_TARGET = {
  instruments: "registration",
  repertoire: "instruments",
  summary: "repertoire",
};

const LOCKED_SCREENS = new Set(["whatsapp", "confirmation"]);

let currentScreen = "welcome";

const appShell = document.getElementById("app-shell");
const announcer = document.getElementById("a11y-announcer");
const nameForm = document.getElementById("form-registration");
const nameInput = document.getElementById("participant-name");
const instrumentsForm = document.getElementById("form-instruments");
const instrumentGrid = document.getElementById("instrument-grid");
const instrumentsError = document.getElementById("instruments-error");
const otherPanel = document.getElementById("other-instrument-panel");
const otherInput = document.getElementById("other-instrument");
const bringsCheckbox = document.getElementById("brings-instrument");

const repertoireForm = document.getElementById("form-repertoire");
const songList = document.getElementById("song-list");
const setlistCount = document.getElementById("setlist-count");
const setlistSelected = document.getElementById("setlist-selected");
const songsError = document.getElementById("songs-error");

const summaryName = document.getElementById("summary-name");
const summaryInstruments = document.getElementById("summary-instruments");
const summaryEquipment = document.getElementById("summary-equipment");
const summarySongs = document.getElementById("summary-songs");
const whatsappCta = document.getElementById("whatsapp-cta");
const whatsappReopen = document.getElementById("whatsapp-reopen");
const bandTrigger = document.getElementById("band-trigger");
const bandPopover = document.getElementById("band-popover");
const bandMembersList = document.getElementById("band-members-list");

let announceTimer;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollBehavior() {
  return prefersReducedMotion() ? "instant" : "smooth";
}

function announce(message) {
  clearTimeout(announceTimer);
  announcer.textContent = "";
  announceTimer = setTimeout(() => {
    announcer.textContent = message;
  }, 150);
}

function nudgeError(errorEl) {
  if (!errorEl) return;
  errorEl.classList.remove("is-nudging");
  void errorEl.offsetWidth;
  errorEl.classList.add("is-nudging");
  errorEl.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
}

function setFieldError(input, errorEl, show, message, shouldNudge = false) {
  const errorId = input?.dataset.error;
  if (input) {
    input.setAttribute("aria-invalid", show ? "true" : "false");
    input.classList.toggle("user-invalid-fallback", show);
    if (errorId) {
      const ids = (input.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (show) ids.push(errorId);
      if (ids.length) input.setAttribute("aria-describedby", ids.join(" "));
      else input.removeAttribute("aria-describedby");
    }
  }
  if (errorEl) {
    errorEl.classList.toggle("is-visible", show);
    if (show && shouldNudge) {
      nudgeError(errorEl);
    } else if (!show) {
      errorEl.classList.remove("is-nudging");
    }
  }
  if (show && message) {
    announce(message);
  }
}

function canReachScreen(targetKey) {
  if (targetKey === "welcome" || targetKey === "registration") return true;
  if (targetKey === "instruments") return registration.name.trim().length > 0;
  if (targetKey === "repertoire") {
    const otherOk =
      !registration.instruments.includes("Otros") ||
      registration.otherInstrument.trim().length > 0;
    return (
      registration.name.trim().length > 0 &&
      registration.instruments.length > 0 &&
      otherOk
    );
  }
  if (targetKey === "summary") return isRegistrationComplete();
  return false;
}

function showScreen(targetKey, direction = "forward", historyMode = "push") {
  currentScreen = targetKey;
  if (appShell) {
    appShell.dataset.nav = direction;
  }

  if (historyMode === "push") {
    history.pushState({ screen: targetKey }, "");
  } else if (historyMode === "replace") {
    history.replaceState({ screen: targetKey }, "");
  }

  Object.entries(SCREENS).forEach(([key, section]) => {
    section.hidden = key !== targetKey;
  });

  if (targetKey === "summary") {
    renderSummary();
  }

  window.scrollTo({ top: 0, behavior: "instant" });

  // On desktop (fine pointer), auto-focus the name input on Screen 02 for fast typing
  if (targetKey === "registration" && window.matchMedia("(pointer: fine)").matches) {
    nameInput.focus({ preventScroll: true });
    return;
  }

  const activeSection = SCREENS[targetKey];
  const heading = activeSection.querySelector("h1[tabindex='-1']");
  if (heading) {
    heading.focus({ preventScroll: true });
  }
}

function renderInstruments() {
  const fragment = document.createDocumentFragment();

  INSTRUMENTS.forEach((inst, index) => {
    const label = document.createElement("label");
    label.className = "instrument-card";
    label.htmlFor = `inst-${inst.id}`;
    label.style.setProperty("--i", String(index));

    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = `inst-${inst.id}`;
    input.name = "instruments";
    input.value = inst.label;
    input.className = "visually-hidden";

    const check = document.createElement("span");
    check.className = "instrument-card__check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";

    const img = document.createElement("img");
    img.src = inst.image;
    img.alt = "";
    img.width = 160;
    img.height = 160;
    img.loading = "lazy";
    img.setAttribute("fetchpriority", "low");
    img.className = "instrument-card__thumb pixel-art";

    const name = document.createElement("span");
    name.className = "instrument-card__name";
    name.textContent = inst.label;

    label.append(input, check, img, name);
    fragment.append(label);
  });

  instrumentGrid.append(fragment);
}

function renderSongs() {
  const padded = String(SONGS.length).padStart(2, "0");
  setlistCount.textContent = `${padded} TRACKS`;

  const fragment = document.createDocumentFragment();

  SONGS.forEach((song, index) => {
    const label = document.createElement("label");
    label.className = "song-card";
    label.htmlFor = `song-${song.id}`;
    label.style.setProperty("--i", String(index));

    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = `song-${song.id}`;
    input.name = "songs";
    input.value = song.id;
    input.className = "visually-hidden";

    const idEl = document.createElement("span");
    idEl.className = "song-card__id";
    idEl.textContent = `#${song.id}`;

    const info = document.createElement("span");
    info.className = "song-card__info";

    const title = document.createElement("span");
    title.className = "song-card__title";
    title.textContent = song.title;

    const artist = document.createElement("span");
    artist.className = "song-card__artist";
    artist.textContent = song.artist;

    info.append(title, artist);

    const check = document.createElement("span");
    check.className = "song-card__check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";

    label.append(input, idEl, info, check);
    fragment.append(label);
  });

  songList.append(fragment);
}

function renderSummary() {
  summaryName.textContent = registration.name;

  summaryInstruments.textContent = "";
  for (const inst of registration.instruments) {
    const chip = document.createElement("span");
    chip.className = "summary-chip";
    chip.textContent =
      inst === "Otros" && registration.otherInstrument
        ? `Otros: ${registration.otherInstrument}`
        : inst;
    summaryInstruments.append(chip);
  }

  summaryEquipment.textContent = registration.bringsInstrument
    ? "SÍ — Lleva instrumento propio."
    : "NO — No lleva instrumento propio.";

  summarySongs.textContent = "";
  const selectedSongs = SONGS.filter((song) =>
    registration.songs.includes(song.id)
  );

  for (const song of selectedSongs) {
    const li = document.createElement("li");
    li.className = "summary-song-row";

    const idEl = document.createElement("span");
    idEl.className = "summary-song-row__id";
    idEl.textContent = `#${song.id}`;

    const titleEl = document.createElement("span");
    titleEl.className = "summary-song-row__title";
    titleEl.textContent = song.title;

    const artistEl = document.createElement("span");
    artistEl.className = "summary-song-row__artist";
    artistEl.textContent = `— ${song.artist}`;

    li.append(idEl, titleEl, artistEl);
    summarySongs.append(li);
  }

  // Keep both native WhatsApp anchor links up to date
  const url = buildWhatsAppUrl(registration, SONGS);
  whatsappCta.href = url;
  whatsappReopen.href = url;
}

function isRegistrationComplete() {
  const hasName = registration.name.trim().length > 0;
  const hasInstruments = registration.instruments.length > 0;
  const otherOk =
    !registration.instruments.includes("Otros") ||
    registration.otherInstrument.trim().length > 0;
  const hasSongs = registration.songs.length > 0;

  return hasName && hasInstruments && otherOk && hasSongs;
}

function syncOtherPanel(justEnabled = false) {
  const hasOtros = registration.instruments.includes("Otros");
  otherPanel.hidden = !hasOtros;
  otherInput.required = hasOtros;

  if (!hasOtros) {
    setFieldError(otherInput, document.getElementById("other-instrument-error"), false);
    return;
  }

  if (justEnabled) {
    otherPanel.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
    otherInput.focus({ preventScroll: true });
  }
}

async function runIntroLoader() {
  const welcomeScreen = SCREENS.welcome;
  const heroFrame = welcomeScreen?.querySelector(".hero-sprite-frame");
  const heroImg = heroFrame?.querySelector(".hero-sprite");

  if (!welcomeScreen || !heroFrame || !heroImg) return;

  const positionHeroCenter = () => {
    // Measure natural hero position without intro transform
    heroFrame.style.transform = "none";
    const rect = heroFrame.getBoundingClientRect();
    heroFrame.style.removeProperty("transform");

    const heroCenterY = rect.top + rect.height / 2;
    const viewportCenterY = window.innerHeight / 2;
    const dy = Math.round(viewportCenterY - heroCenterY);
    heroFrame.style.setProperty("--intro-dy", `${dy}px`);
  };

  positionHeroCenter();
  welcomeScreen.dataset.introReady = "true";

  window.addEventListener("resize", positionHeroCenter);

  const minDelay = new Promise((resolve) => setTimeout(resolve, 1000));
  const maxCap = new Promise((resolve) => setTimeout(resolve, 2200));

  const heroReady = heroImg.complete
    ? heroImg.decode?.().catch(() => {}) ?? Promise.resolve()
    : new Promise((resolve) => {
        heroImg.addEventListener("load", resolve, { once: true });
        heroImg.addEventListener("error", resolve, { once: true });
      });

  const fontsReady = document.fonts?.ready ?? Promise.resolve();

  await Promise.race([
    Promise.all([minDelay, heroReady, fontsReady]),
    maxCap,
  ]);

  window.removeEventListener("resize", positionHeroCenter);

  // Re-measure right before gliding in case font load shifted the final hero Y position
  positionHeroCenter();
  void heroFrame.offsetWidth;

  welcomeScreen.dataset.intro = "revealing";

  setTimeout(() => {
    welcomeScreen.dataset.intro = "done";
    heroFrame.style.removeProperty("--intro-dy");
  }, 620);
}

function renderBandPopover() {
  if (!bandMembersList) return;
  const fragment = document.createDocumentFragment();

  for (const member of BACKING_BAND_MEMBERS) {
    const li = document.createElement("li");
    li.className = "band-popover__member";

    const img = document.createElement("img");
    img.src = member.image;
    img.alt = "";
    img.width = 22;
    img.height = 22;
    img.loading = "lazy";
    img.setAttribute("fetchpriority", "low");
    img.className = "band-popover__thumb pixel-art";

    const name = document.createElement("span");
    name.className = "band-popover__name";
    name.textContent = member.name;

    const role = document.createElement("span");
    role.className = "band-popover__role";
    role.textContent = member.role;

    li.append(img, name, role);
    fragment.append(li);
  }

  bandMembersList.append(fragment);
}

async function setupBandPopover() {
  if (!bandTrigger || !bandPopover) return;

  // Feature-detect native Popover API before conditionally loading polyfill
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    try {
      await import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js");
    } catch {
      // Graceful degradation if offline
    }
  }

  // Keep aria-expanded synced from the popover's toggle event (source of truth)
  bandPopover.addEventListener("toggle", (event) => {
    const isOpen = event.newState === "open";
    bandTrigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const isPopoverOpen = () =>
    bandPopover.matches(":popover-open") ||
    bandPopover.classList.contains(":popover-open");

  // On touch / mobile viewports, tapping anywhere (except re-tapping the trigger) closes the popover
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (!isPopoverOpen()) return;
      if (bandTrigger.contains(event.target)) return;

      const isTouchContext = !hoverQuery.matches || event.pointerType !== "mouse";
      if (isTouchContext || !bandPopover.contains(event.target)) {
        try {
          bandPopover.hidePopover?.();
        } catch {
          // Ignore if already closed
        }
      }
    },
    true
  );

  // Desktop hover + focus bridge when native interestfor isn't supported yet
  if (!("interestForElement" in HTMLButtonElement.prototype)) {
    let openTimer;
    let closeTimer;

    const scheduleOpen = () => {
      if (!hoverQuery.matches) return;
      clearTimeout(closeTimer);
      if (isPopoverOpen()) return;
      openTimer = setTimeout(() => {
        try {
          bandPopover.showPopover?.();
        } catch {
          // Ignore if already open
        }
      }, 150);
    };

    const scheduleClose = () => {
      if (!hoverQuery.matches) return;
      clearTimeout(openTimer);
      closeTimer = setTimeout(() => {
        try {
          if (isPopoverOpen()) bandPopover.hidePopover?.();
        } catch {
          // Ignore if already closed
        }
      }, 180);
    };

    bandTrigger.addEventListener("pointerenter", scheduleOpen);
    bandTrigger.addEventListener("pointerleave", scheduleClose);
    bandPopover.addEventListener("pointerenter", () => clearTimeout(closeTimer));
    bandPopover.addEventListener("pointerleave", scheduleClose);

    // Keyboard focus support on desktop without moving focus into the tooltip
    bandTrigger.addEventListener("focus", () => {
      if (bandTrigger.matches(":focus-visible")) scheduleOpen();
    });
    bandTrigger.addEventListener("blur", scheduleClose);
  }
}

function init() {
  renderBandPopover();
  setupBandPopover();
  renderInstruments();
  renderSongs();
  runIntroLoader();

  // Initialize clean in-memory history entry (refresh always resets to welcome)
  history.replaceState({ screen: "welcome" }, "");

  // Handle mobile hardware/swipe Back button across Screens 03–05
  window.addEventListener("popstate", (event) => {
    if (LOCKED_SCREENS.has(currentScreen)) {
      history.pushState({ screen: currentScreen }, "");
      return;
    }

    const target = event.state?.screen;
    if (!target || !SCREENS[target] || !canReachScreen(target)) {
      history.replaceState({ screen: currentScreen }, "");
      return;
    }

    const prevIndex = SCREEN_ORDER.indexOf(currentScreen);
    const nextIndex = SCREEN_ORDER.indexOf(target);
    const direction = nextIndex < prevIndex ? "back" : "forward";
    showScreen(target, direction, "none");
  });

  // Screen 01: Welcome -> Registration (replace so Screen 02 has no back step)
  document.querySelector('[data-action="start"]')?.addEventListener("click", () => {
    showScreen("registration", "forward", "replace");
  });

  // Back buttons (Screens 03, 04, 05 only) — synced with browser history
  document.querySelectorAll('[data-action="back"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const prev = BACK_TARGET[currentScreen];
      if (!prev) return;
      history.back();
    });
  });

  // Screen 02: Registration
  nameInput.addEventListener("input", () => {
    registration.name = nameInput.value.trim();
    if (registration.name) {
      setFieldError(nameInput, document.getElementById("name-error"), false);
    }
  });

  nameInput.addEventListener("blur", () => {
    if (nameInput.value.length > 0 && !nameInput.value.trim()) {
      setFieldError(
        nameInput,
        document.getElementById("name-error"),
        true,
        "Este campo es obligatorio."
      );
    }
  });

  nameForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const cleaned = nameInput.value.trim();
    registration.name = cleaned;

    if (!cleaned) {
      setFieldError(
        nameInput,
        document.getElementById("name-error"),
        true,
        "Este campo es obligatorio.",
        true
      );
      nameInput.focus({ preventScroll: true });
      return;
    }

    setFieldError(nameInput, document.getElementById("name-error"), false);
    showScreen("instruments", "forward", "push");
  });

  // Screen 03: Instruments
  instrumentGrid.addEventListener("change", (event) => {
    const wasOtros = registration.instruments.includes("Otros");
    const checked = [...instrumentGrid.querySelectorAll('input[name="instruments"]:checked')];
    registration.instruments = checked.map((el) => el.value);

    if (registration.instruments.length > 0) {
      instrumentsError.classList.remove("is-visible", "is-nudging");
    }

    const isOtrosNow = registration.instruments.includes("Otros");
    const justEnabledOtros =
      event.target?.value === "Otros" && !wasOtros && isOtrosNow;
    syncOtherPanel(justEnabledOtros);
  });

  otherInput.addEventListener("input", () => {
    registration.otherInstrument = otherInput.value.trim();
    if (registration.otherInstrument) {
      setFieldError(otherInput, document.getElementById("other-instrument-error"), false);
    }
  });

  bringsCheckbox.addEventListener("change", () => {
    registration.bringsInstrument = bringsCheckbox.checked;
  });

  instrumentsForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (registration.instruments.length === 0) {
      instrumentsError.classList.add("is-visible");
      nudgeError(instrumentsError);
      announce("Elegí al menos un instrumento para continuar.");
      instrumentGrid.querySelector("input")?.focus({ preventScroll: true });
      return;
    }

    const hasOtros = registration.instruments.includes("Otros");
    registration.otherInstrument = otherInput.value.trim();

    if (hasOtros && !registration.otherInstrument) {
      setFieldError(
        otherInput,
        document.getElementById("other-instrument-error"),
        true,
        "Contanos qué otro instrumento tocás.",
        true
      );
      otherInput.focus({ preventScroll: true });
      return;
    }

    showScreen("repertoire", "forward", "push");
  });

  // Screen 04: Repertoire
  songList.addEventListener("change", () => {
    const checked = [...songList.querySelectorAll('input[name="songs"]:checked')];
    registration.songs = checked.map((el) => el.value);

    const count = registration.songs.length;
    if (count > 0) {
      songsError.classList.remove("is-visible", "is-nudging");
      setlistSelected.hidden = false;
      setlistSelected.textContent = `${String(count).padStart(2, "0")} ${count === 1 ? "ELEGIDO" : "ELEGIDOS"}`;
    } else {
      setlistSelected.hidden = true;
      setlistSelected.textContent = "";
    }
  });

  repertoireForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (registration.songs.length === 0) {
      songsError.classList.add("is-visible");
      nudgeError(songsError);
      announce("¡Elegí al menos un tema para tocar!");
      songList.querySelector("input")?.focus({ preventScroll: true });
      return;
    }

    showScreen("summary", "forward", "push");
  });

  // Screen 05: Summary -> Native WhatsApp link opens WhatsApp + transition to Screen 06
  whatsappCta.addEventListener("click", (event) => {
    if (!isRegistrationComplete()) {
      event.preventDefault();
      announce("Faltan completar datos obligatorios antes de enviar.");
      return;
    }

    const url = buildWhatsAppUrl(registration, SONGS);
    whatsappCta.href = url;
    whatsappReopen.href = url;
    showScreen("whatsapp", "forward", "push");
  });

  // Screen 06: Manual confirmation -> Screen 07
  document.querySelector('[data-action="confirm-sent"]')?.addEventListener("click", () => {
    showScreen("confirmation", "forward", "replace");
  });
}

init();
