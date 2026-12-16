import type { LocalCityLandingFields } from "@/lib/local-city-landing-fields";
import {
  ADMINISTRACION_ALQUILER_MONTHLY_PRICE_EUR,
  ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL,
  CONTRATO_ALQUILER_LAU_PRICE_EUR,
  LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL,
  LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL,
  LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR,
  LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL,
} from "@/lib/catalog.public";

export const PACK_LAU_ADMIN_LOCAL_DIFFERENTIATION: Record<string, LocalCityLandingFields> = {
  madrid: {
    metaTitle: `Pack LAU + administración alquiler Madrid — ${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL} IVA incl.`,
    metaDescription:
      `Pack alquiler Madrid: contrato LAU (145 €) + 1.er mes administración (${ADMINISTRACION_ALQUILER_MONTHLY_PRICE_EUR} €). Propietarios particulares sin agencia. IVIMA, gestor dedicado, panel 24/7. Chamberí, Salamanca, Vallecas.`,
    keywords: [
      "pack alquiler madrid LAU administración",
      "contrato alquiler y gestión inquilino madrid",
      "alquilar piso madrid sin agencia gestoría",
      "administración alquiler madrid particular",
      "contrato LAU madrid 145 euros",
    ],
    heroBadge: "Alquiler · Madrid · Propietarios",
    heroH1: "Pack contrato LAU + administración de alquiler en Madrid",
    heroBullets: [
      "Chamberí, Salamanca, Tetuán, Vallecas y cinturón sur",
      `${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL} IVA incl. · Sin comisión sobre renta`,
      "Depósito IVIMA · LAU general sin IRAV",
    ],
    whyTitle: "Alquilar en Madrid con contrato LAU y gestor desde el día uno",
    whySubtitle:
      "Mercado líquido, rotación rápida y propietarios que evitan el 10 % anual de las inmobiliarias de gestión. Livendia blinda el contrato y asume el seguimiento de la renta e incidencias.",
    localZonesHeading: "Zonas del pack LAU + administración en Madrid",
    localZones:
      "Distrito Centro, Salamanca, Chamberí, Tetuán, Carabanchel, Vallecas, Fuencarral y municipios del cinturón (Móstoles, Getafe, Leganés, Alcorcón). Misma gestoría online con gestor dedicado.",
    heroImage: "/images/madrid.jpg",
    finalCtaTitle: "Alquila en Madrid con LAU profesional y administración Livendia",
  },
  barcelona: {
    metaTitle: `Pack LAU + administración alquiler Barcelona — ${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL} IVA incl.`,
    metaDescription:
      `Pack alquiler Barcelona: contrato LAU zona tensionada, INCASÒL, IRAV (145 €) + administración ${ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL}. Eixample, Gràcia, L'Hospitalet. Sin comisión de agencia.`,
    keywords: [
      "pack alquiler barcelona LAU administración",
      "contrato alquiler eixample gestoría",
      "alquilar piso barcelona sin agencia",
      "INCASÒL contrato LAU administración",
      "zona tensionada alquiler barcelona pack",
    ],
    heroBadge: "Alquiler · Barcelona · Propietarios",
    heroH1: "Pack contrato LAU + administración de alquiler en Barcelona",
    heroBullets: [
      "Eixample, Gràcia, Les Corts, L'Hospitalet, Cornellà",
      "Zona tensionada · IRAV · depósito Incasòl",
      `${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL} · Sin comisión sobre renta`,
    ],
    whyTitle: "Barcelona: LAU conforme a normativa catalana + administración",
    whySubtitle:
      "IRAV, Incasòl y edificios con obras en comunidad exigen contrato preciso. Livendia redacta el LAU y gestiona el seguimiento de la renta e incidencias desde el primer mes.",
    localZonesHeading: "Barrios y municipios del pack en Barcelona",
    localZones:
      "Eixample, Gràcia, Sant Martí, Sants, Les Corts, L'Hospitalet, Badalona, Cornellà y área metropolitana. Revisión LAU con IRAV, Incasòl e inventario integrado.",
    heroImage: "/images/barcelona.jpg",
    finalCtaTitle: "Alquila en Barcelona con LAU, IRAV y gestor Livendia",
  },
  valencia: {
    metaTitle: `Pack LAU + administración alquiler Valencia — ${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL} IVA incl.`,
    metaDescription:
      `Pack alquiler Valencia: contrato LAU (145 €) + administración ${ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL}. Ruzafa, Benimaclet, Ciutat Vella. Propietarios particulares sin agencia. Gestor y panel Livendia.`,
    keywords: [
      "pack alquiler valencia LAU administración",
      "contrato alquiler ruzafa gestoría",
      "alquilar piso valencia sin agencia",
      "administración alquiler valencia particular",
      "contrato LAU valencia 145 euros",
    ],
    heroBadge: "Alquiler · Valencia · Propietarios",
    heroH1: "Pack contrato LAU + administración de alquiler en Valencia",
    heroBullets: [
      "Ciutat Vella, Ruzafa, Benimaclet, Mislata, Torrent",
      "Rotación rápida · LAU a medida en 48–72 h",
      `${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL} · Sin comisión sobre renta`,
    ],
    whyTitle: "Valencia: contrato LAU y administración para propietarios particulares",
    whySubtitle:
      `Reservas en 48 h y promesas verbales exigen un contrato que las recoja por escrito. Livendia + administración desde ${ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL} sin permanencia.`,
    localZonesHeading: "Zonas del pack en Valencia y área metropolitana",
    localZones:
      "Ciutat Vella, Ruzafa, Benimaclet, Malvarrosa, Patraix, Mislata, Torrent, Paterna y l'Horta. Gestoría digital con mismos precios que en toda España.",
    heroImage: "/images/valencia.jpg",
    finalCtaTitle: "Alquila en Valencia con LAU y gestor desde el primer mes",
  },
  malaga: {
    metaTitle: `Pack Contrato Alquiler y Administración en Málaga (${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR} €) | Livendia`,
    metaDescription:
      `Redacción de contrato LAU/Temporada, depósito de fianza en AVRA y 1er mes de gestión de alquiler en Málaga por ${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR} €.`,
    keywords: [
      "pack alquiler malaga LAU administración",
      "contrato alquiler malaga AVRA",
      "alquilar piso malaga sin agencia",
      "depósito fianza AVRA andalucía",
      "administración alquiler malaga expats",
      "contrato LAU teatinos soho",
    ],
    heroBadge: "Alquiler · Málaga · Propietarios",
    heroH1: "Pack contrato LAU + administración de alquiler en Málaga",
    heroBullets: [
      "Teatinos, Carretera de Cádiz, Centro, El Limonar, Soho",
      "Depósito fianza en AVRA · LAU y media estancia",
      `${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR} € IVA incl. · Sin comisión sobre renta`
    ],
    whyTitle: "Alquilar en Málaga con contrato LAU, AVRA y gestor desde el día uno",
    whySubtitle:
      `Costa del Sol, perfil internacional y media estancia: el contrato debe reflejar LAU, depósito en AVRA y cláusulas sobre suministros. Livendia redacta y administra desde ${ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL}.`,
    localZonesHeading: "Zonas del pack LAU + administración en Málaga",
    localZones:
      "Centro Histórico, Soho, El Limonar, Teatinos, Carretera de Cádiz, La Malagueta, Pedregalejo y área metropolitana (Torremolinos, Rincón de la Victoria). Gestoría online con normativa andaluza.",
    heroImage: "/images/malaga.jpg",
    finalCtaTitle: "Alquila en Málaga con LAU, AVRA y administración Livendia",
  },
  sevilla: {
    metaTitle: `Pack Contrato de Alquiler y Gestión en Sevilla (${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR} €) | Livendia`,
    metaDescription:
      `Contrato de arrendamiento, depósito de fianza en AVRA y administración de inquilinos en Sevilla por ${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR} €. Sin permanencia.`,
    keywords: [
      "pack alquiler sevilla LAU administración",
      "contrato alquiler sevilla AVRA",
      "alquilar piso sevilla sin agencia",
      "administración alquiler nervión triana",
      "depósito fianza AVRA sevilla",
      "contrato temporada académica sevilla",
    ],
    heroBadge: "Alquiler · Sevilla · Propietarios",
    heroH1: "Pack contrato LAU + administración de alquiler en Sevilla",
    heroBullets: [
      "Nervión, Triana, Macarena, Los Remedios, Sevilla Este",
      "AVRA · inventario detallado · temporada académica",
      `${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_EUR} € IVA incl. · Admin sin permanencia`
    ],
    whyTitle: "Alquilar en Sevilla con LAU, depósito AVRA e inventario profesional",
    whySubtitle:
      "Demanda universitaria, sanitarios y familias: contrato LAU o temporada con anexo de inventario y trámite AVRA cubierto. Administración Livendia desde el primer mes.",
    localZonesHeading: "Zonas del pack en Sevilla capital y área metropolitana",
    localZones:
      "Nervión, Triana, Macarena, Los Remedios, Sevilla Este, Heliópolis, Cerro-Amate y municipios del área (Dos Hermanas, Alcalá de Guadaíra, Camas). Mismos precios nacionales Livendia.",
    heroImage: "/images/sevilla.jpg",
    finalCtaTitle: "Alquila en Sevilla con contrato LAU, AVRA y gestor Livendia",
  },
};

