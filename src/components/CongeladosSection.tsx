"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const highlights = [
  "Congelados y prefritos",
  "Pollo y cerdo IQF",
  "Fiambres y embutidos",
  "Lácteos y almacén",
];

export function CongeladosSection() {
  return (
    <section
      aria-labelledby="congelados-de-la-granja-heading"
      className="group relative w-full overflow-hidden bg-[#0E1E44]"
    >
      {/* Luz ambiental azul glaciar sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#298AC2]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#88C3DF]/15 blur-3xl"
      />

      {/* Fotografía a sangre en la derecha con máscara progresiva suave (cero corte vertical) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[250px] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%] lg:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.28)_22%,rgba(0,0,0,0.82)_46%,black_68%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.28)_22%,rgba(0,0,0,0.82)_46%,black_68%)]"
      >
        <Image
          src="/images/congelados.jpg"
          alt="Productos Congelados de la Granja"
          fill
          sizes="(max-width: 1024px) 100vw, 62vw"
          className="object-cover object-right transition-transform duration-700 ease-out group-hover:scale-106"
        />

        {/* Fusión inferior suave solo en móvil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1E44] via-[#0E1E44]/25 to-transparent lg:hidden"
        />
      </motion.div>

      {/* Contenido alineado a la grilla del sitio con entrada escalonada */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="max-w-xl lg:max-w-[54%]">
          {/* Logo SVG versión clara directo sobre el azul marino, sin caja blanca */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 w-[240px] sm:w-[280px]"
          >
            <Image
              src="/images/congelados-de-la-granja-white.svg"
              alt="Congelados de la Granja"
              width={280}
              height={96}
              className="h-auto w-full select-none"
            />
          </motion.div>

          <motion.h2
            id="congelados-de-la-granja-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-2xl font-bold leading-[1.12] text-white sm:text-3xl lg:text-[36px]"
          >
            Línea completa de{" "}
            <span className="text-[#88C3DF]">congelados y alimentos</span> para
            tu comercio
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.5,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 text-[15px] leading-relaxed text-white/78 sm:text-base"
          >
            Resolvé en un mismo abastecimiento mayorista cortes congelados,
            prefritos, pollos IQF, fiambres y productos de almacén con entrega
            refrigerada propia.
          </motion.p>

          {/* Rubros principales */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.45,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-white/90"
              >
                {item}
              </span>
            ))}
          </motion.div>

          {/* CTAs redondeados sin outer glow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.45,
              delay: 0.26,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="https://congeladosdelagranja.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#0E1E44] transition-colors hover:bg-[#88C3DF] hover:text-[#0B1736]"
            >
              <span>Visitar sitio web</span>
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>

            <Link
              href="/tienda"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 bg-white/8 px-6 text-sm font-semibold text-white transition-colors hover:border-brand-green hover:bg-brand-green"
            >
              Ver en catálogo
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
