import { WHATSAPP_NUMBER } from "./data.js";

export function generateWhatsAppMessage(registration, songs) {
  const name = registration.name.trim();
  const instrumentsText = registration.instruments.join(", ");
  const hasOther =
    registration.instruments.includes("Otros") &&
    registration.otherInstrument.trim().length > 0;
  const bringsText = registration.bringsInstrument ? "SÍ" : "NO";

  const selectedSongs = songs.filter((song) =>
    registration.songs.includes(song.id)
  );
  const songsLines = selectedSongs
    .map((song) => `#${song.id} — ${song.title.toUpperCase()}`)
    .join("\n");

  const sections = [
    `¡Hola! Soy ${name}.`,
    "Me anoto a la Jam Session Grinch.",
    `INSTRUMENTOS\n${instrumentsText}`,
  ];

  if (hasOther) {
    sections.push(`OTRO INSTRUMENTO\n${registration.otherInstrument.trim()}`);
  }

  sections.push(`LLEVO INSTRUMENTO PROPIO\n${bringsText}`);
  sections.push(`TEMAS\n${songsLines}`);
  sections.push("¡Nos vemos en Nebulosa!");

  return sections.join("\n\n");
}

export function buildWhatsAppUrl(registration, songs) {
  const message = generateWhatsAppMessage(registration, songs);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
