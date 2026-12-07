import type { LocalCityLandingFields } from "@/lib/local-city-landing-fields";
import type { PackCommercialLocalSeoContent } from "@/lib/pack-comercial-local-seo-content";
import { LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL } from "@/lib/catalog.public";
import { packArrasCompradorMetroStepLocalNotes } from "@/lib/pack-arras-gestion-process-modules";

type MetroZoneSource = {
  slug: string;
  city: string;
  heroImage: string;
  diff: LocalCityLandingFields;
  seo: PackCommercialLocalSeoContent;
};

function swapVentaToCompraText(text: string, city: string): string {
  return text
    .replace(/Vendes/g, "Compras")
    .replace(/vendes/g, "compras")
    .replace(/Vende/g, "Compra")
    .replace(/vende/g, "compra")
    .replace(/Vendedor/g, "Comprador")
    .replace(/vendedor/g, "comprador")
    .replace(/Vendedora/g, "Compradora")
    .replace(/vendedora/g, "compradora")
    .replace(/vendedores/g, "compradores")
    .replace(/venta entre particulares/gi, "compra entre particulares")
    .replace(/venta particular/gi, "compra particular")
    .replace(/sin agencia/gi, "sin agencia compradora")
    .replace(/gestión documental vendedor/gi, "revisión documental comprador")
    .replace(/gestión documental/gi, "revisión documental")
    .replace(/Pack arras \+ gestión/gi, "Pack arras + revisión comprador")
    .replace(/arras CCCat y gestor documental/gi, "arras CCCat revisadas y due diligence")
    .replace(/contrato CCCat y gestión documental/gi, "arras y revisión documental integral")
    .replace(/\(145 € arras \+ 350 €[^)]*\)/gi, `tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`)
    .replace(/145 € arras \+ 350 €[^.]*\./gi, `tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`)
    .replace(/ya tienes comprador/gi, "ya tienes piso y vendedor")
    .replace(/encontraste al comprador/gi, "encontraste al vendedor")
    .replace(/si tú encontraste al comprador/gi, "si tú encontraste al vendedor")
    .replace(/con el comprador/gi, `en ${city}`)
    .replace(/Venta ·/g, "Compra ·")
    .replace(/Propietarios/g, "Compradores");
}

function mapCasuisticaItem(
  item: { title: string; body: string },
  city: string,
): { title: string; body: string } {
  const title = swapVentaToCompraText(item.title, city)
    .replace(/Comprador por recomendación/g, "Arras del vendedor sin revisión")
    .replace(/Reforma prometida antes de escritura/g, "Reforma prometida por el vendedor no reflejada en arras");
  const body = swapVentaToCompraText(item.body, city)
    .replace(/Pack arras \+ gestor documental/gi, `Pack comprador ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`)
    .replace(/redacta y persigue/gi, "revisa y persigue")
    .replace(/redactamos arras/gi, "redactamos o enmendamos arras");
  return { title, body };
}

function mapFaqItem(item: { question: string; answer: string }, city: string) {
  let question = swapVentaToCompraText(item.question, city)
    .replace(/Livendia busca comprador/gi, "Livendia busca pisos")
    .replace(/busca comprador/gi, "busca pisos por ti");
  let answer = swapVentaToCompraText(item.answer, city);
  if (question.includes("Cuánto cuesta") || question.includes("Precio")) {
    answer = `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. en un único pago: arras, revisión documental y coordinación hasta escritura en ${city}. Sin comisión sobre el precio del piso.`;
  }
  if (answer.includes("busca pisos")) {
    answer =
      "No. Somos gestoría del comprador: blindamos contrato y documentación cuando ya tienes vendedor particular.";
  }
  return { question, answer };
}

