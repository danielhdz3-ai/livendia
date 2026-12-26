import { CONTRATO_ARRAS_LOCAL_PRICE_LABEL } from "@/lib/catalog.public";
import type { ArrasLocalSeoContent } from "@/lib/contrato-arras-local-seo-content";

const CC_ARRAS_LEGAL_SPANISH =
  "El art. 1454 CC regula las arras penitenciales: permite rescindir el contrato si el comprador pierde la señal entregada, o el vendedor la devuelve duplicada — pero solo si las partes pactaron expresamente ese derecho de desistimiento. Si el contrato no lo dice con claridad, la jurisprudencia del Tribunal Supremo presume que son arras confirmatorias: un simple anticipo del precio dentro de una compraventa ya perfeccionada (arts. 1445, 1450 y 1091 CC), donde el incumplimiento se resuelve por las reglas generales (art. 1124 CC: resolución del contrato; art. 1101 CC: indemnización de daños y perjuicios).";

const CC_ARRAS_LEGAL_EFFECTS =
  "Art. 1454 CC — arras penitenciales: el gestor Livendia explica en lenguaje claro qué ocurre con la señal si comprador o vendedor desiste antes de escritura pública.";

const CC_FINANCING_CLAUSE =
  "A diferencia de Catalunya (art. 621-49 CCCat expreso), en el resto de España se redacta por la vía general de la autonomía de la voluntad (art. 1255 CC) como condición resolutoria si el banco deniega la hipoteca en los términos pactados.";

type HubContent = Omit<ArrasLocalSeoContent, "financingEducation">;

