import { site, has } from "@/content/site";
import { EquipmentExplorer } from "./EquipmentExplorer";
import styles from "./EquipmentGuide.module.css";

export function EquipmentSection() {
  if (!has(site.equipment)) return null;

  return (
    <section id="equipment" className={styles.section} aria-labelledby="equipment-title">
      <div className={styles.layout}>
        <h2 className={styles.title} id="equipment-title">
          <span>Узнайте свой подъёмник</span>
        </h2>
        <p className={styles.lead}>Поднимите груз и сравните, как работают три механизма.</p>
        <EquipmentExplorer items={site.equipment} />
      </div>
    </section>
  );
}
