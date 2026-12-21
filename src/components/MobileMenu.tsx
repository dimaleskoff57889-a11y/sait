"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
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
        className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-4rem)] divide-y divide-steel-700 overflow-y-auto overscroll-contain border-y border-steel-700 bg-steel-900 px-5 shadow-xl"
      >
        {links.map(({ href, label }) => {
          const Icon = href.startsWith("#") ? ArrowDown : ArrowUpRight;
          return (
            <a
              key={href}
              href={href}
              onClick={() => {
                if (menu.current) menu.current.open = false;
              }}
              className="flex min-h-13 items-center justify-between gap-3 font-medium text-steel-100 active:text-signal-400"
            >
              {label}
              <Icon aria-hidden className="size-4 text-signal-400" />
            </a>
          );
        })}
      </nav>
    </details>
  );
}
