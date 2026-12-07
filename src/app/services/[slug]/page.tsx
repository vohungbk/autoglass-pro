import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { getService, services } from "@/content/services";

type ServicePageProps = { params: Promise<{ slug: string }> };

/** Only the 11 services in the content data have a page. Any other slug is a 404 (FR-GLOBAL-041). */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.name} | AutoGlass Pro`,
    description: service.metaDescription,
  };
}

/** Service detail page, built from the content data (FR-SERVICE-010). */
export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
