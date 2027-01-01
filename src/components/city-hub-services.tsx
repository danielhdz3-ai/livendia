import Link from "next/link";
import type { HomeCoverageCity } from "@/lib/home-coverage-cities";
import {
  ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_LABEL,
  ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL,
  CONTRATO_ALQUILER_HABITACION_PRICE_LABEL,
} from "@/lib/catalog.public";
import {
  BARCELONA_METRO_HABITACION_CITIES,
  barcelonaMetroHabitacionHref,
} from "@/lib/contrato-alquiler-habitacion-barcelona-metro";
import {
  BARCELONA_METRO_ARRAS_CITIES,
  barcelonaMetroArrasHref,
} from "@/lib/contrato-arras-barcelona-metro";
import {
  getPublishedBarcelonaMetroContratoAlquilerLinks,
} from "@/lib/barcelona-metro-contrato-alquiler-slugs";
import {
  getPublishedContratoAlquilerLocalCities,
} from "@/lib/contrato-alquiler-local-cities";
import { getPublishedContratoArrasLocalCities } from "@/lib/contrato-arras-local-cities";
import { barcelonaMetroAlquilerHref } from "@/lib/contrato-alquiler-barcelona-metro";
import {
  getPublishedBarcelonaMetroContratoArrasBarrioLinks,
} from "@/lib/barcelona-metro-contrato-arras-slugs";
import {
  BARCELONA_DISTRICT_VENTA_PARTICULAR_CITIES,
  barcelonaMetroVentaParticularHref,
} from "@/lib/venta-piso-particular-barcelona-metro";
import { CITY_PILLAR_PATHS } from "@/lib/ciudades-hub";
import { getHubCityDiscoverabilityLinks } from "@/lib/local-discoverability-links";
import {
  getPublishedRedactarContratoAlquilerLocalCities,
  localRedactarContratoAlquilerHref,
} from "@/lib/redactar-contrato-alquiler-local-cities";
import { AdministracionAlquilerMetroHubLinks } from "@/components/administracion-alquiler-metro-hub-links";
import { CONTRATOS_INMOBILIARIOS_BARCELONA_PATH } from "@/lib/contratos-inmobiliarios-barcelona-content";
import { ADMINISTRACION_ALQUILER_BARCELONA_HUB_PATH } from "@/lib/administracion-alquiler-barcelona-hub-content";
import { PACK_COMPRADOR_BARCELONA_LANDING_PATH } from "@/lib/catalog.public";
import {
  getGestoriaCityVerticalHub,
  localGestoriaCityVerticalHref,
} from "@/lib/gestoria-city-vertical-hub";

type CityHubServicesProps = {
  city: HomeCoverageCity;
};

