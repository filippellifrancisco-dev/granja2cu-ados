import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/Hero";
import { CatalogCarouselSection } from "@/components/CatalogCarouselSection";
import { CongeladosSection } from "@/components/CongeladosSection";
import { HaciendaSection } from "@/components/HaciendaSection";
import { InstagramSection } from "@/components/InstagramSection";

export default function Home() {
  return (
    <PageShell fullBleedTop>
      <Hero />
      <CatalogCarouselSection />
      <CongeladosSection />
      <HaciendaSection />
      <InstagramSection />
    </PageShell>
  );
}