export const PACK_ARRAS_GESTION_LOCAL_DIFFERENTIATION: Record<string, LocalCityLandingFields> = {
  madrid: {
    metaTitle: `Pack arras + gestión documental vendedor Madrid — ${LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL} IVA incl.`,
    metaDescription:
      "Vender piso Madrid entre particulares: arras (145 €) + gestión documental (350 €). 495 € IVA incl. Sin comisión agencia. Salamanca, Chamberí, comunidad, ITE, notaría.",
    keywords: [
      "pack arras gestión documental madrid",
      "vender piso madrid sin agencia arras",
      "venta entre particulares madrid documentación",
      "gestoría venta madrid post arras",
      "vender sin inmobiliaria madrid 495 euros",
    ],
    heroBadge: "Venta · Madrid · Propietarios",
    heroH1: "Pack arras + gestión documental vendedor en Madrid",
    heroBullets: [
      "Salamanca, Chamberí, Retiro, Vallecas, cinturón",
      `${LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL} IVA incl. · 0 % comisión`,
      "Arras + documentación hasta notaría",
    ],
    whyTitle: "Vende en Madrid entre particulares con arras y gestor documental",
    whySubtitle:
      "Plazos cortos y compradores exigentes: la documentación de comunidad e ITE no puede retrasar la escritura. Pack 495 € vs miles en comisión de agencia.",
    localZonesHeading: "Zonas de venta entre particulares en Madrid",
    localZones:
      "Madrid capital, cinturón sur y municipios del área metropolitana. Mismo pack 495 € con gestor documental dedicado online.",
    heroImage: "/images/madrid.jpg",
    finalCtaTitle: "Vende en Madrid con arras profesionales y gestor Livendia",
  },
  barcelona: {
    metaTitle: `Pack arras + gestión documental vendedor Barcelona — ${LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL} IVA incl.`,
    metaDescription:
      "Vender piso Barcelona entre particulares: arras + gestión documental 495 € IVA incl. Cèdula, ITE, comunidad Eixample. Sin comisión agencia. Gestor dedicado Livendia.",
    keywords: [
      "pack arras gestión documental barcelona",
      "vender piso barcelona sin agencia",
      "venta entre particulares barcelona arras",
      "gestoría vendedor barcelona post arras",
      "cèdula habitabilitat venta barcelona",
    ],
    heroBadge: "Venta · Barcelona · Propietarios",
    heroH1: "Pack arras + gestión documental vendedor en Barcelona",
    heroBullets: [
      "Eixample, Gràcia, L'Hospitalet, área metropolitana",
      "Cèdula d'habitabilitat · ITE · comunidad",
      `${LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL} · Sin comisión`,
    ],
    whyTitle: "Vende en Barcelona con arras y trámites catalanes cubiertos",
    whySubtitle:
      "Comunidades lentas, cèdula obligatoria e ITE en edificios antiguos: el gestor Livendia persigue certificados mientras tú cierras con el comprador.",
    localZonesHeading: "Barrios y municipios del pack venta en Barcelona",
    localZones:
      "Barcelona ciudad y área metropolitana: Eixample, Gràcia, Les Corts, Ciutat Vella, Sarrià-Sant Gervasi, Sant Martí, Nou Barris, Horta-Guinardó, Sant Andreu, Born, Poblenou, Gòtic, Sarrià, Raval, Sants-Montjuïc, L'Hospitalet, Badalona, Cornellà, Esplugues, Sant Joan Despí, Sant Adrià, Castelldefels, Sant Boi, Gavà, Mollet, Sant Cugat, Sabadell y Terrassa. Landings del pack por barrio y municipio. Normativa catalana cubierta por gestor Livendia.",
    heroImage: "/images/barcelona.jpg",
    finalCtaTitle: "Vende en Barcelona con arras y documentación hasta notaría",
  },
  valencia: {
    metaTitle: `Pack arras + gestión documental vendedor Valencia — ${LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL} IVA incl.`,
    metaDescription:
      "Vender piso Valencia entre particulares: pack arras + gestión 495 € IVA incl. Ruzafa, Benimaclet. Cédula valenciana, comunidad, notaría. Sin comisión agencia.",
    keywords: [
      "pack arras gestión documental valencia",
      "vender piso valencia sin agencia",
      "venta entre particulares valencia arras",
      "gestoría vendedor valencia documentación",
      "vender sin inmobiliaria valencia 495",
    ],
    heroBadge: "Venta · Valencia · Propietarios",
    heroH1: "Pack arras + gestión documental vendedor en Valencia",
    heroBullets: [
      "Ruzafa, Benimaclet, Ciutat Vella, área metropolitana",
      "Cèdula Llei 8/2004 · comunidades sin administrador",
      `${LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL} IVA incl.`,
    ],
    whyTitle: "Vende en Valencia entre particulares con pack 495 €",
    whySubtitle:
      "Mercado en alza y vendedores primerizos: entre arras y notaría la documentación sorprende. Gestor Livendia desde 24 h laborables.",
    localZonesHeading: "Zonas del pack venta en Valencia",
    localZones:
      "Valencia capital, Ruzafa, Benimaclet, Ciutat Vella, Mislata, Torrent, Paterna y l'Horta. Venta entre particulares con gestoría online.",
    heroImage: "/images/valencia.jpg",
    finalCtaTitle: "Vende en Valencia con arras y gestor documental Livendia",
  },
  malaga: {
    metaTitle: "Pack Venta Piso Entre Particulares en Málaga (495 €) | Livendia",
    metaDescription:
      "Contrato de arras penitenciales y gestión documental completa para vender tu piso en Málaga sin comisiones de agencia por 495 €.",
    keywords: [
      "pack arras gestión documental malaga",
      "vender piso malaga sin agencia",
      "venta entre particulares malaga arras",
      "nota simple registro propiedad malaga",
      "ITP AJD andalucía venta particular",
      "vender piso malaga 495 euros",
    ],
    heroBadge: "Venta · Málaga · Propietarios",
    heroH1: "Pack arras + gestión documental vendedor en Málaga",
    heroBullets: [
      "Centro, Teatinos, Este, Costa del Sol metropolitana",
      "Nota Simple Registro Málaga · energético · cargas",
      "495 € IVA incl. · 0 % comisión agencia",
    ],
    whyTitle: "Vende en Málaga entre particulares con arras y gestión documental",
    whySubtitle:
      "Compradores locales e internacionales exigen documentación impecable. Pack 495 € con nota simple, comunidad, ITE y orientación ITP/AJD andaluz para la parte compradora.",
    localZonesHeading: "Zonas de venta entre particulares en Málaga",
    localZones:
      "Málaga capital, Teatinos, Carretera de Cádiz, El Palo, Rincón de la Victoria, Torremolinos y Benalmádena. Gestor documental Livendia online.",
    heroImage: "/images/malaga.jpg",
    finalCtaTitle: "Vende en Málaga con arras profesionales y gestor Livendia",
  },
  sevilla: {
    metaTitle: "Pack Contrato Arras y Gestión de Venta en Sevilla (495 €) | Livendia",
    metaDescription:
      "Vende tu casa en Sevilla sin inmobiliaria. Redacción de arras, preparación documental y acompañamiento a notaría por 495 €.",
    keywords: [
      "pack arras gestión documental sevilla",
      "vender piso sevilla sin agencia",
      "venta entre particulares sevilla arras",
      "gestoría vendedor sevilla notaría",
      "cancelación cargas venta sevilla",
      "vender casa sevilla 495 euros",
    ],
    heroBadge: "Venta · Sevilla · Propietarios",
    heroH1: "Pack arras + gestión documental vendedor en Sevilla",
    heroBullets: [
      "Nervión, Triana, Macarena, Los Remedios, área metro",
      "Comunidad · IBI · cancelación hipoteca",
      "495 € precio cerrado vs 3–5 % agencia",
    ],
    whyTitle: "Vende en Sevilla sin inmobiliaria con pack 495 €",
    whySubtitle:
      "Herencias, derramas en el Casco y plazos con el comprador: el gestor Livendia prepara arras y documentación hasta notaría en capital y área metropolitana.",
    localZonesHeading: "Sevilla capital y área metropolitana",
    localZones:
      "Triana, Nervión, Macarena, Los Remedios, Sevilla Este, Casco Antiguo, Dos Hermanas, Alcalá de Guadaíra y Tomares. Venta entre particulares con gestoría Livendia.",
    heroImage: "/images/sevilla.jpg",
    finalCtaTitle: "Vende en Sevilla con arras y documentación hasta notaría",
  },
};

