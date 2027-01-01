import type { LocalCityLandingFields } from "@/lib/local-city-landing-fields";
import { getLocalCityCardImage } from "@/lib/local-city-card-images";
import {
  PACK_ARRAS_GESTION_VENDEDOR_LANDING_PATH,
  PACK_ARRAS_REVISION_COMPRADOR_LANDING_PATH,
  PACK_LAU_ADMIN_LANDING_PATH,
  PACK_COMPRADOR_BARCELONA_LANDING_PATH,
} from "@/lib/catalog.public";
import {
  PACK_ARRAS_GESTION_LANDING,
  PACK_ARRAS_REVISION_COMPRADOR_LANDING,
  PACK_LAU_ADMIN_LANDING,
  type PackCommercialLandingConfig,
} from "@/lib/pack-comercial-landings";
import {
  PACK_ARRAS_GESTION_LOCAL_DIFFERENTIATION,
  PACK_ARRAS_REVISION_COMPRADOR_LOCAL_DIFFERENTIATION,
  PACK_LAU_ADMIN_LOCAL_DIFFERENTIATION,
} from "@/lib/pack-comercial-local-differentiation";
import { resolveContratoArrasLocalHrefForZoneSlug } from "@/lib/contrato-arras-local-href-for-zone";
import {
  PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES,
  PACK_ARRAS_GESTION_BCN_METRO_DIFFERENTIATION,
  PACK_ARRAS_GESTION_BCN_METRO_PUBLISHED_SLUGS,
  getPackArrasGestionBcnMetroSeo,
  isPackArrasGestionBcnMetroSlug,
} from "@/lib/pack-comercial-arras-gestion-barcelona-metro";
import {
  normalizePackArrasCompradorStepLocalNotes,
  normalizePackArrasStepLocalNotes,
} from "@/lib/pack-arras-gestion-process-modules";
import { withPackArrasGestionTestimonials } from "@/lib/pack-arras-gestion-local-testimonials";
import {
  PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_CITY_BASES,
  PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_DIFFERENTIATION,
  PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_PUBLISHED_SLUGS,
  getPackArrasRevisionCompradorBcnMetroSeo,
  isPackArrasRevisionCompradorBcnMetroSlug,
} from "@/lib/pack-comercial-revision-comprador-bcn-metro";
import { getPackArrasRevisionCompradorLocalSeo } from "@/lib/pack-comercial-revision-comprador-local-seo-content";
import {
  isComprarPisoSinAgenciaSlugPublished,
  localComprarPisoSinAgenciaHref,
} from "@/lib/comprar-piso-sin-agencia-local-cities";
import { localServicioCompletoCompraHref } from "@/lib/servicio-completo-compra-local-cities";
import {
  isRevisionDocumentalPostArrasLocalSlugPublished,
  localRevisionDocumentalPostArrasHref,
} from "@/lib/revision-documental-post-arras-local-cities";
import {
  isVentaPisoParticularSlugPublished,
  localVentaPisoParticularSinAgenciaHref,
} from "@/lib/venta-piso-particular-sin-agencia-local-cities";
import {
  isVenderPisoSinAgenciaSlugPublished,
  localVenderPisoSinAgenciaHref,
} from "@/lib/vender-piso-sin-agencia-local-cities";
import {
  getPackArrasGestionLocalSeo,
  getPackLauAdminLocalSeo,
  type PackCommercialLocalSeoContent,
} from "@/lib/pack-comercial-local-seo-content";

export const PACK_LAU_ADMIN_LOCAL_PUBLISHED_SLUGS = [
  "madrid",
  "barcelona",
  "valencia",
  "malaga",
  "sevilla",
] as const;
export const PACK_ARRAS_GESTION_LOCAL_PUBLISHED_SLUGS = [
  "madrid",
  "barcelona",
  ...PACK_ARRAS_GESTION_BCN_METRO_PUBLISHED_SLUGS,
  "valencia",
  "malaga",
  "sevilla",
] as const;

export const PACK_ARRAS_REVISION_COMPRADOR_LOCAL_PUBLISHED_SLUGS = [
  "madrid",
  "barcelona",
  ...PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_PUBLISHED_SLUGS,
  "valencia",
  "malaga",
  "sevilla",
  "bilbao",
  "zaragoza",
  "alicante",
  "granada",
  "murcia",
  "palma",
  "las-palmas",
  "cordoba",
  "valladolid",
  "vigo",
] as const;

