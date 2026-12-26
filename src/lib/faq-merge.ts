import type { FaqItem } from "@/lib/faq-types";

export type ServiceDirectAnswer = {
  question: string;
  answer: string;
};

export function mergeServiceFaq<T extends FaqItem>(
  template: readonly T[],
  local?: readonly T[],
): T[] {
  const seen = new Set<string>();
  const merged: T[] = [];
  for (const item of [...template, ...(local ?? [])]) {
    if (seen.has(item.question)) continue;
    seen.add(item.question);
    merged.push(item);
  }
  return merged;
}

/** Preguntas visibles + schema: respuesta directa primero si no está ya en la lista. */
export function faqItemsForSchema(
  directAnswer: ServiceDirectAnswer | undefined,
  items: readonly FaqItem[],
): FaqItem[] {
  if (!directAnswer) return [...items];
  if (items.some((i) => i.question === directAnswer.question)) return [...items];
  return [directAnswer, ...items];
}