function mapEmpathyCard(
  card: { title: string; body: string },
  city: string,
): { title: string; body: string } {
  return {
    title: swapVentaToCompraText(card.title, city),
    body: swapVentaToCompraText(card.body, city).replace(
      /Pack arras \+ gestor documental/gi,
      `Pack comprador ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    ),
  };
}

function mapTestimonial(
  t: { quote: string; author: string; role: string },
  city: string,
): { quote: string; author: string; role: string } {
  return {
    quote: swapVentaToCompraText(t.quote, city).replace(/Vendí/g, "Compré").replace(/Vendedor/g, "Comprador"),
    author: t.author,
    role: t.role.replace(/Vendedor/g, "Comprador").replace(/Vendedora/g, "Compradora").replace(city, city),
  };
}

/** Convierte una zona metro vendedor en landing comprador con capa editorial comprador. */
export function adaptGestionMetroZoneToRevisionComprador(zone: MetroZoneSource): MetroZoneSource {
  const { city } = zone;
  const zoneDetail = `fincas y comunidades en ${city}`;
  const diff: LocalCityLandingFields = {
    ...zone.diff,
    metaTitle: zone.diff.metaTitle
      ?.replace(/gestión documental vendedor/gi, "revisión documental comprador")
      .replace(/Vendedor/g, "Comprador")
      .replace(LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL, LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL),
    metaDescription: zone.diff.metaDescription
      ? swapVentaToCompraText(zone.diff.metaDescription, city)
          .replace(/495 € IVA incl\./g, `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. tarifa plana`)
      : undefined,
    keywords: zone.diff.keywords?.map((k) =>
      swapVentaToCompraText(k, city)
        .replace(/vender/g, "comprar")
        .replace(/vendedor/g, "comprador"),
    ),
    heroBadge: zone.diff.heroBadge ? swapVentaToCompraText(zone.diff.heroBadge, city) : undefined,
    heroH1: zone.diff.heroH1
      ? swapVentaToCompraText(zone.diff.heroH1, city)
          .replace(/hasta notaría/gi, "hasta escritura con garantías jurídicas")
          .replace(/gestor documental hasta notaría/gi, "pack comprador hasta escritura")
      : undefined,
    heroBullets: zone.diff.heroBullets?.map((b) => swapVentaToCompraText(b, city)),
    whyTitle: zone.diff.whyTitle ? swapVentaToCompraText(zone.diff.whyTitle, city) : undefined,
    whySubtitle: zone.diff.whySubtitle ? swapVentaToCompraText(zone.diff.whySubtitle, city) : undefined,
    localZonesHeading: zone.diff.localZonesHeading
      ? zone.diff.localZonesHeading.replace(/venta/gi, "compra").replace(/vendedor/gi, "comprador")
      : undefined,
    localZones: zone.diff.localZones ? swapVentaToCompraText(zone.diff.localZones, city) : undefined,
    finalCtaTitle: zone.diff.finalCtaTitle ? swapVentaToCompraText(zone.diff.finalCtaTitle, city) : undefined,
    heroImage: zone.heroImage,
  };

  const seo: PackCommercialLocalSeoContent = {
    ...zone.seo,
    heroSubtitle: swapVentaToCompraText(zone.seo.heroSubtitle, city).replace(
      /contrato CCCat y gestión documental/gi,
      "arras CCCat y revisión documental integral",
    ),
    marketIntro: swapVentaToCompraText(zone.seo.marketIntro, city).replace(
      /vendedores particulares/gi,
      "compradores particulares",
    ),
    localProblemIntro: swapVentaToCompraText(zone.seo.localProblemIntro, city)
      .replace(/El principal retraso.*vendedor/gi, "El principal riesgo para el comprador")
      .replace(/pierdes la fecha de escritura/gi, "pierdes la señal o la hipoteca se cae"),
    stepLocalNotes: packArrasCompradorMetroStepLocalNotes(zoneDetail),
    empathyCards: zone.seo.empathyCards.map((c) => mapEmpathyCard(c, city)),
    casuistica: zone.seo.casuistica.map((c) => mapCasuisticaItem(c, city)),
    faqLocal: zone.seo.faqLocal.map((f) => mapFaqItem(f, city)),
    barrios: zone.seo.barrios,
    barriosIntro: zone.seo.barriosIntro
      .replace(/vendedores/gi, "compradores")
      .replace(/venta/gi, "compra"),
    platformParagraph: swapVentaToCompraText(zone.seo.platformParagraph, city),
    localBanners: zone.seo.localBanners.map((b) => ({
      title: swapVentaToCompraText(b.title, city),
      body: swapVentaToCompraText(b.body, city),
    })),
    testimonials: zone.seo.testimonials?.map((t) => mapTestimonial(t, city)),
    precioMedioVenta: zone.seo.precioMedioVenta,
  };

  return {
    slug: zone.slug,
    city: zone.city,
    heroImage: zone.heroImage,
    diff,
    seo,
  };
}