export type PackCommercialLocalSlug = (typeof PACK_LAU_ADMIN_LOCAL_PUBLISHED_SLUGS)[number];

type PackLocalCityBase = {
  slug: string;
  city: string;
  schemaAdministrativeArea: string;
};

const PACK_LOCAL_CITY_BASES: Record<string, PackLocalCityBase> = {
  madrid: { slug: "madrid", city: "Madrid", schemaAdministrativeArea: "Comunidad de Madrid" },
  barcelona: { slug: "barcelona", city: "Barcelona", schemaAdministrativeArea: "Cataluña" },
  valencia: { slug: "valencia", city: "Valencia", schemaAdministrativeArea: "Comunitat Valenciana" },
  malaga: { slug: "malaga", city: "Málaga", schemaAdministrativeArea: "Andalucía" },
  sevilla: { slug: "sevilla", city: "Sevilla", schemaAdministrativeArea: "Andalucía" },
  bilbao: { slug: "bilbao", city: "Bilbao", schemaAdministrativeArea: "País Vasco" },
  zaragoza: { slug: "zaragoza", city: "Zaragoza", schemaAdministrativeArea: "Aragón" },
  alicante: { slug: "alicante", city: "Alicante", schemaAdministrativeArea: "Comunitat Valenciana" },
  granada: { slug: "granada", city: "Granada", schemaAdministrativeArea: "Andalucía" },
  murcia: { slug: "murcia", city: "Murcia", schemaAdministrativeArea: "Región de Murcia" },
  palma: { slug: "palma", city: "Palma", schemaAdministrativeArea: "Illes Balears" },
  "las-palmas": { slug: "las-palmas", city: "Las Palmas de Gran Canaria", schemaAdministrativeArea: "Canarias" },
  cordoba: { slug: "cordoba", city: "Córdoba", schemaAdministrativeArea: "Andalucía" },
  valladolid: { slug: "valladolid", city: "Valladolid", schemaAdministrativeArea: "Castilla y León" },
  vigo: { slug: "vigo", city: "Vigo", schemaAdministrativeArea: "Galicia" },
};

export type PackCommercialLocalLandingConfig = PackCommercialLandingConfig &
  LocalCityLandingFields & {
    slug: string;
    city: string;
    schemaAdministrativeArea: string;
    localSeo: PackCommercialLocalSeoContent;
  };

export function localPackLauAdminHref(slug: string): string {
  return `${PACK_LAU_ADMIN_LANDING_PATH}/${slug}`;
}

export function localPackArrasGestionHref(slug: string): string {
  return `${PACK_ARRAS_GESTION_VENDEDOR_LANDING_PATH}/${slug}`;
}

export function localPackArrasRevisionCompradorHref(slug: string): string {
  return `${PACK_ARRAS_REVISION_COMPRADOR_LANDING_PATH}/${slug}`;
}

export function isPackLauAdminLocalSlugPublished(slug: string): boolean {
  return (PACK_LAU_ADMIN_LOCAL_PUBLISHED_SLUGS as readonly string[]).includes(slug);
}

export function isPackArrasGestionLocalSlugPublished(slug: string): boolean {
  return (PACK_ARRAS_GESTION_LOCAL_PUBLISHED_SLUGS as readonly string[]).includes(slug);
}

export function isPackArrasRevisionCompradorLocalSlugPublished(slug: string): boolean {
  return (PACK_ARRAS_REVISION_COMPRADOR_LOCAL_PUBLISHED_SLUGS as readonly string[]).includes(slug);
}

export function getPublishedPackLauAdminLocalSlugs(): readonly string[] {
  return PACK_LAU_ADMIN_LOCAL_PUBLISHED_SLUGS;
}

export function getPackLocalCityLabel(slug: string): string {
  return (
    PACK_LOCAL_CITY_BASES[slug]?.city ??
    PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES[slug as keyof typeof PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES]
      ?.city ??
    PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_CITY_BASES[
      slug as keyof typeof PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_CITY_BASES
    ]?.city ??
    slug
  );
}

