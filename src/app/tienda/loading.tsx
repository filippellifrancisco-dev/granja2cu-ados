import { PageShell } from "@/components/PageShell";

const SKELETON_CARDS = Array.from({ length: 6 }, (_, i) => i);
const SKELETON_PILLS = [72, 88, 126, 140, 68, 72, 92, 98];

export default function TiendaLoading() {
  return (
    <PageShell>
      {/* Cabecera esqueleto */}
      <section className="relative overflow-hidden border-b border-brand-plum/8 pb-6 pt-0 sm:pb-7 sm:pt-1">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <div className="h-10 w-80 max-w-full animate-pulse rounded-2xl bg-[#EFECE3] sm:h-12" />
              <div className="h-4 w-96 max-w-full animate-pulse rounded-full bg-[#F3F0E8]" />
            </div>
            <div className="h-10 w-full animate-pulse rounded-full bg-[#EFECE3] lg:w-72" />
          </div>

          {/* Categorías a ancho completo esqueleto */}
          <div className="mt-6 flex items-center gap-2 overflow-hidden sm:flex-wrap">
            {SKELETON_PILLS.map((w, idx) => (
              <div
                key={idx}
                style={{ width: `${w}px` }}
                className="h-9 shrink-0 animate-pulse rounded-full bg-[#EFECE3]"
              />
            ))}
          </div>

          {/* Barra horizontal de envío sin cargo esqueleto */}
          <div className="mt-5 h-16 w-full animate-pulse rounded-2xl bg-[#F3F0E8]" />
        </div>
      </section>

      {/* Grilla esqueleto de tarjetas de productos */}
      <section className="bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-7 lg:grid-cols-3">
            {SKELETON_CARDS.map((card) => (
              <div
                key={card}
                className="flex flex-col overflow-hidden rounded-[24px] border border-brand-plum/10 bg-white"
              >
                {/* Escenario de imagen esqueleto */}
                <div className="relative aspect-[4/3] w-full border-b border-brand-plum/6 bg-white p-5">
                  <div className="h-full w-full animate-pulse rounded-2xl bg-brand-plum/6" />
                </div>

                {/* Cuerpo esqueleto */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-2.5">
                    <div className="h-3 w-36 animate-pulse rounded-full bg-[#E6EFE9]" />
                    <div className="h-6 w-48 animate-pulse rounded-lg bg-[#EFECE3]" />
                    <div className="space-y-1.5 pt-1">
                      <div className="h-3.5 w-full animate-pulse rounded-full bg-[#F3F0E8]" />
                      <div className="h-3.5 w-4/5 animate-pulse rounded-full bg-[#F3F0E8]" />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-brand-plum/10 pt-4">
                    <div className="space-y-1.5">
                      <div className="h-2.5 w-20 animate-pulse rounded-full bg-[#F3F0E8]" />
                      <div className="h-6 w-24 animate-pulse rounded-lg bg-[#EFECE3]" />
                    </div>
                    <div className="h-10 w-24 animate-pulse rounded-full bg-[#E6EFE9]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
