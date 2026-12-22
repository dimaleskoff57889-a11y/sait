import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { DeckItem } from "./PhotoDeck";
import { DeckArt } from "./DeckArt";
import styles from "./About.module.css";

type Selection = {
  items: DeckItem[];
  selected: number;
  show: (index: number) => void;
};

function label(item: DeckItem) {
  return item.caption ?? item.alt ?? "Фотография";
}

export function DeckPreviews({ items, selected, show, previous, next }: Selection & {
  previous: () => void;
  next: () => void;
}) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = track.current!;
    const thumb = rail.children[selected] as HTMLElement;
    if (thumb.offsetLeft < rail.scrollLeft) rail.scrollLeft = thumb.offsetLeft;
    else if (thumb.offsetLeft + thumb.offsetWidth > rail.scrollLeft + rail.clientWidth) {
      rail.scrollLeft = thumb.offsetLeft + thumb.offsetWidth - rail.clientWidth;
    }
  }, [selected]);

  return (
    <div className={styles.controls}>
      <button type="button" onClick={previous} aria-label="Предыдущее фото"><ArrowLeft aria-hidden /></button>
      <div className={styles.track} ref={track}>
        {items.map((item, index) => (
          <button key={index} aria-label={label(item)} type="button" aria-pressed={selected === index}
            title={label(item)} onClick={() => show(index)}>
            {item.src
              ? <img src={item.src} alt="" style={{ objectPosition: item.focus }} loading="lazy" draggable={false} />
              : item.art && <DeckArt kind={item.art} />}
          </button>
        ))}
      </div>
      <button type="button" onClick={next} aria-label="Следующее фото"><ArrowRight aria-hidden /></button>
      <span className="sr-only" aria-live="polite">{label(items[selected])}</span>
    </div>
  );
}
