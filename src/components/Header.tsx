import { Phone } from "lucide-react";
import { site, has } from "@/content/site";
import { LogoMark } from "./LogoMark";
import { HeaderNav, type NavLink } from "./HeaderNav";

/**
 * На страницах услуг меню ведёт к местным разделам, а за
 * полным списком услуг и информацией о мастере возвращает на главную.
 */
export function Header({ home = false, service = false }: { home?: boolean; service?: boolean }) {
  const prefix = home ? "" : "/";
  const local = home || service ? "" : "/";
  const links: NavLink[] = [
    { href: prefix + "#services", label: home ? "Услуги" : "Все услуги", icon: "services" },
    { href: local + "#equipment", label: "Подъёмники", mobile: "Типы подъёмников", icon: "equipment" },
    { href: local + "#objects", label: "Объекты", icon: "objects" },
    { href: prefix + "#about", label: "О мастере", icon: "about" },
    { href: local + "#process", label: "Как работаю", icon: "process" },
    { href: local + "#contacts", label: "Контакты", icon: "contacts" },
  ];
  if (service) links.splice(1, 0, {
    href: "#includes", label: "Что входит", mobile: "Что входит в работу", icon: "includes",
  });
  return (
    <header className="sticky top-0 z-50 border-b border-steel-700/80 bg-steel-950/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 min-[55rem]:gap-4">
        <a
          href={home ? "#top" : "/"}
          aria-label={home ? "Наверх" : "На главную"}
          className="group flex shrink-0 items-center gap-2.5 rounded text-sm font-bold tracking-tight text-white sm:text-base"
        >
          <LogoMark className="size-11 lg:size-12" />
          {has(site.legal.shortName) ? <span className="hidden md:inline">{site.legal.shortName}</span> : null}
        </a>

        <HeaderNav links={links} />

        <a
          href={`tel:${site.contacts.phoneRaw}`}
          aria-label={`Позвонить ${site.contacts.phoneDisplay}`}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-signal-500 px-3.5 py-2 text-sm font-semibold text-steel-950 transition hover:bg-signal-400 md:min-h-10"
        >
          <Phone className="h-4 w-4" aria-hidden />
          <span className="hidden sm:max-md:inline min-[55rem]:inline">{site.contacts.phoneDisplay}</span>
          <span className="sm:max-md:hidden min-[55rem]:hidden">Позвонить</span>
        </a>
      </div>

      {/* Мутный градиент под шапкой: страница уходит под неё мягко, без резкого среза */}
      <div aria-hidden className="header-haze pointer-events-none absolute inset-x-0 top-full h-8" />
    </header>
  );
}
