"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { NavLink } from "./HeaderNav";
import styles from "./HeaderNav.module.css";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";

export function MobileMenu({ links }: {
  links: (NavLink & { symbol: ReactNode; active: boolean })[];
}) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const element = menu.current;
    if (!element) return;

    function dismiss(event: Event) {
      if (element?.open && !element.contains(event.target as Node)) {
        element.open = false;
      }
    }

    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && element?.open) {
        element.open = false;
        element.querySelector("summary")?.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 48rem)");
    function close() {
      if (element) element.open = false;
    }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <details ref={menu} className="group mr-auto md:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg px-2 text-sm font-medium text-white group-open:text-signal-400 [&::-webkit-details-marker]:hidden">
        <Menu aria-hidden className="size-5 text-signal-400 group-open:hidden" />
        <X aria-hidden className="hidden size-5 text-signal-400 group-open:block" />
        Меню
      </summary>
      <nav
        aria-label="Разделы сайта"
        className={styles.menu}
      >
        {links.map(({ href, label, mobile, symbol, active }) => {
          const Icon = href.startsWith("#") ? ArrowDown : ArrowUpRight;
          return (
            <a
              key={href}
              href={href}
              aria-current={active ? "location" : undefined}
              onClick={() => {
                if (menu.current) menu.current.open = false;
              }}
            >
              {symbol}
              {mobile ?? label}
              <Icon aria-hidden className="ml-auto size-4" />
            </a>
          );
        })}
      </nav>
    </details>
  );
}
