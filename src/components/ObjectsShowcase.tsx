"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, X } from "lucide-react";
import { workLabels, type WorkKind, type WorkObject } from "@/content/site";
import { PhotoDeck, type DeckController } from "./PhotoDeck";

function Cover({ item }: { item: WorkObject }) {
  if (item.photo) {
    return <img src={`/photos/${item.photo}`} alt="" loading="lazy" className="size-full object-cover" />;
  }
  return (
    <span className="flex size-full items-center justify-center flex-col gap-2 bg-white p-2 sm:flex-row sm:p-5">
      {!item.logos?.length && <span className="font-bold text-steel-800">{item.name}</span>}
      {item.logos?.map((file) => (
        <img
          key={file}
          src={`/logos/objects/${file}`}
          alt=""
          loading="lazy"
          className="h-full min-h-0 min-w-0 max-w-full object-contain"
        />
      ))}
    </span>
  );
}

function Description({ item }: { item: WorkObject }) {
  return (
    <>
      <p className="text-sm leading-relaxed text-steel-200 md:text-base">{item.text}</p>
      {item.scope?.length ? (
        <>
          <h4 className="mt-3 text-sm font-semibold md:mt-5 text-white">Состав работ</h4>
          <ul className="mt-2 grid gap-1 text-sm leading-snug text-steel-100 md:gap-2 md:text-base">
            {item.scope.map((task) => (
              <li key={task} className="flex gap-3">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rotate-45 bg-signal-500" />
                {task}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </>
  );
}

function ProjectDialog({ objects, start, onDismiss }: {
  objects: WorkObject[];
  start: number;
  onDismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const deck = useRef<DeckController>(null);
  const [current, setCurrent] = useState(start);
  const item = objects[current];

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      className="portfolio-dialog m-auto max-h-[92dvh] w-[94vw] max-w-4xl overflow-x-hidden overscroll-contain rounded-2xl border border-steel-600 bg-steel-900 text-white shadow-2xl backdrop:bg-steel-950/85 backdrop:backdrop-blur-sm"
      onClose={(e) => {
        if (!e.currentTarget.open) onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.defaultPrevented) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          const step = event.key === "ArrowLeft" ? -1 : 1;
          deck.current?.show((current + step + objects.length) % objects.length);
        }
      }}
    >
      <div>
        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-steel-700 bg-steel-900 px-4 py-1 sm:px-7">
          <span className="text-sm font-medium text-steel-200">Портфолио</span>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Закрыть объект" className="grid size-11 place-items-center rounded-full hover:bg-steel-700">
            <X size={21} aria-hidden />
          </button>
        </div>
        <div className="grid items-start gap-3 p-4 md:gap-9 md:p-8 md:grid-cols-[34%_1fr]">
          <div className="mx-auto w-full max-w-[212px] md:max-w-none">
            <PhotoDeck
              items={objects.map((o) => ({
                src: o.photo ? `/photos/${o.photo}` : undefined,
                caption: o.name, logos: o.logos?.map((file) => `/logos/objects/${file}`), title: o.name,
              }))}
              initialIndex={start}
              aspect="aspect-[2/1] md:aspect-[4/5]"
              label="Объекты портфолио"
              tone="dark"
              captions={false}
              controllerRef={deck}
              onChange={setCurrent}
            />
          </div>
          <article aria-live="polite" className="min-w-0">
            <div className="object-swap" key={item.name}>
              <p className="text-sm font-medium text-signal-400">
                {item.work.map((kind) => workLabels[kind]).join(" · ")}
                {item.year && ` · ${item.year}`}
              </p>
              <h3 id="project-title" className="my-2 font-display text-lg font-extrabold [overflow-wrap:anywhere] lg:text-2xl">{item.name}</h3>
              <Description item={item} />
            </div>
            <a href="#contacts" onClick={() => dialog.current?.close()} className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-signal-500 px-3 text-center text-sm font-semibold text-steel-950 hover:bg-signal-400">
              Обсудить похожую задачу <ArrowRight size={16} aria-hidden />
            </a>
          </article>
        </div>
      </div>
    </dialog>
  );
}

export function ObjectsShowcase({ objects, filterable = false }: {
  objects: WorkObject[];
  filterable?: boolean;
}) {
  const [filter, setFilter] = useState<WorkKind | null>(null);
  const [start, setStart] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const visible = filter ? objects.filter((o) => o.work.includes(filter)) : objects;
  const filters = [null, ...new Set(objects.flatMap((o) => o.work))];
  const columns = visible.length <= 2 ? "" : visible.length === 6 ? "lg:grid-cols-3" : "lg:grid-cols-4";

  return (
    <>
      {filterable && ready && (
        <div role="group" aria-label="Вид работ" className="mb-6 flex flex-wrap gap-2">
          {filters.map((kind) => (
            <button type="button" key={kind ?? "all"} aria-pressed={kind === filter}
              onClick={() => setFilter(kind)}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-steel-600 px-3 text-sm font-medium text-steel-100 hover:border-signal-400 aria-pressed:border-signal-500 aria-pressed:bg-signal-500 aria-pressed:text-steel-950 sm:px-4"
            >
              {kind ? workLabels[kind] : "Все"}
              <span className="text-xs tabular-nums opacity-80">{kind ? objects.filter((o) => o.work.includes(kind)).length : objects.length}</span>
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" role="status">Показано объектов: {visible.length}</p>
      <ul className={`grid gap-3 sm:grid-cols-2 sm:gap-4 ${columns}`}>
        {visible.map((o, i) => (
          <li key={o.name} className="min-w-0">
            {/* Без JavaScript описание открывается под заголовком. */}
            <details className="group h-full overflow-hidden rounded-xl border border-steel-700 bg-steel-800 transition-colors hover:border-signal-400 focus-within:border-signal-400">
              <summary
                aria-haspopup={ready ? "dialog" : undefined}
                onClick={(e) => {
                  if (!ready) return;
                  e.preventDefault();
                  setStart(i);
                }}
                className="flex h-full cursor-pointer group-open:h-auto list-none items-stretch outline-offset-[-3px] sm:flex-col [&::-webkit-details-marker]:hidden"
              >
                <span className="relative w-[28%] shrink-0 bg-white sm:h-32 sm:w-full">
                  <span className="absolute inset-0"><Cover item={o} /></span>
                </span>
                <span className="relative flex min-h-24 flex-1 flex-col items-start justify-center gap-1.5 p-3 pr-9 sm:justify-between sm:gap-3 sm:p-5">
                  <span className="text-sm leading-snug font-semibold text-white sm:pr-5 sm:text-lg">{o.name}</span>
                  <span className="text-xs leading-relaxed text-steel-200 sm:text-sm">{o.work.map((kind) => workLabels[kind]).join(" · ")}</span>
                  <ArrowUpRight aria-hidden className="absolute top-3 right-2 size-5 text-signal-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:top-5 sm:right-4" />
                </span>
              </summary>
              <div className="p-5"><Description item={o} /></div>
            </details>
          </li>
        ))}
      </ul>
      {start !== null && <ProjectDialog objects={visible} start={start} onDismiss={() => setStart(null)} />}
    </>
  );
}
