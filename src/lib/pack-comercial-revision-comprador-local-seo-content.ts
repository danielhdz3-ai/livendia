import type { PackCommercialLocalSeoContent } from "@/lib/pack-comercial-local-seo-content";
import {
  LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL,
  PACK_COMPRADOR_BARCELONA_PRICE_LABEL,
} from "@/lib/catalog.public";

const COMPRADOR_EMPATHY_SHARED: PackCommercialLocalSeoContent["empathyCards"] = [
  {
    title: "Ya tienes piso y vendedor, pero el borrador de arras te inquieta",
    body: "Encontraste el anuncio entre particulares (Idealista, Milanuncios, recomendación). Antes de ingresar señal necesitas arras equilibradas y alguien que audite comunidad, registro e ITE — no una agencia que cobre 3 % por buscarte vivienda.",
  },
  {
    title: "No quieres pagar comisión de agencia compradora",
    body: `Una inmobiliaria del bando comprador puede facturar miles de euros sobre el precio del piso. Livendia cobra tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.: arras, revisión documental y coordinación hasta escritura.`,
  },
  {
    title: "Compras desde otra ciudad o país",
    body: "Traslado laboral, inversión o primera vivienda lejos de tu domicilio: el panel Livendia concentra documentos del vendedor y tu gestor persigue certificados sin que vuelvas cada semana.",
  },
] as const;

