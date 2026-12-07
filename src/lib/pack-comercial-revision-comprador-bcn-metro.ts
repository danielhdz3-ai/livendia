import type { LocalCityLandingFields } from "@/lib/local-city-landing-fields";
import type { PackCommercialLocalSeoContent } from "@/lib/pack-comercial-local-seo-content";
import {
  PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES,
  PACK_ARRAS_GESTION_BCN_METRO_DIFFERENTIATION,
  PACK_ARRAS_GESTION_BCN_METRO_PUBLISHED_SLUGS,
  PACK_ARRAS_GESTION_BCN_METRO_SEO,
  type PackArrasGestionBcnMetroSlug,
} from "@/lib/pack-comercial-arras-gestion-barcelona-metro";
import { adaptGestionMetroZoneToRevisionComprador } from "@/lib/pack-comercial-revision-comprador-metro-adapter";

export const PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_PUBLISHED_SLUGS =
  PACK_ARRAS_GESTION_BCN_METRO_PUBLISHED_SLUGS;

export type PackArrasRevisionCompradorBcnMetroSlug = PackArrasGestionBcnMetroSlug;

function buildAdaptedMetroMaps(): {
  cityBases: typeof PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES;
  differentiation: Record<PackArrasRevisionCompradorBcnMetroSlug, LocalCityLandingFields>;
  seo: Record<PackArrasRevisionCompradorBcnMetroSlug, PackCommercialLocalSeoContent>;
} {
  const differentiation = {} as Record<PackArrasRevisionCompradorBcnMetroSlug, LocalCityLandingFields>;
  const seo = {} as Record<PackArrasRevisionCompradorBcnMetroSlug, PackCommercialLocalSeoContent>;

  for (const slug of PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_PUBLISHED_SLUGS) {
    const cityBase = PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES[slug];
    const diff = PACK_ARRAS_GESTION_BCN_METRO_DIFFERENTIATION[slug];
    const seoVenta = PACK_ARRAS_GESTION_BCN_METRO_SEO[slug];
    if (!cityBase || !diff || !seoVenta) continue;

    const adapted = adaptGestionMetroZoneToRevisionComprador({
      slug,
      city: cityBase.city,
      heroImage: diff.heroImage ?? "/images/barcelona.jpg",
      diff,
      seo: seoVenta,
    });
    differentiation[slug] = adapted.diff;
    seo[slug] = adapted.seo;
  }

  return {
    cityBases: PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES,
    differentiation,
    seo,
  };
}

const adaptedMetro = buildAdaptedMetroMaps();

export const PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_CITY_BASES = adaptedMetro.cityBases;
export const PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_DIFFERENTIATION = adaptedMetro.differentiation;
export const PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_SEO = adaptedMetro.seo;

export function isPackArrasRevisionCompradorBcnMetroSlug(
  slug: string,
): slug is PackArrasRevisionCompradorBcnMetroSlug {
  return (PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_PUBLISHED_SLUGS as readonly string[]).includes(slug);
}

export function getPackArrasRevisionCompradorBcnMetroSeo(
  slug: string,
): PackCommercialLocalSeoContent | undefined {
  if (!isPackArrasRevisionCompradorBcnMetroSlug(slug)) return undefined;
  return PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_SEO[slug];
}