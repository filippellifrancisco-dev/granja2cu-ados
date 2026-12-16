"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { siteContent } from "@/data/site-content";

const producerHighlights = [
  "Retiro directo en campo",
  "Rinde reconocido y romaneo detallado",
  "Pagos ágiles y trato directo",
];

export function HaciendaSection() {
  return (
    <section
      aria-labelledby="home-hacienda-heading"
      className="relative overflow-hidden bg-[#FAF9F5] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Izquierda: Fotografía real de hacienda con base operativa */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#0B1D13]">
              <Image
                src={siteContent.images.hacienda}
                alt="Compra directa de hacienda Granja 2 Cuñados"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Epígrafe discreto debajo de la imagen, sin caja contenedora */}
            <p className="mt-3 flex items-center gap-2 px-1 text-xs font-medium text-brand-plum/65">
              <svg
                className="h-3.5 w-3.5 shrink-0 text-brand-green"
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
              <span>
                Base operativa:{" "}
                <strong className="font-semibold text-brand-plum">
                  Frigorífico de Chivilcoy
                </strong>{" "}
                · Provincia de Buenos Aires
              </span>
            </p>
          </motion.div>

          {/* Derecha: Mensaje principal de Compra de Hacienda */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-7 rounded-full bg-brand-red"
              />
              <span className="text-sm font-semibold text-brand-red">
                Compra de hacienda
              </span>
            </div>

            <h2
              id="home-hacienda-heading"
              className="mt-3 text-3xl font-bold leading-[1.1] text-brand-plum sm:text-4xl"
            >
              ¿Sos productor? ¡Sumate a nuestra{" "}
              <span className="relative inline-block text-brand-green">
                cadena de valor!
                <svg
                  viewBox="0 0 240 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                >
                  <motion.path
                    d="M3 8.5C64 2.5 174 2.5 237 8"
                    stroke="#EDD43E"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-brand-plum/78 sm:text-base">
              En Granja 2 Cuñados, no solo compramos hacienda. Cerramos el
              círculo productivo. Al confiarnos tu hacienda, te aseguramos que
              tu esfuerzo sea reconocido en el rinde y valorado en el mostrador
              de cada uno de nuestros clientes.
            </p>

            {/* Puntos clave limpios con entrada escalonada */}
            <ul className="mt-6 space-y-2.5 border-t border-brand-plum/10 pt-5">
              {producerHighlights.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.12 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center gap-2.5 text-sm font-semibold text-brand-plum/85"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green">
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
                </motion.li>
              ))}
            </ul>

            {/* Acciones redondeadas sin outer glow */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={siteContent.producers.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
              >
                <span>Consultar por WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>

              <Link
                href="/productores"
                className="inline-flex h-12 items-center justify-center rounded-full border border-brand-plum/18 bg-white px-6 text-sm font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
              >
                Conocer más
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
