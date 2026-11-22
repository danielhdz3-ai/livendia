import Link from "next/link";
import { LocalCityImageCardGrid } from "@/components/local-city-image-card-grid";
import { ServiceLandingSharedSections } from "@/components/service-landing-shared-sections";
import { PublicHeader } from "@/components/public-header";
import { SiteFooter } from "@/components/site-footer";
import {
  COMPRA_LOCAL_BARCELONA_METRO_CITIES,
  barcelonaMetroCompraHref,
} from "@/lib/compra-local-barcelona-metro";
import { COMPRA_LOCAL_BARCELONA_DISTRICTS } from "@/lib/servicio-completo-compra-local-bcn-zones";
import {
  SERVICIO_COMPLETO_COMPRA_LOCAL_BASE,
  getPublishedServicioCompletoCompraLocalCities,
  localServicioCompletoCompraHref,
} from "@/lib/servicio-completo-compra-local-cities";
import { LANDING_HERO_EYEBROW, LANDING_HERO_GRADIENT, LANDING_HUB_EYEBROW, LANDING_PAGE_BG } from "@/lib/landing-design-system";
import { getSiteUrl } from "@/lib/site-url";
import type { Metadata } from "next";

const canonical = `${getSiteUrl()}${SERVICIO_COMPLETO_COMPRA_LOCAL_BASE}`;

export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: "Servicio completo de compra por ciudad | Gestor experto Livendia" },
  description:
    "¿Necesitas comprar con todas las garantías? Acompañamiento desde reserva a escritura en Madrid, Barcelona, Cataluña (L'Hospitalet, Sabadell, Terrassa…), Valencia, Bilbao, Málaga, Sevilla y más. Gestor inmobiliario experto para compradores particulares.",
  alternates: { canonical },
  openGraph: {
    title: "Servicio completo de compra por ciudad",
    description:
      "Compra tu vivienda con gestor dedicado: revisión documental, arras y escritura con seguridad.",
    url: canonical,
    locale: "es_ES",
    type: "website",
  },
};

export default function ServicioCompletoCompraLocalIndexPage() {
  const publishedCities = getPublishedServicioCompletoCompraLocalCities();

  return (
    <div className={`flex min-h-screen flex-col ${LANDING_PAGE_BG}`}>
      <PublicHeader />
      <main className="flex-1">
        <section className={`border-b border-slate-200 ${LANDING_HERO_GRADIENT} px-4 py-14 text-white sm:px-6`}>
          <div className="mx-auto max-w-4xl text-center">
            <p className={LANDING_HERO_EYEBROW}>{LANDING_HUB_EYEBROW.compra}</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              ¿Necesitas comprar con todas las garantías para ti?
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
              Landings por ciudad con la misma estructura que el{" "}
              <Link
                href="/servicios/servicio-completo-compra"
                className="font-semibold underline-offset-2 hover:underline"
              >
                servicio completo de compra
              </Link>
              : gestor experto, revisión de reserva y arras, y acompañamiento hasta escritura.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/servicios/servicio-completo-compra"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1A4FBF] hover:bg-blue-50"
              >
                Ver servicio completo
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <LocalCityImageCardGrid
            cities={publishedCities.map((c) => ({
              slug: c.slug,
              city: c.city,
              region: c.schemaAdministrativeArea,
              href: localServicioCompletoCompraHref(c.slug),
              linkLabel: "Ver landing →",
            }))}
            title="Ciudades disponibles ahora"
          />
        </section>

        <section className="border-t border-slate-200 bg-[#F8FAFC]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="rounded-2xl border border-[#1A4FBF]/20 bg-white p-6 shadow-sm sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#1A4FBF]">Barcelona · Distritos</p>
              <h2 className="mt-2 text-2xl font-bold text-[#1E293B]">
                Servicio completo de compra por barrio en Barcelona
              </h2>
              <p className="mt-3 max-w-3xl text-[#475569]">
                Landings con título y enfoque propios por distrito de Barcelona (10 distritos + Poblenou como zona
                Sant Martí). Mismo precio ({""}
                <Link href="/servicios/servicio-completo-compra" className="font-semibold text-[#1A4FBF] hover:underline">
                  servicio completo de compra
                </Link>
                ), gestor CCCat y panel Livendia.
              </p>
              <nav aria-label="Compra completa por distrito Barcelona" className="mt-6 flex flex-wrap gap-2">
                {COMPRA_LOCAL_BARCELONA_DISTRICTS.map((c) => (
                  <Link
                    key={c.slug}
                    href={localServicioCompletoCompraHref(c.slug)}
                    className="rounded-full bg-[#EFF6FF] px-4 py-2 text-sm font-semibold text-[#1A4FBF] ring-1 ring-[#1A4FBF]/20 transition hover:bg-blue-100 hover:ring-[#1A4FBF]"
                  >
                    {c.shortName}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="rounded-2xl border border-[#1A4FBF]/20 bg-gradient-to-br from-[#EFF6FF] to-white p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#1A4FBF]">Cataluña · Área metropolitana</p>
              <h2 className="mt-2 text-2xl font-bold text-[#1E293B]">Compra entre particulares en Cataluña: Baix Llobregat, Vallès y Sant Andreu</h2>
              <p className="mt-3 max-w-3xl text-[#475569]">
                Además de{" "}
                <Link href={localServicioCompletoCompraHref("barcelona")} className="font-semibold text-[#1A4FBF] hover:underline">
                  Barcelona capital
                </Link>
                , publicamos landings de compra con gestor experto bajo{" "}
                <strong className="text-[#1E293B]">Codi civil de Catalunya</strong> (arras 621-4 a 621-9 y cláusula
                621-49 para hipoteca): comarca del Baix Llobregat, distrito de{" "}
                <strong className="text-[#1E293B]">Sant Andreu (barrio de Barcelona)</strong> y municipios del Vallès.
              </p>
              <nav aria-label="Compra completa área metropolitana Barcelona" className="mt-6 flex flex-wrap gap-2">
                {COMPRA_LOCAL_BARCELONA_METRO_CITIES.map((c) => (
                  <Link
                    key={c.slug}
                    href={barcelonaMetroCompraHref(c.slug)}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1A4FBF] ring-1 ring-slate-200 transition hover:bg-blue-50 hover:ring-[#1A4FBF]"
                  >
                    {c.shortName}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </section>
      </main>
        <ServiceLandingSharedSections skipNationalStandardModules />

      <SiteFooter />
    </div>
  );
}
