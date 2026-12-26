import { FaqSection } from "@/components/faq-section";
import { BLOG_POST_FAQ } from "@/lib/blog-post-faq";

export function BlogPostFaqSection({ slug }: { slug: string }) {
  const bundle = BLOG_POST_FAQ[slug];
  if (!bundle) return null;

  return (
    <div className="mt-10 border-t border-slate-200 pt-10">
      <FaqSection
        title={bundle.title ?? "Preguntas frecuentes"}
        subtitle="Respuestas directas antes de firmar."
        directAnswer={bundle.directAnswer}
        items={[...bundle.items]}
        autoLinkPaa={false}
      />
    </div>
  );
}