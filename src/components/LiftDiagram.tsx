import { servicePages, servicePath } from "@/content/seo";
import { site, type ServicePage } from "@/content/site";
import { LiftExplorer } from "./LiftExplorer";

export function LiftDiagram({ page }: { page?: ServicePage }) {
  const parts = site.liftParts.map(({ id, title, text, work }) => {
    const service = servicePages.find((s) => s.page.objectsWork === work);
    const local = service && page?.slug === service.page.slug;
    return {
      id, title, text,
      href: !service ? "#contacts" : local ? "#includes" : servicePath(service),
      link: !service ? "Обсудить задачу" : local ? "Что входит в работу" : service.page.linkText,
    };
  });

  const initial = site.liftParts.find((p) => p.work === page?.objectsWork)?.id;
  return <LiftExplorer parts={parts} initial={initial} compact={!!page} />;
}
