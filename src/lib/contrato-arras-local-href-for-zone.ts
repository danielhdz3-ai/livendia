import {
  isContratoArrasLocalSlugPublished,
  localContratoArrasHref,
} from "@/lib/contrato-arras-local-cities";

/** Distritos AMB en packs / alquiler sin landing propia de arras (slug distinto o inexistente). */
const BCN_ZONE_TO_ARRAS_SLUG: Readonly<Record<string, string>> = {
  "barcelona-ciutat-vella": "barcelona-gotic",
  "barcelona-sant-marti": "barcelona-poblenou",
  "barcelona-nou-barris": "barcelona",
  "barcelona-horta-guinardo": "barcelona",
  "barcelona-sant-andreu": "barcelona",
  "barcelona-sarria-sant-gervasi": "barcelona-sarria",
};

/**
 * Href canónico de contrato-arras-local desde un slug de zona (pack arras, barrio, etc.).
 * Evita enlaces internos a /contrato-arras-local/barcelona-ciutat-vella y similares (404).
 */
export function resolveContratoArrasLocalHrefForZoneSlug(zoneSlug: string): string {
  const candidates = [zoneSlug, BCN_ZONE_TO_ARRAS_SLUG[zoneSlug], "barcelona"].filter(
    (s): s is string => typeof s === "string" && s.length > 0,
  );
  for (const slug of candidates) {
    if (isContratoArrasLocalSlugPublished(slug)) {
      return localContratoArrasHref(slug);
    }
  }
  return localContratoArrasHref("barcelona");
}