function resolvePackArrasGestionCityBase(slug: string): PackLocalCityBase | null {
  return PACK_LOCAL_CITY_BASES[slug] ?? PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES[slug as keyof typeof PACK_ARRAS_GESTION_BCN_METRO_CITY_BASES] ?? null;
}

function resolvePackArrasGestionDifferentiation(slug: string): LocalCityLandingFields | null {
  return (
    PACK_ARRAS_GESTION_LOCAL_DIFFERENTIATION[slug] ??
    PACK_ARRAS_GESTION_BCN_METRO_DIFFERENTIATION[slug as keyof typeof PACK_ARRAS_GESTION_BCN_METRO_DIFFERENTIATION] ??
    null
  );
}

export function getPublishedPackArrasGestionLocalSlugs(): readonly string[] {
  return PACK_ARRAS_GESTION_LOCAL_PUBLISHED_SLUGS;
}

export function getPublishedPackArrasRevisionCompradorLocalSlugs(): readonly string[] {
  return PACK_ARRAS_REVISION_COMPRADOR_LOCAL_PUBLISHED_SLUGS;
}

function mergeFaq(
  national: readonly { question: string; answer: string }[],
  local: readonly { question: string; answer: string }[],
): { question: string; answer: string }[] {
  const seen = new Set<string>();
  const merged: { question: string; answer: string }[] = [];
  for (const item of [...local, ...national]) {
    if (seen.has(item.question)) continue;
    seen.add(item.question);
    merged.push(item);
  }
  return merged;
}

function mergeInfoBanners(
  national: readonly { title: string; body: string }[],
  local: readonly { title: string; body: string }[],
): { title: string; body: string }[] {
  return [...local, ...national];
}

function mergeStepsWithLocalNotes(
  national: PackCommercialLandingConfig["steps"],
  notes: readonly string[],
): PackCommercialLandingConfig["steps"] {
  return national.map((step, i) => ({
    title: step.title,
    description: notes[i] ?? step.description,
  }));
}

function applyLocalFields(
  base: PackCommercialLandingConfig,
  path: string,
  cityBase: PackLocalCityBase,
  diff: LocalCityLandingFields,
  localSeo: PackCommercialLocalSeoContent,
  relatedLinksExtra: readonly { href: string; label: string }[],
): PackCommercialLocalLandingConfig {
  const city = cityBase.city;
  return {
    ...base,
    slug: cityBase.slug,
    city,
    schemaAdministrativeArea: cityBase.schemaAdministrativeArea,
    path,
    localSeo,
    metaTitle: diff.metaTitle ?? base.metaTitle.replace("Pack", `Pack ${city}`),
    metaDescription: diff.metaDescription ?? base.metaDescription,
    keywords: diff.keywords ? [...diff.keywords] : [...base.keywords, city.toLowerCase()],
    heroBadge: diff.heroBadge ?? `${base.heroBadge} · ${city}`,
    heroH1: diff.heroH1 ?? `${base.heroH1} en ${city}`,
    heroLead: localSeo.heroSubtitle,
    heroImage: diff.heroImage ?? getLocalCityCardImage(cityBase.slug),
    heroImageAlt: `Pack Livendia en ${city} — ${base.heroBadge}`,
    includedIntro: diff.whySubtitle ?? base.includedIntro,
    steps: mergeStepsWithLocalNotes(base.steps, localSeo.stepLocalNotes),
    infoBanners: mergeInfoBanners(base.infoBanners, localSeo.localBanners),
    audienceTitle: diff.whyTitle ?? base.audienceTitle,
    audienceParagraph: localSeo.localProblemIntro,
    faq: mergeFaq(base.faq, localSeo.faqLocal),
    relatedLinks: [...relatedLinksExtra, ...base.relatedLinks],
    finalCtaTitle: diff.finalCtaTitle ?? base.finalCtaTitle,
    finalCtaLead: localSeo.marketIntro,
    jsonLdName: `${base.jsonLdName} — ${city}`,
    jsonLdDescription: localSeo.heroSubtitle,
    contactServiceLabel: `${base.contactServiceLabel} en ${city}`,
    ...diff,
  };
}

