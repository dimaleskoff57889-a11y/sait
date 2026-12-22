import { ArrowDownRight } from "lucide-react";
import { site, has } from "@/content/site";
import { CountUp } from "./CountUp";
import styles from "./Hero.module.css";

export function Stats() {
  const items = site.stats.filter(s => has(s.value));
  if (!items.length) return null;
  return (
    <ul className={`hero-in ${styles.stats}`}>
      {items.map((s) => (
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
  );
}
