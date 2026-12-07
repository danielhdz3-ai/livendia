import { PackComercialSeoLanding } from "@/components/pack-comercial-seo-landing";
import { getMarketingPublicServices } from "@/lib/catalog";
import { PACK_ARRAS_REVISION_COMPRADOR_LANDING } from "@/lib/pack-comercial-landings";
import { getSiteUrl } from "@/lib/site-url";
import type { Metadata } from "next";

/** Estático hasta el siguiente deploy (evita ISR Reads/Writes en Hobby). */
export const revalidate = false;

const config = PACK_ARRAS_REVISION_COMPRADOR_LANDING;

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  keywords: [...config.keywords],
  alternates: { canonical: `${getSiteUrl()}${config.path}` },
  openGraph: {
    title: config.metaTitle,
    description: config.metaDescription,
    url: `${getSiteUrl()}${config.path}`,
    locale: "es_ES",
    type: "website",
  },
};

export default async function PackArrasRevisionCompradorPage() {
  const services = getMarketingPublicServices();
  const servicesBySlug = Object.fromEntries(
    config.serviceSlugs
      .map((slug) => {
        const s = services.find((x) => x.slug === slug);
        return s ? [slug, s] : null;
      })
      .filter(Boolean) as [string, (typeof services)[number]][],
  );

  return <PackComercialSeoLanding config={config} servicesBySlug={servicesBySlug} />;
}