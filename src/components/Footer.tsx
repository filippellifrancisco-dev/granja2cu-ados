"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { siteContent } from "@/data/site-content";

const footerLinks = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo mayorista", href: "/tienda" },
  { label: "Sobre nosotros", href: "/nosotros" },
  { label: "Zonas de envío", href: "/zonas-de-envio" },
  { label: "Puntos de retiro", href: "/puntos-de-retiro" },
  { label: "Productores", href: "/productores" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto mayorista", href: "/contacto" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-green text-white">
      {/* Cinta fina superior con los 3 colores del logo desplegándose suavemente */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="grid h-1.5 w-full origin-left grid-cols-3"
      >
        <span className="bg-brand-green" />
        <span className="bg-brand-yellow" />
        <span className="bg-brand-red" />
      </motion.div>

      {/* Luz ambiental verde esmeralda sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-green/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-brand-yellow/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 md:grid-cols-12"
        >
          {/* Columna 1: Marca y redes */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src="/logo-white.svg"
                alt="Logo Granja 2 Cuñados"
                width={200}
                height={50}
                className="h-12 w-auto select-none"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Desde {siteContent.brand.since} acompañamos a carnicerías,
              supermercados y gastronomía con productos frescos y abastecimiento
              mayorista confiable.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={siteContent.contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 text-xs font-semibold text-white transition-colors hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-plum"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href={siteContent.contact.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 text-xs font-semibold text-white transition-colors hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-plum"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>Facebook</span>
              </a>

              <a
                href={siteContent.contact.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 text-xs font-semibold text-white transition-colors hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-plum"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
                <span>TikTok</span>
              </a>
            </div>
          </div>

          {/* Columna 2: Navegación */}
          <div className="md:col-span-3">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1.5 w-5 rounded-full bg-brand-yellow"
              />
              <h2 className="text-base font-bold text-white">Navegación</h2>
            </div>

            <ul className="mt-4 flex flex-col gap-2.5">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-white/78 transition-colors hover:text-brand-yellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Atención mayorista */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1.5 w-5 rounded-full bg-brand-red"
              />
              <h2 className="text-base font-bold text-white">
                Atención mayorista
              </h2>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 text-sm text-white/78">
              <p>{siteContent.contact.hours}</p>
              <p>
                Línea mayorista:{" "}
                <a
                  href="tel:+541167039096"
                  className="font-semibold text-white transition-colors hover:text-brand-yellow"
                >
                  {siteContent.contact.wholesalePhone}
                </a>
              </p>
              <p>
                Notificación de pagos:{" "}
                <a
                  href="tel:+541151355936"
                  className="font-semibold text-white transition-colors hover:text-brand-yellow"
                >
                  {siteContent.contact.paymentsPhone}
                </a>
              </p>
              <p className="text-white/70">
                {siteContent.contact.legalAddress}
              </p>
            </div>

            <a
              href={siteContent.contact.whatsappWholesaleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum"
            >
              <span>Escribir por WhatsApp</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Barra inferior full-width con separación sutil + acceso a gestión + firma fili. */}
      <div className="border-t border-white/15 bg-black/15 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-3.5 text-xs sm:flex-row sm:px-8">
          <p className="font-medium text-white/95">
            © 2026 Granja 2 Cuñados · Todos los derechos reservados.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-brand-green"
            >
              <svg
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>Panel de gestión</span>
            </Link>

            <a
              href="https://fili.codes/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-white/90 transition-opacity hover:text-white hover:opacity-100"
            >
              <span>Creado por</span>
              <svg
                viewBox="37 80 212 128"
                aria-label="fili."
                className="h-4 w-auto text-white"
              >
                <g>
                  <path
                    fill="currentColor"
                    d="M49.97,132.69h-3.6c-4.8,0-8.74-3.77-8.74-8.57s3.94-8.74,8.74-8.74h3.6v-6.68c0-9.94,2.57-17.48,7.37-22.28,4.8-4.8,11.48-7.2,20.39-7.2,4.11,0,7.54.34,10.45.86,3.77.51,7.2,3.94,7.2,8.57s-3.94,8.74-8.74,8.57c-1.2-.17-2.91-.34-4.28-.34-7.88,0-12,4.28-12,13.71v4.97h16.11c4.97,0,8.74,3.77,8.74,8.57s-3.94,8.57-8.74,8.57h-15.76v63.23c0,5.65-4.63,10.28-10.45,10.28s-10.28-4.63-10.28-10.28v-63.23Z"
                  />
                  <path
                    fill="currentColor"
                    d="M104.61,92.9c0-6.36,5.1-11.29,11.55-11.29s11.63,4.94,11.63,11.29-5.1,11.29-11.63,11.29-11.55-5.02-11.55-11.29ZM105.79,196.06v-70.19c0-6.69,4.02-10.96,10.37-10.96s10.46,4.27,10.46,11.04v70.11c0,6.78-4.1,10.96-10.46,10.96s-10.37-4.18-10.37-10.96Z"
                  />
                  <path
                    fill="currentColor"
                    d="M144.69,196.06v-102.15c0-7.03,4.35-10.96,10.46-10.96s10.37,3.93,10.37,10.96v102.15c0,7.03-4.27,10.96-10.37,10.96s-10.46-3.93-10.46-10.96Z"
                  />
                  <path
                    fill="currentColor"
                    d="M182.59,92.9c0-6.36,5.1-11.29,11.55-11.29s11.63,4.94,11.63,11.29-5.1,11.29-11.63,11.29-11.55-5.02-11.55-11.29ZM183.76,196.06v-70.19c0-6.69,4.02-10.96,10.37-10.96s10.46,4.27,10.46,11.04v70.11c0,6.78-4.1,10.96-10.46,10.96s-10.37-4.18-10.37-10.96Z"
                  />
                  <path
                    fill="currentColor"
                    d="M224.59,194.21c0-6.69,5.27-12.05,12.05-12.05s11.96,5.35,11.96,12.05-5.27,12.05-11.96,12.05-12.05-5.27-12.05-12.05Z"
                  />
                </g>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
