import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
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

function Picture({ item, miniature = false }: { item: DeckItem; miniature?: boolean }) {
  if (item.src) {
    return <img src={item.src} alt={miniature ? "" : item.alt ?? label(item)}
      style={{ objectPosition: item.focus }} loading={miniature ? "lazy" : "eager"} draggable={false} />;
  }
  return item.art && <DeckArt kind={item.art} />;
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
            <Picture item={item} miniature />
          </button>
        ))}
      </div>
      <button type="button" onClick={next} aria-label="Следующее фото"><ArrowRight aria-hidden /></button>
      <span className="sr-only" aria-live="polite">{label(items[selected])}</span>
    </div>
  );
}

export function DeckViewer({ items, selected, show, dismiss }: Selection & { dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const item = items[selected];
  const shift = (by: number) => show((selected + by + items.length) % items.length);

  useEffect(() => {
    dialog.current!.showModal();
  }, []);

  return (
    <dialog ref={dialog} className={styles.viewer} aria-labelledby="gallery-caption"
      onClose={dismiss}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={event => {
        if (event.key === "ArrowRight") shift(1);
        if (event.key === "ArrowLeft") shift(-1);
      }}>
      <div className={styles.large}>
        <div className={styles.bar}>
          <span id="gallery-caption" aria-live="polite">{label(item)}</span>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Закрыть просмотр">
            <X size={21} aria-hidden />
          </button>
        </div>
        <div className={styles.frame}
          onPointerDown={event => {
            event.currentTarget.setPointerCapture(event.pointerId);
            start.current = event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
          }}
          onPointerCancel={() => { start.current = null; }}
          onPointerUp={event => {
            if (!start.current) return;
            const dx = event.clientX - start.current.x;
            const dy = event.clientY - start.current.y;
            start.current = null;
            if (Math.abs(dx) > Math.max(50, Math.abs(dy))) shift(dx > 0 ? -1 : 1);
          }}>
          <Picture item={item} />
        </div>
        {items.length > 1 && <div className={styles.pager}>
          <button type="button" onClick={() => shift(-1)} aria-label="Предыдущее фото"><ArrowLeft aria-hidden /></button>
          <button type="button" onClick={() => shift(1)} aria-label="Следующее фото"><ArrowRight aria-hidden /></button>
        </div>}
      </div>
    </dialog>
  );
}
