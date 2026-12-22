import { site, has } from "@/content/site";
import { servicePath } from "@/content/seo";
import { ServicesShaft } from "./ServicesShaft";
import styles from "./ServicesShaft.module.css";

export function Services({ current }: { current?: string }) {
  const id = current ? "other-services" : "services";
  const floors = site.services.flatMap(({ title, text, page }, index) => {
    if (current && (!page || page.slug === current)) return [];
    return [{
      number: index + 1,
      title,
      text,
      kind: page?.objectsWork,
      href: page ? servicePath({ page }) : undefined,
    }];
  });
  if (!floors.length) return null;

  return (
    <section id={id} aria-labelledby="services-title" className={styles.section}>
      <div className={styles.layout}>
        <ServicesShaft floors={floors} heading={current ? "Другие работы" : "Что делаю"} />

        {!current && has(site.brands) && (
          <div className="mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-steel-300">
              Марки, с которыми работаю
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {site.brands.map((b) => (
                <li key={b} className="text-base font-semibold">{b}</li>
              ))}
            </ul>
          </div>
        )}
        {!current && has(site.notDoing) && (
          <p className="mt-8 rounded-xl border border-steel-600 p-4 text-sm text-steel-200">
            <span className="font-semibold">Не берусь за:</span>{" "}
            {site.notDoing.join(", ")}.
          </p>
        )}
      </div>
    </section>
  );
}
