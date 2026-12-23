"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Check } from "lucide-react";
import type { Step } from "@/content/site";
import { AssemblyScene } from "./AssemblyScene";
import styles from "./Process.module.css";

const interval = [5200, 4600, 5000, 5500, 5300];
const travel = 1350;
const readTime = 7000;

// Концы линии закреплены на кнопках. Гребень мягко появляется и затухает.
function wavePath(center: number) {
  const scale = 12 * Math.min(1, center / 14, (100 - center) / 10);
  let d = "";
  for (let x = 0; x <= 100; x += 2) {
    const t = (x - center) / 15;
    const amplitude = scale * Math.min(1, x / 6, (100 - x) / 6);
    const y = 16 - amplitude * (1 - 2 * t * t) * Math.exp(-t * t);
    d += (x ? "L" : "M") + x + " " + y.toFixed(2);
  }
  return d;
}

function Wave() {
  const id = useId();
  const path = useRef<SVGPathElement>(null);
  const fill = useRef<SVGRectElement>(null);
  useEffect(() => {
    const start = performance.now();
    let frame = 0;
    function draw(now: number) {
      const t = Math.max(0, Math.min(1, (now - start) / travel));
      const center = 50 * (1 - Math.cos(Math.PI * t));
      path.current?.setAttribute("d", wavePath(center));
      fill.current?.setAttribute("width", String(center));
      if (t < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <svg aria-hidden className={styles.wave} viewBox="0 0 100 24" preserveAspectRatio="none">
      <defs>
        <path ref={path} id={id} d="M0 16H100" fill="none" vectorEffect="non-scaling-stroke" />
        <clipPath id={id + "-progress"}><rect ref={fill} width="0" height="24" /></clipPath>
      </defs>
      <use href={"#" + id} stroke="#7e9ab4" />
      <use href={"#" + id} stroke="currentColor" strokeWidth="2" clipPath={`url(#${id}-progress)`} />
    </svg>
  );
}

export function ProcessWave({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hover, setHover] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reading, setReading] = useState(false);
  const [traveling, setTraveling] = useState(false);
  const last = steps.length - 1;
  const running = visible && !reduced && !hover && !keyboard && !touching;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    function sync() {
      setVisible(inView && !document.hidden);
      setReduced(media.matches);
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .25;
      sync();
    }, { threshold: .25 });
    observer.observe(root.current!);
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
    setTraveling(false);
    if (!running || last < 1) return;
    // Ручной выбор оставляет время на чтение, затем цикл идёт с этого места.
    const duration = reading ? readTime : (interval[stage] ?? 5000);
    const wave = stage < last && window.matchMedia("(min-width: 48rem)").matches
      ? window.setTimeout(() => setTraveling(true), duration - travel)
      : undefined;
    const timer = window.setTimeout(() => {
      setTraveling(false);
      setReading(false);
      setStage(stage === last ? 0 : stage + 1);
    }, duration);
    return () => {
      window.clearTimeout(wave);
      window.clearTimeout(timer);
    };
  }, [running, last, stage, reading]);

  function select(index: number) {
    setReading(true);
    setStage(index);
  }

  // На телефоне все тексты и рисунки остаются в одном прокручиваемом списке.
  // При переходе с конца в начало не проматываем назад промежуточные этапы.
  useEffect(() => {
    const track = list.current!;
    const target = track.children[stage] as HTMLElement;
    let width = track.clientWidth;
    function align(smooth: boolean) {
      if (track.scrollWidth <= width) return;
      const gap = Math.abs(track.scrollLeft - target.offsetLeft);
      track.scrollTo({ left: target.offsetLeft, behavior: smooth && gap < width * 1.2 ? "smooth" : "instant" });
    }
    align(!reduced);

    // При смене ориентации одна и та же кнопка и иллюстрация остаются выбранными.
    const observer = new ResizeObserver(() => {
      if (width === track.clientWidth) return;
      width = track.clientWidth;
      align(false);
    });
    observer.observe(track);

    let settle: number | undefined;
    function scroll() {
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        if (track.scrollWidth <= track.clientWidth) return;
        const index = Math.max(0, Math.min(last, Math.round(track.scrollLeft / track.clientWidth)));
        if (index !== stage) select(index);
      }, 150);
    }
    track.addEventListener("scroll", scroll, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", scroll);
      window.clearTimeout(settle);
    };
  }, [stage, last, reduced]);

  return (
    <div ref={root} className={styles.sequence}
      style={{ "--steps": steps.length } as CSSProperties}
      data-visible={visible || undefined} data-reading={reading || undefined}>
      <div role="group" aria-label="Выбрать этап работы" className={styles.rail}
        onFocus={event => setKeyboard(event.target.matches(":focus-visible"))}
        onBlur={() => setKeyboard(false)}
        onPointerLeave={() => setHover(false)}>
        {steps.map((step, i) => (
          <button type="button" key={step.title}
            aria-label={`Этап ${i + 1}. ${step.title}`}
            aria-controls={`process-step-${i}`}
            aria-current={stage === i ? "step" : undefined}
            data-passed={i < stage || undefined}
            onPointerMove={event => {
              if (event.pointerType !== "mouse") return;
              setHover(true);
              if (i !== stage) {
                setReading(false);
                setStage(i);
              }
            }}
            onClick={() => select(i)}>
            <span className={styles.number}>
              {i + 1}
              {i < last && traveling && stage === i && <Wave />}
            </span>
          </button>
        ))}
      </div>
      <ol className={styles.steps} ref={list}
        onTouchStart={() => setTouching(true)}
        onTouchEnd={() => setTouching(false)}
        onTouchCancel={() => setTouching(false)}>
        {steps.map((step, i) => (
          <li key={step.title} id={`process-step-${i}`} data-active={stage === i || undefined}>
            <div className={styles.art} aria-hidden>
              <AssemblyScene stage={i} />
              {i === last && <span className={styles.done}><Check size={15} strokeWidth={3} />Готово!</span>}
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
