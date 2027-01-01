import type { MetadataRoute } from "next";

/** Sitemap estático en build (no ISR en cada fetch de Google). */
export const revalidate = false;
import { getAllPosts } from "@/lib/blog-content";
import { getAllPublishedRespuestas } from "@/lib/paa-content";
import {
  CONTRATO_ALQUILER_LOCAL_BASE,
  getPublishedContratoAlquilerLocalCities,
} from "@/lib/contrato-alquiler-local-cities";
import {
  CONTRATO_ARRAS_LOCAL_BASE,
  getPublishedContratoArrasLocalCities,
} from "@/lib/contrato-arras-local-cities";
import {
  ADMINISTRACION_ALQUILER_LOCAL_BASE,
  getPublishedAdministracionAlquilerLocalCities,
} from "@/lib/administracion-alquiler-local-cities";
import {
  ADMINISTRACION_ALQUILER_TEMPORADA_LOCAL_BASE,
  getPublishedAdministracionAlquilerTemporadaLocalCities,
} from "@/lib/administracion-alquiler-temporada-local-cities";
import {
  REDACTAR_CONTRATO_ALQUILER_BASE,
  getPublishedRedactarContratoAlquilerLocalCities,
} from "@/lib/redactar-contrato-alquiler-local-cities";
import {
  CONTRATO_ALQUILER_TEMPORADA_LOCAL_BASE,
  getPublishedContratoAlquilerTemporadaLocalCities,
} from "@/lib/contrato-alquiler-temporada-local-cities";
import {
  SERVICIO_COMPLETO_COMPRA_LOCAL_BASE,
  getPublishedServicioCompletoCompraLocalCities,
} from "@/lib/servicio-completo-compra-local-cities";
import {
  SERVICIO_COMPLETO_VENTA_LOCAL_BASE,
  getPublishedServicioCompletoVentaLocalCities,
} from "@/lib/servicio-completo-venta-local-cities";
import {
  GESTORIA_INMOBILIARIA_LOCAL_BASE,
  getPublishedGestoriaInmobiliariaLocalCities,
} from "@/lib/gestoria-inmobiliaria-local-cities";
import { getGestoriaCityVerticalStaticParams } from "@/lib/gestoria-city-vertical-hub";
import { getSiteUrl } from "@/lib/site-url";
import {
  REVISION_DOCUMENTAL_POST_ARRAS_LOCAL_BASE,
  getPublishedRevisionDocumentalPostArrasLocalCities,
} from "@/lib/revision-documental-post-arras-local-cities";
import {
  GESTION_DOCUMENTAL_VENDEDOR_LOCAL_BASE,
  getPublishedGestionDocumentalVendedorLocalCities,
} from "@/lib/gestion-documental-vendedor-local-cities";
import {
  ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_LOCAL_BASE,
  getPublishedParkingTrasteroLocalCities,
} from "@/lib/acompanamiento-compra-parking-trastero-local-cities";
import {
  ACOMPANAMIENTO_ALQUILER_LOCAL_BASE,
  getPublishedAcompanamientoAlquilerLocalCities,
} from "@/lib/acompanamiento-alquiler-local-cities";
import {
  REVISION_CONTRATO_ALQUILER_LOCAL_BASE,
  getPublishedRevisionContratoAlquilerLocalCities,
} from "@/lib/revision-contrato-alquiler-local-cities";
import {
  ACOMPANAMIENTO_RESERVA_ARRAS_LOCAL_BASE,
  getPublishedAcompanamientoReservaArrasLocalCities,
} from "@/lib/acompanamiento-reserva-arras-local-cities";
import {
  CONTRATO_ALQUILER_HABITACION_LOCAL_BASE,
  getPublishedContratoAlquilerHabitacionLocalCities,
} from "@/lib/contrato-alquiler-habitacion-local-cities";
import {
  getPublishedVenderPisoSinAgenciaCities,
  localVenderPisoSinAgenciaHref,
} from "@/lib/vender-piso-sin-agencia-local-cities";
import {
  getPublishedComprarPisoSinAgenciaCities,
  localComprarPisoSinAgenciaHref,
} from "@/lib/comprar-piso-sin-agencia-local-cities";
import {
  localVentaPisoParticularSinAgenciaHref,
  VENTA_PISO_PARTICULAR_SIN_AGENCIA_LOCAL_BASE,
} from "@/lib/venta-piso-particular-sin-agencia-local-cities";
import { getVentaPisoParticularDiscoveryCities } from "@/lib/venta-piso-particular-canonical";
import {
  getPublishedVenderPisoSinInmobiliariaCities,
  localVenderPisoSinInmobiliariaHref,
  VENDER_PISO_SIN_INMOBILIARIA_BASE,
} from "@/lib/vender-piso-sin-inmobiliaria-local-cities";
import { PILLAR_BARCELONA_PATH } from "@/lib/pillar-pages/vender-piso-sin-inmobiliaria-barcelona";
import { PILLAR_MADRID_PATH } from "@/lib/pillar-pages/vender-piso-sin-inmobiliaria-madrid";
import { PILLAR_VALENCIA_PATH } from "@/lib/pillar-pages/vender-piso-sin-inmobiliaria-valencia";
import { PILLAR_SEVILLA_PATH } from "@/lib/pillar-pages/vender-piso-sin-inmobiliaria-sevilla";
import { PILLAR_BILBAO_PATH } from "@/lib/pillar-pages/vender-piso-sin-inmobiliaria-bilbao";
import { PILLAR_MALAGA_PATH } from "@/lib/pillar-pages/vender-piso-sin-inmobiliaria-malaga";
import { PILLAR_GRANADA_PATH } from "@/lib/pillar-pages/vender-piso-sin-inmobiliaria-granada";
import { PILLAR_ZARAGOZA_PATH } from "@/lib/pillar-pages/vender-piso-sin-inmobiliaria-zaragoza";
import {
  CONTRATOS_INMOBILIARIOS_BARCELONA_BARRIOS,
  contratosInmobiliariosBarrioPath,
} from "@/lib/contratos-inmobiliarios-barcelona-barrios";
import { ADMINISTRACION_ALQUILER_BARCELONA_HUB_PATH } from "@/lib/administracion-alquiler-barcelona-hub-content";
import { CONTRATOS_INMOBILIARIOS_BARCELONA_PATH } from "@/lib/contratos-inmobiliarios-barcelona-content";
import {
  CONTRATOS_INMOBILIARIOS_DESPACHO_BARCELONA_PATH,
  contratosInmobiliariosDespachoBarrioPath,
} from "@/lib/contratos-inmobiliarios-despacho-barcelona-content";
import { SITEMAP_LAST_MODIFIED, toSitemapDate } from "@/lib/sitemap-dates";
import { CIUDADES_HUB_BASE, cityHubHref } from "@/lib/ciudades-hub";
import { HOME_COVERAGE_CITY_SLUGS } from "@/lib/home-coverage-cities";
import {
  CONTRATO_ENTRE_PARTICULARES_LOCAL_BASE,
  getPublishedContratoEntreParticularesLocalCities,
} from "@/lib/contrato-entre-particulares-local-cities";
import {
  getPublishedAdministracionAlquilerMetroLandings,
} from "@/lib/administracion-alquiler-metro-landings";
import {
  getPublishedPackArrasGestionLocalSlugs,
  getPublishedPackArrasRevisionCompradorLocalSlugs,
  getPublishedPackLauAdminLocalSlugs,
  localPackArrasGestionHref,
  localPackArrasRevisionCompradorHref,
  localPackLauAdminHref,
} from "@/lib/pack-comercial-local-cities";

