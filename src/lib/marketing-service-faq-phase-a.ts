import type { FaqItem } from "@/lib/faq-types";
import type { ServiceDirectAnswer } from "@/lib/faq-merge";
import { CONTRATO_ALQUILER_OPCION_COMPRA_FAQ } from "@/lib/contrato-alquiler-opcion-compra-content";
import { REDACTAR_CONTRATO_ALQUILER_FAQ } from "@/lib/redactar-contrato-alquiler-content";
import { ADMINISTRACION_ALQUILER_TEMPORADA_FAQ } from "@/lib/administracion-alquiler-temporada-shared";
import { SERVICIO_ALQUILER_INTEGRAL_FAQ } from "@/lib/servicio-alquiler-integral-shared";
import { ACOMPANAMIENTO_ALQUILER_FAQ } from "@/lib/acompanamiento-alquiler-shared";
import { ACOMPANAMIENTO_RESERVA_ARRAS_FAQ } from "@/lib/acompanamiento-reserva-arras-shared";
import { REVISION_CONTRATO_ALQUILER_FAQ } from "@/lib/revision-contrato-alquiler-shared";
import { REVISION_DOCUMENTAL_POST_ARRAS_PRICE_LABEL } from "@/lib/catalog.public";

export type MarketingServiceFaqBundle = {
  directAnswer?: ServiceDirectAnswer;
  items: readonly FaqItem[];
  title?: string;
  subtitle?: string;
};

