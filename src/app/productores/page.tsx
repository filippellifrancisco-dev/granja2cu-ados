"use client";

import { motion } from "motion/react";
import { PageShell } from "@/components/PageShell";
import { siteContent } from "@/data/site-content";

const pillarAccents = [
  { bar: "bg-brand-green", num: "text-brand-green" },
  { bar: "bg-brand-yellow", num: "text-brand-plum" },
  { bar: "bg-brand-red", num: "text-brand-red" },
  { bar: "bg-brand-green", num: "text-brand-green" },
];

export default function ProductoresPage() {
  return (
    <PageShell fullBleedTop>
      {/* 1. Portada cinematográfica full-bleed de Compra de Hacienda con video de campo bonaerense */}
      <section className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-[#0A1C13] pb-16 pt-36 sm:min-h-[620px] sm:pb-20 sm:pt-40">
        <video
          src="/videos/productores-opt.mp4"
          poster="/videos/productores-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Degradé direccional de izquierda a derecha */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(8,24,15,0.94) 0%, rgba(8,24,15,0.8) 40%, rgba(8,24,15,0.32) 68%, rgba(8,24,15,0.08) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,18,11,0.48) 0%, transparent 34%, rgba(6,18,11,0.52) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-7 rounded-full bg-brand-yellow"
              />
              <span className="text-sm font-semibold text-brand-yellow">
                Compra de hacienda · {siteContent.producers.base}
              </span>
            </div>

            <h1 className="mt-3 text-4xl font-bold leading-[1.08] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.42)] sm:text-5xl lg:text-[52px]">
              ¿Sos productor? ¡Sumate a nuestra{" "}
              <span className="relative inline-block text-brand-yellow">
                cadena de valor!
                <svg
                  viewBox="0 0 260 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                >
                  <motion.path
                    d="M3 8.5C70 2.5 186 2.5 257 8"
                    stroke="#EDD43E"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-balance text-base leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)] sm:text-lg">
              En Granja 2 Cuñados, no solo compramos hacienda. Cerramos el
              círculo productivo asegurando que tu esfuerzo sea reconocido en el
              rinde y valorado en el mostrador.
            </p>

            {/* Highlights con check verde sobre el hero */}
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/15 pt-5">
              {siteContent.producers.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-white/92"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green text-white">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={siteContent.producers.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum"
              >
                <span>Enviar video y consultar</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#pilares"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/55 bg-[#0A1C13]/35 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-brand-green hover:bg-brand-green"
              >
                Cómo trabajamos ↓
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Nuestros 4 pilares + Categorías de interés */}
      <section id="pilares" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-brand-green">
              Cómo trabajamos
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-plum sm:text-4xl">
              Nuestros 4 pilares de{" "}
              <span className="relative inline-block text-brand-green">
                trabajo
                <svg
                  viewBox="0 0 140 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                >
                  <motion.path
                    d="M3 8.5C38 2.5 102 2.5 137 8"
                    stroke="#EDD43E"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.producers.pillars.map((pillar, idx) => {
              const accent = pillarAccents[idx % pillarAccents.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                  className="flex flex-col justify-between rounded-[24px] border border-brand-plum/10 bg-[#FAF9F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/35 hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-block h-1.5 w-7 rounded-full ${accent.bar}`}
                      />
                      <span
                        className={`text-xs font-bold opacity-70 ${accent.num}`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-brand-plum">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-plum/72">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Categorías de interés */}
          <div className="mt-14 rounded-[28px] border border-brand-plum/10 bg-[#FAF9F5] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold text-brand-plum sm:text-3xl">
                  Categorías de interés (consumo e industria)
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-brand-plum/72">
                  Compramos de forma permanente hacienda gorda para consumo e
                  industria, priorizando siempre la calidad y el bienestar
                  animal.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {siteContent.producers.cattleCategories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-brand-plum/12 bg-white px-4 py-2 text-sm font-semibold text-brand-plum"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Logística de cercanía + CTA verde bosque profundo */}
      <section className="relative overflow-hidden bg-[#FAF9F5] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-7 rounded-full bg-brand-red"
                />
                <span className="text-sm font-semibold text-brand-red">
                  {siteContent.producers.base}
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-brand-plum sm:text-4xl">
                Logística de cercanía para el productor del oeste bonaerense
              </h2>

              <blockquote className="mt-6 border-l-4 border-brand-green pl-5 text-[15px] font-medium leading-relaxed text-brand-plum/85 sm:text-base">
                “{siteContent.producers.quote}”
              </blockquote>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {siteContent.producers.operationalZones.map((zone, idx) => (
                <div
                  key={zone.name}
                  className="flex flex-col justify-between rounded-[24px] border border-brand-plum/10 bg-white p-6 transition-colors hover:border-brand-green/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="h-1.5 w-6 rounded-full bg-brand-green" />
                      <span className="text-xs font-bold text-brand-plum/35">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-brand-plum">
                      {zone.name}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-plum/72">
                    {zone.cities}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA en el verde exacto del logo */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-brand-green p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-brand-yellow">
                Consultas y cotizaciones vía WhatsApp
              </p>
              <h3 className="mt-1.5 text-2xl font-bold sm:text-3xl">
                Envianos un video de tu hacienda
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/82 sm:text-base">
                Para una respuesta más rápida, indicanos categoría, cantidad de
                cabezas, peso estimado y ubicación.
              </p>
            </div>

            <a
              href={siteContent.producers.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum"
            >
              <span>Enviar video y consultar</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
