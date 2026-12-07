import {
  LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL,
  PACK_ARRAS_REVISION_COMPRADOR_LANDING_PATH,
  SERVICIO_COMPLETO_CV_PRICE_LABEL,
} from "@/lib/catalog.public";
import {
  isComprarPisoSinAgenciaSlugPublished,
  localComprarPisoSinAgenciaHref,
} from "@/lib/comprar-piso-sin-agencia-local-cities";
import {
  localServicioCompletoCompraHref,
  SERVICIO_COMPLETO_COMPRA_LOCAL_PUBLISHED_SLUGS,
} from "@/lib/servicio-completo-compra-local-cities";

export type CompraClusterHighlight =
  | "pack-arras-revision"
  | "comprar-sin-agencia"
  | "servicio-completo-compra";

export type CompraClusterProductLink = {
  id: CompraClusterHighlight;
  href: string;
  title: string;
  priceLabel: string;
  description: string;
};

const COMPRA_CITY_SLUGS = new Set<string>(SERVICIO_COMPLETO_COMPRA_LOCAL_PUBLISHED_SLUGS);

export function resolveServicioCompletoCompraCitySlug(localSlug: string): string | null {
  if (COMPRA_CITY_SLUGS.has(localSlug)) return localSlug;
  if (localSlug.startsWith("barcelona-")) return localSlug;
  if (localSlug === "barcelona") return "barcelona";
  const ambFallbackToBarcelona = new Set([
    "sant-adria-de-besos",
    "sant-joan-despi",
    "mollet-del-valles",
  ]);
  if (ambFallbackToBarcelona.has(localSlug)) return "barcelona";
  return null;
}

export function buildCompraClusterProductLinks(
  localSlug: string,
  cityLabel: string,
): CompraClusterProductLink[] {
  const links: CompraClusterProductLink[] = [];

  links.push({
    id: "pack-arras-revision",
    href: PACK_ARRAS_REVISION_COMPRADOR_LANDING_PATH,
    title: "Pack arras + revisión documental",
    priceLabel: `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    description: `Arras redactadas y due diligence pre-escritura en ${cityLabel}. Ideal si ya cerraste con el vendedor y quieres el tramo legal mínimo.`,
  });

  const compraCity = resolveServicioCompletoCompraCitySlug(localSlug);
  if (compraCity) {
    links.push({
      id: "servicio-completo-compra",
      href: localServicioCompletoCompraHref(compraCity),
      title: "Servicio completo de compra",
      priceLabel: `${SERVICIO_COMPLETO_CV_PRICE_LABEL} IVA incl.`,
      description: `Reserva, arras, revisión documental y acompañamiento hasta escritura en ${cityLabel}. Para compradores que quieren cobertura integral.`,
    });
  }

  if (isComprarPisoSinAgenciaSlugPublished(localSlug)) {
    links.push({
      id: "comprar-sin-agencia",
      href: localComprarPisoSinAgenciaHref(localSlug),
      title: "Comprar piso sin agencia",
      priceLabel: `${SERVICIO_COMPLETO_CV_PRICE_LABEL} IVA incl.`,
      description: `Landing local cuando ya tienes piso elegido y quieres gestor comprador en ${cityLabel} — mismo servicio, enfoque SEO comprador.`,
    });
  }

  return links;
}
