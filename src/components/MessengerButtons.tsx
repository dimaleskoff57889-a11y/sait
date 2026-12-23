"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { MaxIcon, TelegramPlane } from "./MessengerIcons";
import styles from "./Contacts.module.css";

/**
 * На первом экране — только значки, в «Связаться» — кнопки с подписями.
 *
 * Если ник Telegram не заполнен, используем ссылку по номеру телефона.
 * Если ссылки на профиль MAX нет, предлагаем найти мастера по номеру.
 */
export function MessengerButtons({
  phoneRaw,
  phoneDisplay,
  telegram,
  max,
  size,
  withLabels,
}: {
  phoneRaw: string;
  phoneDisplay: string;
  telegram: string;
  max: string;
  size: "md" | "lg";
  withLabels: boolean;
}) {
  const [hint, setHint] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const box = size === "lg"
    ? "size-11 min-[350px]:size-12 min-[380px]:size-13"
    : "size-11";
  const telegramUrl = telegram.trim() ? `https://t.me/${telegram.trim()}` : `https://t.me/${phoneRaw}`;

  async function copyForMax() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(phoneRaw);
      copied = true;
    } catch {
      // Нет доступа к буферу обмена — просто показываем номер
    }
    setHint(copied ? "Номер скопирован — найдите меня в MAX" : `Найдите меня в MAX: ${phoneDisplay}`);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setHint(null), 3000);
  }

  const maxInner = withLabels ? (
    <>
      <MaxIcon className={styles.brand} />
      MAX
      {max.trim() ? <ArrowUpRight aria-hidden size={17} /> : <Copy aria-hidden size={17} />}
    </>
  ) : (
    <>
      <span aria-hidden className="max-pulse absolute inset-0 rounded-xl border-2 border-[#7a5cff]/70" />
      <span aria-hidden className="max-pulse max-pulse-2 absolute inset-0 rounded-xl border-2 border-[#7a5cff]/70" />
      <MaxIcon className="relative h-full w-full" />
    </>
  );
  const maxClass = withLabels ? styles.channel : `relative flex ${box} items-center justify-center rounded-xl transition hover:-translate-y-0.5`;

  return (
    <div className={withLabels ? styles.networks : "flex items-center gap-2 min-[380px]:gap-3"}>
      <a
        href={telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в Telegram"
        title="Написать в Telegram"
        className={withLabels ? styles.channel : `flex ${box} items-center justify-center overflow-hidden rounded-xl bg-[#229ED9] text-white transition hover:-translate-y-0.5 hover:bg-[#1b8cc2]`}
      >
        {withLabels ? (
          <>
            <span className={styles.brand}><TelegramPlane /></span>
            Telegram
            <ArrowUpRight aria-hidden size={17} />
          </>
        ) : <TelegramPlane className="tg-fly h-6 w-6 -translate-x-px" />}
      </a>

      <div className="relative">
        {max.trim() ? (
          <a
            href={max.trim()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в MAX"
            title="Написать в MAX"
            className={maxClass}
          >
            {maxInner}
          </a>
        ) : (
          <button
            type="button"
            onClick={copyForMax}
            aria-label="Написать в MAX: скопировать номер"
            title="Скопировать номер для MAX"
            className={maxClass}
          >
            {maxInner}
          </button>
        )}
        <span
          role="status"
          className={`pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-lg bg-steel-950 px-3 py-2 text-xs whitespace-nowrap text-white shadow-lg ring-1 ring-steel-700 transition-opacity ${
            hint ? "opacity-100" : "opacity-0"
          }`}
        >
          {hint}
        </span>
      </div>
    </div>
  );
}
