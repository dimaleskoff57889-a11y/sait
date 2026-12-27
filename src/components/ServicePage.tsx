import { ArrowRight, Check, TriangleAlert } from "lucide-react";
import type { ServiceWithPage } from "@/content/seo";
import { has } from "@/content/site";
import { ServiceArtwork } from "./ServiceArtwork";
import { iconMap } from "./icons";
import styles from "./ServicePage.module.css";

function Checklist({ items, warning = false }: { items: string[]; warning?: boolean }) {
  const Mark = warning ? TriangleAlert : Check;
  return (
    <ul className={styles.list}>
      {items.map(item => (
        <li key={item}>
          <Mark aria-hidden size={18} />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Описание, признаки неполадок и состав работ остаются в HTML каждой услуги. */
export function ServiceDetails({ service }: { service: ServiceWithPage }) {
  const { intro, signs, includes, includesTitle, workNotes, objectsWork } = service.page;
  const groups = includes.filter(group => has(group.items));
  const Icon = iconMap[service.icon];

  return (
    <>
      <section className={styles.summary}>
        <div className={styles.overview}>
          <ServiceArtwork kind={objectsWork} />
          <div>
            <h2>{service.title}</h2>
            {intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>
      {signs && has(signs.items) && (
        <section id="signs" className={styles.signs}>
          <div className={styles.layout}>
            <h2 className={styles.title}>
              <TriangleAlert aria-hidden />{signs.title}
            </h2>
            <Checklist items={signs.items} warning />
          </div>
        </section>
      )}
      {groups.length > 0 && (
        <section id="includes" className={styles.includes}>
          <div className={styles.layout}>
            <h2 className={styles.title}>
              <Icon aria-hidden />{includesTitle ?? (groups.length === 1 ? groups[0].title : "Что входит в работу")}
            </h2>
            <p>Механическую и электрическую часть делает одна бригада — у каждого специалиста есть необходимые допуски.</p>
            {workNotes && signs && has(signs.items) && (
              <a className={styles.detailLink} href="#signs">
                {signs.linkText ?? "Признаки неисправности"} <ArrowRight size={16} aria-hidden />
              </a>
            )}
            <div className={styles.groups}>
              {groups.map(group => (
                <div key={group.title}>
                  {groups.length > 1 && <h3>{group.title}</h3>}
                  <Checklist items={group.items} />
                </div>
              ))}
            </div>
            {workNotes && workNotes.length > 0 && (
              <div className={styles.assessment}>
                {workNotes.map(({ title, text }) => (
                  <div key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
