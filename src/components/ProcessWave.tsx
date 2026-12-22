"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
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
  const path = useRef<SVGPathElement>(null);
  const line = useRef<SVGPathElement>(null);
  useEffect(() => {
    const start = performance.now();
    let frame = 0;
    function draw(now: number) {
      const t = Math.max(0, Math.min(1, (now - start) / travel));
      const center = 50 * (1 - Math.cos(Math.PI * t));
      const d = wavePath(center);
      line.current?.setAttribute("d", d);
      path.current?.setAttribute("d", d);
      path.current?.setAttribute("stroke-dasharray", center + " 100");
      if (t < 1) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <svg aria-hidden className={styles.wave} viewBox="0 0 100 24" preserveAspectRatio="none">
      <path ref={line} d="M0 16H100" fill="none" stroke="#7e9ab4" vectorEffect="non-scaling-stroke" />
      <path ref={path} pathLength={100} fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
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
  const [reading, setReading] = useState(false);
  const [traveling, setTraveling] = useState(false);
  const last = steps.length - 1;
  const running = visible && !reduced && !hover && !reading;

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
    const duration = interval[stage] ?? 5000;
    const wave = stage < last && window.matchMedia("(min-width: 48rem)").matches
      ? window.setTimeout(() => setTraveling(true), duration - travel)
      : undefined;
    const timer = window.setTimeout(() => {
      setTraveling(false);
      setStage(stage === last ? 0 : stage + 1);
    }, duration);
    return () => {
      window.clearTimeout(wave);
      window.clearTimeout(timer);
    };
  }, [running, last, stage]);

  // После ручного выбора оставляем время на чтение, в том числе при свайпе.
  useEffect(() => {
    if (!reading || !visible) return;
    const timer = window.setTimeout(() => setReading(false), readTime);
    return () => window.clearTimeout(timer);
  }, [stage, reading, visible]);

  function select(index: number) {
    setReading(true);
    setStage(index);
  }

  // На телефоне все тексты и рисунки остаются в одном прокручиваемом списке.
  // При переходе с конца в начало не проматываем назад промежуточные этапы.
  useEffect(() => {
    const track = list.current!;
    const target = track.children[stage] as HTMLElement;
    if (track.scrollWidth <= track.clientWidth) return;
    const far = Math.abs(track.scrollLeft - target.offsetLeft) > track.clientWidth * 1.2;
    track.scrollTo({ left: target.offsetLeft, behavior: reduced || far ? "instant" : "smooth" });
  }, [stage, reduced]);

  useEffect(() => {
    const track = list.current!;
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
      track.removeEventListener("scroll", scroll);
      window.clearTimeout(settle);
    };
  }, [stage, last]);

  return (
    <div ref={root} className={styles.sequence}
      style={{ "--steps": steps.length } as CSSProperties}
      data-visible={visible || undefined} data-reading={reading || undefined}>
      <div role="group" aria-label="Выбрать этап работы" className={styles.rail}
        onPointerLeave={() => setHover(false)}>
        {steps.map((step, i) => (
          <button type="button" key={step.title}
            aria-label={`Этап ${i + 1}. ${step.title}`}
            aria-controls={`process-step-${i}`}
            aria-current={stage === i ? "step" : undefined}
            data-passed={i < stage || undefined}
            onPointerMove={event => {
              if (event.pointerType !== "mouse" || !event.movementX && !event.movementY) return;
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
      <ol className={styles.steps} ref={list}>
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
