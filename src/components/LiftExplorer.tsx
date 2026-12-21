"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, DraftingCompass, Pause, Play, Plus } from "lucide-react";
import type { LiftPart } from "@/content/site";
import { LiftIllustration } from "./LiftIllustration";

const positions: Record<LiftPart, [number, number]> = {
  drive: [14, 14],
  cabinet: [86, 14],
  guides: [14, 36],
  station: [86, 36],
  platform: [14, 74],
};

type Part = {
  id: LiftPart;
  title: string;
  text: string;
  href: string;
  link: string;
};

export function LiftExplorer({ parts, initial }: { parts: Part[]; initial?: LiftPart }) {
  const [active, select] = useState(initial ?? "drive");
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const part = parts.find((p) => p.id === active) ?? parts[0];

  return (
    <div ref={root} className="relative min-w-0 scroll-mt-20">
      <button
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
      </button>
      <div id={id} className={`mx-auto max-w-[410px] pt-3 sm:mx-0 lg:block lg:pt-0 ${open ? "block" : "hidden"}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-sm text-steel-200">
            <span className="size-2 rotate-45 bg-signal-500" aria-hidden />
            Выберите узел на схеме
          </span>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Продолжить движение платформы" : "Приостановить движение платформы"}
            className="grid size-11 place-items-center rounded-full text-steel-200 hover:bg-steel-800 hover:text-white motion-reduce:hidden"
          >
            {paused ? <Play aria-hidden size={17} /> : <Pause aria-hidden size={17} />}
          </button>
        </div>
        <div
          className="lift-explorer relative mx-auto"
          data-stopped={paused ? "" : undefined}
          role="group"
          aria-label="Узлы шахтного подъёмника"
        >
          <LiftIllustration active={active} onSelect={select} />
          {parts.map(({ id: key, title }) => {
            const [x, y] = positions[key];
            return (
              <button
                key={key}
                type="button"
                aria-pressed={key === active}
                aria-controls={id + "-info"}
                onClick={() => select(key)}
                style={{ left: x + "%", top: y + "%" }}
                className="lift-pin group absolute flex w-[30%] -translate-x-1/2 flex-col items-center rounded-md text-center font-medium text-steel-100 hover:text-signal-300 aria-pressed:text-signal-400"
              >
                <span className="grid size-6 place-items-center rounded-full border border-signal-400 bg-steel-900 text-signal-400 transition-colors group-hover:bg-steel-700 group-aria-pressed:bg-signal-400 group-aria-pressed:text-steel-950 group-aria-pressed:shadow-[0_0_16px_#f59e0b66]">
                  {key === active ? <span className="size-2 rounded-full bg-current" /> : <Plus size={15} aria-hidden />}
                </span>
                <span className="mt-1 leading-tight">{title}</span>
              </button>
            );
          })}
        </div>
        <div id={id + "-info"} aria-live="polite" aria-atomic="true" className="border-t border-steel-600 pt-4">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-sm font-extrabold text-white sm:text-base">{part.title}</h2>
            <span className="ml-auto text-xs text-steel-300 tabular-nums" aria-hidden>
              0{parts.indexOf(part) + 1} / 0{parts.length}
            </span>
          </div>
          <p className="mt-2 min-h-[60px] text-sm leading-5 text-steel-200">{part.text}</p>
          <a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-signal-400 hover:underline" href={part.href}>
            {part.link} <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
