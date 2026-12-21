"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Partner } from "@/content/site";
import styles from "./CompanyConveyor.module.css";

type Direction = -1 | 1;
type Mode = "auto" | "paused" | "manual";

export function CompanyConveyor({ partners }: { partners: Partner[] }) {
  const section = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [first, setFirst] = useState(0);
  // Скорость текущего хода не меняется при переключении режима в пути.
  const [travel, setTravel] = useState<Direction | "auto" | 0>(0);
  const move = travel === "auto" ? 1 : travel;
  const [mode, setMode] = useState<Mode>("auto");
  const [pending, setPending] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const count = partners.length;
  const auto = mode === "auto" && !reduced && count > 1;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(media.matches);
      if (media.matches) {
        setPending(0);
        setTravel(0);
      }
    };
    sync();
    media.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section.current!);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (move || !visible) return;
    // Быстрые нажатия обрабатываем по порядку, без рывков посреди хода.
    if (pending) {
      const frame = requestAnimationFrame(() => {
        const direction = pending > 0 ? 1 : -1;
        setTravel(direction);
        setPending(n => n - direction);
      });
      return () => cancelAnimationFrame(frame);
    }
    if (!auto || hover) return;
    const timer = window.setTimeout(() => setTravel("auto"), 3900);
    return () => window.clearTimeout(timer);
  }, [auto, move, visible, hover, pending]);

  function step(direction: Direction) {
    setMode("manual");
    if (reduced) {
      setFirst(i => (i + direction + count) % count);
    } else if (move) {
      if (mode === "manual" || direction !== move) setPending(n => (n + direction) % count);
    } else {
      setTravel(direction);
    }
  }

  // По одному запасному грузу с каждой стороны. После сдвига возвращаем
  // ленту в исходное положение, меняя порядок грузов в том же кадре.
  const loads = Array.from({ length: count + 2 }, (_, i) =>
    partners[(first + i - 1 + count) % count]
  );

  return (
    <section ref={section} aria-labelledby="companies" className={styles.section}>
      <div className={styles.layout}>
        <h2 id="companies" className={styles.title}>Работаю с компаниями</h2>
        <div className={styles.ruler} aria-hidden />
        <p className="sr-only">{partners.map(p => p.name).join(", ")} и многие другие.</p>
        <span className={styles.more} aria-hidden>и многие другие</span>
        {count > 1 && <div role="group" aria-label="Управление лентой компаний" className={styles.buttons}>
          <button type="button" onClick={() => step(-1)} aria-label="Предыдущая компания">
            <ChevronLeft size={18} aria-hidden />
          </button>
          <button type="button" className={styles.play}
            aria-label={auto ? "Приостановить ленту компаний" : "Запустить ленту компаний"}
            onClick={() => {
              setPending(0);
              setMode(auto ? "paused" : "auto");
              if (!auto && !move) setTravel("auto");
            }}>
            {auto ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Следующая компания">
            <ChevronRight size={18} aria-hidden />
          </button>
        </div>}
        <div className={styles.scene} aria-hidden data-move={move}
          data-manual={travel !== "auto"} data-hold={mode === "paused" || !visible}>
          <div className={styles.belt}
            onPointerEnter={e => setHover(e.pointerType === "mouse")}
            onPointerLeave={() => setHover(false)}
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
              if (Math.abs(dx) > Math.max(32, Math.abs(dy) * 1.4)) step(dx < 0 ? 1 : -1);
            }}>
            <div className={styles.track}
              onAnimationEnd={e => {
                if (e.target !== e.currentTarget) return;
                setFirst(i => (i + move + count) % count);
                setTravel(0);
              }}>
              {loads.map((partner, i) => <div key={i} className={styles.slot}>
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
            <div className={styles.frame}>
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
