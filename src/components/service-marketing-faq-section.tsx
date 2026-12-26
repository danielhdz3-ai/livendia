import { FaqSection } from "@/components/faq-section";
import { MARKETING_SERVICE_FAQ } from "@/lib/marketing-service-faq-phase-a";

type Props = {
  serviceSlug: keyof typeof MARKETING_SERVICE_FAQ | string;
  className?: string;
};

export function ServiceMarketingFaqSection({ serviceSlug, className }: Props) {
  const bundle = MARKETING_SERVICE_FAQ[serviceSlug];
  if (!bundle) return null;

  return (
    <section className={`border-t border-slate-200 bg-[#F8FAFC] px-4 py-16 sm:px-6 ${className ?? ""}`}>
      <div className="mx-auto max-w-3xl">
        <FaqSection
          title={bundle.title ?? "Preguntas frecuentes"}
          subtitle={bundle.subtitle ?? "Respuestas claras antes de contratar."}
          directAnswer={bundle.directAnswer}
          items={[...bundle.items]}
        />
      </div>
    </section>
  );
}