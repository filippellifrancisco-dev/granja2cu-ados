"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { PageShell } from "@/components/PageShell";
import { siteContent } from "@/data/site-content";

const dayFilters = [
  "Todas",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábados",
];

function matchesDay(daysText: string, filter: string): boolean {
  if (filter === "Todas") return true;
  const normalized = daysText.toLowerCase();
  if (normalized.includes("lunes a sábados")) return true;
  return normalized.includes(filter.toLowerCase());
}

export default function ZonasDeEnvioPage() {
  const [selectedDay, setSelectedDay] = useState("Todas");

  const filteredZones = siteContent.delivery.zones.filter((item) =>
    matchesDay(item.days, selectedDay)
  );

  return (
    <PageShell fullBleedTop>
      {/* 1. Portada cinematográfica full-bleed con el video real de la flota refrigerada */}
      <section className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-[#0A1C13] pb-16 pt-36 sm:min-h-[620px] sm:pb-20 sm:pt-40">
        {/* Video de camiones frigoríficos en loop */}
        <video
          src="/videos/zonas-envio-opt.mp4"
          poster="/videos/zonas-envio-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Degradé direccional de izquierda a derecha: lectura impecable a la izquierda, camiones a color a la derecha */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(8,26,16,0.94) 0%, rgba(8,26,16,0.82) 38%, rgba(8,26,16,0.36) 66%, rgba(8,26,16,0.12) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,20,12,0.45) 0%, transparent 32%, rgba(6,20,12,0.55) 100%)",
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
                Logística refrigerada propia
              </span>
            </div>

            <h1 className="mt-3 text-4xl font-bold leading-[1.08] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.4)] sm:text-5xl lg:text-[54px]">
              Zonas de envío{" "}
              <span className="relative inline-block text-brand-yellow">
                mayorista
                <svg
                  viewBox="0 0 220 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                >
                  <motion.path
                    d="M3 8.5C60 2.5 156 2.5 217 8"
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

            <p className="mt-5 text-base leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)] sm:text-lg">
              {siteContent.delivery.audience}
            </p>

            {/* Highlights limpios sobre el video */}
            <ul className="mt-7 grid gap-2.5 border-t border-white/15 pt-6 sm:grid-cols-2">
              {siteContent.delivery.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-white/92"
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
                href="#cobertura"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum"
              >
                <span>Ver días y zonas</span>
                <span aria-hidden="true">↓</span>
              </a>

              <a
                href={siteContent.contact.whatsappWholesaleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/55 bg-[#0A1C13]/35 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-brand-green hover:bg-brand-green"
              >
                Coordinar por WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Filtro interactivo de Zonas de Cobertura */}
      <section id="cobertura" className="scroll-mt-28 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-3xl font-bold text-brand-plum sm:text-4xl">
                Zonas de cobertura
              </h2>
              <p className="mt-2 text-[15px] text-brand-plum/70">
                Consultá los días de entrega según tu zona o filtrá por día de
                la semana.
              </p>
            </div>

            {/* Filtro por día con pill animada en verde de marca */}
            <div className="flex flex-wrap gap-2">
              {dayFilters.map((day) => {
                const isActive = selectedDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`relative inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "border border-brand-plum/12 bg-[#FAF9F5] text-brand-plum/80 hover:border-brand-green/50 hover:text-brand-green"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="delivery-day-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                        }}
                        className="absolute inset-0 rounded-full bg-brand-green"
                      />
                    )}
                    <span className="relative z-10">{day}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredZones.map((item, idx) => (
              <motion.div
                key={item.zone}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.35 }}
                className="flex flex-col justify-between rounded-[24px] border border-brand-plum/10 bg-[#FAF9F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/40 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="h-1.5 w-6 rounded-full bg-brand-green" />
                    <span className="text-xs font-bold text-brand-plum/35">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-brand-plum">
                    {item.zone}
                  </h3>
                </div>

                <div className="mt-5 border-t border-brand-plum/10 pt-3.5">
                  <p className="text-[11px] font-semibold text-brand-green">
                    Días de entrega
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-brand-plum/85">
                    {item.days}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Banner CTA en el verde exacto del logo */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-brand-green p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-brand-yellow">
                Reparto programado para comercios
              </p>
              <h3 className="mt-1.5 text-2xl font-bold sm:text-3xl">
                ¿Querés coordinar un reparto para tu comercio?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
                Escribinos por WhatsApp mayorista y coordinamos la entrega según
                tu zona y volumen de pedido.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteContent.contact.whatsappWholesaleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum"
              >
                <span>Coordinar por WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
              <Link
                href="/puntos-de-retiro"
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/8 px-6 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/18"
              >
                Ver puntos de retiro
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