/** Landing pages públicas /servicios/… (orden no crítico) */
const SERVICIO_SLUGS = [
  "administracion-alquiler",
  "administracion-alquiler-temporada",
  "servicio-alquiler-integral",
  "contrato-alquiler-habitacion",
  "contrato-alquiler-lau",
  "contrato-alquiler-temporada",
  "contrato-alquiler-opcion-compra",
  // contrato-alquiler-opcion-compra-local: hub y ciudades redirigen (301) al servicio nacional; no en sitemap.
  // contrato-arras-confirmatorias: retirada (301 a /servicios/contrato-de-arras, ver next.config.ts).
  "contrato-arras-penitenciales",
  "vender-piso-sin-agencia",
  "comprar-piso-sin-agencia",
  "contrato-entre-particulares-local",
  "servicio-completo-compra",
  "acompanamiento-compra-parking-trastero",
  "acompanamiento-compra-parking-trastero-local",
  "servicio-completo-venta",
  "revision-documental-post-arras",
  "consulta-fiscal-vendedor",
  "revision-contrato-alquiler",
  "revision-contrato-alquiler-local",
  "acompanamiento-reserva-arras-local",
  "acompanamiento-alquiler",
  "acompanamiento-alquiler-local",
  "gestion-documental-vendedor",
  "reserva-de-compra",
  "acompanamiento-reserva-arras",
  "contrato-de-arras",
  "revision-contrato-arras-online",
  "contrato-de-alquiler",
  "redactar-contrato-alquiler",
  "contrato-alquiler-local",
  "contrato-arras-local",
  "administracion-alquiler-local",
  "administracion-alquiler-temporada-local",
  "contrato-alquiler-temporada-local",
  "servicio-completo-compra-local",
  "servicio-completo-venta-local",
  "venta-piso-particular-sin-agencia",
  "pack-contrato-lau-administracion-alquiler",
  "pack-arras-gestion-documental-vendedor",
  "pack-arras-revision-documental-comprador",
  "pack-comprador-barcelona",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const coreDate = toSitemapDate(SITEMAP_LAST_MODIFIED.core);
  const serviciosDate = toSitemapDate(SITEMAP_LAST_MODIFIED.servicios);
  const localDate = toSitemapDate(SITEMAP_LAST_MODIFIED.localLandings);
  const gestoriaDate = toSitemapDate(SITEMAP_LAST_MODIFIED.gestoria);
  const ventaSeoDate = toSitemapDate(SITEMAP_LAST_MODIFIED.ventaSeo);
  const venderSinInmobiliariaDate = toSitemapDate(SITEMAP_LAST_MODIFIED.venderSinInmobiliaria);
  const ciudadesDate = toSitemapDate(SITEMAP_LAST_MODIFIED.ciudades);
  const legalDate = toSitemapDate(SITEMAP_LAST_MODIFIED.legal);

  const core: MetadataRoute.Sitemap = [
    { url: base, lastModified: coreDate, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/servicios`, lastModified: coreDate, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/precios`, lastModified: coreDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/para-propietarios`, lastModified: coreDate, changeFrequency: "weekly", priority: 0.92 },
    { url: `${base}/contacto`, lastModified: coreDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/equipo`, lastModified: coreDate, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/blog`, lastModified: coreDate, changeFrequency: "weekly", priority: 0.82 },
    { url: `${base}${ADMINISTRACION_ALQUILER_BARCELONA_HUB_PATH}`, lastModified: gestoriaDate, changeFrequency: "weekly", priority: 0.9 },
    // /mapa-del-sitio es noindex (página utilitaria) y no debe listarse en el sitemap.
    { url: `${base}${CIUDADES_HUB_BASE}`, lastModified: ciudadesDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/legal/aviso-legal`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.35 },
    { url: `${base}/legal/privacidad`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.35 },
    { url: `${base}/legal/cookies`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.35 },
    { url: `${base}/legal/condiciones`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.35 },
    { url: `${base}/legal/reembolsos`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.35 },
    { url: `${base}/legal/accesibilidad`, lastModified: legalDate, changeFrequency: "yearly", priority: 0.35 },
  ];

  const servicios: MetadataRoute.Sitemap = SERVICIO_SLUGS.map((slug) => ({
    url: `${base}/servicios/${slug}`,
    lastModified: serviciosDate,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const contratoLocalCiudades: MetadataRoute.Sitemap = getPublishedContratoAlquilerLocalCities().map((c) => ({
    url: `${base}${CONTRATO_ALQUILER_LOCAL_BASE}/${c.slug}`,
    lastModified: localDate,
    changeFrequency: "weekly" as const,
    priority: 0.82,
  }));

  const contratoArrasLocalCiudades: MetadataRoute.Sitemap = getPublishedContratoArrasLocalCities().map((c) => ({
    url: `${base}${CONTRATO_ARRAS_LOCAL_BASE}/${c.slug}`,
    lastModified: localDate,
    changeFrequency: "weekly" as const,
    priority: 0.82,
  }));

  const administracionAlquilerLocalCiudades: MetadataRoute.Sitemap =
    getPublishedAdministracionAlquilerLocalCities().map((c) => ({
      url: `${base}${ADMINISTRACION_ALQUILER_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    }));

  const administracionAlquilerTemporadaLocalCiudades: MetadataRoute.Sitemap =
    getPublishedAdministracionAlquilerTemporadaLocalCities().map((c) => ({
      url: `${base}${ADMINISTRACION_ALQUILER_TEMPORADA_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    }));

  const redactarContratoAlquilerLocalCiudades: MetadataRoute.Sitemap =
    getPublishedRedactarContratoAlquilerLocalCities().map((c) => ({
      url: `${base}${REDACTAR_CONTRATO_ALQUILER_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

  const contratoAlquilerTemporadaLocalCiudades: MetadataRoute.Sitemap =
    getPublishedContratoAlquilerTemporadaLocalCities().map((c) => ({
      url: `${base}${CONTRATO_ALQUILER_TEMPORADA_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    }));

  // contrato-alquiler-opcion-compra-local: retirado del sitemap (oct. 2026).
  // 24 ciudades, 0 impresiones combinadas en 6 meses de GSC. Consolidado con
  // 301 (ver next.config.ts) en /servicios/contrato-alquiler-opcion-compra.

  const compraCompletaLocalCiudades: MetadataRoute.Sitemap =
    getPublishedServicioCompletoCompraLocalCities().map((c) => ({
      url: `${base}${SERVICIO_COMPLETO_COMPRA_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    }));

  const ventaCompletaLocalCiudades: MetadataRoute.Sitemap =
    getPublishedServicioCompletoVentaLocalCities().map((c) => ({
      url: `${base}${SERVICIO_COMPLETO_VENTA_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.84,
    }));

  const gestoriaHub: MetadataRoute.Sitemap = [
    {
      url: `${base}${GESTORIA_INMOBILIARIA_LOCAL_BASE}`,
      lastModified: gestoriaDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${base}${CONTRATOS_INMOBILIARIOS_BARCELONA_PATH}`,
      lastModified: gestoriaDate,
      changeFrequency: "weekly" as const,
      priority: 0.91,
    },
    ...CONTRATOS_INMOBILIARIOS_BARCELONA_BARRIOS.map((b) => ({
      url: `${base}${contratosInmobiliariosBarrioPath(b.slug)}`,
      lastModified: gestoriaDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: `${base}${CONTRATOS_INMOBILIARIOS_DESPACHO_BARCELONA_PATH}`,
      lastModified: gestoriaDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    ...CONTRATOS_INMOBILIARIOS_BARCELONA_BARRIOS.map((b) => ({
      url: `${base}${contratosInmobiliariosDespachoBarrioPath(b.slug)}`,
      lastModified: gestoriaDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    })),
  ];

  const gestoriaInmobiliariaLocalCiudades: MetadataRoute.Sitemap =
    getPublishedGestoriaInmobiliariaLocalCities().map((c) => ({
      url: `${base}${GESTORIA_INMOBILIARIA_LOCAL_BASE}/${c.slug}`,
      lastModified: gestoriaDate,
      changeFrequency: "weekly" as const,
      priority: 0.88,
    }));

  const gestoriaCityVerticalHubs: MetadataRoute.Sitemap = getGestoriaCityVerticalStaticParams().map(
    ({ slug, vertical }) => ({
      url: `${base}${GESTORIA_INMOBILIARIA_LOCAL_BASE}/${slug}/${vertical}`,
      lastModified: gestoriaDate,
      changeFrequency: "weekly" as const,
      priority: 0.87,
    }),
  );

  const blogArticles: MetadataRoute.Sitemap = getAllPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.modified + "T12:00:00Z"),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const paaRespuestas: MetadataRoute.Sitemap = [
    {
      url: `${base}/respuestas`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...getAllPublishedRespuestas().map((p) => ({
      url: `${base}/respuestas/${p.slug}`,
      lastModified: new Date(p.modified + "T12:00:00Z"),
      changeFrequency: "monthly" as const,
      priority: 0.72,
    })),
  ];

  const ventaSeoLocal: MetadataRoute.Sitemap = getPublishedVenderPisoSinAgenciaCities().map((c) => ({
    url: `${base}${localVenderPisoSinAgenciaHref(c.slug)}`,
    lastModified: ventaSeoDate,
    changeFrequency: "weekly" as const,
    priority: 0.88,
  }));

  const compraSeoLocal: MetadataRoute.Sitemap = getPublishedComprarPisoSinAgenciaCities().map((c) => ({
    url: `${base}${localComprarPisoSinAgenciaHref(c.slug)}`,
    lastModified: ventaSeoDate,
    changeFrequency: "weekly" as const,
    priority: 0.88,
  }));

  const venderSinInmobiliariaHub: MetadataRoute.Sitemap = [
    {
      url: `${base}${VENDER_PISO_SIN_INMOBILIARIA_BASE}`,
      lastModified: venderSinInmobiliariaDate,
      changeFrequency: "weekly" as const,
      priority: 0.92,
    },
  ];

  const pillarPaths: Record<string, string> = {
    barcelona: PILLAR_BARCELONA_PATH,
    madrid: PILLAR_MADRID_PATH,
    valencia: PILLAR_VALENCIA_PATH,
    sevilla: PILLAR_SEVILLA_PATH,
    bilbao: PILLAR_BILBAO_PATH,
    malaga: PILLAR_MALAGA_PATH,
    granada: PILLAR_GRANADA_PATH,
    zaragoza: PILLAR_ZARAGOZA_PATH,
  };

  const venderSinInmobiliariaLocal: MetadataRoute.Sitemap = getPublishedVenderPisoSinInmobiliariaCities().map(
    (c) => ({
      url: `${base}${pillarPaths[c.slug] ?? localVenderPisoSinInmobiliariaHref(c.slug)}`,
      lastModified: venderSinInmobiliariaDate,
      changeFrequency: "weekly" as const,
      priority: pillarPaths[c.slug] ? 0.94 : 0.9,
    }),
  );

  const revisionPostArrasLocalCiudades: MetadataRoute.Sitemap =
    getPublishedRevisionDocumentalPostArrasLocalCities().map((c) => ({
      url: `${base}${REVISION_DOCUMENTAL_POST_ARRAS_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.84,
    }));

  const gestionVendedorLocalCiudades: MetadataRoute.Sitemap =
    getPublishedGestionDocumentalVendedorLocalCities().map((c) => ({
      url: `${base}${GESTION_DOCUMENTAL_VENDEDOR_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const parkingTrasteroLocalCiudades: MetadataRoute.Sitemap =
    getPublishedParkingTrasteroLocalCities().map((c) => ({
      url: `${base}${ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.82,
    }));

  const acompanamientoAlquilerLocalCiudades: MetadataRoute.Sitemap =
    getPublishedAcompanamientoAlquilerLocalCities().map((c) => ({
      url: `${base}${ACOMPANAMIENTO_ALQUILER_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.84,
    }));

  const revisionContratoAlquilerLocalCiudades: MetadataRoute.Sitemap =
    getPublishedRevisionContratoAlquilerLocalCities().map((c) => ({
      url: `${base}${REVISION_CONTRATO_ALQUILER_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.84,
    }));

  const acompanamientoReservaArrasLocalCiudades: MetadataRoute.Sitemap =
    getPublishedAcompanamientoReservaArrasLocalCities().map((c) => ({
      url: `${base}${ACOMPANAMIENTO_RESERVA_ARRAS_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.84,
    }));

  const habitacionLocalCiudades: MetadataRoute.Sitemap =
    getPublishedContratoAlquilerHabitacionLocalCities().map((c) => ({
      url: `${base}${CONTRATO_ALQUILER_HABITACION_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "monthly" as const,
      priority: 0.82,
    }));

  const ventaParticularMetroHub: MetadataRoute.Sitemap = [
    {
      url: `${base}${VENTA_PISO_PARTICULAR_SIN_AGENCIA_LOCAL_BASE}`,
      lastModified: ventaSeoDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
  ];

  const ventaParticularMetroCiudades: MetadataRoute.Sitemap = getVentaPisoParticularDiscoveryCities().map(
    (c) => ({
      url: `${base}${localVentaPisoParticularSinAgenciaHref(c.slug)}`,
      lastModified: ventaSeoDate,
      changeFrequency: "weekly" as const,
      priority: 0.89,
    }),
  );

  const ciudadesHubPages: MetadataRoute.Sitemap = HOME_COVERAGE_CITY_SLUGS.map((slug) => ({
    url: `${base}${cityHubHref(slug)}`,
    lastModified: ciudadesDate,
    changeFrequency: "weekly" as const,
    priority: 0.88,
  }));

  const contratoEntreParticularesLocalCiudades: MetadataRoute.Sitemap =
    getPublishedContratoEntreParticularesLocalCities().map((c) => ({
      url: `${base}${CONTRATO_ENTRE_PARTICULARES_LOCAL_BASE}/${c.slug}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.86,
    }));

  const administracionAlquilerMetro: MetadataRoute.Sitemap =
    getPublishedAdministracionAlquilerMetroLandings().map((l) => ({
      url: `${base}${l.path}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.87,
    }));

  const packLauAdminLocal: MetadataRoute.Sitemap = getPublishedPackLauAdminLocalSlugs().map((slug) => ({
    url: `${base}${localPackLauAdminHref(slug)}`,
    lastModified: localDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const packArrasGestionLocal: MetadataRoute.Sitemap = getPublishedPackArrasGestionLocalSlugs().map(
    (slug) => ({
      url: `${base}${localPackArrasGestionHref(slug)}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }),
  );

  const packArrasRevisionCompradorLocal: MetadataRoute.Sitemap =
    getPublishedPackArrasRevisionCompradorLocalSlugs().map((slug) => ({
      url: `${base}${localPackArrasRevisionCompradorHref(slug)}`,
      lastModified: localDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  return [
    ...core,
    ...servicios,
    ...contratoLocalCiudades,
    ...contratoArrasLocalCiudades,
    ...administracionAlquilerLocalCiudades,
    ...administracionAlquilerTemporadaLocalCiudades,
    ...redactarContratoAlquilerLocalCiudades,
    ...contratoAlquilerTemporadaLocalCiudades,
    ...compraCompletaLocalCiudades,
    ...ventaCompletaLocalCiudades,
    ...ventaSeoLocal,
    ...compraSeoLocal,
    ...ventaParticularMetroHub,
    ...ventaParticularMetroCiudades,
    ...venderSinInmobiliariaHub,
    ...venderSinInmobiliariaLocal,
    ...revisionPostArrasLocalCiudades,
    ...gestionVendedorLocalCiudades,
    ...parkingTrasteroLocalCiudades,
    ...acompanamientoAlquilerLocalCiudades,
    ...revisionContratoAlquilerLocalCiudades,
    ...acompanamientoReservaArrasLocalCiudades,
    ...habitacionLocalCiudades,
    ...contratoEntreParticularesLocalCiudades,
    ...administracionAlquilerMetro,
    ...packLauAdminLocal,
    ...packArrasGestionLocal,
    ...packArrasRevisionCompradorLocal,
    ...gestoriaHub,
    ...gestoriaInmobiliariaLocalCiudades,
    ...gestoriaCityVerticalHubs,
    ...ciudadesHubPages,
    ...blogArticles,
    ...paaRespuestas,
  ];
}
