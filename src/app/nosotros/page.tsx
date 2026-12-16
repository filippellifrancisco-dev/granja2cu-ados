"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { PageShell } from "@/components/PageShell";
import { siteContent } from "@/data/site-content";

const valueAccents = [
  { bar: "bg-brand-green", num: "text-brand-green" },
  { bar: "bg-brand-red", num: "text-brand-red" },
  { bar: "bg-brand-yellow", num: "text-brand-plum" },
  { bar: "bg-brand-green", num: "text-brand-green" },
];

export default function NosotrosPage() {
  return (
    <PageShell fullBleedTop>
      {/* 1. Portada cinematográfica full-bleed con fotografía editorial de la mesa argentina */}
      <section className="relative flex min-h-[560px] w-full items-center overflow-hidden bg-[#0A1C13] pb-16 pt-36 sm:min-h-[620px] sm:pb-20 sm:pt-40">
        <Image
          src="/images/nosotros-mesa-argentina.jpg"
          alt="56 años siendo parte de la mesa argentina · Granja 2 Cuñados"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover object-center"
          preload
        />

        {/* Degradé direccional de izquierda a derecha: lectura impecable a la izquierda, foto luminosa a la derecha */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(8,24,15,0.92) 0%, rgba(8,24,15,0.78) 38%, rgba(8,24,15,0.28) 65%, rgba(8,24,15,0.06) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,18,11,0.45) 0%, transparent 32%, rgba(6,18,11,0.5) 100%)",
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
                Desde 1970 · Nuestra historia
              </span>
            </div>

            <h1 className="mt-3 text-4xl font-bold leading-[1.08] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.42)] sm:text-5xl lg:text-[54px]">
              56 años siendo parte de la{" "}
              <span className="relative inline-block text-brand-yellow">
                mesa argentina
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

            <p className="mt-5 max-w-md text-balance text-base leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)] sm:text-lg">
              {siteContent.about.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/zonas-de-envio"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum"
              >
                <span>Ver zonas de envío</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/contacto"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/55 bg-[#0A1C13]/35 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-brand-green hover:bg-brand-green"
              >
                Contacto mayorista
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Nuestra historia y compromiso */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="group relative aspect-[4/4.3] overflow-hidden rounded-[28px] bg-surface-soft">
              <Image
                src={siteContent.images.corteParrilla}
                alt="Cortes frescos de máxima calidad"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-7 rounded-full bg-brand-green"
              />
              <span className="text-sm font-semibold text-brand-green">
                Trayectoria
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-brand-plum sm:text-4xl">
              Nuestra historia y compromiso
            </h2>

            <div className="mt-6 flex flex-col gap-4 text-[15px] leading-relaxed text-brand-plum/78 sm:text-base">
              {siteContent.about.historyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* 3 hitos discretos al pie */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-brand-plum/10 pt-6">
              <div>
                <p className="text-2xl font-bold text-brand-green">56 años</p>
                <p className="mt-0.5 text-xs font-medium text-brand-plum/60">
                  Desde 1970
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-plum">8 zonas</p>
                <p className="mt-0.5 text-xs font-medium text-brand-plum/60">
                  Flota refrigerada
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-red">5</p>
                <p className="mt-0.5 text-xs font-medium text-brand-plum/60">
                  Sucursales
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Evolución y tecnología */}
      <section className="relative overflow-hidden bg-[#FAF9F5] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-7 rounded-full bg-brand-red"
              />
              <span className="text-sm font-semibold text-brand-red">
                {siteContent.about.evolutionQuote}
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-brand-plum sm:text-4xl">
              {siteContent.about.evolutionTitle}
            </h2>

            <div className="mt-5 flex flex-col gap-4 text-[15px] leading-relaxed text-brand-plum/78 sm:text-base">
              {siteContent.about.evolutionParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="group relative aspect-[16/11] overflow-hidden rounded-[28px] bg-white">
              <Image
                src={siteContent.images.envasado}
                alt="Tecnología de última generación en envasado"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Nuestros valores */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-brand-green">
              Lo que nos define
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-plum sm:text-4xl">
              Nuestros{" "}
              <span className="relative inline-block text-brand-green">
                valores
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
            {siteContent.about.values.map((val, idx) => {
              const accent = valueAccents[idx % valueAccents.length];
              return (
                <motion.div
                  key={val.title}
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
                    <h3 className="mt-5 text-xl font-bold text-brand-plum">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-plum/72">
                      {val.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Cierre luminoso de Abastecimiento mayorista (separa limpiamente antes del Footer verde) */}
      <section className="relative overflow-hidden bg-[#FAF9F5] py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Izquierda: Misión mayorista */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="lg:col-span-6"
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-7 rounded-full bg-brand-green"
                />
                <span className="text-sm font-semibold text-brand-green">
                  Nuestra misión
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-brand-plum sm:text-4xl">
                Abastecimiento{" "}
                <span className="relative inline-block text-brand-green">
                  mayorista
                  <svg
                    viewBox="0 0 200 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                  >
                    <motion.path
                      d="M3 8.5C54 2.5 146 2.5 197 8"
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

              <div className="mt-5 flex flex-col gap-3.5 text-[15px] leading-relaxed text-brand-plum/78 sm:text-base">
                {siteContent.about.missionParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/puntos-de-retiro"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
                >
                  Puntos de retiro
                </Link>
                <Link
                  href="/productores"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-brand-plum/18 bg-white px-7 text-sm font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
                >
                  Soy productor
                </Link>
              </div>
            </motion.div>

            {/* Derecha: Fotografía limpia a color natural (cero tinte verde sobre la carne) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="lg:col-span-6"
            >
              <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-[28px] bg-white">
                <Image
                  src={siteContent.images.mediaRes}
                  alt="Abastecimiento mayorista de media res"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-3 px-1 text-xs font-medium text-brand-plum/60">
                Cámara frigorífica propia · Control de frío y trazabilidad en
                cada entrega
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
