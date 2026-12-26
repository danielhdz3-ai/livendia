import type { FaqItem } from "@/lib/faq-types";
import type { ServiceDirectAnswer } from "@/lib/faq-merge";

export const CONTRATO_ARRAS_PENITENCIALES_DIRECT_ANSWER: ServiceDirectAnswer = {
  question: "¿Qué pasa si me echo atrás después de firmar arras penitenciales?",
  answer:
    "Si eres el comprador, pierdes la señal entregada. Si eres el vendedor y te echas atrás, debes devolverla duplicada. Livendia redacta el contrato dejando esto explícito, con la cláusula de financiación incluida, por 145€.",
};

export const CONTRATO_ARRAS_PENITENCIALES_FAQ: readonly FaqItem[] = [
  {
    question: "¿Necesito un abogado para firmar arras?",
    answer:
      "No. Revisar y redactar el contrato de arras es una tarea de gestión inmobiliaria — un abogado solo es necesario si ya hay un incumplimiento y hace falta reclamar judicialmente.",
  },
  {
    question: "¿Cuánto tarda la redacción?",
    answer: "El contrato se entrega en 48-72h laborables tras contratar el servicio online.",
  },
  {
    question: "¿Qué pasa si el banco me deniega la hipoteca después de firmar?",
    answer:
      "Si el contrato incluye la cláusula de denegación de financiación, recuperas la señal íntegra justificando la negativa del banco.",
  },
];

export const CONTRATO_ARRAS_CONFIRMATORIAS_DIRECT_ANSWER: ServiceDirectAnswer = {
  question: "¿En qué se diferencian las arras confirmatorias de las penitenciales?",
  answer:
    "En las confirmatorias ninguna de las partes puede echarse atrás libremente perdiendo solo la señal: si se incumple, la otra parte puede exigir el cumplimiento del contrato o una indemnización por daños. Son menos habituales que las penitenciales porque dan menos margen de salida a comprador y vendedor.",
};

export const CONTRATO_ARRAS_CONFIRMATORIAS_FAQ: readonly FaqItem[] = [
  {
    question: "¿Puedo echarme atrás si firmo arras confirmatorias?",
    answer:
      "No sin consecuencias: la otra parte puede exigir que cumplas el contrato o reclamar una indemnización, no solo quedarse con la señal.",
  },
  {
    question: "¿Cuándo conviene este tipo de arras en vez de las penitenciales?",
    answer:
      "Cuando ambas partes quieren más seguridad de que la operación se cerrará, por ejemplo si ya hay plazos o dependencias importantes (otra venta encadenada, mudanza programada).",
  },
];

export const REVISION_CONTRATO_ARRAS_ONLINE_DIRECT_ANSWER: ServiceDirectAnswer = {
  question: "¿Puedo hacer la revisión de un contrato de arras completamente online?",
  answer:
    "Sí. Envías el contrato por email o WhatsApp y recibes un informe en menos de 24h laborables con lo que está bien, lo que falta y qué cambiar antes de firmar, cada punto con su base legal citada.",
};

export const REVISION_CONTRATO_ARRAS_ONLINE_FAQ: readonly FaqItem[] = [
  {
    question: "¿Cuánto tarda la revisión?",
    answer: "Normalmente menos de 24 horas laborables desde que se recibe el contrato.",
  },
  {
    question: "¿Qué pasa si el contrato ya está mal redactado?",
    answer:
      "Se indica exactamente qué cláusulas cambiar y por qué, con la base legal, para negociarlo con la otra parte antes de firmar.",
  },
  {
    question: "¿Necesito firmar algo con Livendia para esto?",
    answer: "No, es un servicio puntual de revisión, no un contrato de administración continua.",
  },
];

export const BLOG_ARRAS_REVISION_EXTRA_FAQ: readonly FaqItem[] = [
  {
    question: "¿Necesito un abogado para revisar un contrato de arras?",
    answer:
      "No. La revisión de cláusulas, la comprobación de cargas registrales y la redacción de ajustes son tareas de gestión inmobiliaria. Un abogado solo es imprescindible si la operación ya ha derivado en un conflicto judicial.",
  },
  {
    question: "¿Qué hace exactamente un gestor inmobiliario antes de que firmes?",
    answer:
      "Revisa el tipo de arras y sus consecuencias, comprueba la nota simple del Registro, verifica plazos y gastos, revisa la cláusula de financiación y ajusta el contrato si hace falta.",
  },
];