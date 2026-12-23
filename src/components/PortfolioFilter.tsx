"use client";

import type { CSSProperties } from "react";
import { workLabels, type WorkKind, type WorkObject } from "@/content/site";
import { WorkDrawing } from "./WorkDrawing";
import styles from "./PortfolioFilter.module.css";

type Props = {
  objects: WorkObject[];
  value: WorkKind | null;
  onChange: (kind: WorkKind | null) => void;
};

export function PortfolioFilter({ objects, value, onChange }: Props) {
  const kinds = Object.keys(workLabels) as WorkKind[];
  const stops = [null, ...kinds.filter((kind) => objects.some((o) => o.work.includes(kind)))];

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
        return (
          <button
            key={kind ?? "all"}
            type="button"
            aria-pressed={kind === value}
            className={styles.stop}
            onClick={() => onChange(kind)}
          >
            <WorkDrawing className={styles.drawing} kind={kind} />
            <span className={styles.name}>{label}</span>
          </button>
        );
      })}
      <span className={styles.platform} aria-hidden />
    </div>
  );
}
