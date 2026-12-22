import { site, has, type WorkKind } from "@/content/site";
import { Section } from "./Section";
import { ObjectsShowcase } from "./ObjectsShowcase";

export function Objects({ initialFilter }: { initialFilter?: WorkKind }) {
  if (!has(site.objects)) return null;

  return (
    <Section
      id="objects"
      dark
      title="Портфолио"
      lead="Выберите объект, чтобы посмотреть состав работ."
    >
      <ObjectsShowcase key={initialFilter ?? "all"} objects={site.objects} initialFilter={initialFilter} />
    </Section>
  );
}