export const PACK_ARRAS_REVISION_COMPRADOR_LOCAL_DIFFERENTIATION: Record<string, LocalCityLandingFields> = {
  madrid: {
    metaTitle: `Pack arras + revisión documental comprador Madrid — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar piso Madrid entre particulares: pack 495 € IVA incl. arras, revisión documental y coordinación hasta escritura. Salamanca, Chamberí, comunidad, ITE. Sin comisión agencia compradora.",
    keywords: [
      "pack arras revisión comprador madrid",
      "comprar piso madrid sin agencia compradora",
      "compra entre particulares madrid arras",
      "gestoría comprador madrid post arras",
      "due diligence compraventa madrid 495 euros",
    ],
    heroBadge: "Compra · Madrid · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Madrid",
    heroBullets: [
      "Salamanca, Chamberí, Retiro, Vallecas, cinturón",
      `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. · tarifa plana`,
      "Arras + revisión hasta escritura",
    ],
    whyTitle: "Compra en Madrid entre particulares con garantías jurídicas hasta notaría",
    whySubtitle:
      "Plazos cortos y borradores copiados: no ingreses señal sin revisar comunidad, ITE y cláusulas de hipoteca. Pack 495 € vs miles en comisión de agencia compradora.",
    localZonesHeading: "Zonas del pack comprador en Madrid",
    localZones:
      "Madrid capital y área metropolitana (Móstoles, Getafe, Las Rozas, Leganés). Mismo pack online con gestor dedicado.",
    heroImage: "/images/madrid.jpg",
    finalCtaTitle: "Compra en Madrid con arras revisadas y gestor Livendia",
  },
  barcelona: {
    metaTitle: `Pack arras + revisión comprador Barcelona — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Barcelona entre particulares: pack 495 € IVA incl. Arras CCCat, cèdula, ITE, comunidad y veredicto pre-notaría. Sin comisión sobre el precio.",
    keywords: [
      "pack arras revisión comprador barcelona",
      "comprar piso barcelona sin agencia",
      "compra entre particulares barcelona arras",
      "gestoría comprador barcelona due diligence",
      "cláusula 621-49 comprador particular",
    ],
    heroBadge: "Compra · Barcelona · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Barcelona",
    heroBullets: [
      "Eixample, Gràcia, L'Hospitalet, área metropolitana",
      "Cèdula · ITE · art. 621-49 CCCat",
      `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} · Sin comisión`,
    ],
    whyTitle: "Compra en Barcelona con arras equilibradas y due diligence catalana",
    whySubtitle:
      "Comunidades lentas, cèdula obligatoria e ITE en edificios antiguos: el gestor audita documentación del vendedor mientras tú cierras financiación.",
    localZonesHeading: "Barrios y municipios del pack compra en Barcelona",
    localZones:
      "Barcelona ciudad y AMB: Eixample, Gràcia, Les Corts, Sant Martí, L'Hospitalet, Badalona, Cornellà, Sant Cugat, Sabadell, Terrassa y landings por barrio (véase índice inferior).",
    heroImage: "/images/barcelona.jpg",
    finalCtaTitle: "Compra en Barcelona con pack 495 € hasta escritura",
  },
  valencia: {
    metaTitle: `Pack arras + revisión comprador Valencia — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar piso Valencia entre particulares: pack 495 € IVA incl. Ruzafa, Benimaclet. Cédula valenciana, comunidad, registro. Sin comisión agencia compradora.",
    keywords: [
      "pack arras revisión comprador valencia",
      "comprar piso valencia sin agencia",
      "compra entre particulares valencia arras",
      "revisión documental comprador valencia",
      "comprar sin inmobiliaria valencia 495",
    ],
    heroBadge: "Compra · Valencia · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Valencia",
    heroBullets: [
      "Ruzafa, Benimaclet, Ciutat Vella, área metropolitana",
      "Llei 8/2004 cèdula · comunidades sin administrador",
      `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    ],
    whyTitle: "Compra en Valencia entre particulares con pack 495 €",
    whySubtitle:
      "Reservas en 48 h y vendedores primerizos: entre arras y notaría la documentación sorprende al comprador. Gestor Livendia desde 24 h laborables.",
    localZonesHeading: "Zonas del pack comprador en Valencia",
    localZones:
      "Valencia capital, Ruzafa, Benimaclet, Mislata, Torrent, Paterna y l'Horta. Compra entre particulares con gestoría online.",
    heroImage: "/images/valencia.jpg",
    finalCtaTitle: "Compra en Valencia con arras y revisión Livendia",
  },
  malaga: {
    metaTitle: `Pack arras + revisión comprador Málaga — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar piso Málaga entre particulares: arras y revisión documental integral por 495 € IVA incl. Nota simple, comunidad, ITE. Sin comisión agencia compradora.",
    keywords: [
      "pack arras revisión comprador malaga",
      "comprar piso malaga sin agencia",
      "compra entre particulares malaga arras",
      "due diligence comprador malaga",
      "comprar piso malaga 495 euros",
    ],
    heroBadge: "Compra · Málaga · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Málaga",
    heroBullets: [
      "Centro, Teatinos, Este, Costa del Sol",
      "Registro de Málaga · energético · cargas",
      "495 € IVA incl. · tarifa plana",
    ],
    whyTitle: "Compra en Málaga entre particulares con revisión registral y de comunidad",
    whySubtitle:
      "Compradores locales e internacionales: audita cargas y comunidad antes de completar el precio pactado. Pack 495 € frente a comisión del 3 %.",
    localZonesHeading: "Zonas del pack comprador en Málaga",
    localZones:
      "Málaga capital, Teatinos, El Palo, Rincón de la Victoria, Torremolinos y Benalmádena.",
    heroImage: "/images/malaga.jpg",
    finalCtaTitle: "Compra en Málaga con gestor Livendia hasta escritura",
  },
  sevilla: {
    metaTitle: `Pack arras + revisión comprador Sevilla — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Sevilla entre particulares: pack 495 € IVA incl. Arras, comunidad, cargas registrales y coordinación hasta notaría. Sin comisión agencia compradora.",
    keywords: [
      "pack arras revisión comprador sevilla",
      "comprar piso sevilla sin agencia",
      "compra entre particulares sevilla arras",
      "gestoría comprador sevilla",
      "due diligence compraventa sevilla 495",
    ],
    heroBadge: "Compra · Sevilla · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Sevilla",
    heroBullets: [
      "Triana, Nervión, Los Remedios, Macarena, área metro",
      "Comunidad · cancelación hipoteca vendedor",
      "495 € precio cerrado vs comisión compradora",
    ],
    whyTitle: "Compra en Sevilla con pack 495 € hasta escritura",
    whySubtitle:
      "Herencias, derramas en el Casco y arras del vendedor a medida del vendedor: el gestor defiende tus intereses hasta notaría.",
    localZonesHeading: "Sevilla capital y área metropolitana (compradores)",
    localZones:
      "Triana, Nervión, Macarena, Dos Hermanas, Alcalá de Guadaíra y Tomares. Gestoría Livendia online.",
    heroImage: "/images/sevilla.jpg",
    finalCtaTitle: "Compra en Sevilla con arras y revisión Livendia",
  },
  bilbao: {
    metaTitle: `Pack arras + revisión comprador Bilbao — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Bilbao entre particulares: pack 495 € IVA incl. Arras, RENOVE, ITE Casco Viejo, nota registral. Sin comisión agencia compradora. Abando, Getxo.",
    keywords: [
      "pack arras revisión comprador bilbao",
      "comprar piso bilbao sin agencia",
      "compra entre particulares bilbao arras",
      "gestoría comprador vizcaya due diligence",
      "comprar piso bilbao 495 euros",
    ],
    heroBadge: "Compra · Bilbao · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Bilbao",
    heroBullets: ["Abando, Indautxu, Deusto, Gran Bilbao", "RENOVE · ITE · registro", "495 € tarifa plana"],
    whyTitle: "Compra en Bizkaia con garantías jurídicas hasta notaría",
    whySubtitle:
      "Tickets elevados y arras del vendedor: audita derramas energéticas y registro foral antes de la señal.",
    localZonesHeading: "Bilbao capital y Gran Bilbao",
    localZones: "Bilbao, Getxo, Portugalete, Barakaldo, Santurtzi y municipios del área metropolitana.",
    heroImage: "/images/bilbao1.jpg",
    finalCtaTitle: "Compra en Bilbao con pack Livendia hasta escritura",
  },
  zaragoza: {
    metaTitle: `Pack arras + revisión comprador Zaragoza — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Zaragoza entre particulares: pack 495 € IVA incl. PAUs, herencias, Casco Histórico. Arras y revisión documental sin comisión compradora.",
    keywords: [
      "pack arras revisión comprador zaragoza",
      "comprar piso zaragoza sin agencia",
      "compra particular zaragoza arras",
      "valdespartera compra documentación",
      "gestoría comprador zaragoza 495",
    ],
    heroBadge: "Compra · Zaragoza · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Zaragoza",
    heroBullets: ["Valdespartera, PAUs, Casco Histórico", "Herencias · urbanización", "495 € IVA incl."],
    whyTitle: "Compra en Zaragoza entre particulares con due diligence",
    whySubtitle:
      "PAUs recientes y ventas entre herederos: revisa cargas y titularidad antes de ingresar señal.",
    localZonesHeading: "Zaragoza capital y expansión urbana",
    localZones: "Casco Histórico, Valdespartera, Parque Goya, Rosales del Canal, Delicias y área metropolitana.",
    heroImage: "/images/zaragoza.jpg",
    finalCtaTitle: "Compra en Zaragoza con gestor Livendia",
  },
  alicante: {
    metaTitle: `Pack arras + revisión comprador Alicante — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Alicante y Costa Blanca entre particulares: pack 495 € IVA incl. Urbanizaciones, comunidad, arras equilibradas. Sin comisión sobre el precio.",
    keywords: [
      "pack arras revisión comprador alicante",
      "comprar piso alicante sin agencia",
      "compra costa blanca particular arras",
      "due diligence comprador torrevieja",
      "comprar piso alicante 495 euros",
    ],
    heroBadge: "Compra · Alicante · Costa Blanca",
    heroH1: "Pack arras + revisión documental comprador en Alicante",
    heroBullets: ["Alicante, Benidorm, Torrevieja, Altea", "Comunidad en urbanizaciones", "495 € tarifa plana"],
    whyTitle: "Compra en Costa Blanca con revisión de comunidad y uso",
    whySubtitle:
      "Vendedores no residentes y segundas residencias: verifica deudas comunitarias y licencias antes de escritura.",
    localZonesHeading: "Alicante y municipios costeros",
    localZones: "Alicante capital, Playa de San Juan, Torrevieja, Benidorm, Altea, Elche y Costa Blanca.",
    heroImage: "/images/valencia1.jpg",
    finalCtaTitle: "Compra en Alicante con pack 495 € Livendia",
  },
  granada: {
    metaTitle: `Pack arras + revisión comprador Granada — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Granada entre particulares: pack 495 € IVA incl. Albaicín, LAU, Vega, arras y revisión documental. Sin comisión agencia compradora.",
    keywords: [
      "pack arras revisión comprador granada",
      "comprar piso granada sin agencia",
      "compra particular granada arras",
      "albaicín compra documentación",
      "gestoría comprador granada 495",
    ],
    heroBadge: "Compra · Granada · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Granada",
    heroBullets: ["Albaicín, Zaidín, UGR, alfoz", "Patrimonio · inquilino LAU", "495 € IVA incl."],
    whyTitle: "Compra en Granada con arras revisadas y due diligence",
    whySubtitle:
      "Patrimonio, servidumbres y pisos con inquilino: blindaje legal antes de notaría por tarifa plana.",
    localZonesHeading: "Granada capital y alfoz",
    localZones: "Albaicín, Centro, Zaidín, Ronda, Armilla, Churriana de la Vega y municipios cercanos.",
    heroImage: "/images/granada.jpg",
    finalCtaTitle: "Compra en Granada con gestor Livendia",
  },
  murcia: {
    metaTitle: `Pack arras + revisión comprador Murcia — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Murcia entre particulares: pack 495 € IVA incl. Urbanizaciones, herencias, cédula y comunidad. Sin comisión agencia compradora.",
    keywords: [
      "pack arras revisión comprador murcia",
      "comprar piso murcia sin agencia",
      "compra entre particulares murcia arras",
      "urbanización murcia revisión documental",
      "comprar piso murcia 495 euros",
    ],
    heroBadge: "Compra · Murcia · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Murcia",
    heroBullets: ["Centro, El Palmar, huerta", "Herencias · urbanizaciones", "495 € tarifa plana"],
    whyTitle: "Compra en Murcia con pack 495 € hasta escritura",
    whySubtitle:
      "Operaciones entre familiares y urbanizaciones: ordena titularidad y comunidad antes de completar el precio.",
    localZonesHeading: "Murcia capital y área metropolitana",
    localZones: "Murcia ciudad, El Palmar, Churra, Molina de Segura, Alcantarilla y huerta metropolitana.",
    heroImage: "/images/murcia.jpg",
    finalCtaTitle: "Compra en Murcia con arras y revisión Livendia",
  },
  palma: {
    metaTitle: `Pack arras + revisión comprador Palma de Mallorca — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Palma entre particulares: pack 495 € IVA incl. Segunda residencia, extranjeros, cèdula y comunidad en Illes Balears. Sin comisión agencia.",
    keywords: [
      "pack arras revisión comprador palma",
      "comprar piso palma de mallorca sin agencia",
      "compra entre particulares mallorca arras",
      "comprar piso palma 495 euros",
      "arras comprador extranjero mallorca",
    ],
    heroBadge: "Compra · Palma · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Palma",
    heroBullets: ["Palma, Sóller, Andratx, Calvià", "Compradores extranjeros · cèdula", "495 € tarifa plana"],
    whyTitle: "Compra en Palma con pack 495 € hasta escritura",
    whySubtitle:
      "Operaciones con vendedor residente o no residente: cèdula, comunidad de urbanizaciones y condición de comprador local o extranjero.",
    localZonesHeading: "Palma y Serra de Tramuntana",
    localZones: "Palma, Sóller, Calvià, Andratx, Llucmajor y municipios de Mallorca.",
    heroImage: "/images/mallorca2.jpg",
    finalCtaTitle: "Compra en Palma con arras y revisión Livendia",
  },
  "las-palmas": {
    metaTitle: `Pack arras + revisión comprador Las Palmas de Gran Canaria — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Las Palmas entre particulares: pack 495 € IVA incl. Segunda residencia, turismo, comunidad y registro. Sin comisión agencia compradora.",
    keywords: [
      "pack arras revisión comprador las palmas",
      "comprar piso las palmas de gran canaria sin agencia",
      "compra entre particulares gran canaria arras",
      "comprar piso las palmas 495 euros",
      "arras comprador extranjero canarias",
    ],
    heroBadge: "Compra · Las Palmas · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Las Palmas",
    heroBullets: ["Las Palmas, Telde, Maspalomas", "Turismo · extranjeros · comunidad", "495 € tarifa plana"],
    whyTitle: "Compra en Las Palmas con pack 495 € hasta escritura",
    whySubtitle:
      "Pisos costeros, segunda residencia y operaciones con no residentes: revisión documental y arras con criterio comprador.",
    localZonesHeading: "Las Palmas y Gran Canaria",
    localZones: "Las Palmas de Gran Canaria, Telde, Santa Lucía, San Bartolomé de Tirajana y Maspalomas.",
    heroImage: "/images/laspalmas.jpg",
    finalCtaTitle: "Compra en Las Palmas con arras y revisión Livendia",
  },
  cordoba: {
    metaTitle: `Pack arras + revisión comprador Córdoba — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Córdoba entre particulares: pack 495 € IVA incl. Judería, patrimonio, cédula y comunidad. Sin comisión agencia compradora.",
    keywords: [
      "pack arras revisión comprador cordoba",
      "comprar piso cordoba sin agencia",
      "compra entre particulares cordoba arras",
      "patrimonio juderia revisión documental",
      "comprar piso cordoba 495 euros",
    ],
    heroBadge: "Compra · Córdoba · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Córdoba",
    heroBullets: ["Judería, Centro, Ciudad Jardín", "Patrimonio · cédula · comunidad", "495 € IVA incl."],
    whyTitle: "Compra en Córdoba con pack 495 € hasta escritura",
    whySubtitle:
      "Casco histórico protegido y barrios residenciales: arras equilibradas, revisión registral y de comunidad hasta notaría.",
    localZonesHeading: "Córdoba capital y área metropolitana",
    localZones: "Córdoba, Judería, Centro, Ciudad Jardín, Poniente, El Brillante y municipios cercanos.",
    heroImage: "/images/cordoba.jpg",
    finalCtaTitle: "Compra en Córdoba con arras y revisión Livendia",
  },
  valladolid: {
    metaTitle: `Pack arras + revisión comprador Valladolid — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Valladolid entre particulares: pack 495 € IVA incl. Centro, Arco de Ladrillo, comunidad, ITE y registro. Sin comisión agencia.",
    keywords: [
      "pack arras revisión comprador valladolid",
      "comprar piso valladolid sin agencia",
      "compra entre particulares valladolid arras",
      "arras comprador valladolid 495 euros",
      "due diligence inmobiliaria valladolid",
    ],
    heroBadge: "Compra · Valladolid · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Valladolid",
    heroBullets: ["Centro, Parquesol, Delicias", "ITE · comunidad · registro", "495 € tarifa plana"],
    whyTitle: "Compra en Valladolid con pack 495 € hasta escritura",
    whySubtitle:
      "Mercado estable de primera vivienda e inversión: arras coherentes con hipoteca y due diligence documental completa.",
    localZonesHeading: "Valladolid capital y provincia",
    localZones: "Valladolid, Parquesol, Delicias, Huerta del Rey, Arroyo de la Encomienda y municipios del alfoz.",
    heroImage: "/images/valladolid.jpg",
    finalCtaTitle: "Compra en Valladolid con arras y revisión Livendia",
  },
  vigo: {
    metaTitle: `Pack arras + revisión comprador Vigo — ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
    metaDescription:
      "Comprar en Vigo entre particulares: pack 495 € IVA incl. Centro, Bouzas, Teis, comunidad, galerías y registro. Sin comisión agencia.",
    keywords: [
      "pack arras revisión comprador vigo",
      "comprar piso vigo sin agencia",
      "compra entre particulares vigo arras",
      "arras comprador vigo 495 euros",
      "comprar piso vigo gestoria comprador",
    ],
    heroBadge: "Compra · Vigo · Compradores",
    heroH1: "Pack arras + revisión documental comprador en Vigo",
    heroBullets: ["Centro, Bouzas, Teis, Nigrán", "Galerías · comunidad · registro", "495 € IVA incl."],
    whyTitle: "Compra en Vigo con pack 495 € hasta escritura",
    whySubtitle:
      "Edificaciones gallegas con galerías y humedades: revisión estructural y documental antes de ingresar señal.",
    localZonesHeading: "Vigo y Rías Baixas",
    localZones: "Vigo, Bouzas, Teis, Coia, Nigrán, Baiona y municipios del área de Vigo.",
    heroImage: "/images/vigo.jpg",
    finalCtaTitle: "Compra en Vigo con arras y revisión Livendia",
  },
};
