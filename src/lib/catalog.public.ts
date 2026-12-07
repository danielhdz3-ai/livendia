/**
 * Catálogo: tipos y constantes compartidas. Seguro para importar en Client Components.
 */

export type PublicService = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  category: string | null;
  price_cents: number;
  is_recurring: boolean;
  features: string[] | null;
  badge: string | null;
};

/** Servicios que deben existir en BD; se sincronizan en servidor si faltan. */
export type CatalogServiceSeed = Omit<PublicService, "id">;

/** Servicio completo de compra y de venta (reserva → escritura), IVA incl. — precio en euros. */
export const SERVICIO_COMPLETO_CV_PRICE_EUR = 890;
/** Stripe y Supabase guardan céntimos: 890 € → 89000 (no confundir con 89000 €). */
export const SERVICIO_COMPLETO_CV_PRICE_CENTS = SERVICIO_COMPLETO_CV_PRICE_EUR * 100;
export const SERVICIO_COMPLETO_CV_PRICE_LABEL = `${SERVICIO_COMPLETO_CV_PRICE_EUR} €`;
export const SERVICIO_COMPLETO_CV_PRICE_LABEL_COMPACT = `${SERVICIO_COMPLETO_CV_PRICE_EUR}€`;

/** Slugs cuyo precio en BD debe coincidir con SERVICIO_COMPLETO_CV_PRICE_EUR. */
export const SERVICIO_COMPLETO_CV_SLUGS = [
  "servicio-completo-compra",
  "servicio-completo-venta",
] as const;

/** Reserva de compra — precio comercial IVA incl. */
export const RESERVA_DE_COMPRA_PRICE_EUR = 61;
export const RESERVA_DE_COMPRA_PRICE_CENTS = RESERVA_DE_COMPRA_PRICE_EUR * 100;
export const RESERVA_DE_COMPRA_PRICE_LABEL = `${RESERVA_DE_COMPRA_PRICE_EUR} €`;
export const RESERVA_DE_COMPRA_SLUG = "reserva-de-compra" as const;

/** Pack Revisión Documental post-arras — precio comercial IVA incl. */
export const REVISION_DOCUMENTAL_POST_ARRAS_PRICE_EUR = 350;
export const REVISION_DOCUMENTAL_POST_ARRAS_PRICE_CENTS = REVISION_DOCUMENTAL_POST_ARRAS_PRICE_EUR * 100;
export const REVISION_DOCUMENTAL_POST_ARRAS_PRICE_LABEL = `${REVISION_DOCUMENTAL_POST_ARRAS_PRICE_EUR} €`;
export const REVISION_DOCUMENTAL_POST_ARRAS_SLUG = "revision-documental-post-arras" as const;

/** Consulta fiscal vendedor post-arras — tarifa base IVA incl. (hasta 2 titulares). */
export const CONSULTA_FISCAL_VENDEDOR_PRICE_EUR = 195;
export const CONSULTA_FISCAL_VENDEDOR_PRICE_CENTS = CONSULTA_FISCAL_VENDEDOR_PRICE_EUR * 100;
export const CONSULTA_FISCAL_VENDEDOR_PRICE_LABEL = `${CONSULTA_FISCAL_VENDEDOR_PRICE_EUR} €`;
export const CONSULTA_FISCAL_VENDEDOR_COMPLEX_PRICE_EUR = 245;
export const CONSULTA_FISCAL_VENDEDOR_EXTRA_OWNER_EUR = 45;
export const CONSULTA_FISCAL_VENDEDOR_SLUG = "consulta-fiscal-vendedor" as const;
export const CONSULTA_FISCAL_VENDEDOR_PATH = "/servicios/consulta-fiscal-vendedor" as const;

/** Gestor documental vendedor (arras → escritura) — precio comercial IVA incl. */
export const GESTION_DOCUMENTAL_VENDEDOR_PRICE_EUR = 350;
export const GESTION_DOCUMENTAL_VENDEDOR_PRICE_CENTS = GESTION_DOCUMENTAL_VENDEDOR_PRICE_EUR * 100;
export const GESTION_DOCUMENTAL_VENDEDOR_PRICE_LABEL = `${GESTION_DOCUMENTAL_VENDEDOR_PRICE_EUR} €`;
export const GESTION_DOCUMENTAL_VENDEDOR_SLUG = "gestion-documental-vendedor" as const;

/** Acompañamiento de compra de parking o trastero — precio comercial IVA incl. */
export const ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_EUR = 298;
export const ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_CENTS =
  ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_EUR * 100;
export const ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_LABEL = `${ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_EUR} €`;
export const ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_SLUG = "acompanamiento-compra-parking-trastero" as const;

/** Contrato de arras local — tarifa publicada IVA incl. */
export const CONTRATO_ARRAS_LOCAL_PRICE_EUR = 145;
export const CONTRATO_ARRAS_LOCAL_PRICE_LABEL = `${CONTRATO_ARRAS_LOCAL_PRICE_EUR} €`;
export const LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_EUR =
  CONTRATO_ARRAS_LOCAL_PRICE_EUR + GESTION_DOCUMENTAL_VENDEDOR_PRICE_EUR;
export const LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_PRICE_CENTS =
  LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_EUR * 100;

/** Servicio único de checkout del pack arras + gestión documental vendedor. */
export const PACK_ARRAS_GESTION_VENDEDOR_SLUG = "pack-arras-gestion-documental-vendedor" as const;

/** Pack comprador nacional: arras + revisión documental post-arras — mismo importe que pack vendedor. */
export const LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_EUR =
  CONTRATO_ARRAS_LOCAL_PRICE_EUR + REVISION_DOCUMENTAL_POST_ARRAS_PRICE_EUR;
export const LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_PRICE_CENTS =
  LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_EUR * 100;
