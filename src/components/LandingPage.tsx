import type { ServiceWithPage } from "@/content/seo";
import { SectionTracker } from "./ActiveSection";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { PartnersTicker } from "./PartnersTicker";
import { Services } from "./Services";
import { ServiceDetails } from "./ServicePage";
import { EquipmentSection } from "./EquipmentGuide";
import { Objects } from "./Objects";
import { About } from "./About";
import { Process } from "./Process";
import { Contacts } from "./Contacts";
import { Footer } from "./Footer";
import { FloorIndicator, type Floor } from "./FloorIndicator";
import { RevealObserver } from "./RevealObserver";
import { AnimationPauser } from "./AnimationPauser";

/** Общий порядок блоков главной и страниц услуг. */
export function LandingPage({ service }: { service?: ServiceWithPage }) {
  const page = service?.page;
  // FloorIndicator оставляет только разделы, которые есть на текущей странице.
  const floors: Floor[] = [
    { id: "top", label: service ? "Начало" : "Главная" },
    { id: "services", label: "Что делаю" },
    { id: "preparation", label: "Подготовка объекта" },
    { id: "signs", label: "Когда звонить" },
    { id: "includes", label: "Что входит" },
    { id: "equipment", label: "Подъёмники" },
    { id: "objects", label: "Объекты" },
    { id: "about", label: "О мастере" },
    { id: "process", label: "Как работаю" },
    { id: "other-services", label: "Другие работы" },
    { id: "contacts", label: "Связаться" },
  ];

  return (
    <SectionTracker key={page?.slug ?? "home"}>
      <Header home={!service} service={!!service} />
      <main>
        <Hero service={service} />
        <PartnersTicker />
        {service ? <ServiceDetails service={service} /> : <Services />}
        <EquipmentSection />
        <Objects initialFilter={page?.objectsWork} />
        <About />
        <Process />
        {page && <Services current={page.slug} />}
        <Contacts />
      </main>
      <Footer current={page?.slug} />
      <FloorIndicator floors={floors} />
      <RevealObserver />
      <AnimationPauser />
    </SectionTracker>
  );
}
