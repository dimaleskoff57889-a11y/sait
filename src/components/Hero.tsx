import { ArrowDownRight, Clock3, MapPin } from "lucide-react";
import { site, has } from "@/content/site";
import { ContactButtons } from "./ContactButtons";
import { CountUp } from "./CountUp";
import { LiftDiagram } from "./LiftDiagram";
import styles from "./Hero.module.css";

export function Hero() {
  const { title, subject } = site.hero;

  return (
    <section id="top" className={styles.hero}>
      {has(site.hero.photo) && (
        <img src={`/photos/${site.hero.photo}`} alt="" className="absolute inset-0 size-full object-cover opacity-20" />
      )}
      <div className={styles.grid} aria-hidden />
      <div className={styles.layout}>
        <div className={styles.intro}>
          <div className={`hero-in ${styles.location}`}>
            <MapPin size={17} aria-hidden />
            <span>{site.geo.main}</span>
            {has(site.geo.trips) && <span>{site.geo.trips}</span>}
          </div>
          <h1 className={`hero-in ${styles.title}`}>
            {title}{" "}<span>{subject}</span>
          </h1>
          <div className={`hero-in ${styles.contact}`}>
            <ContactButtons size="lg" />
            {has(site.contacts.hours) && (
              <p><Clock3 size={15} aria-hidden />Звонки {site.contacts.hours}</p>
            )}
          </div>
        </div>
        <div className={styles.diagram}>
          <LiftDiagram />
        </div>
        <ul className={`hero-in ${styles.stats}`}>
          {site.stats.filter((s) => has(s.value)).map((s) => (
            <li key={s.label}>
              <a href={s.href}>
                <strong>
                  {s.countUp ? <CountUp value={s.value} /> : s.value}
                  <ArrowDownRight aria-hidden size={16} />
                </strong>
                <span>{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="hazard-march h-1 w-full" aria-hidden />
    </section>
  );
}
