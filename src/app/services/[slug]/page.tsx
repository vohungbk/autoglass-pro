import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceDetail } from "@/components/services/service-detail";
import { getService, serviceHref, services, type Service } from "@/content/services";
import { pageMetadata, pageStructuredData } from "@/lib/seo";

type ServicePageProps = { params: Promise<{ slug: string }> };

/** Only the 11 services in the content data have a page. Any other slug is a 404 (FR-GLOBAL-041). */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

/** Metadata and page structured data share one source. */
function serviceSeo(service: Service) {
  return {
    path: serviceHref(service.slug),
    title: `${service.name} | AutoGlass Pro`,
    description: service.metaDescription,
  };
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata(serviceSeo(service));
}

/** Service detail page, built from the content data (FR-SERVICE-010). */
export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd data={pageStructuredData(serviceSeo(service))} />
      <ServiceDetail service={service} />
    </>
  );
}
