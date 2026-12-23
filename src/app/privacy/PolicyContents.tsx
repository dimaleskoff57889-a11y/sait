"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronDown, List, Printer } from "lucide-react";
import styles from "./Privacy.module.css";

type Chapter = { title: string; label?: string };

export function PolicyContents({ entries }: { entries: Chapter[] }) {
  const [active, setActive] = useState(1);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main article > section"));
    if (!sections.length) return;
    let frame = 0;

    function update() {
      frame = 0;
      const line = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 10;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
      setActive(atEnd ? sections.length : Math.max(1, index + 1));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    sections.forEach(section => observer.observe(section));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    // Только внутренняя прокрутка оглавления. Страница остаётся на выбранном месте.
    const box = list.current;
    const row = box?.children[active - 1] as HTMLElement | undefined;
    if (!box || !row || !box.clientHeight) return;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < box.scrollTop) box.scrollTop = top;
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight;
  }, [active, open]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const { signal } = controller;

    function dismiss(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss, { signal });
    document.addEventListener("focusin", dismiss, { signal });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }, { signal });
    window.matchMedia("(min-width: 56rem)").addEventListener("change", () => setOpen(false), { signal });
    return () => controller.abort();
  }, [open]);

  function toggleIndex() {
    // В начале страницы над оглавлением ещё видна обложка. Освобождаем место для списка.
    if (!open) nav.current?.scrollIntoView({ block: "start", behavior: "instant" });
    setOpen(!open);
  }

  return (
    <nav ref={nav} className={styles.contents} aria-label="Содержание политики">
      <div className={styles.caption}><List aria-hidden size={21} />Содержание</div>
      <button type="button" className={styles.toggle} ref={toggle}
        aria-controls="policy-index" aria-expanded={open} onClick={toggleIndex}>
        <List aria-hidden size={21} />
        Содержание
        <span>{active} из {entries.length}</span>
        <ChevronDown aria-hidden size={19} />
      </button>
      <div className={styles.index} id="policy-index">
        <ol ref={list}>
          {entries.map(({ title, label }, i) => (
            <li key={title}>
              <a href={`#section-${i + 1}`} title={label ? title : undefined} onClick={() => setOpen(false)}
                aria-current={active === i + 1 ? "location" : undefined}>
                <span>{i + 1}</span> {label ?? title}
              </a>
            </li>
          ))}
        </ol>
        <div className={styles.actions}>
          <a href="#top" onClick={() => setOpen(false)}><ArrowUp aria-hidden size={17} />К началу</a>
          <button type="button" onClick={() => window.print()}><Printer aria-hidden size={17} />Печать</button>
        </div>
      </div>
    </nav>
  );
}
