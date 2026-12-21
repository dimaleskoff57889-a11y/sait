"use client";

import { type CSSProperties, useContext, useState } from "react";
import { Building2, ClipboardList, HardHat, MessagesSquare, Wrench, ListChecks } from "lucide-react";
import { ActiveSection } from "./ActiveSection";
import { MobileMenu } from "./MobileMenu";
import styles from "./HeaderNav.module.css";

function LiftIcon() {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v17M2 21h15M8 3v5m3-5v5" />
      <rect x="6" y="8" width="7" height="9" rx="1" />
      <path d="m19 10 2-3 2 3m-4 4 2 3 2-3" />
    </svg>
  );
}

const icons = {
  services: Wrench, includes: ClipboardList, equipment: LiftIcon,
  objects: Building2, about: HardHat, process: ListChecks, contacts: MessagesSquare,
};

export type NavLink = {
  href: string;
  icon: keyof typeof icons;
  label: string;
  mobile?: string;
};

export function HeaderNav({ links }: { links: NavLink[] }) {
  const active = useContext(ActiveSection);
  const [hovered, setHovered] = useState<number | null>(null);
  const current = links.findIndex(({ href }) => href === "#" + active);
  const position = hovered ?? current;
  const items = links.map((link, i) => {
    const Icon = icons[link.icon];
    return { ...link, symbol: <Icon aria-hidden strokeWidth={1.7} size={20} />, active: i === current };
  });

  return (
    <>
      <MobileMenu links={items} />
      <nav
        aria-label="Основная навигация"
        className={styles.nav}
        style={{ "--columns": links.length, "--position": Math.max(position, 0) } as CSSProperties}
        onPointerLeave={() => setHovered(null)}
      >
        <div className={styles.track}>
          {items.map(({ href, label, symbol, active }, i) => (
            <a
              key={href}
              href={href}
              aria-current={active ? "location" : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(i);
              }}
              onClick={() => setHovered(null)}
            >
              {symbol}
              {label}
            </a>
          ))}
          <span className={styles.marker} data-visible={position >= 0} aria-hidden />
        </div>
      </nav>
    </>
  );
}
