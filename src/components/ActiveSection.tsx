"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";

/** У шапки и пульта лифта одна точка отсчёта, в том числе у конца страницы. */
export const ActiveSection = createContext("");

export function SectionTracker({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    let frame = 0;
    let destination = "";
    let idle: number | undefined;

    function release() {
      window.clearTimeout(idle);
      destination = "";
    }

    // Ссылка сразу выбирает конечный раздел. Во время плавного перехода
    // промежуточные разделы не перехватывают индикатор.
    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || link.target || !sections.some(section => "#" + section.id === link.hash)) return;
      destination = link.hash.slice(1);
      setActive(destination);
      schedule();
    }

    function measure() {
      frame = 0;
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const line = Math.min(320, Math.max(90, window.innerHeight * .4));
      const current = bottom ? sections.at(-1) : sections.findLast((s) => s.getBoundingClientRect().top <= line);
      if (destination && current?.id !== destination) return;
      release();
      setActive(current?.id ?? "");
    }

    function schedule() {
      // Страхуем случай, когда якорь уже на месте или прокрутка прервана.
      if (destination) {
        window.clearTimeout(idle);
        idle = window.setTimeout(release, 200);
      }
      if (!frame) frame = requestAnimationFrame(measure);
    }

    const observer = new ResizeObserver(schedule);
    sections.forEach(section => observer.observe(section));
    const listeners = new AbortController();
    const { signal } = listeners;
    document.addEventListener("click", navigate, { signal });
    for (const event of ["wheel", "touchmove"]) {
      window.addEventListener(event, release, { passive: true, signal });
    }
    window.addEventListener("keydown", event => {
      if (["PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown", " "].includes(event.key)) release();
    }, { signal });
    window.addEventListener("scroll", schedule, { passive: true, signal });
    window.addEventListener("resize", schedule, { signal });
    measure();
    return () => {
      observer.disconnect();
      listeners.abort();
      cancelAnimationFrame(frame);
      release();
    };
  }, []);

  return <ActiveSection.Provider value={active}>{children}</ActiveSection.Provider>;
}
