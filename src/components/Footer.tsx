import Link from "next/link";
import { ArrowUpRight, CircleDot, Phone, ShieldCheck } from "lucide-react";
import { site, has } from "@/content/site";
import { servicePages, servicePath } from "@/content/seo";
import { LogoMark } from "./LogoMark";
import { WorkDrawing } from "./WorkDrawing";
import { Workshop } from "./Workshop";
import styles from "./Footer.module.css";

function BackToTop() {
  return (
    <a className={styles.up} href="#top">
      Наверх
      <svg aria-hidden viewBox="0 0 42 46" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 8v29M37 8v29M2 8h6m26 0h6M2 37h6m26 0h6"
          stroke="#7394af" strokeWidth="1.5" />
        <g>
          <path d="m13 21 8-8 8 8m-8-7v14" stroke="currentColor" strokeWidth="2.6" />
          <rect x="3" y="32" width="36" height="6" rx="1" fill="#ffb31c" />
          <path d="m8 38 4-6h5l-4 6zm10 0 4-6h5l-4 6zm10 0 4-6h5l-4 6z" fill="#162435" />
        </g>
      </svg>
    </a>
  );
}

function ServiceName({ title }: { title: string }) {
  const { subject } = site.hero;
  if (!subject || !title.endsWith(" " + subject)) return <span>{title}</span>;
  return (
    <span>
      {title.slice(0, -subject.length)}
      <span className={styles.subject}>{subject}</span>
    </span>
  );
}

export function Footer({ current }: { current?: string }) {
  const { form, fullName, shortName, inn, ogrnip } = site.legal;
  const name = has(fullName) ? [form, fullName].filter(has).join(" ") : shortName;
  const details = [has(inn) && `ИНН ${inn}`, has(ogrnip) && `ОГРНИП ${ogrnip}`]
    .filter(Boolean).join(" · ");

  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.layout}>
        <div className={styles.owner}>
          <div className={styles.identity}>
            <Link href="/" aria-label="На главную" className={`group ${styles.logo}`}>
              <LogoMark size={60} />
            </Link>
            <div>
              {has(name) && <p className={styles.name}>{name}</p>}
              {details && <p className={styles.details}>{details}</p>}
              <a className={styles.phone} href={`tel:${site.contacts.phoneRaw}`}>
                <Phone aria-hidden size={17} />
                {site.contacts.phoneDisplay}
              </a>
            </div>
          </div>
          <Workshop />
        </div>

        <div className={styles.directory}>
          <div className={styles.heading}>
            {servicePages.length > 0 && <h2 id="footer-services">Услуги</h2>}
            <span className={styles.rule} aria-hidden />
            <BackToTop />
          </div>
          {servicePages.length > 0 && (
            <nav aria-labelledby="footer-services">
              <ul className={styles.services}>
                {servicePages.map((s) => {
                  const active = s.page.slug === current;
                  const Marker = active ? CircleDot : ArrowUpRight;
                  return (
                    <li key={s.page.slug}>
                      <Link
                        href={servicePath(s)}
                        className={styles.service}
                        aria-current={active ? "page" : undefined}
                      >
                        <WorkDrawing kind={s.page.objectsWork} className={styles.art} />
                        <ServiceName title={s.page.h1} />
                        <Marker className={styles.marker} size={19} aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>

        <div className={styles.legal}>
          <p>© {new Date().getFullYear()}. Сайт носит информационный характер и не является публичной офертой.</p>
          <Link href="/privacy" className={styles.policy}>
            <ShieldCheck aria-hidden size={17} />
            Политика обработки персональных данных
          </Link>
        </div>
      </div>
    </footer>
  );
}