/** Listado completo de servicios locales por ciudad (hub /ciudades/[slug]). */
export function CityHubServices({ city }: CityHubServicesProps) {
  const pillarHref = CITY_PILLAR_PATHS[city.slug];
  const discoverabilityLinks = getHubCityDiscoverabilityLinks(city.slug, city.name);

  const showAdminPriority =
    (city.slug === "valencia" || city.slug === "madrid" || city.slug === "barcelona") &&
    getGestoriaCityVerticalHub(city.slug, "alquiler");

  return (
    <div className="space-y-8">
      {city.slug === "barcelona" ? (
        <section className="rounded-2xl border-2 border-[#06B6D4]/30 bg-gradient-to-br from-cyan-50/80 to-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#1E293B]">Flagships Barcelona</h2>
          <p className="mt-2 text-sm text-[#64748b]">
            Despacho en Les Corts · landings por barrio · administración con gestor en campo.
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            <li>
              <Link href={CONTRATOS_INMOBILIARIOS_BARCELONA_PATH} className="font-semibold text-[#1A4FBF] hover:underline">
                Contratos inmobiliarios Barcelona (hub principal)
              </Link>
            </li>
            <li>
              <Link href={ADMINISTRACION_ALQUILER_BARCELONA_HUB_PATH} className="font-semibold text-[#1A4FBF] hover:underline">
                Administración de alquiler Barcelona (online + presencial)
              </Link>
            </li>
            <li>
              <Link href={PACK_COMPRADOR_BARCELONA_LANDING_PATH} className="font-semibold text-[#1A4FBF] hover:underline">
                Pack comprador Barcelona (post-arras + cita despacho)
              </Link>
            </li>
            <li>
              <Link href="/gestoria/les-corts" className="font-semibold text-[#1A4FBF] hover:underline">
                Gestoría Les Corts — Mejía Lequerica 44
              </Link>
            </li>
          </ul>
        </section>
      ) : null}
      {showAdminPriority ? (
        <section className="rounded-2xl border-2 border-[#1A4FBF]/25 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#1E293B]">Gestión de alquileres en {city.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
            Incidencias, inquilino y renovaciones desde {ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL} IVA incl. — sin
            permanencia. Livendia es el único canal con el arrendatario.
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            <li>
              <Link href={city.administracionHref} className="font-semibold text-[#1A4FBF] hover:underline">
                Administración de alquiler en {city.name} (landing principal)
              </Link>
            </li>
            <li>
              <Link
                href={localGestoriaCityVerticalHref(city.slug, "alquiler")}
                className="font-semibold text-[#1A4FBF] hover:underline"
              >
                Hub alquiler: LAU, temporada y contratos en {city.name}
              </Link>
            </li>
            {city.slug === "valencia" ? (
              <li>
                <Link
                  href="/blog/gestion-alquileres-valencia-propietarios-2026"
                  className="font-semibold text-[#1A4FBF] hover:underline"
                >
                  Guía: gestión de alquileres en Valencia (2026)
                </Link>
              </li>
            ) : null}
          </ul>
        </section>
      ) : null}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <h2 className="text-lg font-bold text-[#1E293B]">Servicios en {city.name}</h2>
        <ul className="mt-4 flex flex-col gap-2 text-sm">
          <li>
            <Link href={city.gestoriaHref} className="font-semibold text-[#1A4FBF] hover:underline">
              Gestoría inmobiliaria
            </Link>
          </li>
          <li>
            <Link href={city.venderSinAgenciaHref} className="font-semibold text-[#1A4FBF] hover:underline">
              Vender sin agencia
            </Link>
          </li>
          <li>
            <Link href={city.ventaLocalHref} className="font-semibold text-[#1A4FBF] hover:underline">
              Servicio completo de venta
            </Link>
          </li>
          <li>
            <Link href={city.compraHref} className="font-semibold text-[#1A4FBF] hover:underline">
              Comprar con garantías
            </Link>
          </li>
          <li>
            <Link href={city.administracionHref} className="font-semibold text-[#1A4FBF] hover:underline">
              Administración de alquiler — {ADMINISTRACION_ALQUILER_MONTHLY_PRICE_LABEL}
            </Link>
          </li>
          {city.temporadaHref ? (
            <li>
              <Link href={city.temporadaHref} className="font-semibold text-[#1A4FBF] hover:underline">
                Contrato alquiler temporada — 200 €
              </Link>
            </li>
          ) : null}
          {city.parkingTrasteroHref ? (
            <li>
              <Link href={city.parkingTrasteroHref} className="font-semibold text-[#1A4FBF] hover:underline">
                Compra parking o trastero — {ACOMPANAMIENTO_COMPRA_PARKING_TRASTERO_PRICE_LABEL}
              </Link>
            </li>
          ) : null}
          {city.habitacionHref ? (
            <li>
              <Link href={city.habitacionHref} className="font-semibold text-[#1A4FBF] hover:underline">
                Contrato alquiler habitación — {CONTRATO_ALQUILER_HABITACION_PRICE_LABEL}
              </Link>
            </li>
          ) : null}
          {city.arrasLocalHref ? (
            <li>
              <Link href={city.arrasLocalHref} className="font-semibold text-[#1A4FBF] hover:underline">
                Contrato de arras — 145 €
              </Link>
            </li>
          ) : null}
          {city.slug === "barcelona" ? (
            <li>
              <Link
                href="/servicios/vender-piso-sin-agencia-barcelona"
                className="font-semibold text-[#1A4FBF] hover:underline"
              >
                Venta particular sin agencia — 890 €
              </Link>
            </li>
          ) : null}
          {pillarHref ? (
            <li>
              <Link href={pillarHref} className="font-semibold text-[#1A4FBF] hover:underline">
                Guía: vender piso sin inmobiliaria en {city.name}
              </Link>
            </li>
          ) : null}
          {discoverabilityLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="font-semibold text-[#1A4FBF] hover:underline">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {city.slug === "barcelona" ? (
        <>
          <MetroSection
            title="Contrato LAU — barrios y municipios AMB"
            description="Redacción LAU entre particulares · 145 € IVA incl. · inventario, INCASÒL y gestor online."
            cities={getPublishedBarcelonaMetroContratoAlquilerLinks(
              new Set(getPublishedContratoAlquilerLocalCities().map((c) => c.slug)),
              barcelonaMetroAlquilerHref,
            ).map((metro) => ({
              name: metro.shortName,
              href: metro.href,
            }))}
            primaryHref="/servicios/contrato-alquiler-local/barcelona"
            primaryLabel="Barcelona"
          />
          <MetroSection
            title="Redactar contrato LAU — barrios y municipios AMB"
            description="Misma redacción profesional con gestor online · 145 € IVA incl."
            cities={getPublishedBarcelonaMetroContratoAlquilerLinks(
              new Set(getPublishedRedactarContratoAlquilerLocalCities().map((c) => c.slug)),
              localRedactarContratoAlquilerHref,
            ).map((metro) => ({
              name: metro.shortName,
              href: metro.href,
            }))}
            primaryHref="/servicios/redactar-contrato-alquiler/barcelona"
            primaryLabel="Barcelona"
          />
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ring-1 ring-slate-100">
            <AdministracionAlquilerMetroHubLinks />
          </section>
          <MetroSection
            title="Contrato de arras — barrios de Barcelona"
            description="Gestor asignado · CCCat (621-4 a 621-9) y cláusula 621-49 · arras justas entre particulares."
            cities={getPublishedBarcelonaMetroContratoArrasBarrioLinks(
              new Set(getPublishedContratoArrasLocalCities().map((c) => c.slug)),
              barcelonaMetroArrasHref,
            ).map((metro) => ({
              name: metro.shortName,
              href: metro.href,
            }))}
            primaryHref="/servicios/contrato-arras-local/barcelona"
            primaryLabel="Barcelona"
          />
          <MetroSection
            title="Contrato de arras — área metropolitana"
            description="Gestor asignado · CCCat (621-4 a 621-9) y financiación (621-49) · arras justas sin perder la señal."
            cities={BARCELONA_METRO_ARRAS_CITIES.map((metro) => ({
              name: metro.shortName,
              href: barcelonaMetroArrasHref(metro.slug),
            }))}
            primaryHref="/servicios/contrato-arras-local/barcelona"
            primaryLabel="Barcelona"
          />
          <MetroSection
            title="Venta entre particulares — ya tienes comprador"
            description="Arras, documentación y notaría sin comisión de agencia · 890 € IVA incl."
            cities={BARCELONA_DISTRICT_VENTA_PARTICULAR_CITIES.map((district) => ({
              name: district.shortName,
              href: barcelonaMetroVentaParticularHref(district.slug),
            }))}
            primaryHref="/servicios/vender-piso-sin-agencia-barcelona"
            primaryLabel="Barcelona"
          />
          <MetroSection
            title="Contrato habitación — área metropolitana"
            description="Piso compartido con gestor especializado por teléfono antes de firmar."
            cities={BARCELONA_METRO_HABITACION_CITIES.map((metro) => ({
              name: metro.shortName,
              href: barcelonaMetroHabitacionHref(metro.slug),
            }))}
            primaryHref="/servicios/contrato-alquiler-habitacion/barcelona"
            primaryLabel="Barcelona"
          />
        </>
      ) : null}
    </div>
  );
}

function MetroSection({
  title,
  description,
  cities,
  primaryHref,
  primaryLabel,
}: {
  title: string;
  description: string;
  cities: { name: string; href: string }[];
  primaryHref: string;
  primaryLabel: string;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ring-1 ring-slate-100">
      <h2 className="text-base font-bold text-[#1E293B]">{title}</h2>
      <p className="mt-2 text-sm text-[#475569]">{description}</p>
      <nav aria-label={title} className="mt-4 flex flex-wrap gap-2">
        <Link
          href={primaryHref}
          className="rounded-full bg-[#1A4FBF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1A4FBF]"
        >
          {primaryLabel}
        </Link>
        {cities.map((metro) => (
          <Link
            key={metro.href}
            href={metro.href}
            className="rounded-full bg-[#F1F5F9] px-4 py-2 text-sm font-semibold text-[#1A4FBF] ring-1 ring-slate-200 hover:bg-blue-50"
          >
            {metro.name}
          </Link>
        ))}
      </nav>
    </section>
  );
}