export function toPackLauAdminLocalConfig(slug: string): PackCommercialLocalLandingConfig | null {
  const cityBase = PACK_LOCAL_CITY_BASES[slug];
  const diff = PACK_LAU_ADMIN_LOCAL_DIFFERENTIATION[slug];
  const localSeo = getPackLauAdminLocalSeo(slug);
  if (!cityBase || !diff || !localSeo) return null;

  const relatedLinksExtra = [
    { href: `/servicios/contrato-alquiler-local/${slug}`, label: `Contrato alquiler ${cityBase.city}` },
    { href: `/servicios/administracion-alquiler-local/${slug}`, label: `Administración alquiler ${cityBase.city}` },
    { href: PACK_LAU_ADMIN_LANDING_PATH, label: "Pack nacional LAU + admin" },
  ] as const;

  return applyLocalFields(
    PACK_LAU_ADMIN_LANDING,
    localPackLauAdminHref(slug),
    cityBase,
    diff,
    localSeo,
    relatedLinksExtra,
  );
}

export function toPackArrasGestionLocalConfig(slug: string): PackCommercialLocalLandingConfig | null {
  const cityBase = resolvePackArrasGestionCityBase(slug);
  const diff = resolvePackArrasGestionDifferentiation(slug);
  const localSeoRaw = getPackArrasGestionBcnMetroSeo(slug) ?? getPackArrasGestionLocalSeo(slug);
  if (!cityBase || !diff || !localSeoRaw) return null;
  const localSeo = withPackArrasGestionTestimonials(slug, localSeoRaw);

  const gestionDocSlug = isPackArrasGestionBcnMetroSlug(slug) ? "barcelona" : slug;
  const ventaLocalSlug =
    slug === "hospitalet-de-llobregat" ||
    slug === "cornella-de-llobregat" ||
    slug === "esplugues-de-llobregat"
      ? slug
      : isPackArrasGestionBcnMetroSlug(slug)
        ? "barcelona"
        : slug;

  const metroSiblingLinks =
    slug === "barcelona"
      ? PACK_ARRAS_GESTION_BCN_METRO_PUBLISHED_SLUGS.map((metroSlug) => ({
          href: localPackArrasGestionHref(metroSlug),
          label: `Pack ${getPackLocalCityLabel(metroSlug)}`,
        }))
      : isPackArrasGestionBcnMetroSlug(slug)
        ? [{ href: localPackArrasGestionHref("barcelona"), label: "Pack Barcelona ciudad" }]
        : [];

  const relatedLinksExtra: { href: string; label: string }[] = [
    ...metroSiblingLinks,
    {
      href: resolveContratoArrasLocalHrefForZoneSlug(slug),
      label: `Contrato arras ${cityBase.city}`,
    },
    {
      href: `/servicios/gestion-documental-vendedor/${gestionDocSlug}`,
      label: `Gestión documental ${gestionDocSlug === "barcelona" ? "Barcelona" : cityBase.city}`,
    },
    {
      href: `/servicios/servicio-completo-venta-local/${ventaLocalSlug}`,
      label: `Venta completa 890 € · ${getPackLocalCityLabel(ventaLocalSlug)}`,
    },
    { href: PACK_ARRAS_GESTION_VENDEDOR_LANDING_PATH, label: "Pack nacional arras + gestión" },
  ];
  if (isVenderPisoSinAgenciaSlugPublished(slug)) {
    relatedLinksExtra.push({
      href: localVenderPisoSinAgenciaHref(slug),
      label: `Vender sin agencia · ${cityBase.city}`,
    });
  }
  if (isVentaPisoParticularSlugPublished(slug)) {
    relatedLinksExtra.push({
      href: localVentaPisoParticularSinAgenciaHref(slug),
      label: `Venta particular barrio · ${cityBase.city}`,
    });
  }

  const seoWithSteps = {
    ...localSeo,
    stepLocalNotes: normalizePackArrasStepLocalNotes(localSeo.stepLocalNotes, cityBase.city),
  };

  return applyLocalFields(
    PACK_ARRAS_GESTION_LANDING,
    localPackArrasGestionHref(slug),
    cityBase,
    diff,
    seoWithSteps,
    relatedLinksExtra,
  );
}

function resolvePackArrasRevisionCompradorCityBase(slug: string): PackLocalCityBase | null {
  return (
    PACK_LOCAL_CITY_BASES[slug] ??
    PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_CITY_BASES[
      slug as keyof typeof PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_CITY_BASES
    ] ??
    null
  );
}

