"use client";

import { memo, useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play, X } from "lucide-react";
import type { Equipment } from "@/content/site";
import { EquipmentDrawing } from "./EquipmentDrawing";
import styles from "./EquipmentGuide.module.css";

const rest = .58;
const cycle = 8200;

// У всех трёх схем одна фаза. Останавливаем отсчёт за экраном и в скрытой вкладке.
function useLiftMotion(enlarged: boolean, playing: boolean) {
  const panel = useRef<HTMLUListElement>(null);
  const phase = useRef(Math.acos(1 - 2 * rest));
  const [height, setHeight] = useState(rest);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let last = 0;

    function tick(now: number) {
      if (last) phase.current += (now - last) * 2 * Math.PI / cycle;
      last = now;
      setHeight((1 - Math.cos(phase.current)) / 2);
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      const run = enlarged ? playing : visible && !media.matches;
      if (run && !document.hidden) frame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(panel.current!);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
    };
  }, [enlarged, playing]);

  return { panel, height };
}

const Model = memo(EquipmentDrawing);

export function EquipmentExplorer({ items }: { items: Equipment[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<{ item: Equipment; height: number } | null>(null);
  const [playing, setPlaying] = useState(false);
  const { panel, height } = useLiftMotion(!!detail, playing);

  useEffect(() => {
    if (detail) dialog.current!.showModal();
  }, [detail]);

  return (
    <>
      <ul className={styles.models} ref={panel}>
        {items.map(item => (
          <li key={item.kind} className={styles.model}>
            <div className={styles.drawing}>
              <Model item={item} progress={detail?.height ?? height} />
              <button type="button" aria-haspopup="dialog" aria-label={`Увеличить схему «${item.title}»`}
                onClick={() => setDetail({ item, height })}>
                <span><Maximize2 size={17} aria-hidden /></span>
              </button>
            </div>
            <div className={styles.caption}>
              <h3>{item.title}</h3>
              <p>{item.hint}</p>
            </div>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-labelledby="equipment-detail-title" className={styles.dialog}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onClose={() => {
          setPlaying(false);
          setDetail(null);
        }}>
        {detail && <div className={styles.sheet}>
          <div className={styles.head}>
            <h3 id="equipment-detail-title">{detail.item.title}</h3>
            <button type="button" aria-label="Закрыть схему" onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden />
            </button>
          </div>
          <Model item={detail.item} progress={height} />
          <p>{detail.item.hint}</p>
          <button type="button" className={styles.play} onClick={() => setPlaying(value => !value)}>
            {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
            {playing ? "Пауза" : "Пуск"}
          </button>
        </div>}
      </dialog>
    </>
  );
}