export const MARKETING_SERVICE_FAQ: Record<string, MarketingServiceFaqBundle> = {
  "reserva-de-compra": {
    directAnswer: {
      question: "¿Qué es un documento de reserva y en qué se diferencia de las arras?",
      answer:
        "La reserva fija la intención de compra y suele bloquear el piso unos días, pero las consecuencias económicas son más limitadas que en un contrato de arras penitenciales. Livendia redacta el documento para que no mezcle figuras ni te comprometa más de lo pactado.",
    },
    items: [
      {
        question: "¿Una reserva es vinculante como las arras?",
        answer:
          "Depende de cómo esté redactada: muchas reservas comerciales no califican correctamente el régimen de la señal. El gestor deja claro precio, plazo y qué ocurre si alguien se echa atrás.",
      },
      {
        question: "¿Cuánto tarda en entregarse?",
        answer: "48-72 h laborables tras contratar y completar los datos de las partes y del inmueble.",
      },
    ],
  },
  "revision-documental-post-arras": {
    directAnswer: {
      question: "¿Qué debo comprobar entre la firma de arras y la escritura?",
      answer:
        "Comunidad y derramas, cargas en registro, coherencia del objeto, plazos hasta notaría y documentación pendiente del vendedor. Livendia entrega un informe ejecutivo con hallazgos antes de que ingreses el resto del precio.",
    },
    items: [
      {
        question: "¿Qué incluye el informe ejecutivo?",
        answer: `Revisión de arras, actas (2 años), derramas, ITE si aplica, nota registral, urbanismo y llamada de veredicto — ${REVISION_DOCUMENTAL_POST_ARRAS_PRICE_LABEL} IVA incl.`,
      },
      {
        question: "¿Qué pasa si encuentro un problema antes de escriturar?",
        answer:
          "El informe prioriza riesgos: lo negociable con la otra parte, lo bloqueante y los plazos realistas. Tu gestor te orienta sobre cómo plantearlo sin romper la operación a ciegas.",
      },
    ],
  },
  "gestion-documental-vendedor": {
    directAnswer: {
      question: "¿Qué papeles tiene que preparar el vendedor antes de la escritura?",
      answer:
        "Certificado de deuda de comunidad, nota simple actualizada, cancelación de hipoteca si aplica, recibos de IBI y suministros al día y, si procede, cédula de habitabilidad o documentación urbanística. Livendia coordina el checklist con plazos hasta notaría.",
    },
    items: [
      {
        question: "¿Quién pide el certificado de la comunidad?",
        answer:
          "Normalmente el vendedor lo solicita al administrador de fincas; el gestor indica redacción, antigüedad exigible y cómo reflejarlo en el calendario de arras.",
      },
      {
        question: "¿Cuánto se tarda en reunir toda la documentación?",
        answer:
          "Suele ir de una a tres semanas según comunidad, banco y registro; el expediente fija hitos para no llegar a escritura con un documento pendiente.",
      },
    ],
  },
  "contrato-alquiler-lau": {
    directAnswer: {
      question: "¿Qué tiene que tener un contrato de alquiler de vivienda habitual para ser válido según la LAU?",
      answer:
        "Identificación de las partes y del inmueble, renta y forma de pago, duración, fianza y depósito en el organismo autonómico que corresponda, reparto de gastos y mantenimiento básico. Livendia redacta el contrato LAU adaptado a tu caso, no una plantilla genérica.",
    },
    items: [
      {
        question: "¿Cuánto dura mínimo un alquiler de vivienda habitual?",
        answer:
          "La LAU fija un mínimo de cinco años para personas físicas propietarias (salvo pactos válidos en casos específicos). El contrato debe reflejar la duración acordada sin contradecir los mínimos legales.",
      },
      {
        question: "¿Dónde se deposita la fianza?",
        answer:
          "En el organismo de la comunidad autónoma del inmueble (por ejemplo INCASÒL en Cataluña, IVIMA en Madrid, IMIVI en Comunitat Valenciana). El gestor indica el importe y el plazo de ingreso vigente.",
      },
      ...(REDACTAR_CONTRATO_ALQUILER_FAQ.length > 0 ? [REDACTAR_CONTRATO_ALQUILER_FAQ[0]!] : []),
    ],
  },
  "contrato-alquiler-opcion-compra": {
    directAnswer: {
      question: "¿Cómo funciona legalmente un alquiler con opción a compra?",
      answer:
        "Combina un arrendamiento LAU con un derecho a comprar el inmueble en un plazo y precio pactados. Livendia redacta renta, opción, gastos y qué ocurre si no ejerces la compra — la LAU es estatal y aplica igual en toda España.",
    },
    items: CONTRATO_ALQUILER_OPCION_COMPRA_FAQ.slice(0, 3),
  },
  "contrato-alquiler-habitacion": {
    directAnswer: {
      question: "¿Qué contrato necesito para alquilar solo una habitación?",
      answer:
        "Un contrato de arrendamiento de habitación que identifique la habitación, las zonas comunes, duración, renta y normas de convivencia, dentro del marco LAU. Livendia lo adapta si convives en el piso o si alquilas varias habitaciones.",
    },
    items: [
      {
        question: "¿Aplica la LAU igual que a un piso entero?",
        answer:
          "Sí, con matices prácticos sobre duración, fianza y convivencia. El texto debe dejar claro qué se alquila y qué gastos comparte cada parte.",
      },
      {
        question: "¿Puedo tener varios inquilinos con contratos distintos?",
        answer:
          "Sí, pero conviene definir uso de cocina, baños y suministros para evitar conflictos. Cada contrato debe ser coherente con los demás.",
      },
    ],
  },
  "contrato-alquiler-temporada": {
    directAnswer: {
      question: "¿Qué diferencia un alquiler de temporada de uno de vivienda habitual?",
      answer:
        "La temporada exige causa temporal acreditada (estudio, obra, traslado laboral, etc.) y no tiene los mismos mínimos de duración que la vivienda habitual. Livendia redacta el contrato y la justificación del motivo para reducir riesgos con el inquilino y la administración.",
    },
    items: [
      {
        question: "¿Hace falta justificar el motivo de temporalidad?",
        answer:
          "Sí, en la práctica y cada vez más tras la normativa de registro: el contrato y el anexo deben explicar por qué no es un alquiler de vivienda habitual.",
      },
      {
        question: "¿Es obligatorio registrarlo desde 2025 (RD 7/2025)?",
        answer:
          "Hay obligaciones de información y registro para ciertos alquileres de corta duración según el Real Decreto; el gestor te indica qué aplica a tu caso concreto.",
      },
    ],
  },
  "administracion-alquiler-temporada": {
    directAnswer: {
      question: "¿Quién administra un alquiler de temporada o por habitaciones?",
      answer:
        "La misma gestoría puede encargarse del cobro, comunicación con el inquilino, incidencias y renovaciones de contratos temporales o por habitación, con tarifa adaptada al régimen de tu alquiler.",
    },
    items: ADMINISTRACION_ALQUILER_TEMPORADA_FAQ.slice(0, 3),
  },
  "servicio-alquiler-integral": {
    directAnswer: {
      question: "¿Qué incluye poner en marcha un alquiler de cero, desde buscar inquilino hasta firmarlo?",
      answer:
        "Publicación orientativa, filtro de candidatos, visitas si lo contratas, redacción del contrato LAU, registro de fianza y entrega de llaves. La administración mensual es un servicio aparte que puedes activar después de firmar.",
    },
    items: SERVICIO_ALQUILER_INTEGRAL_FAQ.slice(0, 3),
  },
  "acompanamiento-alquiler": {
    directAnswer: {
      question: "¿Quién revisa un contrato de alquiler en nombre del inquilino antes de firmarlo?",
      answer:
        "Un gestor inmobiliario puede revisar cláusulas abusivas, plazos, fianza, gastos y anexos antes de que firmes como inquilino. Livendia ofrece acompañamiento con precio publicado, sin comisión sobre la renta.",
    },
    items: ACOMPANAMIENTO_ALQUILER_FAQ.slice(0, 3),
  },
  "servicio-completo-compra": {
    directAnswer: {
      question: "¿Qué pasa desde que reservo un piso hasta que firmo en notaría?",
      answer:
        "Reserva o arras, checklist documental, financiación si aplica, revisión registral y urbanística, y coordinación hasta escritura. Livendia acompaña el proceso completo online por tarifa fija, sin comisión sobre el precio del inmueble.",
    },
    items: [
      {
        question: "¿En qué se diferencia del pack de solo arras?",
        answer:
          "El servicio completo cubre todo el camino hasta notaría; el pack arras se centra en la señal y la revisión previa a comprometer la cantidad principal.",
      },
      {
        question: "¿Incluye visitas presenciales?",
        answer:
          "El servicio estándar es online; si necesitas presencialidad puntual, se valora como add-on según ciudad.",
      },
    ],
  },
  "servicio-completo-venta": {
    directAnswer: {
      question: "¿Qué hace una gestoría en una venta entre particulares hasta la escritura?",
      answer:
        "Arras, documentación de comunidad y cargas, coordinación con comprador y notaría y seguimiento hasta firma. Sin comisión del 3-5 % de una agencia: tarifa plana publicada en livendia.com.",
    },
    items: [
      {
        question: "¿Cuál es la diferencia con vender con inmobiliaria?",
        answer:
          "No captamos comprador ni cobramos porcentaje sobre el precio; trabajamos el tramo legal-documental cuando ya tienes contraparte.",
      },
      {
        question: "¿Puedo contratar solo una parte del proceso?",
        answer:
          "Sí: arras, gestión documental o revisión post-arras por separado, además del servicio completo.",
      },
    ],
  },
  "acompanamiento-reserva-arras": {
    directAnswer: {
      question: "¿Qué pasa entre la reserva de un piso y la firma de las arras?",
      answer:
        "Suele haber negociación final, verificación documental básica y transición de la reserva a un contrato de arras con señal mayor. Livendia redacta la reserva y las arras para que no haya solapamientos peligrosos.",
    },
    items: ACOMPANAMIENTO_RESERVA_ARRAS_FAQ.slice(0, 3),
  },
  "revision-contrato-alquiler": {
    directAnswer: {
      question: "¿Puedo pedir que me revisen un contrato de alquiler antes de firmarlo como inquilino?",
      answer:
        "Sí. Envías el borrador y recibes informe con cláusulas a negociar, plazos y gastos — revisión, no redacción desde cero salvo que contrates redacción aparte.",
    },
    items: REVISION_CONTRATO_ALQUILER_FAQ.slice(0, 3),
  },
  "pack-arras-gestion-documental-vendedor": {
    directAnswer: {
      question: "¿Qué incluye el acompañamiento completo desde la señal hasta la notaría para el vendedor?",
      answer:
        "Contrato de arras, checklist documental, seguimiento de certificados y coordinación hasta escritura. Livendia lo hace online con gestor asignado; no es venta con captación de comprador.",
    },
    items: [
      {
        question: "¿En qué se diferencia de la venta completa de 890 €?",
        answer:
          "El pack se centra en arras + documentación de vendedor; el servicio completo cubre más hitos de compraventa si también necesitas acompañamiento integral.",
      },
      {
        question: "¿Incluye cita presencial en notaría?",
        answer:
          "La gestión es online; la firma es en notaría elegida por las partes. El gestor prepara el expediente documental.",
      },
    ],
  },
  "pack-arras-revision-documental-comprador": {
    directAnswer: {
      question: "¿Qué incluye el pack comprador desde arras hasta antes de escritura?",
      answer:
        "Redacción o revisión de arras, revisión documental (comunidad, registro, cargas) e informe antes del resto del precio. Tarifa plana sin comisión sobre el inmueble.",
    },
    items: [
      {
        question: "¿Sustituye a una agencia compradora?",
        answer:
          "No buscamos piso: protegemos el tramo contractual y documental cuando ya tienes vendedor y precio.",
      },
      {
        question: "¿Puedo usarlo solo en Barcelona?",
        answer:
          "Hay variante Barcelona con el mismo enfoque; el servicio online aplica a toda España donde contrates.",
      },
    ],
  },
  "acompanamiento-compra-parking-trastero": {
    directAnswer: {
      question: "¿Hace falta gestoría para comprar solo un parking o trastero?",
      answer:
        "Sí si quieres revisar escritura, cargas, comunidad del garaje y tributación. Livendia tramita la compra auxiliar con menos piezas que una vivienda pero con los mismos riesgos registrales.",
    },
    items: [
      {
        question: "¿Cambia el proceso respecto a una vivienda?",
        answer:
          "Menos documentación urbanística, pero nota simple, estatutos de garaje y alineación con la vivienda principal si están vinculados.",
      },
      {
        question: "¿Qué impuestos se pagan?",
        answer:
          "ITP o IVA según vendedor y transmisión; el gestor indica la base y los plazos de la comunidad autónoma correspondiente.",
      },
    ],
  },
};