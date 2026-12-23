import { Mail } from "lucide-react";
import { has, site } from "@/content/site";
import { ContactButtons } from "./ContactButtons";
import { CallHours, ServiceArea, ServiceVan } from "./ContactArtwork";
import styles from "./Contacts.module.css";

export function Contacts() {
  const { hours, email } = site.contacts;

  return (
    <section id="contacts" aria-labelledby="contacts-title" className={styles.section}>
      <div className={styles.layout}>
        <h2 id="contacts-title" className={styles.title}>Связаться</h2>
        <p className={styles.lead}>
          Опишите задачу по телефону или в сообщении. Сориентирую по срокам и стоимости.
        </p>
        <ContactButtons size="lg" withLabels />
        <dl className={styles.details}>
          {has(hours) && (
            <div>
              <dt><CallHours />Когда звонить</dt>
              <dd>{hours.charAt(0).toUpperCase() + hours.slice(1)}</dd>
            </div>
          )}
          <div>
            <dt><ServiceArea />{site.geo.main}</dt>
            {has(site.geo.extra) && <dd>{site.geo.extra}</dd>}
          </div>
          {has(email) && (
            <div>
              <dt><Mail aria-hidden />Почта</dt>
              <dd><a href={`mailto:${email}`}>{email}</a></dd>
            </div>
          )}
        </dl>
        <ServiceVan />
      </div>
    </section>
  );
}
