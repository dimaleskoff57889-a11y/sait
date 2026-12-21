import { site, has } from "@/content/site";
import { Section } from "./Section";
import { ObjectsShowcase } from "./ObjectsShowcase";

export function Objects() {
  if (!has(site.objects)) return null;

  return (
    <Section
      id="objects"
      dark
      title="Портфолио"
      lead="Выберите объект, чтобы посмотреть состав работ."
    >
      <ObjectsShowcase objects={site.objects} filterable />
    </Section>
  );
}
