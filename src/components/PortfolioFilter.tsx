"use client";

import type { CSSProperties } from "react";
import { workLabels, type WorkKind, type WorkObject } from "@/content/site";
import styles from "./PortfolioFilter.module.css";

// Контур, металл и маркировка деталей меняют цвет вместе с подписью.
function Drawing({ kind }: { kind: WorkKind | null }) {
  const panel = "var(--panel)";
  const steel = "var(--metal)";
  const ink = "var(--ink)";

  return (
    <svg
      className={styles.drawing}
      viewBox="0 0 72 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {kind === null && (
        <g className={styles.buildings}>
          {/* Башня с окнами и склад с воротами */}
          <path d="M28 11h20v40H28z" fill={panel} />
          <path d="M48 11l9 5v35h-9zM28 11l10-5 10 5z" fill={steel} />
          <path d="M33 16v2m5-2v2m5-2v2M33 23v2m5-2v2m5-2v2M33 30v2m5-2v2m5-2v2" strokeWidth="2.4" />
          <path d="M10 51V24l18-6v33z" fill={panel} />
          <path d="M15 28l8-2m-8 8 8-2m-8 8 8-2m-8 8 8-2" />
          <path d="M32 51V37l16-7 16 7v14z" fill={steel} />
          <path d="M30 38l18-8 18 8M40 51V40h16v11" fill={panel} />
          <path d="M41 44h14m-14 3.5h14M5 51h62" stroke={ink} />
        </g>
      )}
      {kind === "монтаж" && (
        <g>
          {/* Таль, стропы и подвешенная балка */}
          <path d="M13 5h46v4H13z" fill={steel} />
          <path d="M27 9v9l6 5h6l6-5V9" fill={panel} />
          <path d="M29 10l-2 2m9-2-8 8m15-8L32 21m13-6-7 7" strokeWidth="3" stroke={ink} />
          <path d="M36 23v5" strokeWidth="2.3" />
          <g className={styles.load}>
            <path d="M36 27c0 3-4 2-4 6a4 4 0 0 0 8 0" strokeWidth="2.3" />
            <path d="M16 44l20-8 20 8" />
            <path d="M9 44h54v7H9z" fill={steel} />
            <path d="M14 44v7m4-7v7m36-7v7m4-7v7" stroke={ink} />
          </g>
        </g>
      )}
      {kind === "ремонт" && (
        <g>
          {/* Шестерня и рожковый ключ */}
          <path fill={panel} d="M24 13h8l1 5 5 2 4-3 6 6-3 4 2 5 5 1v8l-5 1-2 5 3 4-6 6-4-3-5 2-1 5h-8l-1-5-5-2-4 3-6-6 3-4-2-5-5-1v-8l5-1 2-5-3-4 6-6 4 3 5-2z" transform="translate(7 -1) scale(.83)" />
          <circle cx="30" cy="30" r="11" fill={steel} />
          <circle cx="30" cy="30" r="5" fill="#1d2734" />
          <g className={styles.wrench}>
            <path d="M50 7a12 12 0 0 0-7 15L21 43a5 5 0 1 0 7 7l21-22a12 12 0 0 0 15-15l-8 8-6-2-2-6 7-7z" fill={ink} stroke="#1d2734" strokeWidth="3.5" paintOrder="stroke" />
            <circle cx="25" cy="46" r="1.6" stroke="none" fill="#1d2734" />
          </g>
        </g>
      )}
      {kind === "модернизация" && (
        <g>
          {/* Шкаф управления, индикация и силовая часть */}
          <path d="M15 7h34v42H15z" fill={panel} />
          <path d="M49 7l9 4v38h-9z" fill={steel} />
          <path d="M20 50v2m24-2v2M15 22h34m3 12h3m-3 4h3m-3 4h3" />
          <rect x="20" y="12" width="13" height="5" rx=".8" fill={steel} />
          <path d="M39 14.5h.2m4.7 0h.2" strokeWidth="3.3" stroke={ink} />
          <path className={styles.bolt} d="M35 25l-11 12h7l-2 9 11-13h-7z" fill={ink} stroke="none" />
          <path d="M44 28v6" strokeWidth="2.5" />
        </g>
      )}
      {kind === "обслуживание" && (
        <g>
          {/* Лист осмотра и щит */}
          <rect x="14" y="9" width="33" height="41" rx="3" fill={panel} />
          <rect x="24" y="5" width="13" height="8" rx="2" fill={steel} />
          <path d="M20 21l2 2 4-5m-6 12 2 2 4-5m-6 12 2 2 4-5m5-15h9m-9 9h6m-6 9h6" />
          <path d="M48 23c5 3 9 4 14 5v8c0 8-6 13-14 17-8-4-14-9-14-17v-8c5-1 9-2 14-5z" fill={steel} stroke={ink} />
          <path className={styles.check} pathLength="1" d="M41 37l5 5 9-10" stroke={ink} strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}

type Props = {
  objects: WorkObject[];
  value: WorkKind | null;
  onChange: (kind: WorkKind | null) => void;
};

export function PortfolioFilter({ objects, value, onChange }: Props) {
  const counts = new Map<WorkKind | null, number>([[null, objects.length]]);
  for (const kind of Object.keys(workLabels) as WorkKind[]) {
    const count = objects.filter((o) => o.work.includes(kind)).length;
    if (count) counts.set(kind, count);
  }
  const stops = Array.from(counts.keys());

  return (
    <div
      role="group"
      aria-label="Вид работ"
      className={styles.selector}
      style={{ "--stops": stops.length, "--selected": stops.indexOf(value) } as CSSProperties}
    >
      <span className={styles.track} aria-hidden />
      {stops.map((kind) => {
        const label = kind ? workLabels[kind] : "Все объекты";
        const count = counts.get(kind);
        return (
          <button
            key={kind ?? "all"}
            type="button"
            aria-pressed={kind === value}
            aria-label={`${label}, количество объектов — ${count}`}
            className={styles.stop}
            onClick={() => onChange(kind)}
          >
            <Drawing kind={kind} />
            <span className={styles.name}>{label}</span>
            <span className={styles.count}>{count}</span>
          </button>
        );
      })}
      <span className={styles.platform} aria-hidden />
    </div>
  );
}
