import Link from "next/link";
import type { FaqItem } from "@/lib/faq-types";
import { faqItemsForSchema, type ServiceDirectAnswer } from "@/lib/faq-merge";
import { buildFaqPageJsonLd } from "@/lib/faq-schema";
import { enrichFaqItems } from "@/lib/paa-enrich-faq";

type FaqSectionProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  items: FaqItem[];
  /** Respuesta directa visible antes del acordeón; entra como primer mainEntity si no duplica pregunta. */
  directAnswer?: ServiceDirectAnswer;
  /** Si false, no enlaza automáticamente a /respuestas o blog PAA. */
  autoLinkPaa?: boolean;
  className?: string;
};

export function FaqSection({
  id = "faq",
  title = "Preguntas frecuentes",
  subtitle = "Respuestas claras antes de contratar.",
  items,
  directAnswer,
  autoLinkPaa = true,
  className = "",
}: FaqSectionProps) {
  const resolvedItems = autoLinkPaa ? enrichFaqItems(items) : items;
  const schemaItems = faqItemsForSchema(
    directAnswer,
    autoLinkPaa ? enrichFaqItems([...items]) : [...items],
  );
  const faqSchema = buildFaqPageJsonLd(schemaItems);

  return (
    <section id={id} className={className} aria-labelledby={`${id}-heading`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="text-center">
        <h2 id={`${id}-heading`} className="text-2xl font-bold text-[#1E293B] sm:text-3xl">
          {title}
        </h2>
        {subtitle ? <p className="mt-3 text-[#475569]">{subtitle}</p> : null}
      </div>
      {directAnswer ? (
        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#1A4FBF]/20 bg-[#EFF6FF] px-5 py-5 text-left shadow-sm ring-1 ring-[#BFDBFE]/60 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-wide text-[#1A4FBF]">Respuesta directa</p>
          <h3 className="mt-2 text-lg font-semibold text-[#1E293B]">{directAnswer.question}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">{directAnswer.answer}</p>
        </div>
      ) : null}
      <ul className="mt-8 space-y-3">
        {resolvedItems.map((item) => (
          <li key={item.question}>
            <details className="group rounded-xl border border-slate-200 bg-white shadow-sm ring-1 ring-slate-100 open:ring-[#1A4FBF]/25">
              <summary className="cursor-pointer list-none px-5 py-4 text-base font-semibold text-[#1E293B] marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.question}
                  <span
                    className="mt-0.5 shrink-0 text-[#1A4FBF] transition group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </span>
              </summary>
              <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-[#475569]">
                {item.answer}
                {item.readMoreHref ? (
                  <p className="mt-3">
                    <Link
                      href={item.readMoreHref}
                      className="inline-flex items-center gap-1 font-semibold text-[#1A4FBF] hover:underline"
                    >
                      {item.readMoreLabel ?? "Guía ampliada (PAA) →"}
                    </Link>
                  </p>
                ) : null}
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
