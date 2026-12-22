import { CalendarCheck, Clock } from "lucide-react";
import { has, site } from "@/content/site";
import { ProcessWave } from "./ProcessWave";
import styles from "./Process.module.css";

export function Process() {
  const { responseTime, weekends } = site.terms;
  const rows = [
    { icon: Clock, label: "Выезд", value: responseTime },
    { icon: CalendarCheck, label: "График", value: weekends },
  ].filter((r) => has(r.value));

  if (!has(site.process) && rows.length === 0 && !has(site.prices)) return null;

  return (
    <section id="process" aria-labelledby="process-title" className={styles.section}>
      <div className={styles.layout}>
        <h2 id="process-title" className={styles.title}>Как работаю</h2>
        {has(site.process) && <ProcessWave steps={site.process} />}

        {rows.length > 0 && (
          <dl className={styles.terms}>
            {rows.map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <dt><Icon size={20} aria-hidden />{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {has(site.prices) && (
          <div className={styles.prices}>
            <table>
              <tbody>
                {site.prices.map((p) => (
                  <tr key={p.title}>
                    <th scope="row">{p.title}</th>
                    <td>{p.from}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>Точная стоимость — после осмотра объекта.</p>
          </div>
        )}
      </div>
    </section>
  );
}
