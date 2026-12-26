import { PublicHeader } from "@/components/public-header";
import { SiteFooter } from "@/components/site-footer";
import { FaqSection } from "@/components/faq-section";
import { ServiceLandingSharedSections } from "@/components/service-landing-shared-sections";
import { GestorContactCta } from "@/components/gestor-contact-cta";
import { ServiceMidPageContactSection } from "@/components/service-mid-page-contact-section";
import { WhatsAppLeadLink } from "@/components/whatsapp-lead-button";
import { ContratarSlugButton, MultiServicePurchaseProvider } from "@/components/service-purchase-provider";
import { getMarketingPublicServices } from "@/lib/catalog";
import {
  REVISION_CONTRATO_ARRAS_ONLINE_DIRECT_ANSWER,
  REVISION_CONTRATO_ARRAS_ONLINE_FAQ,
} from "@/lib/contrato-arras-service-faq";
import { getSiteUrl } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FileSearch, MessageCircle, ClipboardCheck, Clock } from "lucide-react";

export const revalidate = false;

const canonical = `${getSiteUrl()}/servicios/revision-contrato-arras-online`;

export const metadata: Metadata = {
  title: "Revisión de contrato de arras online — informe en 24 h | Livendia",
  description:
    "Revisión de contrato de arras antes de firmar: envías el borrador por email o WhatsApp y recibes informe con cambios recomendados y base legal. Gestoría Livendia, trámite online.",
  alternates: { canonical },
};

const STEPS = [
  {
    icon: MessageCircle,
    title: "1. Envío del borrador",
    body: "Mandas el PDF o Word por email o WhatsApp con datos básicos del inmueble y de las partes.",
  },
  {
    icon: FileSearch,
    title: "2. Informe con cambios recomendados",
    body: "En menos de 24 h laborables recibes qué está bien, qué falta y qué cláusulas negociar, con referencia legal.",
  },
  {
    icon: ClipboardCheck,
    title: "3. Redacción de ajustes (si hace falta)",
    body: "Si necesitas texto corregido, puedes contratar redacción de arras con gestor asignado desde el informe.",
  },
] as const;

export default async function RevisionContratoArrasOnlinePage() {
  const catalog = getMarketingPublicServices();
  const pen = catalog.find((s) => s.slug === "contrato-arras-penitenciales") ?? null;
  const servicesBySlug = pen ? { "contrato-arras-penitenciales": pen } : {};

  return (
    <MultiServicePurchaseProvider servicesBySlug={servicesBySlug}>
      <div className="flex min-h-screen flex-col bg-[#F1F5F9]">
        <PublicHeader />
        <main className="flex-1">
          <section className="border-b border-slate-200 bg-gradient-to-br from-[#1A4FBF] to-[#2563EB] px-4 py-16 text-white sm:px-6 lg:py-20">
            <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
              <div>
                <p className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold">
                  Contrato de arras online
                </p>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                  Revisión de contrato de arras online antes de firmar
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-blue-100">
                  ¿Te pasan un borrador de arras y no tienes claro si protege tu señal? Revisión remota por gestor
                  inmobiliario: informe en menos de 24 h laborables con cambios concretos antes de pagar la señal.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <WhatsAppLeadLink
                    placement="revision_arras_online"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-[#1A4FBF] shadow-lg hover:bg-slate-50"
                  >
                    Enviar borrador por WhatsApp
                  </WhatsAppLeadLink>
                  <ContratarSlugButton
                    slug="contrato-arras-penitenciales"
                    className="rounded-full border-2 border-white px-6 py-3 font-semibold hover:bg-white/10"
                  >
                    Redactar arras desde 145 €
                  </ContratarSlugButton>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20">
                <Image
                  src="/images/contratodearras.jpg"
                  alt="Revisión de contrato de arras online con gestor Livendia"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 480px"
                  priority
                />
              </div>
            </div>
          </section>

          <section className="border-b border-slate-200 bg-white px-4 py-16 sm:px-6">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-center text-2xl font-bold text-[#1E293B] sm:text-3xl">Cómo funciona</h2>
              <div className="mt-10 grid gap-8 sm:grid-cols-3">
                {STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.title} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
                      <Icon className="h-10 w-10 text-[#1A4FBF]" aria-hidden />
                      <h3 className="mt-4 text-lg font-semibold text-[#1E293B]">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{step.body}</p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-[#64748b]">
                <Clock className="h-4 w-4 text-[#06B6D4]" aria-hidden />
                Respuesta habitual en menos de 24 horas laborables desde la recepción del contrato.
              </p>
            </div>
          </section>

          <section className="border-b border-slate-200 bg-[#F8FAFC] px-4 py-16 sm:px-6">
            <div className="mx-auto max-w-3xl">
              <FaqSection
                title="Preguntas sobre revisión de arras online"
                subtitle="Antes de firmar entre particulares."
                directAnswer={REVISION_CONTRATO_ARRAS_ONLINE_DIRECT_ANSWER}
                items={[...REVISION_CONTRATO_ARRAS_ONLINE_FAQ]}
              />
            </div>
          </section>

          <ServiceMidPageContactSection serviceLabel="Revisión de contrato de arras online" />

          <section className="px-4 py-12 sm:px-6">
            <p className="mx-auto max-w-2xl text-center text-sm text-[#64748b]">
              Más contexto en el blog{" "}
              <Link
                href="/blog/que-revisar-antes-de-firmar-un-contrato-de-arras"
                className="font-semibold text-[#1A4FBF] hover:underline"
              >
                qué revisar antes de firmar arras
              </Link>{" "}
              o en el hub{" "}
              <Link href="/servicios/contrato-de-arras" className="font-semibold text-[#1A4FBF] hover:underline">
                contrato de arras entre particulares
              </Link>
              .
            </p>
          </section>

          <GestorContactCta placement="revision_arras_online" serviceLabel="Revisión de arras online" />
        </main>
        <ServiceLandingSharedSections
          serviceLabel="Revisión de contrato de arras"
          primarySlug="contrato-arras-penitenciales"
        />
        <SiteFooter />
      </div>
    </MultiServicePurchaseProvider>
  );
}