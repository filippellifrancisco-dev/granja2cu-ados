"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { PageShell } from "@/components/PageShell";
import { siteContent } from "@/data/site-content";

export default function PuntosDeRetiroPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePoint = siteContent.pickupPoints[activeIndex];
  const mapsQuery = encodeURIComponent(
    `${activePoint.address}, Provincia de Buenos Aires, Argentina`
  );

  return (
    <PageShell>
      {/* Vista unificada above-the-fold: cabecera compacta equilibrada + selector y mapa en blanco sobre #FAF9F5 */}
      <section className="relative overflow-hidden bg-[#FAF9F5] pb-16 pt-4 sm:pb-20 sm:pt-7">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          {/* Cabecera compacta equilibrada a ambos lados */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="max-w-xl"
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-7 rounded-full bg-brand-green"
                />
                <span className="text-sm font-semibold text-brand-green">
                  5 sucursales en Zona Oeste
                </span>
              </div>

              <h1 className="mt-2.5 text-3xl font-bold leading-[1.08] text-brand-plum sm:text-[44px]">
                Puntos de{" "}
                <span className="relative inline-block text-brand-green">
                  retiro
                  <svg
                    viewBox="0 0 130 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                  >
                    <motion.path
                      d="M3 8.5C35 2.5 95 2.5 127 8"
                      stroke="#EDD43E"
                      strokeWidth="4.4"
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

              <p className="mt-3 text-[15px] leading-relaxed text-brand-plum/72 sm:text-base">
                Retirá tu pedido mayorista directo en mostrador en cualquiera de
                nuestras 5 sucursales.
              </p>
            </motion.div>

            {/* Información útil rápida a la derecha */}
            <div className="flex flex-col items-start gap-2.5 lg:items-end">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-plum/10 bg-white px-3.5 py-1 text-xs font-semibold text-brand-plum/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  Carga ágil en mostrador
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-plum/10 bg-white px-3.5 py-1 text-xs font-semibold text-brand-plum/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                  Atención lunes a sábados
                </span>
              </div>

              <Link
                href="/zonas-de-envio"
                className="text-xs font-semibold text-brand-green transition-opacity hover:opacity-80"
              >
                ¿Preferís envío a tu comercio? Ver zonas de reparto →
              </Link>
            </div>
          </div>

          {/* Selector de 5 sucursales + Mapa en blanco puro visibles arriba del pliegue */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Lista interactiva de 5 sucursales */}
            <div className="flex flex-col gap-2.5 lg:col-span-5">
              {siteContent.pickupPoints.map((point, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.button
                    key={point.name}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    whileTap={{ scale: 0.99 }}
                    className={`group cursor-pointer rounded-[22px] border p-4 text-left transition-all duration-200 sm:px-5 sm:py-4 ${
                      isActive
                        ? "border-brand-green bg-brand-green text-white"
                        : "border-brand-plum/10 bg-white text-brand-plum hover:border-brand-green/45"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isActive ? "bg-brand-yellow" : "bg-brand-green"
                          }`}
                        />
                        <h2 className="text-lg font-bold">{point.name}</h2>
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          isActive
                            ? "text-brand-yellow"
                            : "text-brand-plum/45 group-hover:text-brand-green"
                        }`}
                      >
                        {isActive ? "En mapa" : "Ver →"}
                      </span>
                    </div>

                    <p
                      className={`mt-1.5 text-sm ${
                        isActive ? "text-white/90" : "text-brand-plum/75"
                      }`}
                    >
                      {point.address}
                    </p>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        isActive ? "text-brand-yellow" : "text-brand-green"
                      }`}
                    >
                      {point.hours}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Panel de detalle + mapa interactivo en tarjeta blanca limpia */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-brand-plum/10 bg-white p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-brand-green">
                        Punto de retiro seleccionado
                      </p>
                      <h2 className="mt-1 text-2xl font-bold text-brand-plum sm:text-3xl">
                        Sucursal {activePoint.name}
                      </h2>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-plum/10 bg-[#FAF9F5] px-3.5 py-1.5 text-xs font-semibold text-brand-plum">
                      <svg
                        className="h-3.5 w-3.5 text-brand-green"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span>{activePoint.hours}</span>
                    </div>
                  </div>

                  <p className="mt-2.5 flex items-center gap-2 text-sm text-brand-plum/75 sm:text-base">
                    <svg
                      className="h-4 w-4 shrink-0 text-brand-green"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span className="font-semibold text-brand-plum">
                      {activePoint.address}
                    </span>
                  </p>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-brand-plum/10 bg-[#FAF9F5]">
                    <iframe
                      key={activePoint.name}
                      title={`Mapa sucursal ${activePoint.name}`}
                      src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
                      className="h-[320px] w-full border-0 sm:h-[360px]"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
                  >
                    <span>Abrir en Google Maps</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <a
                    href={siteContent.contact.whatsappWholesaleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-brand-plum/18 bg-[#FAF9F5] px-6 text-sm font-semibold text-brand-plum transition-colors hover:border-brand-green hover:bg-white hover:text-brand-green"
                  >
                    Consultar retiro por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
