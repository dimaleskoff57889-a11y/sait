import Link from "next/link";
import { ArrowRight, ChevronRight, Clock3, MapPin } from "lucide-react";
import { site, has } from "@/content/site";
import { servicePages, servicePath, type ServiceWithPage } from "@/content/seo";
import { ContactButtons } from "./ContactButtons";
import { Stats } from "./Stats";
import { LiftDiagram } from "./LiftDiagram";
import styles from "./Hero.module.css";

export function Hero({ service }: { service?: ServiceWithPage }) {
  const { subject } = site.hero;
  const heading = service?.page.h1 ?? `${site.hero.title} ${subject}`;
  const highlight = subject && heading.endsWith(" " + subject);
  const repair = service ? undefined : servicePages.find(({ page }) => page.objectsWork === "ремонт");

  return (
    <section id="top" className={styles.hero}>
      {has(site.hero.photo) && (
        <img src={`/photos/${site.hero.photo}`} alt="" className="absolute inset-0 size-full object-cover opacity-20" />
      )}
      <div className={styles.grid} aria-hidden />
      <div className={styles.layout}>
        <div className={styles.intro}>
          {service && (
            <nav aria-label="Навигационная цепочка" className={`hero-in ${styles.trail}`}>
              <Link href="/">Главная</Link>
              <ChevronRight size={14} aria-hidden />
              <span aria-current="page">{service.title}</span>
            </nav>
          )}
          <div className={`hero-in ${styles.location}`}>
            <MapPin size={17} aria-hidden />
            <span>{site.geo.main}</span>
            {has(site.geo.trips) && <span>{site.geo.trips}</span>}
          </div>
          <h1 className={`hero-in ${styles.title}`} data-service={service?.page.objectsWork}>
            {highlight ? <>{heading.slice(0, -subject.length)}<span>{subject}</span></> : heading}
          </h1>
          <div className={`hero-in ${styles.contact}`}>
            <ContactButtons size="lg" />
            {has(site.contacts.hours) && (
              <p className={styles.hours}><Clock3 size={15} aria-hidden />Звонки {site.contacts.hours}</p>
            )}
            {service?.page.contactHint && (
              <p className={styles.contactHint}>{service.page.contactHint}</p>
            )}
            {repair && (
              <Link href={servicePath(repair)} className={styles.serviceLink}>
                {repair.page.h1} <ArrowRight size={17} aria-hidden />
              </Link>
            )}
          </div>
        </div>
        <div className={styles.diagram}>
          <LiftDiagram page={service?.page} />
        </div>
        <Stats />
      </div>
      <div className="hazard-march h-1 w-full" aria-hidden />
    </section>
  );
}