/** Contenido SEO local — pack arras + revisión comprador (495 € tarifa única). */
export const PACK_ARRAS_REVISION_COMPRADOR_LOCAL_SEO: Record<string, PackCommercialLocalSeoContent> = {
  madrid: {
    precioMedioVenta: 350_000,
    heroSubtitle:
      "Compras en Madrid entre particulares con piso y vendedor ya elegidos. Pack a 495 € IVA incl.: gestor dedicado, arras con garantías jurídicas, revisión de comunidad, derramas, ITE y registro, coordinación de hitos e informe veredicto antes de notaría — sin comisión sobre el precio del inmueble.",
    marketIntro:
      "Madrid concentra el mercado de compra más competitivo de España: reservas en 24–48 h, hipotecas preconcedidas y compradores que evitan el 3 % de agencia compradora. Precio medio de compraventa ~350.000 € (Idealista, 2026).",
    localProblemIntro:
      "En Salamanca, Chamberí o Retiro el comprador descubre tarde que la comunidad tarda semanas en el certificado de deuda, que hay derrama de fachada aprobada o que el borrador de arras penaliza la condición de hipoteca. Sin gestor, firmas señal antes de auditar lo que el vendedor no mencionó en la visita.",
    stepLocalNotes: [
      "Llamada inicial: precio pactado en distrito madrileño, plazo de hipoteca del banco y documentación que ya te pasó el vendedor (nota simple, IBI, comunidad).",
      `Contratas el pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.: un solo pago, expediente en panel y gestor asignado en 24 h laborables.`,
      "Arras equilibradas: plazos realistas de financiación en mercado acelerado, señal proporcional y coherencia con lo pactado en la visita.",
      "Due diligence post-arras: prioridad a certificado de comunidad en bloques grandes de Tetuán o Vallecas, ITE en edificios +50 años y energético vigente.",
      "Informe semáforo y llamada de veredicto antes de notaría madrileña — reduces rebajas de última hora o pérdida de señal por cargas ocultas.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    casuistica: [
      {
        title: "Derrama aprobada no reflejada en arras (Carabanchel, Tetuán)",
        body: "Actas de junta con obra de fachada de 8.000–15.000 € por vivienda. El gestor cruza certificado de deuda y actas antes de que ingreses el resto de la señal.",
      },
      {
        title: "Plazo de hipoteca de 15 días en un piso de 400.000 €",
        body: "Borrador del vendedor copiado de otra operación: el banco necesita 45–60 días. Negociamos condición suspensiva a tu favor.",
      },
      {
        title: "Garaje o trastero en contrato pero no en registro",
        body: "Frecuente en edificios del ensanche y del centro. Revisión de nota simple y coherencia con arras antes de notaría.",
      },
      {
        title: "ITE desfavorable en edificio de los 60–70",
        body: "Madrid no exige cédula de habitabilidad para transmitir, pero sí ITE en muchos inmuebles antiguos. Veredicto con semáforo antes de fijar fecha de escritura.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuánto cuesta el pack comprador en Madrid?",
        answer: `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. en un único pago: arras redactadas o revisadas, revisión documental integral y coordinación hasta escritura. Sin comisión sobre el precio del piso ni desglose de partidas.`,
      },
      {
        question: "¿Puedo contratar si compro en Móstoles, Getafe o Las Rozas?",
        answer:
          "Sí. Misma operativa online: el gestor trabaja sobre documentación del inmueble y contratos; la notaría puede ser en el municipio que acordéis.",
      },
      {
        question: "¿Livendia busca pisos en Madrid por mí?",
        answer:
          "No. Actuamos como gestoría del comprador cuando ya tienes operación cerrada verbalmente con el vendedor particular.",
      },
    ],
    barrios: [
      "Salamanca",
      "Chamberí",
      "Retiro",
      "Tetuán",
      "Moncloa",
      "Carabanchel",
      "Vallecas",
      "Fuencarral",
      "Centro",
    ],
    barriosIntro:
      "Compra entre particulares en Madrid capital y cinturón sur/norte con gestor Livendia hasta escritura.",
    platformParagraph:
      "Sube al panel lo que te envíe el vendedor: actas, nota simple, certificado energético. Tu gestor marca incidencias y te llama con veredicto antes de que el banco o el notario te pidan documentación de urgencia.",
    localBanners: [
      {
        title: "Madrid: firmar arras sin revisión es arriesgado",
        body: "En plazos cortos muchos compradores ingresan señal con plantilla del vendedor. Pack 495 € con criterio comprador y due diligence antes de notaría.",
      },
      {
        title: "Ahorro vs agencia compradora en piso de 350.000 €",
        body: "El 3 % serían ~10.500 € + IVA solo por acompañarte en la visita. Si ya encontraste piso, pagas tarifa plana por garantías jurídicas hasta escritura.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compré en Chamberí entre particulares. Detectaron una derrama pendiente en acta que no estaba en las arras del vendedor — negociamos antes de aumentar la señal.",
        author: "Andrés G.",
        role: "Comprador particular · Chamberí",
      },
      {
        quote:
          "Hipoteca con CaixaBank: el gestor alargó el plazo en arras con condición suspensiva. 495 € y cero comisión sobre el precio.",
        author: "Lucía M.",
        role: "Primera vivienda · Vallecas",
      },
    ],
  },
  barcelona: {
    precioMedioVenta: 420_000,
    heroSubtitle:
      "Compras en Barcelona o área metropolitana entre particulares. Pack 495 € IVA incl.: arras CCCat cuando procede, revisión de cèdula d'habitabilitat, ITE, comunidad, registro e informe veredicto — gestor dedicado hasta escritura, sin comisión sobre el precio.",
    marketIntro:
      "Barcelona mezcla compradores locales, traslados laborales y operaciones entre provincias. Precio medio ~420.000 €. La normativa catalana (cèdula, ITE, art. 621-49 CCCat) exige revisión antes de ingresar señal.",
    localProblemIntro:
      "En Eixample o Gràcia el comprador suele firmar arras copiadas sin cláusula 621-49: si el banco deniega la hipoteca, pierdes la señal. Además, cèdula caducada o derramas en junta aparecen días antes de notaría si nadie audita la documentación.",
    stepLocalNotes: [
      "Llamada: barrio, precio, vendedor particular y si el borrador está en castellano, catalán o mezclado.",
      `Pago único ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. y apertura de expediente en panel Livendia.`,
      "Arras con criterio comprador: condición suspensiva de financiación, plazos y coherencia con anejos (terraza, parking).",
      "Revisión documental: cèdula vigente, ITE en edificios antiguos, certificado de comunidad (a menudo 10–20 días en bloques grandes).",
      "Veredicto pre-notaría en Barcelona o municipio del AMB — semáforo de riesgos y llamada con gestor.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    casuistica: [
      {
        title: "Cláusula 621-49 ausente en arras del vendedor",
        body: "Sin condición suspensiva de hipoteca, el banco puede denegar y tú pierdes señal. El gestor incorpora o enmienda el contrato antes de firmar.",
      },
      {
        title: "Cèdula d'habitabilitat caducada en Eixample",
        body: "Obligatoria en Catalunya para transmitir. El vendedor debe renovarla; el pack verifica vigencia en la primera semana.",
      },
      {
        title: "Terraza o trastero no inscritos en registro",
        body: "Elementos mostrados en la visita pero ausentes en nota simple: riesgo de rebaja o litigio post-escritura.",
      },
      {
        title: "Derramas de fachada en Sarrià-Sant Gervasi",
        body: "Junta aprobó obra costosa; el comprador debe conocer impacto económico antes de completar el precio pactado.",
      },
    ],
    faqLocal: [
      {
        question: "¿Revisáis contratos en castellano y catalán?",
        answer:
          "Sí. Te explicamos obligaciones reales y enmiendas con fundamento en Codi civil de Catalunya antes de firmar arras.",
      },
      {
        question: "¿Precio del pack en Barcelona capital?",
        answer: `Tarifa nacional ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. — mismo precio en Eixample, Gràcia, L'Hospitalet y municipios del área metropolitana.`,
      },
      {
        question: "¿Tenéis opción presencial en Les Corts?",
        answer: `Si ya firmaste arras y solo necesitas revisión post-arras con cita en despacho Mejía Lequerica 44, existe el pack comprador Barcelona (${PACK_COMPRADOR_BARCELONA_PRICE_LABEL}) sin arras incluidas en ese importe.`,
      },
    ],
    barrios: [
      "Eixample",
      "Gràcia",
      "Les Corts",
      "Sant Antoni",
      "Sants-Montjuïc",
      "Sant Martí",
      "L'Hospitalet",
      "Badalona",
      "Sant Cugat",
    ],
    barriosIntro: "Compradores particulares en Barcelona ciudad y AMB con gestor Livendia online.",
    platformParagraph:
      "Ideal si compras en Barcelona y resides fuera: centralizas PDFs del vendedor y sigues incidencias sin depender de correos sueltos.",
    localBanners: [
      {
        title: "Barcelona: CCCat + documentación lenta de comunidad",
        body: "El pack une arras revisadas y due diligence mientras el administrador de fincas responde — no esperes a la semana previa a notaría.",
      },
      {
        title: "495 € vs 3 % de agencia compradora en 420.000 €",
        body: "~12.600 € + IVA de comisión evitables si tú encontraste el piso entre particulares.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compré en Gràcia por Idealista. Incorporaron 621-49 en arras y la ITE salió con deficiencia menor — negociamos con el vendedor antes de escritura.",
        author: "Núria F.",
        role: "Compradora particular · Gràcia",
      },
      {
        quote:
          "Desde Valencia cerré compra en Poblenou: todo el expediente en panel y llamada de veredicto dos semanas antes de notaría.",
        author: "Carlos H.",
        role: "Comprador no residente · Sant Martí",
      },
    ],
  },
  valencia: {
    precioMedioVenta: 220_000,
    heroSubtitle:
      "Compras en Valencia entre particulares con vendedor ya elegido. Pack 495 € IVA incl.: arras, revisión de cédula (Llei 8/2004), comunidades sin administrador profesional, ITE y registro — coordinación hasta escritura pública.",
    marketIntro:
      "Valencia registra muchas compras rápidas en Ruzafa, Benimaclet y Ciutat Vella. Precio medio ~220.000 €. Reservas firmadas en 48 h con borradores copiados son el principal riesgo para el comprador.",
    localProblemIntro:
      "En Ruzafa abundan comunidades de pocos pisos sin gestor: el certificado de deuda depende del presidente vecinal y retrasa la hipoteca. La cèdula de habitabilidad valenciana caducada impide ir a notaría si nadie la revisa al contratar.",
    stepLocalNotes: [
      "Repaso de operación en barrio valenciano: señal ya pagada o pendiente, hipoteca y documentación del vendedor.",
      `Contratación online del pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
      "Arras con plazos realistas y condición de financiación acorde al mercado valenciano dinámico.",
      "Solicitud y análisis de cèdula vigente, actas, energético y nota simple — seguimiento a comunidades lentas.",
      "Veredicto con semáforo antes de escritura en notaría valenciana o municipio metropolitano.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    casuistica: [
      {
        title: "Comunidad sin administrador en Benimaclet",
        body: "El gestor contacta presidente y documenta deuda comunitaria para que el banco no bloquee el préstamo.",
      },
      {
        title: "Obra nueva en l'Horta con plazos vagos en reserva",
        body: "Coherencia entre promesa del promotor/vendedor y arras: entrega, garaje y penalizaciones.",
      },
      {
        title: "Cèdula caducada en piso de los 90 en Campanar",
        body: "Renovación obligatoria a cargo del vendedor; se verifica antes de completar la compra.",
      },
      {
        title: "Certificado energético absent o mal etiquetado",
        body: "Requisito legal en compraventa; incidencia habitual detectada en primera revisión documental.",
      },
    ],
    faqLocal: [
      {
        question: "¿Es obligatoria la cédula de habitabilidad al comprar en Valencia?",
        answer:
          "Sí en Comunitat Valenciana (Llei 8/2004). El gestor la incluye en checklist desde el día uno del pack.",
      },
      {
        question: "¿Cuánto cuesta el pack comprador en Valencia?",
        answer: `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl., mismo precio en capital, Mislata, Torrent o Paterna.`,
      },
      {
        question: "¿Puedo contratar si ya firmé arras sin revisión?",
        answer:
          "Sí. El núcleo del pack es la revisión documental post-arras y el veredicto; el gestor también puede enmendar contrato si aún hay margen de negociación.",
      },
    ],
    barrios: [
      "Ruzafa",
      "Benimaclet",
      "Ciutat Vella",
      "Campanar",
      "Malvarrosa",
      "Patraix",
      "Mislata",
      "Torrent",
    ],
    barriosIntro: "Compra entre particulares en Valencia capital y Horta con gestor Livendia.",
    platformParagraph:
      "Panel Livendia para compartir expediente con tu pareja o familia mientras el gestor persigue certificados del vendedor.",
    localBanners: [
      {
        title: "Valencia: reserva rápida, revisión obligatoria",
        body: "Muchos compradores firman reserva el fin de semana. Pack 495 € para auditar antes de que la señal sea irreversible.",
      },
      {
        title: "Sin comisión compradora en precio medio ~220.000 €",
        body: "El 3 % serían ~6.600 € + IVA — tarifa plana Livendia cuando ya tienes vendedor particular.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compra en Ruzafa: la comunidad tardó 12 días en contestar. El gestor lo gestionó mientras yo tramitaba hipoteca con Sabadell.",
        author: "Marina T.",
        role: "Compradora · Ruzafa",
      },
    ],
  },
  malaga: {
    precioMedioVenta: 280_000,
    heroSubtitle:
      "Compras en Málaga o Costa del Sol entre particulares. Pack 495 € IVA incl.: arras, nota simple en Registro de Málaga, comunidad, ITE si aplica, energético e informe veredicto — gestor hasta escritura sin comisión sobre el precio.",
    marketIntro:
      "Málaga capital y área metropolitana atraen compradores locales y europeos. Precio medio ~280.000 €. Operaciones con vendedor particular en Idealista son frecuentes; la documentación (cargas, comunidad, IBI) suele revisarse tarde.",
    localProblemIntro:
      "En Teatinos o el Este el comprador descubre cargas hipotecarias no comentadas, ITE pendiente en edificio con déficit de mantenimiento o plusvalía/ITP mal calculados en la negociación verbal.",
    stepLocalNotes: [
      "Llamada: municipio (capital, Rincón, Torremolinos…), precio y estado de la documentación que te facilitó el vendedor.",
      `Un solo pago ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
      "Arras penitenciales o confirmatorias equilibradas; condición de hipoteca si financias en banco español.",
      "Revisión en Registro de la Propiedad de Málaga, certificado de comunidad y energético.",
      "Veredicto pre-notaría: semáforo y llamada con gestor antes del día de firma.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    casuistica: [
      {
        title: "Vendedor no residente y documentación incompleta",
        body: "Segunda residencia o herencia: el gestor centraliza solicitudes al administrador y registro.",
      },
      {
        title: "Comunidad de edificio turístico en El Palo",
        body: "Altas cuotas de mantenimiento o derrama de ascensor no reflejadas en el precio pactado.",
      },
      {
        title: "Discrepancia catastro vs superficie visitada",
        body: "Análisis de nota simple y escritura previa antes de ingresar el resto del precio.",
      },
      {
        title: "Comprador extranjero con NIE en trámite",
        body: "Coordinación de plazos en arras con calendario de hipoteca y documentación personal.",
      },
    ],
    faqLocal: [
      {
        question: "¿Gestionáis compras en la Costa del Sol?",
        answer:
          "Sí. Misma tarifa online para Málaga capital, Rincón de la Victoria, Torremolinos y Benalmádena.",
      },
      {
        question: "¿Precio del pack comprador en Málaga?",
        answer: `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. tarifa plana — sin porcentaje sobre los ~280.000 € de precio medio.`,
      },
    ],
    barrios: ["Centro", "Teatinos", "Este", "El Palo", "Carretera de Cádiz", "Rincón de la Victoria"],
    barriosIntro: "Compradores particulares en Málaga y municipios costeros con gestor Livendia.",
    platformParagraph:
      "Sube documentos en castellano; el gestor te resume riesgos en llamada de veredicto, útil si no dominas trámites registrales andaluces.",
    localBanners: [
      {
        title: "Málaga: compra entre particulares sin agencia compradora",
        body: "495 € por blindaje contractual y documental vs miles en comisión sobre el precio del piso.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compré en Teatinos entre particulares. El informe señaló ITE del edificio con observaciones — el vendedor regularizó antes de escritura.",
        author: "Peter L.",
        role: "Comprador · Málaga capital",
      },
    ],
  },
  sevilla: {
    precioMedioVenta: 235_000,
    heroSubtitle:
      "Compras en Sevilla entre particulares. Pack 495 € IVA incl.: arras, revisión de comunidad en edificios del Casco, cargas registrales, ITE si aplica y coordinación hasta escritura — sin comisión sobre el precio de compra.",
    marketIntro:
      "Sevilla capital y área metropolitana combinan herencias, compradores jóvenes en Nervión y operaciones entre conocidos. Precio medio ~235.000 € (referencia Idealista 2026).",
    localProblemIntro:
      "En Triana o el Casco Antiguo abundan fincas con cargas hipotecarias heredadas, derramas en edificios protegidos y arras copiadas que penalizan al comprador si la hipoteca tarda. Sin revisión, el notario no sustituye una due diligence previa.",
    stepLocalNotes: [
      "Contacto inicial: barrio sevillano, señal pagada o pendiente y plazo del banco (Unicaja, Cajasol, etc.).",
      `Pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. contratado online.`,
      "Arras con art. 1454 CC explicado en cláusulas claras y condición suspensiva de hipoteca.",
      "Revisión documental: comunidad, IBI, cancelación de cargas si el vendedor tenía hipoteca.",
      "Veredicto y preparación de hitos para escritura en notaría sevillana o área metro.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    casuistica: [
      {
        title: "Herencia con varios herederos vendedores",
        body: "Coherencia entre poderes, titularidad registral y contrato de arras antes de aumentar pagos.",
      },
      {
        title: "Derrama en edificio histórico del Arenal",
        body: "Actas recientes con obras aprobadas: impacto en tu coste total de adquisición.",
      },
      {
        title: "Hipoteca del vendedor no cancelada en plazo",
        body: "Seguimiento de certificado de deuda bancaria para no bloquear la escritura.",
      },
      {
        title: "Plazo irreal de financiación copiado de internet",
        body: "Ajuste de arras al calendario real del comprador en Andalucía.",
      },
    ],
    faqLocal: [
      {
        question: "¿Atendéis compras en Dos Hermanas o Alcalá de Guadaíra?",
        answer:
          "Sí. Expediente online con mismo pack y gestor para capital y municipios del área metropolitana.",
      },
      {
        question: "¿Qué cuesta el pack arras + revisión en Sevilla?",
        answer: `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. tarifa plana para toda la provincia de operación (sin comisión sobre el precio).`,
      },
    ],
    barrios: ["Triana", "Nervión", "Los Remedios", "Macarena", "Sevilla Este", "Casco Antiguo", "Dos Hermanas"],
    barriosIntro: "Compra entre particulares en Sevilla y área metropolitana con gestor Livendia.",
    platformParagraph:
      "Historial con tu gestor en panel: útil si compras mientras trabajas fuera de Sevilla y necesitas respuestas por WhatsApp con criterio jurídico.",
    localBanners: [
      {
        title: "Sevilla: arras del vendedor no te protegen solas",
        body: "Pack comprador con revisión integral y veredicto antes de completar el precio pactado.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compra en Nervión: las arras del vendedor favorecían su salida. Livendia reequilibró cláusulas y revisó comunidad con derrama pendiente.",
        author: "Javier R.",
        role: "Comprador particular · Nervión",
      },
    ],
  },
};

export function getPackArrasRevisionCompradorLocalSeo(slug: string): PackCommercialLocalSeoContent | undefined {
  return PACK_ARRAS_REVISION_COMPRADOR_LOCAL_SEO[slug];
}