export const ARRAS_LOCAL_SEO_CONTENT_ESPANA_HUBS: Record<string, HubContent> = {
  bilbao: {
    legalRegion: "espana",
    directAnswer: {
      question: "¿Quién redacta un contrato de arras entre particulares en Bilbao?",
      answer: `Livendia asigna un gestor inmobiliario que redacta o revisa tus arras con Código Civil español (art. 1454), cláusula de financiación y calendario hasta notaría por ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. — trámite online en Casco Viejo, Abando o Gran Bilbao.`,
    },
    heroSubtitle: `Contrato de arras Bilbao entre particulares por ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. Gestor asignado, art. 1454 CC y cláusula de hipoteca. Casco Viejo, Indautxu, Abando, Deusto o Getxo — sin comisión de agencia.`,
    gestorPitch:
      "No firmes arras copiadas de una inmobiliaria vizcaína. Livendia tramita el contrato entre particulares: penitenciales o confirmatorias, ITP de Bizkaia en mente y plazos realistas hasta escritura.",
    fairArrasHeading: "Arras justas en Bilbao entre particulares",
    fairArrasIntro:
      "En Bilbao y Gran Bilbao las operaciones van rápido cuando el precio encaja. El riesgo está en plantillas forales mal entendidas, penalidades del 1454 CC y señal sin cláusula de financiación.",
    legalSpanish: CC_ARRAS_LEGAL_SPANISH,
    legalCatalan: CC_ARRAS_LEGAL_EFFECTS,
    legalCatalanFinancing: CC_FINANCING_CLAUSE,
    cccatArrasArticles: "1454 y 1451",
    cccatFinancingArticle: "cláusula hipoteca",
    localMarketIntro:
      "Casco Viejo, Indautxu, Abando y Deusto concentran compraventas entre particulares; en área metropolitana (Getxo, Barakaldo, Portugalete) reaparecen las mismas plantillas peninsulares sin adaptar al inmueble concreto.",
    zonesHeading: "Contrato de arras en Bilbao y Gran Bilbao",
    zonesParagraph: "Gestor asignado para particulares en:",
    zoneGroups: [
      { district: "Bilbao capital", areas: "Casco Viejo, Indautxu, Abando, Deusto, Begoña, San Ignacio, Rekalde" },
      { district: "Gran Bilbao", areas: "Getxo, Barakaldo, Portugalete, Santurtzi, Sestao" },
    ],
    arrasTypesIntro:
      "Penitenciales (art. 1454 CC) o confirmatorias: el gestor calibra la señal, plazos y documentación antes de transferir arras.",
    moneyLossRisks: [
      {
        title: "Señal sin cláusula de hipoteca",
        body: "Denegación bancaria con pérdida íntegra de arras — frecuente si el borrador no incluye condición resolutoria (art. 1255 CC).",
      },
      {
        title: "ITP Bizkaia mal previsto",
        body: "Tipo general 4 % (6 % si el comprador supera umbrales de viviendas); bonificaciones 2,5 % según vivienda habitual — conviene alinear calendario fiscal con escritura.",
      },
      {
        title: "Objeto y anejos en registro",
        body: "Trastero o plaza de garaje no descritos igual que en nota simple — disputa habitual entre particulares.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuál es el ITP en Bizkaia al comprar?",
        answer:
          "Tipo general 4 % (6 % si el comprador ya tiene más de cinco viviendas con más del 50 % de titularidad). Bonificación 2,5 % para vivienda habitual hasta 120 m² o familia numerosa (Norma Foral 1/2011, Diputación Foral de Bizkaia). Confirma tu caso con gestor antes de escriturar.",
      },
      {
        question: "¿Atendéis Getxo y Barakaldo?",
        answer: `Sí. Misma tarifa ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. y trámite online para capital y Gran Bilbao.`,
      },
      {
        question: "¿Comprador o vendedor pueden contratar?",
        answer: "Ambos. El gestor redacta o equilibra el borrador de la otra parte antes de la señal.",
      },
      {
        question: "¿El contenido legal de esta página sustituye al asesoramiento personal?",
        answer:
          "No. Es información general sobre el Código Civil español; el gestor Livendia adapta el contrato a tu caso concreto.",
      },
    ],
  },

  granada: {
    legalRegion: "espana",
    directAnswer: {
      question: "¿Cómo tramitar arras entre particulares en Granada con seguridad?",
      answer: `Un gestor Livendia redacta el contrato con art. 1454 CC, cláusula de financiación y checklist hasta notaría por ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. — Albaicín, Centro, Zaidín o área metropolitana, 100 % online.`,
    },
    heroSubtitle: `Contrato de arras Granada entre particulares por ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. Gestor asignado, Código Civil y cláusula de hipoteca. Albaicín, Realejo, Zaidín, Chana o Armilla.`,
    gestorPitch:
      "Mercado universitario y compradores jóvenes: muchas arras se firman con prisa. Livendia deja claro tipo de arras, ITP andaluz y plazos de comunidad antes de ingresar la señal.",
    fairArrasHeading: "Arras entre particulares en Granada",
    fairArrasIntro:
      "Albaicín, Realejo y el Centro mezclan patrimonio, LAU en pisos alquilados y operaciones familiares. Las plantillas genéricas ignoran cargas y plazos de documentación.",
    legalSpanish: CC_ARRAS_LEGAL_SPANISH,
    legalCatalan: CC_ARRAS_LEGAL_EFFECTS,
    legalCatalanFinancing: CC_FINANCING_CLAUSE,
    cccatArrasArticles: "1454 y 1451",
    cccatFinancingArticle: "cláusula hipoteca",
    localMarketIntro:
      "Granada capital y alfoz (Armilla, Maracena, Las Gabias) con precios medios contenidos pero riesgo documental alto: servidumbres, inquilino en el piso o herencias no cerradas en arras.",
    zonesHeading: "Arras por zonas de Granada",
    zonesParagraph: "Tramitamos contratos para particulares en:",
    zoneGroups: [
      { district: "Granada capital", areas: "Albaicín, Realejo, Centro, Zaidín, Ronda, Genil, Chana" },
      { district: "Área metropolitana", areas: "Armilla, Maracena, Las Gabias, Ogíjares" },
    ],
    arrasTypesIntro:
      "El gestor explica penitenciales vs confirmatorias y adapta plazos si hay inquilino, hipoteca o compra encadenada.",
    moneyLossRisks: [
      {
        title: "Piso con inquilino sin reflejar LAU en arras",
        body: "Venta con arrendamiento vigente mal descrito — bloqueo antes de escritura.",
      },
      {
        title: "ITP Andalucía sobre valor de referencia",
        body: "7 % general sobre el mayor entre precio y referencia catastral; bonificaciones 6 % o 3,5 % según edad y límites (Ley 5/2021) — calendario mal planificado tensiona la operación.",
      },
      {
        title: "Patrimonio histórico y cargas",
        body: "Albaicín y Realejo: comprobar nota simple y restricciones antes de señal elevada.",
      },
    ],
    faqLocal: [
      {
        question: "¿Qué ITP paga el comprador en Andalucía?",
        answer:
          "Tipo general 7 % sobre el mayor valor entre precio y referencia catastral. Bonificación 6 % vivienda habitual hasta 150.000 €, o 3,5 % si el comprador tiene ≤35 años (mismos límites) o supuestos de discapacidad, violencia de género o terrorismo, y municipios despoblados (Ley 5/2021, Junta de Andalucía).",
      },
      {
        question: "¿Gestionáis arras si hay inquilino?",
        answer:
          "Sí. El contrato debe reflejar el arrendamiento vigente y el calendario de entrega; el gestor lo incorpora o indica qué verificar antes de firmar.",
      },
      {
        question: "¿El contenido legal de esta página sustituye al asesoramiento personal?",
        answer:
          "No. Es información general del Código Civil español; el gestor Livendia personaliza el contrato a tu operación en Granada.",
      },
    ],
  },

  alicante: {
    legalRegion: "espana",
    directAnswer: {
      question: "¿Dónde revisar o redactar arras en Alicante entre particulares?",
      answer: `Livendia asigna gestor online: contrato art. 1454 CC, financiación y zonas Casco Antiguo, Playa de San Juan o San Vicente del Raspeig por ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl., sin comisión sobre el precio del piso.`,
    },
    heroSubtitle: `Contrato de arras Alicante entre particulares por ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. Gestor asignado, CC y cláusula de hipoteca. El Barrio, Ensanche, Playa de San Juan, Benalúa o Campello.`,
    gestorPitch:
      "Costa y capital: compradores nacionales y europeos firman arras rápido. Livendia equilibra penalidades, ITP valenciano y plazos de comunidad en urbanizaciones.",
    fairArrasHeading: "Arras en Alicante — gestoría, no agencia",
    fairArrasIntro:
      "Casco Antiguo, Ensanche-Diputación y Playa de San Juan concentran operaciones entre particulares. Plantillas valencianas desactualizadas generan conflictos sobre derramas y segunda residencia.",
    legalSpanish: CC_ARRAS_LEGAL_SPANISH,
    legalCatalan: CC_ARRAS_LEGAL_EFFECTS,
    legalCatalanFinancing: CC_FINANCING_CLAUSE,
    cccatArrasArticles: "1454 y 1451",
    cccatFinancingArticle: "cláusula hipoteca",
    localMarketIntro:
      "Alicante capital y área (San Vicente, El Campello, Sant Joan d'Alacant) mezclan vivienda habitual y segunda residencia; el ITP autonómico tiene tramos por edad y familia que conviene anticipar.",
    zonesHeading: "Contrato de arras en Alicante y área",
    zonesParagraph: "Gestor para particulares en:",
    zoneGroups: [
      { district: "Alicante capital", areas: "Casco Antiguo (El Barrio), Ensanche-Diputación, Playa de San Juan, Benalúa, Carolinas" },
      { district: "Área metropolitana", areas: "San Vicente del Raspeig, El Campello, Sant Joan d'Alacant" },
    ],
    arrasTypesIntro:
      "Penitenciales o confirmatorias con calendario realista para financiación, comunidad y escritura en notaría alicantina.",
    moneyLossRisks: [
      {
        title: "ITP C. Valenciana — tramos y bonificaciones",
        body: "9 % general (11 % sobre la parte que exceda 1.000.000 €); bonificaciones para jóvenes, familia numerosa o discapacidad según Ley 13/1997 — error habitual en arras sin calendario fiscal.",
      },
      {
        title: "Urbanización sin deuda de comunidad clara",
        body: "Certificado pendiente o derrama no reflejada — el gestor exige hitos documentales antes de más señal.",
      },
      {
        title: "Comprador no residente",
        body: "Plazos de financiación y documentación bancaria internacional mal pactados en arras.",
      },
    ],
    faqLocal: [
      {
        question: "¿Cuál es el ITP en la Comunitat Valenciana?",
        answer:
          "Tipo general 9 % (11 % solo sobre la parte del precio que exceda 1.000.000 €). Bonificaciones 6 % u 8 % (si precio >180.000 €) para compradores ≤35 años con renta limitada; 3 % u 4 % para familia numerosa/monoparental o discapacidad ≥65 % física / 33 % psíquica (Ley 13/1997, Generalitat Valenciana).",
      },
      {
        question: "¿Atendéis El Campello y San Vicente?",
        answer: `Sí. Misma tarifa online ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. para capital y municipios del área.`,
      },
      {
        question: "¿El contenido legal de esta página sustituye al asesoramiento personal?",
        answer:
          "No. Es información general sobre el Código Civil; el gestor Livendia adapta el contrato a tu compraventa en Alicante.",
      },
    ],
  },

  murcia: {
    legalRegion: "espana",
    directAnswer: {
      question: "¿Cómo preparar las arras de una compraventa en Murcia entre particulares?",
      answer: `Livendia redacta o revisa el contrato (art. 1454 CC), incluye cláusula de financiación y checklist documental por ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. — Centro, La Flota, Alcantarilla o Molina de Segura, trámite online.`,
    },
    heroSubtitle: `Contrato de arras Murcia entre particulares por ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl. Gestor asignado, Código Civil y cláusula de hipoteca. Centro, Vista Alegre, La Flota, Alcantarilla.`,
    gestorPitch:
      "En Murcia abundan ventas entre vecinos y herederos. Livendia ordena arras, ITP regional y documentación de urbanización antes de comprometer la señal.",
    fairArrasHeading: "Arras en Murcia entre particulares",
    fairArrasIntro:
      "Centro, El Carmen y huerta metropolitana: el cuello de botella suele ser certificados y herencias, no el precio. Arras mal redactadas encadenan retrasos hasta notaría.",
    legalSpanish: CC_ARRAS_LEGAL_SPANISH,
    legalCatalan: CC_ARRAS_LEGAL_EFFECTS,
    legalCatalanFinancing: CC_FINANCING_CLAUSE,
    cccatArrasArticles: "1454 y 1451",
    cccatFinancingArticle: "cláusula hipoteca",
    localMarketIntro:
      "Murcia capital y área (Alcantarilla, Molina de Segura, Beniel) con operaciones familiares y urbanizaciones recientes; ITP regional actualizado por Ley 3/2025 (7,75 % general).",
    zonesHeading: "Contrato de arras en Murcia y área",
    zonesParagraph: "Gestor asignado en:",
    zoneGroups: [
      { district: "Murcia capital", areas: "Centro, El Carmen, Vista Alegre, Infante Juan Manuel, La Flota" },
      { district: "Huerta metropolitana", areas: "Alcantarilla, Molina de Segura, Beniel" },
    ],
    arrasTypesIntro:
      "Penitenciales o confirmatorias con plazos verificables para comunidad, cédula y cancelación de cargas.",
    moneyLossRisks: [
      {
        title: "Herencia no reflejada en arras",
        body: "Varios vendedores o adjudicación pendiente — riesgo de anular la operación tras la señal.",
      },
      {
        title: "ITP Región de Murcia",
        body: "7,75 % general (Ley 3/2025); 3 % vivienda habitual con requisitos de edad/renta, familia numerosa o discapacidad — planificar antes de escritura.",
      },
      {
        title: "Urbanización y derramas",
        body: "Actas y certificados no pedidos a tiempo — el gestor fija hitos en el contrato.",
      },
    ],
    faqLocal: [
      {
        question: "¿Qué ITP y AJD aplican en Murcia?",
        answer:
          "ITP 7,75 % general (bajado del 8 % por Ley 3/2025, jul-2025). Bonificación 3 % vivienda habitual si comprador ≤40 años cumple requisito de renta, familia numerosa o discapacidad ≥65 %. AJD 1,5 % general / 0,1 % reducido (Decreto Legislativo 1/2010, CARM).",
      },
      {
        question: "¿Tramitáis Murcia y Alcantarilla online?",
        answer: `Sí. ${CONTRATO_ARRAS_LOCAL_PRICE_LABEL} IVA incl., gestor por teléfono/WhatsApp y panel Livendia.`,
      },
      {
        question: "¿El contenido legal de esta página sustituye al asesoramiento personal?",
        answer:
          "No. Es información general sobre el Código Civil español; el gestor adapta cláusulas a tu expediente en Murcia.",
      },
    ],
  },
};