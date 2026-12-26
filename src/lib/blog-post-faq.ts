import type { FaqItem } from "@/lib/faq-types";
import type { ServiceDirectAnswer } from "@/lib/faq-merge";
import { BLOG_ARRAS_REVISION_EXTRA_FAQ } from "@/lib/contrato-arras-service-faq";

export type BlogPostFaqBundle = {
  directAnswer?: ServiceDirectAnswer;
  items: readonly FaqItem[];
  title?: string;
};

export const BLOG_POST_FAQ: Record<string, BlogPostFaqBundle> = {
  "que-revisar-antes-de-firmar-un-contrato-de-arras": {
    directAnswer: {
      question: "¿Qué debo revisar antes de firmar un contrato de arras?",
      answer:
        "Comprueba el tipo de arras y sus consecuencias, el importe y la custodia de la señal, plazos hasta escritura, cláusula de financiación si hay hipoteca, cargas en nota simple, deudas de comunidad, reparto de gastos y que los vendedores coincidan con el Registro. Livendia puede revisar o redactar el borrador antes de que transfieras la señal.",
    },
    title: "Preguntas frecuentes sobre arras",
    items: [
      ...BLOG_ARRAS_REVISION_EXTRA_FAQ,
      {
        question: "¿Cuándo conviene pedir revisión profesional del borrador?",
        answer:
          "Cuando ya tienes precio cerrado y te exigen firma en 48-72 h, cuando hay hipoteca, herencia o varios vendedores, o si el texto mezcla reserva y arras sin claridad.",
      },
    ],
  },
};