export const LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL = `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_EUR} €`;
export const PACK_ARRAS_REVISION_COMPRADOR_SLUG = "pack-arras-revision-documental-comprador" as const;
export const PACK_ARRAS_REVISION_COMPRADOR_SLUGS = [PACK_ARRAS_REVISION_COMPRADOR_SLUG] as const;
export const PACK_ARRAS_REVISION_COMPRADOR_LANDING_PATH =
  "/servicios/pack-arras-revision-documental-comprador" as const;

/** Administración de alquiler — cuota mensual IVA incl. */
export const ADMINISTRACION_ALQUILER_MONTHLY_PRICE_EUR = 59;
export const ADMINISTRACION_ALQUILER_MONTHLY_PRICE_CENTS =
  ADMINISTRACION_ALQUILER_MONTHLY_PRICE_EUR * 100;
export const ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL = `${ADMINISTRACION_ALQUILER_MONTHLY_PRICE_EUR} €/mes`;
export const ADMINISTRACION_ALQUILER_SLUG = "administracion-alquiler" as const;

/** Administración de alquiler por temporada o habitaciones — cuota mensual IVA incl. */
export const ADMINISTRACION_ALQUILER_TEMPORADA_MONTHLY_PRICE_EUR = 79;
export const ADMINISTRACION_ALQUILER_TEMPORADA_MONTHLY_PRICE_CENTS =
  ADMINISTRACION_ALQUILER_TEMPORADA_MONTHLY_PRICE_EUR * 100;
export const ADMINISTRACION_ALQUILER_TEMPORADA_MONTHLY_PRICE_LABEL = `${ADMINISTRACION_ALQUILER_TEMPORADA_MONTHLY_PRICE_EUR} €/mes`;
export const ADMINISTRACION_ALQUILER_TEMPORADA_SLUG = "administracion-alquiler-temporada" as const;
/** Contrato nuevo bajo administración temporada/habitaciones — IVA incl. (cobro aparte). */
export const ADMINISTRACION_ALQUILER_TEMPORADA_CONTRATO_PRICE_EUR = 100;
export const ADMINISTRACION_ALQUILER_TEMPORADA_CONTRATO_PRICE_LABEL = `${ADMINISTRACION_ALQUILER_TEMPORADA_CONTRATO_PRICE_EUR} €`;

/** Servicio de alquiler integral (captación + puesta en marcha) — referencia IVA incl. */
export const SERVICIO_ALQUILER_INTEGRAL_PRICE_EUR = 599;
export const SERVICIO_ALQUILER_INTEGRAL_PRICE_CENTS = SERVICIO_ALQUILER_INTEGRAL_PRICE_EUR * 100;
export const SERVICIO_ALQUILER_INTEGRAL_PRICE_LABEL = `${SERVICIO_ALQUILER_INTEGRAL_PRICE_EUR} €`;
export const SERVICIO_ALQUILER_INTEGRAL_SLUG = "servicio-alquiler-integral" as const;
export const SERVICIO_ALQUILER_INTEGRAL_PATH = "/servicios/servicio-alquiler-integral" as const;

/** Contrato de alquiler LAU — precio comercial IVA incl. */
export const CONTRATO_ALQUILER_LAU_PRICE_EUR = 145;
export const CONTRATO_ALQUILER_LAU_PRICE_CENTS = CONTRATO_ALQUILER_LAU_PRICE_EUR * 100;
export const CONTRATO_ALQUILER_LAU_PRICE_LABEL = `${CONTRATO_ALQUILER_LAU_PRICE_EUR} €`;
export const CONTRATO_ALQUILER_LAU_SLUG = "contrato-alquiler-lau" as const;

/** Pack comercial: contrato LAU + primer mes de administración (IVA incl. cada partida). */
export const LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR =
  CONTRATO_ALQUILER_LAU_PRICE_EUR + ADMINISTRACION_ALQUILER_MONTHLY_PRICE_EUR;
export const LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL = `${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR} €`;
export const LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL = `${LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_EUR} €`;

/** Slug de contratación del pack arras + gestión documental vendedor (495 € IVA incl.). */
export const PACK_ARRAS_GESTION_VENDEDOR_SLUGS = [PACK_ARRAS_GESTION_VENDEDOR_SLUG] as const;

/** Slugs del pack LAU + primer mes administración. */
export const PACK_LAU_ADMIN_SLUGS = [CONTRATO_ALQUILER_LAU_SLUG, ADMINISTRACION_ALQUILER_SLUG] as const;

/** Rutas landing SEO de packs comerciales. */
export const PACK_LAU_ADMIN_LANDING_PATH = "/servicios/pack-contrato-lau-administracion-alquiler" as const;
export const PACK_ARRAS_GESTION_VENDEDOR_LANDING_PATH =
  "/servicios/pack-arras-gestion-documental-vendedor" as const;

/** Cita presencial en despacho Les Corts (incluida en pack comprador Barcelona). */
export const PACK_COMPRADOR_BARCELONA_CITA_DESPACHO_EUR = 45;

/** Pack comprador Barcelona: revisión post-arras + cita en despacho Les Corts — IVA incl. */
export const PACK_COMPRADOR_BARCELONA_EUR =
  REVISION_DOCUMENTAL_POST_ARRAS_PRICE_EUR + PACK_COMPRADOR_BARCELONA_CITA_DESPACHO_EUR;
export const PACK_COMPRADOR_BARCELONA_PRICE_CENTS = PACK_COMPRADOR_BARCELONA_EUR * 100;
export const PACK_COMPRADOR_BARCELONA_PRICE_LABEL = `${PACK_COMPRADOR_BARCELONA_EUR} €`;
export const PACK_COMPRADOR_BARCELONA_SLUG = "pack-comprador-barcelona" as const;
export const PACK_COMPRADOR_BARCELONA_LANDING_PATH = "/servicios/pack-comprador-barcelona" as const;
export const PACK_COMPRADOR_BARCELONA_SLUGS = [PACK_COMPRADOR_BARCELONA_SLUG] as const;

