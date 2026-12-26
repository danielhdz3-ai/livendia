import type { ServiceDirectAnswer } from "@/lib/faq-merge";
import { ADMINISTRACION_ALQUILER_TEMPLATE_FAQ } from "@/lib/administracion-alquiler-local-regulatory";

export const ADMINISTRACION_ALQUILER_MASTER_DIRECT_ANSWER: ServiceDirectAnswer = {
  question: "¿Qué hace exactamente una gestoría que administra mi alquiler?",
  answer:
    "Se encarga del cobro mensual, la gestión de incidencias con el inquilino, las actualizaciones de renta y la documentación para tu declaración de la renta — todo por una cuota fija mensual, sin porcentaje sobre el alquiler y sin permanencia.",
};

export const ADMINISTRACION_ALQUILER_MASTER_FAQ = [...ADMINISTRACION_ALQUILER_TEMPLATE_FAQ];