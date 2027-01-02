import Link from "next/link";
import { PublicHeader } from "@/components/public-header";
import { SiteFooter } from "@/components/site-footer";
import { FaqSection } from "@/components/faq-section";
import { ServiceLandingSharedSections } from "@/components/service-landing-shared-sections";
import { ServiceShowcaseSection } from "@/components/service-showcase-section";
import { MultiServicePurchaseProvider } from "@/components/service-purchase-provider";
import type { GestoriaCityVerticalHubConfig } from "@/lib/gestoria-city-vertical-hub";
import { GESTORIA_INMOBILIARIA_LOCAL_BASE } from "@/lib/gestoria-inmobiliaria-local-cities";
import type { PublicService } from "@/lib/catalog.public";
import { LANDING_HERO_GRADIENT, LANDING_PAGE_BG } from "@/lib/landing-design-system";
import { getSiteUrl } from "@/lib/site-url";
import { ContratosBcnServicesCarousel } from "@/components/contratos-bcn-services-carousel";
import { GestoriaLocalServiceLinksSection } from "@/components/gestoria-local-service-links-section";
import { GestoriaCompraventaClusterNav } from "@/components/gestoria-compraventa-cluster-nav";
import { GestoriaOnlineDigitalSection } from "@/components/gestoria-online-digital-section";
import { GestoriaServiceModuleSections } from "@/components/gestoria-service-module-sections";
import {
  buildGestoriaServicesCarouselSections,
  gestoriaCarouselCopy,
} from "@/lib/gestoria-services-carousel-sections";
import { LivendiaExpertGestorsSection } from "@/components/livendia-expert-gestors-section";
import { getGestoriaLocalHeroImage } from "@/lib/gestoria-local-hero-image";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";

