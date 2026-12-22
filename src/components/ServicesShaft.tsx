"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WorkKind } from "@/content/site";
import { ServiceLift } from "./ServiceLift";
import { ServiceArtwork } from "./ServiceArtwork";
import styles from "./ServicesShaft.module.css";

type Floor = { number: number; title: string; text: string; href?: string; kind?: WorkKind };
type Controls = {
  preview: (index: number) => void;
  leave: () => void;
  select: (index: number, source: "call" | "focus") => void;
};
type Trip = { floor: number; direction: "up" | "down" | null; duration: number };

/** При прокрутке кабина следует за серединой экрана. Наведение, фокус
 * с клавиатуры и вызов имеют приоритет до следующей прокрутки. */
export function ServicesShaft({ floors, heading }: { floors: Floor[]; heading: string }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const cabinRef = useRef<HTMLDivElement>(null);
  const slabs = useRef<(HTMLSpanElement | null)[]>([]);
  const controls = useRef<Controls | null>(null);
  const [stops, setStops] = useState<number[]>([]);
  const [trip, setTrip] = useState<Trip>({ floor: 0, direction: null, duration: 0 });

  useLayoutEffect(() => {
    const body = bodyRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const marks = slabs.current.filter((el): el is HTMLSpanElement => el !== null);
    let stops: number[] = [];
    let current = 0;
    let navigating: "call" | "focus" | null = null;
    let frame = 0;
    let arrival: number | undefined;
    let leave: number | undefined;
    let settle: number | undefined;

    function park() {
      window.clearTimeout(arrival);
      setTrip({ floor: current, direction: null, duration: 0 });
    }

    function travel(to: number) {
      if (current === to) return;
      current = to;
      window.clearTimeout(arrival);
      if (reduced.matches) return park();
      // При смене цели в пути отсчитываем ход от фактического положения кабины.
      const position = cabinRef.current!.getBoundingClientRect().bottom - body.getBoundingClientRect().top;
      const distance = stops[to] - position;
      if (Math.abs(distance) < 1) return park();
      const duration = Math.min(1350, Math.round(380 + Math.abs(distance) * 2.1));
      setTrip({ floor: to, direction: distance > 0 ? "down" : "up", duration });
      arrival = window.setTimeout(park, duration);
    }

    function follow() {
      frame = 0;
      if (navigating) return;
      const middle = window.innerHeight / 2 - body.getBoundingClientRect().top;
      const index = stops.findIndex(y => middle <= y);
      travel(index < 0 ? stops.length - 1 : index);
    }

    function measure() {
      const top = body.getBoundingClientRect().top;
      stops = marks.map(el => el.getBoundingClientRect().top - top);
      setStops(stops);
      if (!frame) frame = requestAnimationFrame(follow);
    }

    function release() {
      // Tab может сдвинуть страницу ровно настолько, чтобы показать кнопку
      // у края окна. Сохраняем при этом этаж, на котором находится фокус.
      if (navigating === "call" && !frame) frame = requestAnimationFrame(follow);
      navigating = null;
    }

    function onScroll() {
      // Не заезжаем на промежуточные этажи при плавной прокрутке по кнопке.
      if (navigating) {
        window.clearTimeout(settle);
        settle = window.setTimeout(release, 140);
      } else if (!frame) frame = requestAnimationFrame(follow);
    }

    controls.current = {
      preview(index) {
        window.clearTimeout(leave);
        if (!navigating) travel(index);
      },
      leave() {
        window.clearTimeout(leave);
        if (!navigating) leave = window.setTimeout(follow, 180);
      },
      select(index, source) {
        window.clearTimeout(leave);
        window.clearTimeout(settle);
        navigating = source;
        travel(index);
        if (source === "call") marks[index].parentElement?.scrollIntoView({ block: "center" });
        settle = window.setTimeout(release, 250);
      },
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    marks.forEach(el => observer.observe(el.parentElement!));
    reduced.addEventListener("change", park);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", park);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(arrival);
      window.clearTimeout(leave);
      window.clearTimeout(settle);
      cancelAnimationFrame(frame);
      controls.current = null;
    };
  }, [floors.length]);

  return (
    <div className={styles.building}>
      <h2 className={styles.title} id="services-title">{heading}</h2>
      <ServiceLift bodyRef={bodyRef} cabinRef={cabinRef} stop={stops[trip.floor]} floor={floors[trip.floor].number}
        direction={trip.direction} duration={trip.duration} />
      <ol className={styles.floors}
        onPointerLeave={e => { if (e.pointerType === "mouse") controls.current?.leave(); }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) controls.current?.leave(); }}>
        {floors.map((floor, i) => {
          const active = i === trip.floor && stops.length > 0;
          const title = `service-title-${i}`;
          const details = (
            <>
              <div className={styles.copy}>
                <h3 id={title}>{floor.title}</h3>
                <p>{floor.text}</p>
              </div>
              {floor.kind && <ServiceArtwork kind={floor.kind} />}
              {floor.href && <ArrowUpRight className={styles.arrow} aria-hidden />}
            </>
          );
          return (
            <li key={floor.title} data-floor={i} className={styles.floor}
              data-current={active || undefined}
              data-arrived={(active && !trip.direction) || undefined}
              onPointerMove={e => {
                if (e.pointerType === "mouse") controls.current?.preview(i);
              }}
              onFocus={e => {
                if (e.target.matches(":focus-visible")) controls.current?.select(i, "focus");
              }}>
              <button type="button" className={styles.call}
                disabled={!stops.length}
                onClick={() => controls.current?.select(i, "call")}
                aria-label={`Вызвать лифт: ${floor.title}`}
                aria-pressed={active}>
                <span aria-hidden className={styles.number} data-lit={active || undefined}>
                  {floor.number}
                </span>
              </button>
              {floor.href ? (
                <Link href={floor.href} aria-labelledby={title} className={styles.details}>
                  {details}
                </Link>
              ) : <div className={styles.details}>{details}</div>}
              <span ref={el => { slabs.current[i] = el; }}
                className={styles.slab} aria-hidden />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
