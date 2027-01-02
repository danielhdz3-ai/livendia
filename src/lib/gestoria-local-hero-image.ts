import { getLocalCityCardImage } from "@/lib/local-city-card-images";

/** Hero split derecho en /gestoria/[ciudad] y hubs verticales. */
export function getGestoriaLocalHeroImage(citySlug: string): string {
  if (citySlug === "les-corts") {
    return "/images/livendia-fachada-azul.jpg";
  }
  return getLocalCityCardImage(citySlug);
}

/** Foto apaisada por tipo de servicio (hubs fuera de Barcelona). Contratos / documentación, no stock repetido. */
const GESTORIA_CAROUSEL_CONTRACT_IMAGE_BY_SECTION_ID: Record<string, string> = {
  arras: "/images/contratodearras.jpg",
  lau: "/images/contratodealquiler.jpg",
  temporada: "/images/contratos5.jpg",
  habitacion: "/images/contratos2.jpg",
  compraventa: "/images/contrato9.jpg",
  admin: "/images/contratos6.jpg",
};

export function applyGestoriaCityCarouselImages<T extends { id: string; image: string }>(
  citySlug: string,
  sections: readonly T[],
): T[] {
  if (citySlug === "barcelona" || citySlug === "les-corts") {
    return [...sections];
  }
  return sections.map((section) => {
    const contractImage = GESTORIA_CAROUSEL_CONTRACT_IMAGE_BY_SECTION_ID[section.id];
    if (!contractImage) return section;
    return { ...section, image: contractImage };
  });
}