/** Contrato de alquiler por temporada — precio comercial IVA incl. */
export const CONTRATO_ALQUILER_TEMPORADA_PRICE_EUR = 200;
export const CONTRATO_ALQUILER_TEMPORADA_PRICE_CENTS = CONTRATO_ALQUILER_TEMPORADA_PRICE_EUR * 100;
export const CONTRATO_ALQUILER_TEMPORADA_PRICE_LABEL = `${CONTRATO_ALQUILER_TEMPORADA_PRICE_EUR} €`;
export const CONTRATO_ALQUILER_TEMPORADA_SLUG = "contrato-alquiler-temporada" as const;

/** Contrato de habitación — precio comercial IVA incl. */
export const CONTRATO_ALQUILER_HABITACION_PRICE_EUR = 145;
export const CONTRATO_ALQUILER_HABITACION_PRICE_CENTS = CONTRATO_ALQUILER_HABITACION_PRICE_EUR * 100;
export const CONTRATO_ALQUILER_HABITACION_PRICE_LABEL = `${CONTRATO_ALQUILER_HABITACION_PRICE_EUR} €`;
export const CONTRATO_ALQUILER_HABITACION_SLUG = "contrato-alquiler-habitacion" as const;

/** Contrato de alquiler con opción a compra — precio comercial IVA incl. */
export const CONTRATO_ALQUILER_OPCION_COMPRA_PRICE_EUR = 145;
export const CONTRATO_ALQUILER_OPCION_COMPRA_PRICE_CENTS = CONTRATO_ALQUILER_OPCION_COMPRA_PRICE_EUR * 100;
export const CONTRATO_ALQUILER_OPCION_COMPRA_PRICE_LABEL = `${CONTRATO_ALQUILER_OPCION_COMPRA_PRICE_EUR} €`;
export const CONTRATO_ALQUILER_OPCION_COMPRA_SLUG = "contrato-alquiler-opcion-compra" as const;

/** Acompañamiento reserva hasta arras (compradores) — precio comercial IVA incl. */
export const ACOMPANAMIENTO_RESERVA_ARRAS_PRICE_EUR = 424;
export const ACOMPANAMIENTO_RESERVA_ARRAS_PRICE_CENTS = ACOMPANAMIENTO_RESERVA_ARRAS_PRICE_EUR * 100;
export const ACOMPANAMIENTO_RESERVA_ARRAS_PRICE_LABEL = `${ACOMPANAMIENTO_RESERVA_ARRAS_PRICE_EUR} €`;
export const ACOMPANAMIENTO_RESERVA_ARRAS_SLUG = "acompanamiento-reserva-arras" as const;

/** Revisión de contrato de alquiler (inquilinos) — precio comercial IVA incl. */
export const REVISION_CONTRATO_ALQUILER_PRICE_EUR = 120;
export const REVISION_CONTRATO_ALQUILER_PRICE_CENTS = REVISION_CONTRATO_ALQUILER_PRICE_EUR * 100;
export const REVISION_CONTRATO_ALQUILER_PRICE_LABEL = `${REVISION_CONTRATO_ALQUILER_PRICE_EUR} €`;
export const REVISION_CONTRATO_ALQUILER_SLUG = "revision-contrato-alquiler" as const;

/** Acompañamiento de alquiler (gestor + docs + firma) — precio comercial IVA incl. */
export const ACOMPANAMIENTO_ALQUILER_PRICE_EUR = 189;
export const ACOMPANAMIENTO_ALQUILER_PRICE_CENTS = ACOMPANAMIENTO_ALQUILER_PRICE_EUR * 100;
export const ACOMPANAMIENTO_ALQUILER_PRICE_LABEL = `${ACOMPANAMIENTO_ALQUILER_PRICE_EUR} €`;
export const ACOMPANAMIENTO_ALQUILER_SLUG = "acompanamiento-alquiler" as const;

/** Precios fijos en BD (slug → céntimos). */
export const FIXED_CATALOG_PRICE_CENTS: Record<string, number> = {
  [REVISION_DOCUMENTAL_POST_ARRAS_SLUG]: REVISION_DOCUMENTAL_POST_ARRAS_PRICE_CENTS,
  [CONSULTA_FISCAL_VENDEDOR_SLUG]: CONSULTA_FISCAL_VENDEDOR_PRICE_CENTS,
  [RESERVA_DE_COMPRA_SLUG]: RESERVA_DE_COMPRA_PRICE_CENTS,
  [CONTRATO_ALQUILER_LAU_SLUG]: CONTRATO_ALQUILER_LAU_PRICE_CENTS,
  [CONTRATO_ALQUILER_TEMPORADA_SLUG]: CONTRATO_ALQUILER_TEMPORADA_PRICE_CENTS,
  [CONTRATO_ALQUILER_HABITACION_SLUG]: CONTRATO_ALQUILER_HABITACION_PRICE_CENTS,
  [CONTRATO_ALQUILER_OPCION_COMPRA_SLUG]: CONTRATO_ALQUILER_OPCION_COMPRA_PRICE_CENTS,
  [REVISION_CONTRATO_ALQUILER_SLUG]: REVISION_CONTRATO_ALQUILER_PRICE_CENTS,
  [ACOMPANAMIENTO_RESERVA_ARRAS_SLUG]: ACOMPANAMIENTO_RESERVA_ARRAS_PRICE_CENTS,
  [ACOMPANAMIENTO_ALQUILER_SLUG]: ACOMPANAMIENTO_ALQUILER_PRICE_CENTS,
  [ADMINISTRACION_ALQUILER_SLUG]: ADMINISTRACION_ALQUILER_MONTHLY_PRICE_CENTS,
  [ADMINISTRACION_ALQUILER_TEMPORADA_SLUG]: ADMINISTRACION_ALQUILER_TEMPORADA_MONTHLY_PRICE_CENTS,
  [SERVICIO_ALQUILER_INTEGRAL_SLUG]: SERVICIO_ALQUILER_INTEGRAL_PRICE_CENTS,
  [GESTION_DOCUMENTAL_VENDEDOR_SLUG]: GESTION_DOCUMENTAL_VENDEDOR_PRICE_CENTS,
  [PACK_ARRAS_GESTION_VENDEDOR_SLUG]: LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_PRICE_CENTS,
  [PACK_ARRAS_REVISION_COMPRADOR_SLUG]: LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_PRICE_CENTS,
  [PACK_COMPRADOR_BARCELONA_SLUG]: PACK_COMPRADOR_BARCELONA_PRICE_CENTS,
  [ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_SLUG]: ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_CENTS,
  "servicio-completo-compra": SERVICIO_COMPLETO_CV_PRICE_CENTS,
  "servicio-completo-venta": SERVICIO_COMPLETO_CV_PRICE_CENTS,
};

