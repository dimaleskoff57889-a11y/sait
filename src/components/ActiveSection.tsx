"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";

/** У шапки и пульта лифта одна точка отсчёта, в том числе у конца страницы. */
export const ActiveSection = createContext("");

export function SectionTracker({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    let frame = 0;
    function measure() {
      frame = 0;
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const line = Math.min(320, Math.max(90, window.innerHeight * .4));
      const current = bottom ? sections.at(-1) : sections.findLast((s) => s.getBoundingClientRect().top <= line);
      setActive(current?.id ?? "");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <ActiveSection.Provider value={active}>{children}</ActiveSection.Provider>;
}
