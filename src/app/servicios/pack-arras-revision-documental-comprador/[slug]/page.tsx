import { PackComercialSeoLanding } from "@/components/pack-comercial-seo-landing";
import { getMarketingPublicServices } from "@/lib/catalog";
import { PACK_ARRAS_REVISION_COMPRADOR_SLUGS } from "@/lib/catalog.public";
import {
  getPublishedPackArrasRevisionCompradorLocalSlugs,
  isPackArrasRevisionCompradorLocalSlugPublished,
  toPackArrasRevisionCompradorLocalConfig,
} from "@/lib/pack-comercial-local-cities";
import { getSiteUrl } from "@/lib/site-url";
import { dedupeBrandTitle } from "@/lib/seo-title";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return getPublishedPackArrasRevisionCompradorLocalSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isPackArrasRevisionCompradorLocalSlugPublished(slug)) return {};
  const config = toPackArrasRevisionCompradorLocalConfig(slug);
  if (!config) return {};

  const canonical = `${getSiteUrl()}${config.path}`;
  return {
    title: dedupeBrandTitle(config.metaTitle),
    description: config.metaDescription,
    keywords: [...config.keywords],
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title: config.metaTitle,
      description: config.metaDescription,
      url: canonical,
      locale: "es_ES",
      type: "website",
      images: [{ url: config.heroImage, alt: config.heroImageAlt }],
    },
  };
}

export default async function PackArrasRevisionCompradorLocalPage({ params }: Props) {
  const { slug } = await params;
  if (!isPackArrasRevisionCompradorLocalSlugPublished(slug)) notFound();
  const config = toPackArrasRevisionCompradorLocalConfig(slug);
  if (!config) notFound();

  const services = getMarketingPublicServices();
  const servicesBySlug = Object.fromEntries(
    PACK_ARRAS_REVISION_COMPRADOR_SLUGS.map((s) => {
      const svc = services.find((x) => x.slug === s);
      return svc ? [s, svc] : null;
    }).filter(Boolean) as [string, (typeof services)[number]][],
  );

  return <PackComercialSeoLanding config={config} servicesBySlug={servicesBySlug} />;
}