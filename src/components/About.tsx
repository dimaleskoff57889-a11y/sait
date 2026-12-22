import { site, has } from "@/content/site";
import { MasterArtwork, MasterDetail } from "./MasterArtwork";
import { PhotoDeck, type DeckItem } from "./PhotoDeck";
import styles from "./About.module.css";

/**
 * Заглушки для стопки фото, пока настоящих нет: рисунки в стиле чертежа
 * (DeckArt) под каждую подпись. Подписи подсказывают, какие фото сюда
 * просить (см. раздел «Фото» в SITE.md). Фото с той же подписью встаёт на
 * место заглушки.
 */
const PLACEHOLDERS: DeckItem[] = [
  { caption: "Бригада за работой", art: "brigade" },
  { caption: "Готовый подъёмник", art: "lift" },
  { caption: "Монтаж на объекте", art: "install" },
  { caption: "Шкаф управления", art: "cabinet" },
];

export function About() {
  const { firstName, lastName, text, facts } = site.about;
  if (!has(text) && !has(facts) && !has(site.story)) return null;

  // Портрет — первым в стопке, за ним фото из галереи
  const portrait: DeckItem[] = has(site.about.photo)
    ? [{ src: `/photos/${site.about.photo}`, caption: `${firstName} ${lastName}`, alt: site.legal.fullName }]
    : [];
  const gallery: DeckItem[] = site.gallery.map((g) => ({
    src: `/photos/${g.file}`,
    caption: g.caption ?? g.alt ?? "Фото с объекта",
    alt: g.alt,
    focus: g.focus,
  }));
  // После настоящих фото идут заглушки — кроме тех, чьё фото уже есть
  // (подпись совпадает). Настоящие фото первыми — их видно сразу, сверху стопки.
  // До 02.10 заглушки показывались только в черновике и пропали со снятием
  // draft 30.09; владелец вернул их: фото будут, места под них нужны.
  const shot = new Set(gallery.map((g) => g.caption));
  const deck = [
    ...portrait,
    ...gallery,
    ...PLACEHOLDERS.filter((p) => !shot.has(p.caption)),
  ];

  return (
    <section id="about" aria-labelledby="about-title" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.profile}>
          <h2 className={styles.heading} id="about-title">О мастере</h2>
          <div className={styles.identity}>
            <h3>{firstName} <span>{lastName}</span></h3>
            <MasterArtwork />
          </div>
          {has(text) && <p className={styles.intro}>{text}</p>}
          {has(site.story) && <blockquote className={styles.story}>{site.story}</blockquote>}
          <ul className={styles.facts}>
            {facts.map(({ icon, title, text }) => (
              <li key={icon}>
                <MasterDetail icon={icon} />
                <div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.gallery}>
          <PhotoDeck items={deck} aspect="aspect-[2/3]" tone="dark" pagination="previews"
            label="Фотографии и иллюстрации работ" />
        </div>
      </div>
    </section>
  );
}
