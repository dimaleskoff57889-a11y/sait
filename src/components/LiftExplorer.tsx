"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, DraftingCompass, Pause, Play, Plus } from "lucide-react";
import type { LiftPart } from "@/content/site";
import { LiftIllustration, pins } from "./LiftIllustration";
import { usePlatform } from "./usePlatform";
import styles from "./LiftExplorer.module.css";

type Part = {
  id: LiftPart;
  title: string;
  text: string;
  href: string;
  link: string;
};

export function LiftExplorer({ parts, initial, compact }: { parts: Part[]; initial?: LiftPart; compact: boolean }) {
  const [active, select] = useState(initial ?? "drive");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const part = parts.find((p) => p.id === active) ?? parts[0];
  const { cabin, drum, control, floor, auto, moving } = usePlatform();

  return (
    <div ref={root} className="relative min-w-0 scroll-mt-20">
      {compact && <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          setOpen(!open);
          requestAnimationFrame(() => {
            if (open) root.current?.closest("section")?.scrollIntoView({ block: "start" });
            else root.current?.scrollIntoView({ block: "start" });
          });
        }}
        className="mx-auto flex min-h-11 w-full items-center gap-2.5 rounded-xl border border-steel-600 bg-steel-800/60 px-3 text-left text-sm font-medium sm:mx-0 sm:max-w-sm lg:hidden"
      >
        <DraftingCompass className="size-5 text-signal-400" aria-hidden />
        Как устроен подъёмник
        <ChevronDown className={`ml-auto size-4 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>}
      <div id={id} className={compact ? `mt-3 max-w-[410px] lg:mt-0 lg:block ${open ? "block" : "hidden"}` : ""}>
        <div className={styles.explorer} data-moving={moving || undefined}>
          <div className={styles.tools}>
            <span>Выберите узел или этаж</span>
            <button type="button" onClick={() => control.current?.toggle()}
              aria-label={auto ? "Приостановить движение платформы" : "Продолжить движение платформы"}>
              {auto ? <Pause aria-hidden size={14} /> : <Play aria-hidden size={14} />}
              {auto ? "Пауза" : "Авто"}
            </button>
          </div>
          <div className={styles.drawing} role="group" aria-label="Узлы шахтного подъёмника">
            <LiftIllustration active={active} onSelect={select} cabin={cabin} drum={drum} />
            {parts.map(({ id: key, title }) => {
              const {x,y} = pins[key];
              return (
                <button key={key} type="button" aria-pressed={key === active}
                  aria-controls={id + "-info"} onClick={() => select(key)}
                  style={{ left: (100*x/560)+"%", top: (100*y/480)+"%" }}
                  className={`lift-pin ${styles.pin}`}
                >
                  <span>{key === active ? <i /> : <Plus size={15} aria-hidden />}</span>
                  {title}
                </button>
              );
            })}
            <div className={styles.floors} role="group" aria-label="Вызов платформы">
              {([2, 1] as const).map(n => (
                <button type="button" key={n} aria-label={`Вызвать платформу на ${n} этаж`}
                  aria-pressed={floor === n} onClick={() => control.current?.call(n)}>
                  <span>{n}</span> этаж
                </button>
              ))}
            </div>
          </div>
          <div id={id + "-info"} aria-live="polite" aria-atomic="true" className={styles.info}>
            <div className={styles.rule} aria-hidden>
              <span style={{transform: `translateX(${parts.indexOf(part)*100}%)`, width: 100/parts.length+"%"}} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-sm font-extrabold text-white sm:text-base">{part.title}</h2>
              <span className="text-xs text-steel-300 tabular-nums" aria-hidden>
                {parts.indexOf(part) + 1} / {parts.length}
              </span>
            </div>
            <p>{part.text}</p>
            <a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-signal-400 hover:underline" href={part.href}>
              {part.link} <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