function VerticalHubJsonLd({ config }: { config: GestoriaCityVerticalHubConfig }) {
  const base = getSiteUrl().replace(/\/$/, "");
  const pageUrl = `${base}${config.path}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#page`,
        name: config.h1,
        description: config.metaDescription,
        url: pageUrl,
        inLanguage: "es-ES",
        isPartOf: { "@id": `${base}/#website` },
        about: {
          "@type": "City",
          name: config.city,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: config.schemaAdministrativeArea,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: base },
          { "@type": "ListItem", position: 2, name: "Gestoría", item: `${base}${GESTORIA_INMOBILIARIA_LOCAL_BASE}` },
          {
            "@type": "ListItem",
            position: 3,
            name: config.city,
            item: `${base}${config.gestoriaHubHref}`,
          },
          { "@type": "ListItem", position: 4, name: config.verticalLabel, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}

function GestoriaVerticalHubMain({
  config,
  servicesBySlug,
}: {
  config: GestoriaCityVerticalHubConfig;
  servicesBySlug: Partial<Record<string, PublicService>>;
}) {
  const carouselScope = config.vertical === "alquiler" ? "alquiler" : "compraventa";
  const carouselSections = buildGestoriaServicesCarouselSections(
    config.citySlug,
    config.city,
    carouselScope,
    config.schemaAdministrativeArea,
  );

  return (
    <div className={`flex min-h-screen flex-col ${LANDING_PAGE_BG}`}>
      <VerticalHubJsonLd config={config} />
      <PublicHeader />

      <main className="flex-1">
        <section className={`relative overflow-hidden border-b border-slate-200 ${LANDING_HERO_GRADIENT} text-white`}>
          <div className="mx-auto max-w-7xl">
            <div className="grid min-h-[420px] lg:grid-cols-2 lg:min-h-[480px]">
              <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
                <nav className="flex flex-wrap items-center gap-1 text-sm text-blue-100" aria-label="Breadcrumb">
                  <Link href="/gestoria" className="hover:text-white">
                    Gestoría
                  </Link>
                  <ChevronRight className="h-4 w-4 opacity-70" aria-hidden />
                  <Link href={config.gestoriaHubHref} className="hover:text-white">
                    {config.city}
                  </Link>
                  <ChevronRight className="h-4 w-4 opacity-70" aria-hidden />
                  <span className="text-white">{config.verticalLabel}</span>
                </nav>
                <p className="mt-6 inline-block self-start rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold backdrop-blur-sm">
                  Hub local · {config.verticalLabel} · {config.city}
                </p>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{config.h1}</h1>
                <p className="mt-4 text-lg leading-relaxed text-blue-50">{config.heroLead}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={config.gestoriaHubHref}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#1A4FBF] shadow-lg transition hover:bg-blue-50"
                  >
                    Gestoría completa en {config.city}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  {config.ciudadesHubHref ? (
                    <Link
                      href={config.ciudadesHubHref}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10"
                    >
                      Todos los servicios en {config.city}
                    </Link>
                  ) : null}
                </div>
              </div>
              <div className="relative h-[240px] sm:h-[300px] lg:h-auto">
                <Image
                  src={getGestoriaLocalHeroImage(config.citySlug)}
                  alt={`${config.verticalLabel} en ${config.city} — gestoría Livendia`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="max-w-3xl text-lg leading-relaxed text-[#64748b]">{config.intro}</p>

          {config.vertical === "alquiler" && config.citySlug === "valencia" ? (
            <p className="mt-4 max-w-3xl text-sm text-[#64748b]">
              <Link
                href="/blog/gestion-alquileres-valencia-propietarios-2026"
                className="font-semibold text-[#1A4FBF] hover:underline"
              >
                Leer la guía: gestión de alquileres en Valencia (2026)
              </Link>
              {" · "}
              <Link
                href="/servicios/administracion-alquiler-local/valencia"
                className="font-semibold text-[#1A4FBF] hover:underline"
              >
                Landing principal de administración en Valencia
              </Link>
            </p>
          ) : null}
          {config.vertical === "alquiler" && config.citySlug === "madrid" ? (
            <p className="mt-4 max-w-3xl text-sm text-[#64748b]">
              <Link
                href="/servicios/administracion-alquiler-local/madrid"
                className="font-semibold text-[#1A4FBF] hover:underline"
              >
                Gestión de alquileres en Madrid — landing principal
              </Link>
            </p>
          ) : null}

          {config.vertical === "compraventa" ? (
            <GestoriaCompraventaClusterNav citySlug={config.citySlug} cityLabel={config.city} />
          ) : null}
        </section>

        {carouselSections.length > 0 ? (
          <>
            <div id="servicios-carrusel">
              <ContratosBcnServicesCarousel
                sections={carouselSections}
                copy={{
                  ...gestoriaCarouselCopy(config.city),
                  title: `Servicios de ${config.verticalLabel.toLowerCase()} en ${config.city}`,
                  subtitle:
                    "Carrusel interactivo con contratar online y enlace a cada landing local publicada para tu ciudad.",
                }}
              />
            </div>
            <GestoriaServiceModuleSections sections={carouselSections} cityLabel={config.city} />
          </>
        ) : null}

        <LivendiaExpertGestorsSection
          city={config.city}
          variant={config.vertical === "alquiler" ? "alquiler" : "contratos"}
          className="bg-[#F8FAFC]"
        />

        <GestoriaLocalServiceLinksSection
          citySlug={config.citySlug}
          city={config.city}
          scope={config.vertical === "alquiler" ? "alquiler" : "compraventa"}
        />

        <section className="border-t border-slate-200 bg-white px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-wide text-[#1A4FBF]">
              {config.catalogCopy.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1E293B] sm:text-3xl">{config.catalogCopy.title}</h2>
            <p className="mt-3 max-w-3xl text-[#64748b]">{config.catalogCopy.subtitle}</p>

            <nav
              className="mt-8 flex flex-wrap gap-2"
              aria-label={`Servicios de ${config.verticalLabel} en ${config.city}`}
            >
              {config.serviceShowcases.map((svc) => (
                <a
                  key={svc.key}
                  href={`#servicio-${svc.key}`}
                  className="rounded-full border border-[#1A4FBF]/40 bg-white px-4 py-2 text-sm font-semibold text-[#1A4FBF] transition hover:bg-blue-50"
                >
                  {svc.cardTitle}
                </a>
              ))}
            </nav>

            <div className="mt-4">
              {config.serviceShowcases.map((showcase, index) => (
                <ServiceShowcaseSection
                  key={showcase.key}
                  showcase={showcase}
                  locationLabel={config.city}
                  index={index}
                  contratarEnabled={Boolean(
                    showcase.contratarSlug && servicesBySlug[showcase.contratarSlug],
                  )}
                  primaryLinkLabel={`Ver landing en ${config.city}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-wide text-[#1A4FBF]">Por qué Livendia</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1E293B] sm:text-3xl">
              Beneficios de {config.verticalLabel.toLowerCase()} en {config.city}
            </h2>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {config.benefits.map((b) => (
                <li
                  key={b.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ring-1 ring-slate-100"
                >
                  <CheckCircle2 className="h-6 w-6 text-[#1A4FBF]" aria-hidden />
                  <h3 className="mt-3 text-lg font-bold text-[#1E293B]">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{b.body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-bold text-[#1E293B]">{config.comparison.title}</h3>
              <p className="mt-4 leading-relaxed text-[#64748b]">{config.comparison.body}</p>
            </div>
          </div>
        </section>

        <GestoriaOnlineDigitalSection
          city={config.city}
          schemaAdministrativeArea={config.schemaAdministrativeArea}
          focus={config.vertical === "alquiler" ? "alquiler" : "compraventa"}
          primarySlug={config.vertical === "alquiler" ? "contrato-alquiler-lau" : "servicio-completo-compra"}
        />

        <section className="border-t border-slate-200 bg-white px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <FaqSection
              title={`Preguntas frecuentes — ${config.verticalLabel} en ${config.city}`}
              subtitle="Respuestas antes de contratar o entrar en la landing de cada servicio."
              items={[...config.faq]}
            />
          </div>
        </section>
      </main>

      <ServiceLandingSharedSections
        skipCoverage
        skipGestorPlatform
        skipCommissionCompare
        skipCrossSell
        skipResourceLinks
        skipFoundersBanner
        city={config.city}
        serviceLabel="Gestoría inmobiliaria"
      />
      <SiteFooter />
    </div>
  );
}

export function GestoriaCityVerticalHubLanding({
  config,
  servicesBySlug,
}: {
  config: GestoriaCityVerticalHubConfig;
  servicesBySlug: Partial<Record<string, PublicService>>;
}) {
  return (
    <MultiServicePurchaseProvider servicesBySlug={servicesBySlug}>
      <GestoriaVerticalHubMain config={config} servicesBySlug={servicesBySlug} />
    </MultiServicePurchaseProvider>
  );
}
