"use client";

import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown, ChevronUp, Maximize2, Pause, Play, X } from "lucide-react";
import type { Equipment } from "@/content/site";
import { EquipmentDrawing } from "./EquipmentDrawing";
import styles from "./EquipmentGuide.module.css";

type Motion = "demo" | "up" | "down";
const rest = .58;

// Все модели и оба пульта используют одну относительную высоту.
// Один показ при входе в раздел. Любое ручное действие отменяет его.
function useLiftComparison() {
  const panel = useRef<HTMLDivElement>(null);
  const position = useRef(rest);
  const [height, setHeight] = useState(rest);
  const [motion, setMotion] = useState<Motion | null>(null);
  const [paused, setPaused] = useState(false);
  const nextStop = useRef(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const interacted = useRef(false);

  function seek(value: number) {
    position.current = value;
    setHeight(value);
  }

  function stop() {
    interacted.current = true;
    setPaused(false);
    setMotion(null);
  }

  function move(to: Motion) {
    interacted.current = true;
    setPaused(false);
    nextStop.current = 0;
    if (reduced) {
      if (to !== "demo") seek(to === "up" ? 1 : 0);
    } else {
      setMotion(to);
    }
  }

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let readyForDemo = false;
    function sync() {
      const shown = inView && !document.hidden;
      setVisible(shown);
      setReduced(media.matches);
      if (media.matches) stop();
      if (shown && readyForDemo && !interacted.current) {
        interacted.current = true;
        setMotion("demo");
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      readyForDemo = entry.intersectionRatio >= .18;
      sync();
    }, { threshold: [0, .18] });
    observer.observe(panel.current!);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!motion || !visible || paused) return;
    const stops = motion === "demo" ? [1, 0, rest] : [motion === "up" ? 1 : 0];
    let start = position.current;
    let since = performance.now();
    let frame: number;
    function tick(now: number) {
      const end = stops[nextStop.current];
      const duration = Math.max(1, Math.abs(end-start) * (motion === "demo" ? 2000 : 930));
      const t = Math.min(1, Math.max(0, (now-since) / duration));
      seek(start + (end-start) * (.5 - .5*Math.cos(Math.PI*t)));
      if (t >= 1) {
        nextStop.current++;
        if (nextStop.current === stops.length) {
          nextStop.current = 0;
          setMotion(null);
          return;
        }
        since = now + 280;
        start = end;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [motion, visible, paused]);

  function toggle() {
    if (motion) setPaused(!paused);
    else move("demo");
  }

  return { panel, height, playing: !!motion && !paused, paused, toggle, move, stop, seek };
}

function Controls({ control }: { control: ReturnType<typeof useLiftComparison> }) {
  const { height, playing, paused, toggle, move, stop, seek } = control;
  const percent = Math.round(height * 100);
  return (
    <div className={styles.controls} role="group" aria-label="Управление подъёмом">
      <button type="button" className={styles.play} onClick={toggle}
        aria-label={playing ? "Приостановить движение" : paused ? "Продолжить движение" : "Показать подъём и спуск"}>
        {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
        <span>{playing ? "Пауза" : "Пуск"}</span>
      </button>
      <button type="button" aria-label="Опустить груз" onClick={() => move("down")}>
        <ChevronDown aria-hidden />
      </button>
      <div className={styles.ruler} style={{ "--position": percent+"%" } as CSSProperties}>
        <input type="range" min={0} max={100} value={percent}
          aria-label="Высота подъёма" aria-valuetext={percent+" %"}
          onPointerDown={stop} onChange={event => {
            stop();
            seek(event.currentTarget.valueAsNumber / 100);
          }} />
      </div>
      <button type="button" aria-label="Поднять груз" onClick={() => move("up")}>
        <ChevronUp aria-hidden />
      </button>
    </div>
  );
}

const Model = memo(function Model({ item, progress }: { item: Equipment; progress: number }) {
  return <EquipmentDrawing item={item} progress={progress} />;
});

export function EquipmentExplorer({ items }: { items: Equipment[] }) {
  const control = useLiftComparison();
  const dialog = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<{ item: Equipment; height: number } | null>(null);

  useEffect(() => {
    if (detail) dialog.current!.showModal();
  }, [detail]);

  return (
    <div ref={control.panel}>
      <Controls control={control} />
      <ul className={styles.models}>
        {items.map(item => (
          <li key={item.kind} className={styles.model}>
            <div className={styles.drawing}>
              <Model item={item} progress={detail?.height ?? control.height} />
              <button type="button" aria-haspopup="dialog" aria-label={`Увеличить схему «${item.title}»`}
                onClick={() => {
                  control.stop();
                  setDetail({ item, height: control.height });
                }}>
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
          control.stop();
          setDetail(null);
        }}>
        {detail && <div className={styles.sheet}>
          <div className={styles.head}>
            <h3 id="equipment-detail-title">{detail.item.title}</h3>
            <button type="button" aria-label="Закрыть схему" onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden />
            </button>
          </div>
          <Model item={detail.item} progress={control.height} />
          <p>{detail.item.hint}</p>
          <Controls control={control} />
        </div>}
      </dialog>
    </div>
  );
}