/** Céntimos efectivos: prioriza FIXED_CATALOG_PRICE_CENTS sobre la fila en BD. */
export function resolveServicePriceCents(
  service: Pick<PublicService, "slug" | "price_cents"> | null | undefined,
): number | null {
  if (!service) return null;
  const fixed = FIXED_CATALOG_PRICE_CENTS[service.slug];
  if (fixed != null) return fixed;
  return service.price_cents;
}

/** Etiqueta de precio desde catálogo o constante de respaldo. */
export function resolveServicePriceLabel(
  service: Pick<PublicService, "slug" | "price_cents"> | null | undefined,
  fallbackLabel: string,
): string {
  const cents = resolveServicePriceCents(service);
  if (cents == null) return fallbackLabel;
  return `${(cents / 100).toFixed(0)} €`;
}

export const CATALOG_SERVICE_SEEDS: CatalogServiceSeed[] = [
  {
    slug: "servicio-completo-venta",
    name: "Servicio completo de venta: reserva a escritura",
    description:
      "Acompañamiento para propietarios que venden su piso de forma particular a un comprador particular: gestor personalizado, reserva, arras, documentación y asesoramiento hasta escriturar con éxito.",
    category: "acompanamiento",
    price_cents: SERVICIO_COMPLETO_CV_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Estudio de la operación con gestor personalizado",
      "Redacción de contrato de reserva",
      "Redacción de contrato de arras (penitenciales o confirmatorias)",
      "Ayuda para recabar nota simple, comunidad, ITE y certificados",
      "Revisión de coherencia entre reserva, arras y documentación",
      "Asesoramiento hasta la firma en notaría",
      "Coordinación de plazos y checklist pre-escritura",
      "Área de cliente para centralizar documentos",
    ],
    badge: "Para vendedores",
  },
  {
    slug: "revision-documental-post-arras",
    name: "Pack Revisión Documental post-arras",
    description:
      "Verificación documental integral tras firmar arras y antes de escriturar. Revisamos contrato de arras, actas de comunidad, derramas, ITE, nota registral e información urbanística. Informe ejecutivo + llamada de veredicto y asesoramiento telefónico.",
    category: "compraventa",
    price_cents: REVISION_DOCUMENTAL_POST_ARRAS_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Revisión completa de contrato de arras",
      "Revisión de actas de comunidad (últimos 2 años)",
      "Verificación de derramas pendientes y extraordinarias",
      "Análisis del ITE (Inspección Técnica de Edificios)",
      "Obtención y revisión de nota registral actualizada",
      "Consulta de información urbanística y licencias",
      "Informe ejecutivo PDF con hallazgos y recomendaciones",
      "Llamada de veredicto con gestor especializado",
      "Asesoramiento telefónico para dudas durante el proceso",
      "Entrega en 3-5 días · Análisis en 48h",
    ],
    badge: "Pre-escritura",
  },
  {
    slug: CONSULTA_FISCAL_VENDEDOR_SLUG,
    name: "Cuánto te queda neto de tu venta",
    description:
      "Consulta tributaria orientativa para vendedores con arras firmadas o venta acordada: plusvalía municipal (IIVTNU), IRPF por titular, escenarios de exención y líquido aproximado. Memoria PDF con revisión humana y videollamada de 30–45 min.",
    category: "compraventa",
    price_cents: CONSULTA_FISCAL_VENDEDOR_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Plusvalía: método objetivo y real (se aplica la menor si procede)",
      "IRPF orientativo por titular según % en escritura",
      "Escenarios vivienda habitual, ≥65 años y reinversión",
      "Efecto de la fecha de escritura (cambio coeficientes 1-dic-2026)",
      "Memoria PDF + videollamada explicativa",
      "Plazo 3–5 días laborables con documentación completa",
    ],
    badge: "Vendedor · Fiscal",
  },
  {
    slug: PACK_ARRAS_GESTION_VENDEDOR_SLUG,
    name: "Pack arras + gestión documental vendedor",
    description:
      "Pack para vender entre particulares con comprador ya encontrado: contrato de arras penitenciales o confirmatorias redactado a medida y gestión documental completa hasta notaría (comunidad, nota simple, ITE, energético, informe semáforo). Un solo pago, un gestor dedicado.",
    category: "compraventa",
    price_cents: LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Contrato de arras redactado a medida (penitenciales o confirmatorias)",
      "Revisión de coherencia entre precio pactado, reserva previa y borrador de arras",
      "Gestor dedicado: nota simple registral actualizada",
      "Certificado de deuda cero de comunidad",
      "Verificación ITE vigente si aplica",
      "Certificado de eficiencia energético",
      "Estado de suministros, IBI y cargas hipotecarias",
      "Informe semáforo verde/ámbar/rojo antes de notaría",
      "Coordinación de hitos con comprador hasta escritura",
      "Área de cliente Livendia",
    ],
    badge: "Pack venta · 495 €",
  },
  {
    slug: PACK_ARRAS_REVISION_COMPRADOR_SLUG,
    name: "Pack arras + revisión documental comprador",
    description:
      "Pack para comprar entre particulares con vendedor ya elegido: contrato de arras redactado a medida (protección comprador) y revisión documental integral post-arras hasta notaría (comunidad, derramas, ITE, nota registral, informe veredicto). Un solo pago, un gestor dedicado.",
    category: "compraventa",
    price_cents: LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Contrato de arras penitenciales o confirmatorias redactado a medida — plazos, señal, hipoteca y condición suspensiva",
      "Revisión de coherencia entre precio pactado, reserva previa y borrador de arras",
      "Revisión de actas de comunidad, derramas pendientes y certificados",
      "Análisis ITE, cédula de habitabilidad y certificado energético si procede",
      "Nota registral actualizada y consulta urbanística orientativa",
      "Informe ejecutivo PDF + llamada de veredicto con gestor",
      "Asesoramiento telefónico hasta escritura — sin comisión sobre el precio del piso",
      "Área de cliente Livendia",
    ],
    badge: "Pack compra · 495 €",
  },
  {
    slug: PACK_COMPRADOR_BARCELONA_SLUG,
    name: "Pack comprador Barcelona (post-arras + cita despacho)",
    description:
      "Para compradores que ya firmaron arras en Barcelona o área metropolitana: revisión documental integral (comunidad, ITE, nota registral, urbanismo) más cita presencial de 45–60 min en nuestro despacho de Les Corts (Mejía Lequerica 44) para veredicto y dudas antes de escriturar.",
    category: "compraventa",
    price_cents: PACK_COMPRADOR_BARCELONA_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Revisión completa de contrato de arras y coherencia con documentación",
      "Actas de comunidad, derramas, ITE y nota registral actualizada",
      "Consulta urbanística y cargas relevantes en edificios barceloneses",
      "Informe ejecutivo PDF + llamada de veredicto con gestor",
      "Cita presencial en despacho Les Corts (Mejía Lequerica 44) incluida",
      "Análisis en 48 h · informe en 3–5 días laborables",
      "Área de cliente Livendia para subir documentación",
    ],
    badge: "Comprador · Barcelona",
  },
  {
    slug: "gestion-documental-vendedor",
    name: "Gestión documental vendedor post-arras",
    description:
      "Gestor dedicado que obtiene y verifica toda la documentación para escriturar: nota simple, comunidad, ITE, certificado energético, hipoteca, IBI y coherencia con arras. Informe semáforo y asesoramiento hasta notaría.",
    category: "compraventa",
    price_cents: GESTION_DOCUMENTAL_VENDEDOR_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Gestor dedicado desde la contratación",
      "Checklist personalizado de documentación",
      "Nota simple registral actualizada",
      "Certificado de deuda cero de comunidad",
      "Verificación ITE vigente si aplica",
      "Certificado de eficiencia energético",
      "Estado de suministros (luz, agua, gas)",
      "IBI y prorrateo vendedor/comprador",
      "Cargas y afecciones registrales",
      "Documentación hipoteca pendiente",
      "Coherencia documentación vs arras",
      "Informe semáforo verde/ámbar/rojo",
      "Asesoramiento hasta notaría",
      "Área de cliente Livendia",
    ],
    badge: "Post-arras · Vendedor",
  },
  {
    slug: ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_SLUG,
    name: "Acompañamiento de compra de parking o trastero",
    description:
      "Servicio integral de compra con gestor dedicado: nota simple, IBI, comunidad, notaría, ITP y registro. Un profesional se encarga de todos los trámites hasta la entrega de la documentación final.",
    category: "compraventa",
    price_cents: ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Nota simple registral y revisión de cargas",
      "Revisión IBI y deuda de comunidad",
      "Coordinación con oficial de notaría",
      "Preparación documentación comprador y vendedor",
      "Solicitud copia autorizada electrónica al notario",
      "Liquidación ITP (modelo 600) en ATC",
      "Presentación telemática en registradores.org",
      "Entrega documentación final inscrita",
    ],
    badge: "Parking y trastero",
  },
  {
    slug: REVISION_CONTRATO_ALQUILER_SLUG,
    name: "Revisión de contrato de alquiler",
    description:
      "Revisión profesional del contrato de alquiler antes de firmar: LAU, temporada o habitación. Informe detallado para negociar. No incluye redacción completa del contrato.",
    category: "revision",
    price_cents: REVISION_CONTRATO_ALQUILER_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Revisión cláusula a cláusula del borrador",
      "Contratos LAU, temporada y habitación",
      "Detección de cláusulas abusivas o ilegales",
      "Análisis de fianza, renta y actualizaciones",
      "Revisión de gastos, suministros y penalizaciones",
      "Informe detallado PDF con puntos a negociar",
      "Llamada de veredicto con gestor especializado",
      "Asesoramiento telefónico antes de firmar",
      "Entrega en 24-48 h laborables",
    ],
    badge: "Para inquilinos",
  },
  {
    slug: ACOMPANAMIENTO_ALQUILER_SLUG,
    name: "Acompañamiento de alquiler",
    description:
      "Gestor especializado para inquilinos que ya tienen piso de alquiler (o lo van a firmar): documentación requerida, asesoramiento, revisión y redacción de contratos, firma digital certificada, expediente online y mediación con la parte propietaria hasta que tú decidas cerrar el servicio.",
    category: "acompanamiento",
    price_cents: ACOMPANAMIENTO_ALQUILER_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Gestor especializado asignado en todo momento",
      "Checklist y revisión de la documentación requerida",
      "Asesoramiento continuo del trámite de alquiler",
      "Revisión y redacción de contratos de alquiler",
      "Firma digital electrónica certificada",
      "Plataforma Livendia: expediente y documentos seguros",
      "Mediación y apoyo con la parte propietaria",
      "Control de coherencia con la normativa vigente",
      "El servicio finaliza cuando tú lo decides",
    ],
    badge: "Para inquilinos",
  },
  {
    slug: ADMINISTRACION_ALQUILER_SLUG,
    name: "Administración de Alquileres",
    description:
      "Gestión completa de tu alquiler LAU. Livendia es el punto de contacto con el inquilino: incidencias, renovaciones y mediación. Tú solo cobras en tu cuenta. Sin permanencia.",
    category: "administracion_alquiler",
    price_cents: ADMINISTRACION_ALQUILER_MONTHLY_PRICE_CENTS,
    is_recurring: true,
    features: [
      "Cero contacto directo con el inquilino",
      "Gestión de incidencias y reparaciones",
      "Seguimiento de renovaciones y mediación",
      "Control mensual de que la renta entra en tu cuenta",
      "Panel Livendia y gestor dedicado",
      "Sin permanencia",
    ],
    badge: "LAU · Propietarios",
  },
  {
    slug: ADMINISTRACION_ALQUILER_TEMPORADA_SLUG,
    name: "Administración de alquiler por temporada o habitaciones",
    description:
      "Para propietarios con piso de temporada o alquiler por habitaciones: Livendia gestiona inquilinos, entradas y salidas, servicio técnico e incidencias. 79 €/mes IVA incl. Cada contrato nuevo se cobra aparte (100 € IVA incl.). Rescisiones de contrato gratuitas.",
    category: "administracion_alquiler",
    price_cents: ADMINISTRACION_ALQUILER_TEMPORADA_MONTHLY_PRICE_CENTS,
    is_recurring: true,
    features: [
      "Punto de contacto con inquilinos de temporada o por habitación",
      "Control de entradas y salidas (check-in / check-out)",
      "Gestión de servicio técnico e incidencias",
      "Seguimiento de contratos y documentación en panel Livendia",
      "Rescisiones de contrato incluidas sin coste",
      "Cada contrato nuevo de alquiler: 100 € IVA incl. (cobro aparte)",
      "Sin permanencia",
    ],
    badge: "Temporada · Habitaciones",
  },
  {
    slug: SERVICIO_ALQUILER_INTEGRAL_SLUG,
    name: "Servicio de alquiler integral",
    description:
      "Para propietarios que quieren alquilar sin agencia tradicional: búsqueda activa de inquilinos, filtrado de solvencia con seguro de impago recomendado, contrato, fianza, suministros y entrega de llaves. Administración mensual opcional.",
    category: "administracion_alquiler",
    price_cents: SERVICIO_ALQUILER_INTEGRAL_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Captación y filtrado de candidatos solventes",
      "Tramitación documental con aseguradora de alquiler garantizado (recomendada)",
      "Contrato LAU, temporada o habitación y coordinación de firma",
      "Fianza legal, altas de suministros y entrega de llaves",
      "Gestor dedicado hasta la puesta en marcha",
      "Administración mensual contratable aparte",
    ],
    badge: "Propietarios · Puesta en marcha",
  },
  {
    slug: CONTRATO_ALQUILER_LAU_SLUG,
    name: "Contrato de Alquiler LAU",
    description:
      "Redacción o revisión del contrato de alquiler de vivienda habitual entre particulares (LAU). Gestoría profesional, no plantilla genérica. Entrega en 24-48 h laborables.",
    category: "alquiler",
    price_cents: CONTRATO_ALQUILER_LAU_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Contrato adaptado a la LAU vigente",
      "Cláusulas personalizadas a la vivienda y al acuerdo",
      "Fianza, renta, actualizaciones y gastos claros",
      "Revisión de borrador incluida sin coste extra",
      "Entrega en 24-48 h laborables",
      "Área de cliente Livendia",
    ],
    badge: "Entre particulares · Alquiler",
  },
  {
    slug: CONTRATO_ALQUILER_TEMPORADA_SLUG,
    name: "Contrato de Alquiler por Temporada",
    description:
      "Contrato de arrendamiento temporal (estudios, trabajo, estancias concretas) fuera del régimen LAU estándar. Redacción profesional con cláusulas de duración y finalización.",
    category: "alquiler",
    price_cents: CONTRATO_ALQUILER_TEMPORADA_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Regulación específica de temporada",
      "Cláusulas de duración, prórroga y finalización",
      "Condiciones de entrega y devolución del inmueble",
      "Entrega en 24-48 h laborables",
      "Área de cliente Livendia",
    ],
    badge: "Temporada",
  },
  {
    slug: CONTRATO_ALQUILER_HABITACION_SLUG,
    name: "Contrato de Alquiler de Habitación",
    description:
      "Contrato de alquiler de habitación entre particulares: uso de zonas comunes, reglas de convivencia, fianza y renta. Redacción profesional lista para firmar.",
    category: "alquiler",
    price_cents: CONTRATO_ALQUILER_HABITACION_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Contrato específico de habitación",
      "Uso de zonas comunes y normas de convivencia",
      "Fianza, renta y gastos claros",
      "Entrega en 24-48 h laborables",
      "Área de cliente Livendia",
    ],
    badge: "Habitación",
  },
  {
    slug: CONTRATO_ALQUILER_OPCION_COMPRA_SLUG,
    name: "Contrato de alquiler con opción a compra",
    description:
      "Contrato de alquiler con opción de compra entre particulares: renta, prima de opción, plazos y condiciones de ejercicio. Redacción profesional.",
    category: "alquiler",
    price_cents: CONTRATO_ALQUILER_OPCION_COMPRA_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Alquiler + opción de compra en un solo documento",
      "Prima de opción, plazos y condiciones de ejercicio",
      "Coherencia con renta y precio de compra pactados",
      "Entrega en 24-48 h laborables",
      "Área de cliente Livendia",
    ],
    badge: "Opción a compra",
  },
  {
    slug: "contrato-arras-penitenciales",
    name: "Contrato de Arras Penitenciales",
    description:
      "Redacción de contrato de arras penitenciales entre comprador y vendedor particular. Derecho de desistimiento con pérdida o retención de las arras. 145 € IVA incl.",
    category: "compraventa",
    price_cents: CONTRATO_ARRAS_LOCAL_PRICE_EUR * 100,
    is_recurring: false,
    features: [
      "Arras penitenciales a medida",
      "Cláusulas de desistimiento claras",
      "Coherencia con precio y plazos pactados",
      "Entrega en 24-48 h laborables",
      "Área de cliente Livendia",
    ],
    badge: "Arras",
  },
  {
    slug: "contrato-arras-confirmatorias",
    name: "Contrato de Arras Confirmatorias",
    description:
      "Redacción de contrato de arras confirmatorias entre particulares. Señal vinculante de la compraventa. Gestoría profesional, no plantilla genérica.",
    category: "compraventa",
    price_cents: CONTRATO_ARRAS_LOCAL_PRICE_EUR * 100,
    is_recurring: false,
    features: [
      "Arras confirmatorias a medida",
      "Cláusulas vinculantes de la operación",
      "Coherencia con precio y plazos pactados",
      "Entrega en 24-48 h laborables",
      "Área de cliente Livendia",
    ],
    badge: "Arras",
  },
  {
    slug: RESERVA_DE_COMPRA_SLUG,
    name: "Reserva de Compra",
    description:
      "Contrato de reserva de compra entre particulares: retención del inmueble, plazos y condiciones hasta las arras. Precio cerrado IVA incl.",
    category: "compraventa",
    price_cents: RESERVA_DE_COMPRA_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Documento de reserva a medida",
      "Plazos y condiciones hasta las arras",
      "Entrega rápida",
      "Área de cliente Livendia",
    ],
    badge: "Compraventa",
  },
  {
    slug: "servicio-completo-compra",
    name: "Servicio Completo de Compra: Reserva a Escritura",
    description:
      "Acompañamiento para compradores particulares: reserva, arras, documentación y asesoramiento hasta escriturar con éxito. Gestor personalizado.",
    category: "acompanamiento",
    price_cents: SERVICIO_COMPLETO_CV_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Estudio de la operación con gestor personalizado",
      "Redacción de reserva y arras",
      "Revisión documental pre-escritura",
      "Asesoramiento hasta la firma en notaría",
      "Área de cliente Livendia",
    ],
    badge: "Para compradores",
  },
  {
    slug: ACOMPANAMIENTO_RESERVA_ARRAS_SLUG,
    name: "Acompañamiento Reserva hasta Arras",
    description:
      "Acompañamiento para compradores desde la reserva hasta las arras: documentación, plazos y redacción. Gestor dedicado.",
    category: "acompanamiento",
    price_cents: ACOMPANAMIENTO_RESERVA_ARRAS_PRICE_CENTS,
    is_recurring: false,
    features: [
      "Gestor dedicado desde la reserva",
      "Coordinación de plazos hasta arras",
      "Revisión documental del inmueble",
      "Área de cliente Livendia",
    ],
    badge: "Compradores",
  },
];

