export function cleanedText(rawValue: unknown): string {
  const cleaned = String(rawValue ?? "")
    .trim()
    .replace(/^"+|"+$/g, "") // doppelte Anführungszeichen an den Rändern entfernen
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9._-]/g, ".")
    .replace(/^[._-]+|[._-]+$/g, ""); 

  if (!cleaned) {
    return `trash-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  return cleaned;
}