function resolvePackArrasRevisionCompradorDifferentiation(slug: string): LocalCityLandingFields | null {
  return (
    PACK_ARRAS_REVISION_COMPRADOR_LOCAL_DIFFERENTIATION[slug] ??
    PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_DIFFERENTIATION[
      slug as keyof typeof PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_DIFFERENTIATION
    ] ??
    null
  );
}

export function toPackArrasRevisionCompradorLocalConfig(slug: string): PackCommercialLocalLandingConfig | null {
  const cityBase = resolvePackArrasRevisionCompradorCityBase(slug);
  const diff = resolvePackArrasRevisionCompradorDifferentiation(slug);
  const localSeoRaw = getPackArrasRevisionCompradorBcnMetroSeo(slug) ?? getPackArrasRevisionCompradorLocalSeo(slug);
  if (!cityBase || !diff || !localSeoRaw) return null;

  const compraLocalSlug = isPackArrasRevisionCompradorBcnMetroSlug(slug) ? "barcelona" : slug;

  const metroSiblingLinks =
    slug === "barcelona"
      ? PACK_ARRAS_REVISION_COMPRADOR_BCN_METRO_PUBLISHED_SLUGS.map((metroSlug) => ({
          href: localPackArrasRevisionCompradorHref(metroSlug),
          label: `Pack comprador · ${getPackLocalCityLabel(metroSlug)}`,
        }))
      : isPackArrasRevisionCompradorBcnMetroSlug(slug)
        ? [{ href: localPackArrasRevisionCompradorHref("barcelona"), label: "Pack comprador Barcelona ciudad" }]
        : [];

  const relatedLinksExtra: { href: string; label: string }[] = [
    ...metroSiblingLinks,
    {
      href: resolveContratoArrasLocalHrefForZoneSlug(slug),
      label: `Contrato arras · ${cityBase.city}`,
    },
    ...(isRevisionDocumentalPostArrasLocalSlugPublished(slug)
      ? [
          {
            href: localRevisionDocumentalPostArrasHref(slug),
            label: `Revisión post-arras · ${cityBase.city}`,
          },
        ]
      : []),
    {
      href: localServicioCompletoCompraHref(compraLocalSlug),
      label: `Servicio completo compra 890 € · ${getPackLocalCityLabel(compraLocalSlug)}`,
    },
    { href: PACK_ARRAS_REVISION_COMPRADOR_LANDING_PATH, label: "Pack nacional arras + revisión comprador" },
  ];
  if (slug === "barcelona" || isPackArrasRevisionCompradorBcnMetroSlug(slug)) {
    relatedLinksExtra.push({
      href: PACK_COMPRADOR_BARCELONA_LANDING_PATH,
      label: "Pack comprador Barcelona despacho (395 € post-arras)",
    });
  }
  if (isComprarPisoSinAgenciaSlugPublished(slug)) {
    relatedLinksExtra.push({
      href: localComprarPisoSinAgenciaHref(slug),
      label: `Comprar sin agencia · ${cityBase.city}`,
    });
  }

  const seoWithSteps = {
    ...localSeoRaw,
    stepLocalNotes: normalizePackArrasCompradorStepLocalNotes(localSeoRaw.stepLocalNotes, cityBase.city),
  };

  return applyLocalFields(
    PACK_ARRAS_REVISION_COMPRADOR_LANDING,
    localPackArrasRevisionCompradorHref(slug),
    cityBase,
    diff,
    seoWithSteps,
    relatedLinksExtra,
  );
}

export function getAllPublishedPackLocalConfigs(): PackCommercialLocalLandingConfig[] {
  const configs: PackCommercialLocalLandingConfig[] = [];
  for (const slug of PACK_LAU_ADMIN_LOCAL_PUBLISHED_SLUGS) {
    const c = toPackLauAdminLocalConfig(slug);
    if (c) configs.push(c);
  }
  for (const slug of PACK_ARRAS_GESTION_LOCAL_PUBLISHED_SLUGS) {
    const c = toPackArrasGestionLocalConfig(slug);
    if (c) configs.push(c);
  }
  for (const slug of PACK_ARRAS_REVISION_COMPRADOR_LOCAL_PUBLISHED_SLUGS) {
    const c = toPackArrasRevisionCompradorLocalConfig(slug);
    if (c) configs.push(c);
  }
  return configs;
}