export const CATEGORY_LABEL: Record<string, string> = {
  compraventa: "Compraventa",
  alquiler: "Alquiler",
  pack: "Packs",
  administracion_alquiler: "Administración de alquiler",
  contrato: "Contratos",
  acompanamiento: "Acompañamiento",
  revision: "Revisión",
  otro: "Otros",
};

export const CATEGORY_ORDER = [
  "compraventa",
  "alquiler",
  "pack",
  "administracion_alquiler",
  "contrato",
  "acompanamiento",
  "revision",
  "otro",
];

export function formatEur(cents: number) {
  return `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

export function groupByCategory(services: PublicService[]) {
  const map = new Map<string, PublicService[]>();
  for (const s of services) {
    const c = s.category ?? "otro";
    if (!map.has(c)) map.set(c, []);
    map.get(c)!.push(s);
  }
  const sortedKeys = [...map.keys()].sort((a, b) => {
    const ia = CATEGORY_ORDER.indexOf(a);
    const ib = CATEGORY_ORDER.indexOf(b);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });
  return sortedKeys.map((key) => ({
    key,
    label: CATEGORY_LABEL[key] ?? key,
    items: sortServicesWithinCategory(key, map.get(key)!),
  }));
}

/** Prioridad dentro de la misma categoría (compra completa y packs premium primero). */
function sortServicesWithinCategory(category: string, items: PublicService[]): PublicService[] {
  const rank = (s: PublicService): number => {
    if (category === "compraventa" && s.slug === "servicio-completo-compra") return -100;
    if (category === "compraventa") {
      const order = [
        PACK_ARRAS_GESTION_VENDEDOR_SLUG,
        PACK_ARRAS_REVISION_COMPRADOR_SLUG,
        PACK_COMPRADOR_BARCELONA_SLUG,
        "contrato-arras-penitenciales",
        "contrato-arras-confirmatorias",
        "revision-documental-post-arras",
        "gestion-documental-vendedor",
        "acompanamiento-compra-parking-trastero",
        "reserva-de-compra",
      ];
      const i = order.indexOf(s.slug);
      if (i !== -1) return i;
    }
    if (category === "administracion_alquiler") {
      const order: string[] = [
        SERVICIO_ALQUILER_INTEGRAL_SLUG,
        ADMINISTRACION_ALQUILER_SLUG,
        ADMINISTRACION_ALQUILER_TEMPORADA_SLUG,
      ];
      const i = order.indexOf(s.slug);
      if (i !== -1) return i;
    }
    if (category === "alquiler") {
      const order = [
        "acompanamiento-alquiler",
        "contrato-alquiler-lau",
        "contrato-alquiler-opcion-compra",
        "contrato-alquiler-temporada",
        "contrato-alquiler-habitacion",
      ];
      const i = order.indexOf(s.slug);
      if (i !== -1) return i;
    }
    if (category === "acompanamiento") {
      const order = [
        "acompanamiento-alquiler",
        "servicio-completo-compra",
        "servicio-completo-venta",
        "acompanamiento-reserva-arras",
      ];
      const i = order.indexOf(s.slug);
      if (i !== -1) return i - 100;
    }
    return s.price_cents;
  };
  return [...items].sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    if (ra !== rb) return ra - rb;
    return a.name.localeCompare(b.name, "es");
  });
}

/** Imagen de portada por slug de servicio */
export const SERVICE_IMAGES: Record<string, string> = {
  "administracion-alquiler": "/images/gestoria.jpg",
  "administracion-alquiler-temporada": "/images/gestoria20.jpg",
  "servicio-alquiler-integral": "/images/pexels-artempodrez-6779332.jpg",
  "acompanamiento-alquiler": "/images/tipo1.jpg",
  "contrato-alquiler-lau": "/images/contratos.jpg",
  "contrato-alquiler-temporada": "/images/contratos5.jpg",
  "contrato-alquiler-habitacion": "/images/contratos2.jpg",
  "contrato-alquiler-opcion-compra": "/images/contratos7.jpg",
  "contrato-arras-penitenciales": "/images/contratos1.jpg",
  "contrato-arras-confirmatorias": "/images/contratos7.jpg",
  "reserva-de-compra": "/images/contratos6.jpg",
  "acompanamiento-reserva-arras": "/images/familia1.jpg",
  "servicio-completo-compra": "/images/familia2.jpg",
  "servicio-completo-venta": "/images/servicio-completo-venta-hero.jpg",
  "revision-documental-post-arras": "/images/gestoria20.jpg",
  "revision-contrato-alquiler": "/images/gestora2.jpg",
  "gestion-documental-vendedor": "/images/gestoria20.jpg",
  [CONSULTA_FISCAL_VENDEDOR_SLUG]: "/images/gestoria3.jpg",
  "pack-arras-gestion-documental-vendedor": "/images/servicio-completo-venta-hero.jpg",
  [PACK_ARRAS_REVISION_COMPRADOR_SLUG]: "/images/pexels-mikhail-nilov-8730998.jpg",
  [PACK_COMPRADOR_BARCELONA_SLUG]: "/images/fundadores-oficina.png",
  "acompanamiento-compra-parking-trastero": "/images/contratos6.jpg",
  /** Landing informativa (no catálogo DB) — imagen principal de la página dedicada */
  "contrato-de-arras": "/images/contratodearras.jpg",
  "contrato-de-alquiler": "/images/contratodealquiler.jpg",
};

/**
 * Excepciones al patrón /servicios/{slug}: slugs de catálogo cuya landing dedicada
 * se retiró (ver redirect 301 en next.config.ts) y cuya información vive ahora en
 * otra página del mismo clúster.
 */
const SERVICE_LANDING_PATH_OVERRIDES: Record<string, string> = {
  "contrato-arras-confirmatorias": "/servicios/contrato-de-arras",
  [PACK_ARRAS_GESTION_VENDEDOR_SLUG]: PACK_ARRAS_GESTION_VENDEDOR_LANDING_PATH,
  [PACK_ARRAS_REVISION_COMPRADOR_SLUG]: PACK_ARRAS_REVISION_COMPRADOR_LANDING_PATH,
  [PACK_COMPRADOR_BARCELONA_SLUG]: PACK_COMPRADOR_BARCELONA_LANDING_PATH,
};

/**
 * Ruta de la ficha informativa pública de un servicio del catálogo (botón "Ver
 * información" en /servicios). Por defecto sigue la convención /servicios/{slug}.
 */
export function servicePublicLandingPath(slug: string): string {
  return SERVICE_LANDING_PATH_OVERRIDES[slug] ?? `/servicios/${slug}`;
}

/** Títulos breves para tarjetas (grilla/carrusel); la ficha conserva el nombre completo. */
export const SERVICE_CARD_TITLE: Record<string, string> = {
  "servicio-completo-compra": "Servicio completo de compra",
  "servicio-completo-venta": "Servicio completo de venta",
  "revision-documental-post-arras": "Revisión documental post-arras",
  "gestion-documental-vendedor": "Gestión documental vendedor",
  "pack-arras-gestion-documental-vendedor": "Pack arras + gestión vendedor",
  [PACK_ARRAS_REVISION_COMPRADOR_SLUG]: "Pack arras + revisión comprador",
  [PACK_COMPRADOR_BARCELONA_SLUG]: "Pack comprador Barcelona",
  "acompanamiento-compra-parking-trastero": "Compra parking o trastero",
  "contrato-arras-penitenciales": "Arras penitenciales",
  "contrato-arras-confirmatorias": "Arras confirmatorias",
  "reserva-de-compra": "Reserva de compra",
  "acompanamiento-reserva-arras": "Reserva y arras",
  "contrato-alquiler-lau": "Contrato alquiler LAU",
  "contrato-alquiler-temporada": "Alquiler por temporada",
  "contrato-alquiler-habitacion": "Alquiler de habitación",
  "contrato-alquiler-opcion-compra": "Alquiler con opción a compra",
  "revision-contrato-alquiler": "Revisión contrato alquiler",
  "acompanamiento-alquiler": "Acompañamiento de alquiler",
  "administracion-alquiler": "Administración de alquiler",
  "administracion-alquiler-temporada": "Admin. temporada / habitaciones",
  "servicio-alquiler-integral": "Alquiler integral",
};

export function getServiceCardTitle(service: Pick<PublicService, "slug" | "name">): string {
  const mapped = SERVICE_CARD_TITLE[service.slug];
  if (mapped) return mapped;
  return service.name
    .replace(/^Contrato de /i, "")
    .replace(/^Pack /i, "")
    .replace(/: reserva a escritura$/i, "")
    .trim();
}
