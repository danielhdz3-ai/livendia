import { PublicHeader } from "@/components/public-header";
import { SiteFooter } from "@/components/site-footer";
import { PreciosPackOffers } from "@/components/precios-pack-offers";
import { getMarketingPublicServices, groupByCategory } from "@/lib/catalog";
import { ServiceCardsClient } from "@/components/service-cards-client";
import { MultiServicePurchaseProvider } from "@/components/service-purchase-provider";
import {
  ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL,
  CONTRATO_ALQUILER_HABITACION_PRICE_LABEL,
  CONTRATO_ALQUILER_LAU_PRICE_LABEL,
  CONTRATO_ALQUILER_TEMPORADA_PRICE_LABEL,
  LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL,
  LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL,
  PACK_ARRAS_GESTION_VENDEDOR_SLUGS,
  PACK_ARRAS_REVISION_COMPRADOR_SLUGS,
  LIVENDIA_ARRAS_MAS_REVISION_COMPRADOR_LABEL,
  PACK_LAU_ADMIN_SLUGS,
  REVISION_DOCUMENTAL_POST_ARRAS_PRICE_LABEL,
} from "@/lib/catalog.public";
import { getSiteUrl } from "@/lib/site-url";
import type { Metadata } from "next";
import Link from "next/link";

/** Estático hasta el siguiente deploy (evita ISR Reads/Writes en Hobby). */
export const revalidate = false;

export const metadata: Metadata = {
  title: "Contratar gestoría inmobiliaria: precios y tarifas",
  description:
    `Tarifas fijas IVA incl. para particulares: habitación ${CONTRATO_ALQUILER_HABITACION_PRICE_LABEL}, LAU ${CONTRATO_ALQUILER_LAU_PRICE_LABEL}, pack LAU+admin ${LIVENDIA_LAU_MAS_ADMIN_PRIMER_MES_LABEL}, arras+gestión vendedor ${LIVENDIA_ARRAS_MAS_GESTION_VENDEDOR_LABEL}, temporada ${CONTRATO_ALQUILER_TEMPORADA_PRICE_LABEL}, revisión post-arras ${REVISION_DOCUMENTAL_POST_ARRAS_PRICE_LABEL}, venta sin agencia 890 €, administración ${ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL}. Gestor por teléfono.`,
  alternates: { canonical: `${getSiteUrl()}/precios` },
};

export default async function PreciosPage() {
  const services = getMarketingPublicServices();
  const groups = groupByCategory(services);
  const packSlugs = [
    ...PACK_LAU_ADMIN_SLUGS,
    ...PACK_ARRAS_GESTION_VENDEDOR_SLUGS,
    ...PACK_ARRAS_REVISION_COMPRADOR_SLUGS,
  ];
  const servicesBySlug = Object.fromEntries(
    services.filter((s) => packSlugs.includes(s.slug as (typeof packSlugs)[number])).map((s) => [s.slug, s]),
  );
  const checkoutBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F5F9]">
      <PublicHeader />
      <main className="flex-1">
        <section className="border-b border-slate-200 bg-[#1A4FBF] px-4 py-10 text-white sm:px-6 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">Contratar</h1>
            <p className="mt-3 max-w-2xl text-base text-blue-100 sm:text-lg">
              Importes con <strong>IVA incluido</strong>. Elige un servicio, registra tus datos y contrata al momento
              con <strong>pago seguro por tarjeta</strong>.
            </p>
          </div>
        </section>

        <MultiServicePurchaseProvider servicesBySlug={checkoutBySlug}>
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <PreciosPackOffers servicesBySlug={servicesBySlug} />

            <section
              className="mt-12 rounded-2xl bg-white p-6 shadow ring-1 ring-slate-200 sm:p-8"
              aria-labelledby="precios-compraventa-ciudad-title"
            >
              <h2 id="precios-compraventa-ciudad-title" className="text-xl font-bold text-[#1E293B]">
                Compraventa y packs por ciudad
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#64748b]">
                Landings con el mismo gestor y precios en Madrid, Barcelona, Valencia, Málaga y Sevilla — sin canibalizar
                esta página de contratación.
              </p>
              <Link
                href="/ciudades"
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#1A4FBF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB]"
              >
                Ver hub de ciudades
              </Link>
            </section>

            {groups.length === 0 ? (
              <p className="rounded-xl bg-white p-8 text-center text-[#64748b] shadow ring-1 ring-slate-200">
                No hay precios publicados todavía.
              </p>
            ) : (
              <div className="space-y-12">
                {groups.map((group) => (
                  <section key={group.key}>
                    <h2 className="text-2xl font-bold text-[#1E293B]">{group.label}</h2>
                    <ServiceCardsClient services={group.items} />
                  </section>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/servicios"
              className="inline-flex min-h-11 items-center rounded-full border border-[#1A4FBF] px-6 py-3 text-sm font-semibold text-[#1A4FBF] hover:bg-[#1A4FBF]/5"
            >
              Ver todos los servicios
            </Link>
            <Link
              href="/blog/cuanto-cuesta-una-gestoria-inmobiliaria"
              className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#475569] hover:bg-slate-50"
            >
              ¿Cuánto cuesta una gestoría?
            </Link>
            <Link
              href="/contacto"
              className="inline-flex min-h-11 items-center rounded-full bg-[#1A4FBF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2563EB]"
            >
              Habla con un gestor
            </Link>
            <Link
              href="/login?next=/dashboard"
              className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#475569] hover:bg-slate-50"
            >
              Ya soy cliente — acceder al panel
            </Link>
            </div>
          </div>
        </MultiServicePurchaseProvider>
      </main>
      <SiteFooter />
    </div>
  );
}
