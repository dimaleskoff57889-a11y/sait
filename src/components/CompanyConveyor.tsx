"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Partner } from "@/content/site";
import styles from "./CompanyConveyor.module.css";

type Direction = -1 | 1;
const slotTime = 4500;

export function CompanyConveyor({ partners }: { partners: Partner[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const wheels = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const controls = useRef<{ step: (by: Direction) => void; toggle: () => void } | null>(null);
  const [auto, setAuto] = useState(true);
  const count = partners.length;

  useEffect(() => {
    if (count < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timing = { duration: slotTime * count, iterations: Infinity, easing: "linear" };
    // Полный оборот ленты без перестановки узлов и пауз между ящиками.
    const belt = track.current!.animate([
      { transform: "translateX(0)" },
      { transform: `translateX(calc(var(--slot) * ${-count}))` },
    ], timing);
    const rollers = Array.from(wheels.current!.querySelectorAll("span"), wheel =>
      wheel.animate([{ transform: "rotate(0turn)" }, { transform: `rotate(${-3 * count}turn)` }], timing)
    );
    const motions = [belt, ...rollers];
    let running = true;
    let visible = false;
    let frame = 0;
    let position = 0;
    let destination: number | null = null;

    function sync() {
      const play = running && visible && !document.hidden && !reduced.matches && destination === null;
      for (const motion of motions) {
        if (play) motion.play();
        else motion.pause();
      }
    }

    function seek(next: number) {
      // Сохраняем полную координату для повторных нажатий на стыке ленты.
      position = next;
      const time = ((position % count + count) % count) * slotTime;
      for (const motion of motions) motion.currentTime = time;
    }

    function step(by: Direction) {
      cancelAnimationFrame(frame);
      const start = destination === null ? Number(belt.currentTime) / slotTime : position;
      const end = (destination ?? Math.round(start)) + by;
      destination = end;
      sync();
      const since = performance.now();

      function slide(now: number) {
        const t = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - since) / 530));
        seek(start + (end - start) * (1 - Math.cos(Math.PI * t)) / 2);
        if (t < 1) frame = requestAnimationFrame(slide);
        else {
          destination = null;
          sync();
        }
      }
      frame = requestAnimationFrame(slide);
    }

    controls.current = {
      step,
      toggle() {
        cancelAnimationFrame(frame);
        destination = null;
        running = !running;
        setAuto(running);
        sync();
      },
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(section.current!);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    sync();
    return () => {
      controls.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      motions.forEach(motion => motion.cancel());
    };
  }, [count]);

  // На стыке видны не более четырёх ящиков, на телефоне — двух.
  const loads = count > 1
    ? [...partners, ...Array.from({ length: 4 }, (_, i) => partners[i % count])]
    : partners;

  return (
    <section ref={section} aria-labelledby="companies" className={styles.section}>
      <div className={styles.layout}>
        <h2 id="companies" className={styles.title}>Работаю с компаниями</h2>
        <div className={styles.ruler} aria-hidden />
        <p className="sr-only">{partners.map(p => p.name).join(", ")} и многие другие.</p>
        <span className={styles.more} aria-hidden>и многие другие</span>
        {count > 1 && <div role="group" aria-label="Управление лентой компаний" className={styles.buttons}>
          <button type="button" onClick={() => controls.current?.step(-1)} aria-label="Предыдущая компания">
            <ChevronLeft size={18} aria-hidden />
          </button>
          <button type="button" className={styles.play}
            aria-label={auto ? "Приостановить ленту компаний" : "Запустить ленту компаний"}
            onClick={() => controls.current?.toggle()}>
            {auto ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
          </button>
          <button type="button" onClick={() => controls.current?.step(1)} aria-label="Следующая компания">
            <ChevronRight size={18} aria-hidden />
          </button>
        </div>}
        <div className={styles.scene} aria-hidden>
          <div className={styles.belt}
            onTouchStart={e => {
              const point = e.touches[0];
              touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
            }}
            onTouchEnd={e => {
              const origin = touch.current;
              touch.current = null;
              if (!origin || count < 2) return;
              const dx = e.changedTouches[0].clientX - origin.x;
              const dy = e.changedTouches[0].clientY - origin.y;
              if (Math.abs(dx) > Math.max(32, Math.abs(dy) * 1.4)) controls.current?.step(dx < 0 ? 1 : -1);
            }}>
            <div className={styles.track} ref={track}>
              {loads.map((partner, i) => <div key={i} className={styles.slot} data-copy={i >= count || undefined}>
                <div className={styles.crate}>
                  <span className={styles.label} data-dark={partner.logoOnDark || !partner.logo}>
                    {partner.logo ?
                      <img src={`/logos/${partner.logo}`} alt="" draggable="false"
                        className={partner.logoEmblemOnly ? styles.emblem : undefined} /> :
                      <Building2 size={26} />}
                  </span>
                  <span className={styles.name}>{partner.name}</span>
                </div>
              </div>)}
            </div>
            <div className={styles.frame} ref={wheels}>
              <div className={styles.rollers} />
              <span /><span />
            </div>
          </div>
          <div className={styles.truck} />
        </div>
      </div>
    </section>
  );
}
