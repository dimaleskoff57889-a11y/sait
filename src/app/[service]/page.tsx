import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { JsonLd } from "@/components/JsonLd";
import {
  breadcrumbSchema,
  businessSchema,
  graph,
  pageMetadata,
  servicePages,
  servicePath,
  serviceSchema,
} from "@/content/seo";

/**
 * Страницы услуг: topmontaz.ru/montazh-gruzovyh-podemnikov/ и т. д. (SEO, 30.09).
 * Какие страницы есть — решает site.services[].page; при сборке каждая
 * превращается в отдельный HTML-файл, других адресов этот маршрут не отдаёт.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ service: s.page.slug }));
}

type Props = { params: Promise<{ service: string }> };

const find = (slug: string) => servicePages.find((s) => s.page.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = find((await params).service);
  if (!service) return {};
  return pageMetadata({
    path: servicePath(service),
    title: service.page.seoTitle,
    description: service.page.seoDescription,
  });
}

export default async function ServiceRoute({ params }: Props) {
  const service = find((await params).service);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={graph(
          businessSchema(),
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Главная", path: "/" },
            { name: service.title, path: servicePath(service) },
          ]),
        )}
      />
      <LandingPage service={service} />
    </>
  );
}
