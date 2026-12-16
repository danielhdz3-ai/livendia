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

export const COMPRADOR_EMPATHY_HEADING =
  "Ya tienes piso y vendedor. ¿Y el contrato de arras?";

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
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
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
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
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
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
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
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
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
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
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
  bilbao: {
    precioMedioVenta: 350_000,
    heroSubtitle:
      "Compras en Bilbao o Gran Bilbao entre particulares con vendedor ya elegido. Pack 495 € IVA incl.: arras equilibradas, revisión de actas, ITE, nota registral (régimen foral cuando aplica) y veredicto antes de notaría — sin comisión sobre el precio.",
    marketIntro:
      "Bizkaia mueve compradores locales y traslados laborales con tickets elevados (~350.000 € en Abando e Indautxu). Muchas operaciones cierran sin agencia compradora, pero el comprador de fuera no siempre entiende cargas forales o derramas RENOVE.",
    localProblemIntro:
      "En Casco Viejo o Indautxu el borrador de arras suele venir del vendedor con plazos de hipoteca irreales. Las comunidades con rehabilitación energética pueden tener derramas aprobadas que no se mencionan en la visita.",
    stepLocalNotes: [
      "Llamada: distrito (Abando, Deusto, Getxo vía notaría en Bizkaia), hipoteca y borrador de arras.",
      `Contratación del pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. online.`,
      "Arras con condición suspensiva de financiación y penalizaciones proporcionales al precio vizcaíno.",
      "Due diligence: actas RENOVE, ITE en Casco Viejo, nota registral y coherencia garaje/trastero.",
      "Veredicto pre-notaría con gestor — especial atención si compras desde otra CCAA.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Derrama RENOVE en bloque de los 50–70 (Indautxu)",
        body: "Acuerdo de rehabilitación energética aprobado en junta: el comprador debe conocer cuota pendiente antes de aumentar pagos.",
      },
      {
        title: "Comprador de Madrid con dudas en nota registral foral",
        body: "El gestor explica cargas y titularidad sin asumir que dominas el régimen vasco.",
      },
      {
        title: "ITE con deficiencias en Casco Viejo",
        body: "Subsanas obligatorias compartidas: impacto económico antes de escritura.",
      },
      {
        title: "Plaza de parking en operación de 400.000 € sin inscripción clara",
        body: "Cruce registro-arras para evitar frenazo del banco días antes de firma.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuánto cuesta el pack comprador en Bilbao?",
        answer: `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. — mismo precio en capital y Gran Bilbao (Getxo, Portugalete, Barakaldo).`,
      },
      {
        question: "¿Revisáis particularidades del régimen foral en la compra?",
        answer:
          "Analizamos titularidad y cargas en nota registral con criterio comprador. Si hay indicios que afecten la transmisión, lo reflejamos en informe y llamada de veredicto.",
      },
      {
        question: "¿Livendia busca pisos en Bilbao?",
        answer:
          "No. Actuamos cuando ya tienes vendedor particular y necesitas blindaje contractual y documental.",
      },
    ],
    barrios: ["Abando", "Indautxu", "Deusto", "Casco Viejo", "Basurto", "Getxo", "Portugalete", "Barakaldo"],
    barriosIntro: "Compradores particulares en Bilbao y Gran Bilbao con gestor Livendia online.",
    platformParagraph:
      "Centraliza PDFs del vendedor y seguimiento de comunidad si compras desde otra provincia sin poder desplazarte cada semana.",
    localBanners: [
      {
        title: "Bizkaia: precios altos, arras a medida del vendedor",
        body: "495 € por revisión integral vs miles en comisión de agencia compradora sobre 350.000 €.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compré en Deusto entre particulares. Detectaron derrama RENOVE en actas que el vendedor no había comentado.",
        author: "Ane L.",
        role: "Compradora · Bilbao",
      },
    ],
  },
  zaragoza: {
    precioMedioVenta: 220_000,
    heroSubtitle:
      "Compras en Zaragoza entre particulares. Pack 495 € IVA incl.: arras, revisión de PAUs, herencias, ITE en Casco Histórico y coordinación hasta escritura — tarifa plana sin comisión.",
    marketIntro:
      "Zaragoza combina operaciones rápidas entre conocidos, herencias familiares y compradores que se trasladan por la DGA. Precio medio ~220.000 €.",
    localProblemIntro:
      "En Valdespartera o Parque Goya las cargas de urbanización pueden no estar canceladas cuando firmas arras. En herencias, la titularidad registral incompleta bloquea la hipoteca si no se audita a tiempo.",
    stepLocalNotes: [
      "Repaso de operación: PAU, centro histórico o herencia multi-titular.",
      `Pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. contratado desde esta landing.`,
      "Arras con plazos realistas de financiación bancaria en Aragón.",
      "Revisión urbanística en expansiones recientes + actas y nota registral.",
      "Veredicto y calendario hasta notaría zaragozana o municipio acordado.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Cargas de urbanización en Rosales del Canal",
        body: "Verificación registral y urbanística antes de completar el precio pactado.",
      },
      {
        title: "Venta entre herederos con aceptación pendiente",
        body: "Coherencia titularidad-arras para no llegar a escritura sin poder firmar.",
      },
      {
        title: "ITE y derramas en Casco Histórico",
        body: "Edificios antiguos con acuerdos de rehabilitación costosos no reflejados en contrato.",
      },
      {
        title: "Arras firmadas con 20 días de hipoteca",
        body: "Reequilibrio con condición suspensiva a favor del comprador.",
      },
    ],
    faqLocal: [
      {
        question: "¿Revisáis compras en PAUs como Valdespartera?",
        answer:
          "Sí. Cruzamos información disponible de urbanización y registro con lo pactado en arras.",
      },
      {
        question: "¿Precio del pack en Zaragoza?",
        answer: `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. tarifa plana en capital y área metropolitana.`,
      },
    ],
    barrios: ["Casco Histórico", "Valdespartera", "Parque Goya", "Rosales del Canal", "Actur", "Delicias"],
    barriosIntro: "Compra entre particulares en Zaragoza capital y expansión urbana reciente.",
    platformParagraph:
      "Útil si te trasladas desde Madrid u otra provincia: gestor centraliza solicitudes al administrador de fincas.",
    localBanners: [
      {
        title: "Zaragoza: herencias y PAUs exigen due diligence",
        body: "Pack 495 € arras + revisión con el mismo gestor hasta escritura.",
      },
    ],
  },
  alicante: {
    precioMedioVenta: 280_000,
    heroSubtitle:
      "Compras en Alicante o Costa Blanca entre particulares. Pack 495 € IVA incl.: arras, deudas de comunidad en urbanizaciones, licencias de uso, registro y veredicto — ideal si compras como segunda residencia o desde el extranjero.",
    marketIntro:
      "Alicante, Benidorm, Torrevieja y Altea mezclan compradores nacionales y europeos. Precio medio capital ~280.000 €; muchas operaciones con vendedor no residente.",
    localProblemIntro:
      "En urbanizaciones costeras el vendedor puede deber meses de comunidad. Licencias turísticas o limitaciones de uso no siempre aparecen en las arras que te pasan por WhatsApp.",
    stepLocalNotes: [
      "Llamada: municipio (capital, costa), NIE/hipoteca y documentación del vendedor.",
      `Un solo pago ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
      "Arras adaptadas a comprador nacional o residente en el extranjero.",
      "Certificado de deuda comunitaria y revisión de actas en urbanizaciones con piscina y jardines.",
      "Informe semáforo antes de escritura en notaría alicantina.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Deudas de comunidad del vendedor británico en Torrevieja",
        body: "Certificado de deuda y actas antes de asumir el resto del precio.",
      },
      {
        title: "VFT o limitación de uso turístico",
        body: "Coherencia entre tu plan (vivienda habitual) y situación urbanística del piso.",
      },
      {
        title: "Garaje o trastero en segunda residencia mal inscritos",
        body: "Revisión registral para alinear con lo ofertado en Idealista.",
      },
      {
        title: "Arras en inglés/castellano sin condición de hipoteca clara",
        body: "Enmiendas con criterio comprador antes de transferir señal.",
      },
    ],
    faqLocal: [
      {
        question: "¿Atendéis compras en Benidorm, Torrevieja o Altea?",
        answer:
          "Sí. Misma tarifa online para Alicante capital y municipios de la Costa Blanca.",
      },
      {
        question: "¿Qué cuesta el pack comprador en Alicante?",
        answer: `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. sin comisión sobre el precio del inmueble.`,
      },
    ],
    barrios: ["Centro", "Playa de San Juan", "San Blas", "Torrevieja", "Benidorm", "Altea", "Elche"],
    barriosIntro: "Compradores particulares en Alicante y Costa Blanca con gestor Livendia.",
    platformParagraph:
      "Panel en castellano con resumen en llamada: cómodo si no resides en España durante todo el proceso.",
    localBanners: [
      {
        title: "Costa Blanca: urbanizaciones con comunidades exigentes",
        body: "Due diligence antes de escritura — pack 495 € tarifa plana.",
      },
    ],
  },
  granada: {
    precioMedioVenta: 170_000,
    heroSubtitle:
      "Compras en Granada entre particulares. Pack 495 € IVA incl.: arras, revisión de patrimonio en Albaicín, servidumbres en la Vega, inquilino LAU si aplica y coordinación hasta escritura.",
    marketIntro:
      "Granada mezcla compradores jóvenes (UGR), inversión en alquiler universitario y familias en el alfoz. Precio medio ~170.000 € — el riesgo suele ser documental, no de precio.",
    localProblemIntro:
      "En Albaicín o Centro Histórico la protección patrimonial y el registro complejo sorprenden al comprador que firma arras copiadas. Pisos con inquilino pueden no figurar en el contrato del vendedor.",
    stepLocalNotes: [
      "Contacto: barrio (Zaidín, Ronda, Albaicín), financiación y borrador recibido.",
      `Pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
      "Arras que mencionen ocupación libre o LAU vigente si procede.",
      "Revisión registral, servidumbres, actas y ITE en edificios antiguos.",
      "Veredicto con semáforo antes de notaría.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Piso con inquilino universitario no declarado en arras",
        body: "Cruce contrato de arrendamiento y arras antes de completar compra.",
      },
      {
        title: "Protección patrimonial en Albaicín",
        body: "Limitaciones urbanísticas y registro que afectan reformas futuras.",
      },
      {
        title: "Servidumbre de regantes en la Vega",
        body: "Cargas que no aparecen en el anuncio pero sí en nota simple.",
      },
      {
        title: "Derrama de accesibilidad en edificio de Zaidín",
        body: "Actas recientes con obra aprobada: impacto en coste total.",
      },
    ],
    faqLocal: [
      {
        question: "¿Revisáis si hay inquilino con contrato vigente?",
        answer:
          "Sí. Cruzamos arras con documentación de arrendamiento que aportes o solicites al vendedor.",
      },
      {
        question: "¿Precio del pack en Granada?",
        answer: `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. para capital y área metropolitana.`,
      },
    ],
    barrios: ["Albaicín", "Centro", "Zaidín", "Ronda", "Chana", "Armilla", "Maracena"],
    barriosIntro: "Compra entre particulares en Granada capital y alfoz con gestor Livendia.",
    platformParagraph:
      "Ideal para primera compra universitaria o inversión en alquiler: el gestor te guía en documentación sin lenguaje de agencia.",
    localBanners: [
      {
        title: "Granada: patrimonio, LAU y registro complejo",
        body: "495 € por arras revisadas y due diligence integral.",
      },
    ],
  },
  murcia: {
    precioMedioVenta: 195_000,
    heroSubtitle:
      "Compras en Murcia entre particulares. Pack 495 € IVA incl.: arras, revisión de urbanizaciones, herencias familiares, cédula y comunidad — gestor hasta escritura sin comisión sobre el precio.",
    marketIntro:
      "Murcia capital y huerta metropolitana concentran compras entre vecinos, herederos y anuncios en portal. Precio medio ~195.000 €; el cuello de botella suele ser certificados, no la negociación.",
    localProblemIntro:
      "En urbanizaciones y herencias múltiples la titularidad registral y el certificado de comunidad retrasan la hipoteca. Arras genéricas no dejan margen para corregir antes de ingresar señal adicional.",
    stepLocalNotes: [
      "Llamada: capital, El Palmar, Molina de Segura u otra zona acordada.",
      `Contratas pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.`,
      "Arras equilibradas para operaciones entre familiares o particulares.",
      "Checklist: cédula, energético, nota simple, comunidad en urbanización.",
      "Veredicto pre-notaría en Murcia o municipio de firma.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Herencia con varios herederos vendedores",
        body: "Verificación de poderes y titularidad antes de aumentar pagos.",
      },
      {
        title: "Urbanización con deudas de jardines y piscina",
        body: "Certificado de deuda y actas en comunidades de chalets y bloques nuevos.",
      },
      {
        title: "Cédula o energético caducado",
        body: "Detectado en primera semana para que el vendedor regularice.",
      },
      {
        title: "Reserva firmada el fin de semana en El Palmar",
        body: "Revisión urgente de penalizaciones antes de la señal de arras.",
      },
    ],
    faqLocal: [
      {
        question: "¿Atendéis compras en Molina de Segura, Alcantarilla o Cartagena?",
        answer:
          "Sí. Gestoría online para Murcia capital y municipios del área; la notaría se acuerda entre las partes.",
      },
      {
        question: "¿Cuánto cuesta el pack comprador en Murcia?",
        answer: `${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. tarifa plana — sin 3 % de agencia compradora.`,
      },
    ],
    barrios: ["Centro", "El Carmen", "Vistabella", "El Palmar", "Churra", "Molina de Segura", "Alcantarilla"],
    barriosIntro: "Compradores particulares en Murcia y huerta metropolitana.",
    platformParagraph:
      "Sube documentación del vendedor al panel; el gestor marca incidencias antes del banco.",
    localBanners: [
      {
        title: "Murcia: herencias y urbanizaciones",
        body: "Pack 495 € con mismo gestor desde arras hasta escritura.",
      },
    ],
  },
  palma: {
    precioMedioVenta: 420_000,
    heroSubtitle:
      "Compras en Palma de Mallorca entre particulares. Pack 495 € IVA incl.: arras, cèdula d'habitabilitat, comunidad, ITE y registro con criterio comprador — gestor dedicado hasta escritura, sin comisión sobre el precio.",
    marketIntro:
      "Palma concentra compradores locales, inversores y extranjeros que buscan segunda residencia en Illes Balears. Precio medio de compraventa ~420.000 €; el cuello de botella está en certificados y plazos cuando el vendedor no reside en la isla.",
    localProblemIntro:
      "En Mallorca, vendedores británicos, alemanes o suecos no siempre tienen actualizados cèdula, certificado energético o comunidad. Arras redactadas en inglés o copiadas sin condición de hipoteca dejan al comprador sin margen si el banco tardan más de 15 días.",
    stepLocalNotes: [
      "Llamada inicial: municipio (Palma, Calvià, Andratx), NIE o hipoteca y documentación recibida del vendedor.",
      `Contratas pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.: pago único y gestor asignado.`,
      "Arras adaptadas a comprador residente o extranjero no residente.",
      "Revisión documental: cèdula d'habitabilitat, energético, comunidad, nota simple y registro.",
      "Informe semáforo y veredicto antes de escritura en notaría balear.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Cèdula d'habitabilitat caducada en piso de vendedor extranjero",
        body: "El vendedor no residente a menudo no renueva el documento; lo detectamos en primera semana para que lo regularice antes de notaría.",
      },
      {
        title: "Urbanización en Calvià con derrama de piscina",
        body: "Actas de junta con obras aprobadas que no figuran en el borrador de arras.",
      },
      {
        title: "Arras en inglés sin condición de financiación",
        body: "Cláusulas de penalización abusivas si el banco tarda más de las 15 días habituales en conceder la hipoteca.",
      },
      {
        title: "Propiedad con ocupante ilegal o inquilino vacacional",
        body: "Revisión de contrato de arrendamiento y situación registral antes de completar precio.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuánto cuesta el pack comprador en Palma de Mallorca?",
        answer: `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. en un único pago: arras, revisión documental completa y coordinación hasta escritura.`,
      },
      {
        question: "¿Atendéis compras en Calvià, Andratx o Sóller?",
        answer:
          "Sí. Gestoría online para Palma y toda Mallorca; la notaría se acuerda entre las partes en el municipio correspondiente.",
      },
      {
        question: "¿Qué es la cèdula d'habitabilitat y hace falta para vender?",
        answer:
          "Es el certificado de habitabilidad obligatorio en Illes Balears para transmitir una vivienda. Lo revisamos en el expediente y comprobamos vigencia antes de escritura.",
      },
    ],
    barrios: ["Centro", "Santa Catalina", "El Terreno", "Portixol", "Cala Major", "Genova", "Calvià", "Andratx", "Sóller"],
    barriosIntro: "Compradores particulares en Palma de Mallorca y municipios de la Serra de Tramuntana.",
    platformParagraph:
      "Si compras desde otra comunidad o desde el extranjero, el panel Livendia organiza todos los documentos del vendedor y tu gestor persigue certificados sin que vuelvas cada semana.",
    localBanners: [
      {
        title: "Palma: cèdula, comunidad y vendedores extranjeros",
        body: "Pack 495 € con revisión documental completa y gestor hasta escritura. Sin comisión de agencia compradora.",
      },
      {
        title: "Segunda residencia en Mallorca: no firmes arras sin revisión",
        body: "Urbanizaciones, derramas y arras redactadas en inglés — audita antes de ingresar señal.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compré un piso en Santa Catalina entre particulares. El vendedor inglés tenía la cèdula caducada y la comunidad debía 3 meses. Lo detectaron antes de la señal.",
        author: "Carlos P.",
        role: "Comprador · Palma de Mallorca",
      },
    ],
  },
  "las-palmas": {
    precioMedioVenta: 280_000,
    heroSubtitle:
      "Compras en Las Palmas de Gran Canaria entre particulares. Pack 495 € IVA incl.: arras, revisión de comunidad y urbanizaciones turísticas, licencia de vivienda vacacional, cédula y registro — gestor hasta escritura.",
    marketIntro:
      "Las Palmas de Gran Canaria combina demanda local, segunda residencia y turismo. Precio medio ~280.000 €; operaciones con no residentes y pisos en zonas turísticas (Playa del Inglés, Maspalomas, Telde) exigen revisión específica.",
    localProblemIntro:
      "En zonas turísticas como Maspalomas o Playa del Inglés, el comprador puede adquirir un piso con licencia de vivienda vacacional, comunidad con gastos altos y vendedor no residente que no tiene al día el certificado energético ni el certificado de deuda comunitaria.",
    stepLocalNotes: [
      "Llamada: municipio (Las Palmas, Telde, San Bartolomé), situación de NIE y documentación del vendedor.",
      `Pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.: tarifa única y gestor asignado.`,
      "Arras con condición suspensiva de financiación para comprador residente o no residente.",
      "Revisión documental: licencia VFT si aplica, cédula, energético, comunidad, nota simple y registro.",
      "Veredicto con semáforo antes de notaría en Gran Canaria.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Vivienda vacacional sin licencia actualizada",
        body: "En Maspalomas o Playa del Inglés, licencias VFT con requisitos que el vendedor no acredita. Revisión previa antes de firmar.",
      },
      {
        title: "Comunidad con derramas altas en urbanización costera",
        body: "Actas de junta con obras de fachada o piscina que el vendedor no menciona en la visita.",
      },
      {
        title: "Comprador extranjero sin NIE ni cuenta bancaria española",
        body: "Adaptamos arras y plazos para que puedas abrir cuenta o obtener NIE antes de la condición de hipoteca.",
      },
      {
        title: "Pisos con humedades o salitre no declarados",
        body: "Revisión documental + informe de estado del edificio antes de pagar la señal completa.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuánto cuesta el pack comprador en Las Palmas de Gran Canaria?",
        answer: `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.: arras, revisión documental integral y coordinación hasta escritura.`,
      },
      {
        question: "¿Trabajáis con compradores extranjeros sin NIE?",
        answer:
          "Sí. Adaptamos plazos en arras para tramitar NIE, cuenta bancaria y financiación sin penalización.",
      },
      {
        question: "¿Revisáis licencias de vivienda vacacional (VFT)?",
        answer:
          "Sí. Comprobamos la situación urbanística y las limitaciones de uso turístico antes de que firmes las arras.",
      },
    ],
    barrios: ["Vegueta", "Triana", "Las Canteras", "Alcaravaneras", "Telde", "Maspalomas", "Playa del Inglés"],
    barriosIntro: "Compradores particulares en Las Palmas de Gran Canaria y zonas turísticas de la isla.",
    platformParagraph:
      "El panel centraliza toda la documentación del vendedor — comunicaciones con la comunidad, certificados y borradores — para que puedas revisar y firmar online desde cualquier lugar.",
    localBanners: [
      {
        title: "Gran Canaria: VFT, comunidad y no residentes",
        body: "Pack 495 € con revisión legal completa. Sin comisión de agencia sobre el precio del piso.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compré una segunda residencia en Maspalomas con el vendedor no residente. El gestor levantó los certificados que faltaban y ajustamos los plazos.",
        author: "María T.",
        role: "Compradora · Gran Canaria",
      },
    ],
  },
  cordoba: {
    precioMedioVenta: 175_000,
    heroSubtitle:
      "Compras en Córdoba entre particulares. Pack 495 € IVA incl.: arras, revisión de patrimonio en Judería y Centro Histórico, servidumbres, cédula, ITE y comunidad — gestor hasta escritura, sin comisión sobre el precio.",
    marketIntro:
      "Córdoba mezcla primera vivienda, inversión en alquiler universitario y rehabilitación en casco histórico. Precio medio ~175.000 €; las operaciones más complejas tienen que ver con protección patrimonial y edificios antiguos.",
    localProblemIntro:
      "En la Judería y el Centro Histórico, la protección patrimonial limita reformas y puede complicar escrituras y seguros. Edificios de más de 50 años pueden carecer de ITE o tener derramas de rehabilitación que no aparecen en el anuncio.",
    stepLocalNotes: [
      "Llamada inicial: barrio (Judería, Centro, Ciudad Jardín), financiación y borrador recibido.",
      `Contratas pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.: pago único y gestor asignado.`,
      "Arras equilibradas con plazos realistas de hipoteca a 30 años.",
      "Due diligence: cédula, energético, ITE, actas, nota simple y servidumbres.",
      "Veredicto con semáforo antes de escritura en notaría cordobesa.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Patrimonio protegido en la Judería: limitaciones de reforma",
        body: "El comprador descubre que no puede modificar fachada o distribución sin autorización. Revisión previa antes de pagar arras.",
      },
      {
        title: "Edificio antiguo sin ITE o con ITE desfavorable",
        body: "En el Centro Histórico, la ITE desfavorable puede bloquear la venta o implicar obras obligatorias.",
      },
      {
        title: "Derrama de rehabilitación en acta no reflejada",
        body: "Actas de junta con obras financiadas por los propietarios que no figuran en el borrador de arras.",
      },
      {
        title: "Pisos con inquilino de temporada o universitario",
        body: "Cruce del contrato de arrendamiento vigente con las arras y la condición de venta libre de inquilinos.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuánto cuesta el pack comprador en Córdoba?",
        answer: `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. en un pago único: arras, revisión documental completa y coordinación hasta escritura.`,
      },
      {
        question: "¿Revisáis limitaciones por patrimonio protegido en la Judería?",
        answer:
          "Sí. Comprobamos el grado de protección del inmueble y las limitaciones urbanísticas que puedan afectar al uso o futuras reformas.",
      },
      {
        question: "¿Livendia busca pisos en Córdoba por mí?",
        answer:
          "No. Actuamos como gestoría del comprador cuando ya tienes un inmueble y un vendedor particular elegidos.",
      },
    ],
    barrios: ["Judería", "Centro", "Ciudad Jardín", "Poniente", "El Brillante", "Tablero", "Santa Rosa"],
    barriosIntro: "Compradores particulares en Córdoba capital y barrios históricos con gestor Livendia.",
    platformParagraph:
      "Si compras en Córdoba desde otra provincia o país, el panel Livendia te permite seguir el expediente completo online, con todas las actuaciones del vendedor documentadas.",
    localBanners: [
      {
        title: "Córdoba: patrimonio en Judería y edificios antiguos",
        body: "Pack 495 € con revisión documental integral y veredicto antes de notaría. Sin comisión de agencia compradora.",
      },
    ],
    testimonials: [
      {
        quote:
          "Encontré un piso precioso en la Judería. El gestor detectó que la reforma de fachada estaba pendiente y podía costar 12.000 €. Negociamos antes de la señal.",
        author: "Rosa V.",
        role: "Compradora · Córdoba",
      },
    ],
  },
  valladolid: {
    precioMedioVenta: 195_000,
    heroSubtitle:
      "Compras en Valladolid entre particulares. Pack 495 € IVA incl.: arras, revisión de comunidad, ITE, cédula, energético, nota simple y registro — gestor dedicado hasta escritura, sin comisión sobre el precio.",
    marketIntro:
      "Valladolid capital y área metropolitana concentran mercado estable de primera vivienda e inversión. Precio medio ~195.000 €; el ritmo de ventas entre particulares es alto y los plazos de hipoteca suelen ser el punto de tensión.",
    localProblemIntro:
      "En Valladolid muchos pisos son de los años 70–80 con comunidades que arrastran derramas de ascensor o cubierta. Si las arras las redacta el vendedor, el comprador asume plazos de hipoteca de 15 días que el banco no cumple.",
    stepLocalNotes: [
      "Llamada inicial: barrio (Parquesol, Delicias, Centro), financiación y documentación recibida.",
      `Contratas pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.: tarifa única y gestor asignado.`,
      "Arras con condición suspensiva de financiación adaptada al banco.",
      "Revisión documental: ITE en edificios antiguos, actas, cédula, energético y nota simple.",
      "Veredicto y calendario hasta notaría vallisoletana o municipio acordado.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Derrama de cubierta o ascensor en bloque de Delicias",
        body: "Comunidades de vecinos con obras aprobadas y cuotas extraordinarias que no figuran en las arras.",
      },
      {
        title: "Plazo de hipoteca de 15 días que el banco no cumple",
        body: "Negociamos condición suspensiva y ampliación a 30–45 días a favor del comprador.",
      },
      {
        title: "Garaje o trastero con precios y datos catastrales erróneos",
        body: "Verificación registral y catastral del anejo para evitar discrepancias en notaría.",
      },
      {
        title: "Pisos de particulares con deudas de IBI o tasas pendientes",
        body: "Revisión de recibos y deudas municipales que el vendedor debe liquidar antes de escriturar.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuánto cuesta el pack comprador en Valladolid?",
        answer: `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. en un único pago: arras, revisión documental completa y coordinación hasta escritura.`,
      },
      {
        question: "¿Trabajáis en Arroyo de la Encomienda o Laguna de Duero?",
        answer:
          "Sí. Misma tarifa online para Valladolid capital y municipios del área metropolitana.",
      },
      {
        question: "¿Revisáis hipotecas con plazo ajustado en Valladolid?",
        answer:
          "Sí. Adaptamos la condición de financiación en las arras para evitar penalizaciones por demoras del banco.",
      },
    ],
    barrios: ["Centro", "Parquesol", "Delicias", "Huerta del Rey", "Arroyo de la Encomienda", "Laguna de Duero"],
    barriosIntro: "Compradores particulares en Valladolid capital y área metropolitana.",
    platformParagraph:
      "El panel centraliza toda la documentación del vendedor — recibos, actas, certificados — y el gestor te avisa de cualquier incidencia antes de la siguiente firma.",
    localBanners: [
      {
        title: "Valladolid: derramas y plazos de hipoteca tensos",
        body: "Pack 495 € con revisión documental completa. Sin comisión sobre el precio del inmueble.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compré en Parquesol entre particulares. El gestor alargó el plazo de hipoteca en las arras y detectó una derrama de fachada no declarada.",
        author: "Javier S.",
        role: "Comprador · Valladolid",
      },
    ],
    purchaseCosts: {
      intro:
        "Al comprar una vivienda de segunda mano en Valladolid entre particulares, el comprador asume el Impuesto sobre Transmisiones Patrimoniales (ITP) de Castilla y León, la notaría y el registro. Presupuesto orientativo sobre el precio medio de la ciudad.",
      rows: [
        {
          concept: "ITP Castilla y León",
          detail:
            "9 % general; 10 % desde 150.000 € (tarifa vigente 2026). Se liquida en la Junta, no lo paga el vendedor.",
          amount: "≈ 17.550 €",
        },
        {
          concept: "Notaría (escritura pública)",
          detail: "Arancel regulado según precio de escritura y copias.",
          amount: "≈ 700–1.000 €",
        },
        {
          concept: "Registro de la Propiedad",
          detail: "Inscripción de la escritura en el registro de Valladolid o municipio del alfoz.",
          amount: "≈ 400–600 €",
        },
        {
          concept: "Gestoría / pack Livendia",
          detail: "Pack arras + revisión documental comprador 495 € IVA incl. (tarifa plana).",
          amount: "495 €",
        },
        {
          concept: "Total orientativo",
          detail: "Sobre el precio medio de compraventa de ~195.000 € en Valladolid, sin contar la hipoteca ni la tasación.",
          amount: "≈ 19.100–19.600 €",
        },
      ],
      note:
        "Importes orientativos a diciembre de 2026; confirma tarifas actuales con tu gestor. La tasación hipotecaria y la formalización del préstamo corren a cargo del comprador.",
    },
    barrioTable: {
      headers: ["Barrio / zona", "Perfil de compra", "Qué revisar en Valladolid"],
      rows: [
        ["Centro", "Primera vivienda y rehabilitación", "Edificios antiguos: ITE, protecciones y cédula de habitabilidad"],
        ["Parquesol", "Familias, bloques de los 80–90", "Derramas de fachada y ascensor en acta de comunidad"],
        ["Delicias", "Inversión en alquiler", "Contrato de arrendamiento vigente y comunidad con morosidad"],
        ["Huerta del Rey", "Vivienda residencial", "ITE y certificado energético actualizado"],
        ["Arroyo de la Encomienda", "Vivienda nueva y familia", "Cargas de urbanización y precio por m²"],
        ["Laguna de Duero", "Precio medio inferior", "Titularidad registral y servidumbres"],
      ],
    },
    localHowTo: {
      heading: "Cómo comprar un piso entre particulares en Valladolid sin agencia",
      intro:
        "Si ya has encontrado piso y vendedor en Valladolid —por Idealista, recomendación o entre conocidos— el recorrido hasta la escritura tiene cinco hitos. Livendia te acompaña en todos con un gestor dedicado y una tarifa plana de 495 € IVA incl.",
      points: [
        {
          title: "1. Reserva y negociación verbal",
          body: "Antes de pagar señal acuerda precio, plazo de financiación y qué anejos quedan incluidos (garaje, trastero). No firmes nada sin revisar el borrador del vendedor.",
        },
        {
          title: "2. Contrato de arras con garantías",
          body: "Redactamos arras penitenciales o confirmatorias a medida, con condición suspensiva de hipoteca si la necesitas y penalizaciones equilibradas.",
        },
        {
          title: "3. Revisión documental post-arras",
          body: "Comunidad (certificado de deuda y actas), nota simple registral, ITE en edificios antiguos, cédula y certificado energético. Informe en 48 h.",
        },
        {
          title: "4. Hipoteca y notaría",
          body: "Coordinamos hitos con tu banco y la notaría de Valladolid o municipio acordado; te avisamos de cualquier incidencia antes de firmar.",
        },
        {
          title: "5. Escritura e inscripción",
          body: "Llegas a notaría con el expediente completo y el veredicto del gestor: menos sorpresas de última hora y cero comisión sobre el precio del piso.",
        },
      ],
    },
    searchFaq: [
      {
        question: "¿Cuánto cuesta revisar un contrato de arras en Valladolid?",
        answer:
          "En Livendia el pack arras + revisión documental comprador cuesta 495 € IVA incl. en un único pago: revisión o redacción de arras, revisión documental completa (comunidad, registro, ITE, cédula, energético) y coordinación hasta escritura. No hay comisión sobre el precio del piso.",
      },
      {
        question: "¿Es obligatorio pasar por una agencia compradora?",
        answer:
          "No. Comprar entre particulares en Valladolid es legal y habitual: el contrato de arras y la escritura ante notario no requieren agencia. Lo que sí conviene es revisar las arras y la documentación del vendedor antes de ingresar la señal.",
      },
      {
        question: "¿Qué pasa si el vendedor no tiene cédula de habitabilidad o ITE al día?",
        answer:
          "En Castilla y León la cédula de habitabilidad y la ITE pueden requerirse según municipio y antigüedad del edificio. El gestor detecta si falta documentación en la primera semana para que el vendedor la regularice antes de notaría.",
      },
      {
        question: "¿Cuánto se paga de ITP en Valladolid?",
        answer:
          "El ITP de Castilla y León es del 9 % con carácter general y del 10 % para transmisiones desde 150.000 € (tarifa 2026). Lo liquida la parte compradora. Livendia te orienta sobre plazos y documentación; la liquidación no va incluida en el pack salvo encargo.",
      },
      {
        question: "¿Qué plazos hay para firmar arras y escritura en Valladolid?",
        answer:
          "Lo habitual en Valladolid es firmar arras con 3–4 meses de plazo hasta escritura y 30–45 días para la hipoteca. Redactamos las arras para que el plazo de financiación sea realista y no pierdas la señal si el banco se retrasa.",
      },
      {
        question: "¿Livendia busca pisos o negocia el precio por mí?",
        answer:
          "No actuamos como agencia ni portal. Cuando ya tienes piso y vendedor particular en Valladolid, blindamos el contrato de arras y toda la documentación con criterio comprador hasta la escritura pública.",
      },
    ],
    nearbyCities: ["madrid", "bilbao", "zaragoza", "sevilla", "malaga"],
  },
  vigo: {
    precioMedioVenta: 220_000,
    heroSubtitle:
      "Compras en Vigo entre particulares. Pack 495 € IVA incl.: arras, revisión de edificios con galerías, humedades, ITE, comunidad, cédula y registro — gestor hasta escritura, sin comisión sobre el precio.",
    marketIntro:
      "Vigo combina demanda local, traslados laborales y operaciones en Rías Baixas. Precio medio ~220.000 €; los edificios históricos con galerías y las viviendas cerca del mar presentan patologías estructurales específicas que conviene auditar.",
    localProblemIntro:
      "En Vigo el comprador descubre tarde que un piso con galería tiene reparaciones pendientes de fachada o carpintería, o que la comunidad tiene derramas para remodelar portales y ascensores aprobadas pero no cobradas. Arras genéricas del vendedor responden a plantillas no adaptadas a la realidad gallega.",
    stepLocalNotes: [
      "Llamada inicial: barrio (Bouzas, Teis, Coia, Centro), financiación y borrador de arras recibido.",
      `Contratas pack ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl.: tarifa única y gestor asignado.`,
      "Arras equilibradas con condición suspensiva de financiación y plazo realista de hipoteca.",
      "Due diligence: ITE, actas, certificado energético, cédula, nota simple y registro.",
      "Veredicto con semáforo y calendario hasta notaría en Vigo o municipio acordado.",
    ],
    empathyCards: COMPRADOR_EMPATHY_SHARED,
    empathySectionHeading: COMPRADOR_EMPATHY_HEADING,
    casuistica: [
      {
        title: "Reparación de galería o fachada pendiente",
        body: "Revisión de estado del edificio y actas de junta antes de asumir la propiedad.",
      },
      {
        title: "Humedades por capilaridad no declaradas en pisos bajos",
        body: "Informe de estado y verificación de posible repercusión en el precio pactado.",
      },
      {
        title: "Comunidad con derramas de ascensor o cubierta",
        body: "Actas de junta con obras aprobadas que el vendedor no menciona en la visita.",
      },
      {
        title: "Pisos con inquilino de larga duración y contrato LAU",
        body: "Cruce del contrato de arrendamiento y la situación de ocupación con las arras.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuánto cuesta el pack comprador en Vigo?",
        answer: `Tarifa plana ${LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL} IVA incl. en un pago: arras redactadas o revisadas, revisión documental integral y coordinación hasta escritura.`,
      },
      {
        question: "¿Atendéis compras en Nigrán, Baiona o Redondela?",
        answer:
          "Sí. Misma tarifa online para Vigo capital y municipios del área metropolitana y Rías Baixas.",
      },
      {
        question: "¿Revisáis problemas estructurales en edificios con galería?",
        answer:
          "Sí. Analizamos el estado del edificio sobre la documentación disponible y te alertamos de patologías antes de ingresar señal.",
      },
    ],
    barrios: ["Centro", "Bouzas", "Teis", "Coia", "Nigrán", "Baiona", "Redondela"],
    barriosIntro: "Compradores particulares en Vigo y municipios del área de Vigo y Rías Baixas.",
    platformParagraph:
      "El panel Livendia organiza todo el expediente del vendedor — actas, certificados, recibos — y tu gestor persigue la documentación que falte sin que tengas que estar cada semana en la zona.",
    localBanners: [
      {
        title: "Vigo: galerías, humedades y comunidad en edificios antiguos",
        body: "Pack 495 € con revisión documental completa y veredicto antes de notaría. Sin comisión de agencia compradora.",
      },
    ],
    testimonials: [
      {
        quote:
          "Compré en Bouzas entre particulares. Descubrimos que la comunidad tenía una derrama de galería aprobada y no cobrada que el vendedor no mencionó. Lo resolvimos antes de la señal.",
        author: "Carmen D.",
        role: "Compradora · Vigo",
      },
    ],
  },
};

export function getPackArrasRevisionCompradorLocalSeo(slug: string): PackCommercialLocalSeoContent | undefined {
  return PACK_ARRAS_REVISION_COMPRADOR_LOCAL_SEO[slug];
}