"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PageShell } from "@/components/PageShell";
import { siteContent } from "@/data/site-content";

const wholesaleFaqs = [
  {
    q: "¿Cuál es el monto mínimo para envío sin cargo?",
    a: "Realizamos envíos refrigerados sin cargo en compras a partir de $150.000 dentro de nuestras 8 zonas de reparto en Buenos Aires (La Matanza, Moreno, Merlo, Luján, Caseros, Pilar, Zona Norte y San Miguel).",
  },
  {
    q: "¿Puedo retirar mi pedido en una sucursal sin esperar el día de reparto?",
    a: "Sí. Contamos con 5 puntos de retiro habilitados en Zona Oeste (Ituzaingó, Moreno, Loma Hermosa, Laferrere y San Justo) con atención de lunes a sábados.",
  },
  {
    q: "¿Emiten Factura A y qué medios de pago aceptan?",
    a: "Sí, trabajamos con Factura A y B para comercios inscriptos. Aceptamos transferencia bancaria, efectivo y cuenta corriente para clientes habituales; las notificaciones de pago se envían al +54 11 5135-5936.",
  },
  {
    q: "¿Qué rubros abastecen?",
    a: "Abastecemos carnicerías, supermercados, autoservicios, parrillas, restaurantes y distribuidores con media res, troceo, envasados al vacío, pollo, cerdo, embutidos y la línea completa de Congelados de la Granja.",
  },
  {
    q: "Soy productor ganadero, ¿cómo coordino venta de hacienda?",
    a: "Operamos con base en el Frigorífico de Chivilcoy y retiramos hacienda directo en campo en toda la Provincia de Buenos Aires. Podés enviarnos un video y datos de tu tropa desde la sección Productores.",
  },
];

export default function ContactoPage() {
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState("Carnicería");
  const [zone, setZone] = useState("");
  const [message, setMessage] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      "Hola Granja 2 Cuñados, quiero hacer una consulta mayorista:",
      name ? `Nombre / Comercio: ${name}` : "",
      `Rubro: ${businessType}`,
      zone ? `Zona: ${zone}` : "",
      message ? `Consulta: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/541162361106?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <PageShell>
      {/* Split directo above-the-fold: info y canales a la izquierda + formulario visible de entrada a la derecha */}
      <section className="relative overflow-hidden bg-[#FAF9F5] pb-16 pt-4 sm:pb-24 sm:pt-8">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Izquierda: Titular + canales directos */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-7 rounded-full bg-brand-green"
                />
                <span className="text-sm font-semibold text-brand-green">
                  Abastecimiento profesional
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-bold leading-[1.08] text-brand-plum sm:text-[44px]">
                Contacto{" "}
                <span className="relative inline-block text-brand-green">
                  mayorista
                  <svg
                    viewBox="0 0 210 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                  >
                    <motion.path
                      d="M3 8.5C58 2.5 148 2.5 207 8"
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

              <p className="mt-4 max-w-md text-balance text-[15px] leading-relaxed text-brand-plum/75 sm:text-base">
                Atendemos carnicerías, supermercados y gastronomía con productos
                frescos y logística propia hace más de 50 años.
              </p>

              {/* 3 canales directos compactos y accionables */}
              <div className="mt-7 space-y-3">
                {/* WhatsApp */}
                <a
                  href={siteContent.contact.whatsappWholesaleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-brand-plum/10 bg-white p-4 transition-colors hover:border-brand-green"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green text-white">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12.031 2C6.508 2 2.016 6.486 2.014 12.002c0 1.763.461 3.484 1.337 5.002L2 22l5.121-1.342a10.01 10.01 0 0 0 4.906 1.248h.004c5.522 0 10.014-4.487 10.016-10.002C22.05 6.49 17.556 2 12.031 2Zm5.825 14.129c-.246.693-1.434 1.326-1.992 1.409-.508.076-1.168.108-1.885-.119-.435-.138-.993-.323-1.708-.632-3.005-1.298-4.967-4.327-5.117-4.528-.15-.2-1.222-1.627-1.222-3.104s.774-2.203 1.049-2.504c.275-.301.6-.376.8-.376.2 0 .4.002.575.011.184.009.431-.07.674.514.25.601.85 2.078.925 2.228.075.15.125.325.025.525-.1.2-.15.325-.3.501-.15.175-.315.391-.45.525-.15.15-.306.313-.131.613.175.3.778 1.283 1.67 2.078 1.148 1.024 2.115 1.341 2.415 1.491.3.15.475.125.65-.075.175-.2.75-.876.95-1.176.2-.3.4-.25.675-.15.275.1 1.749.825 2.049.976.3.15.5.225.575.35.075.126.075.726-.17 1.42Z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-brand-green">
                        WhatsApp pedidos mayoristas
                      </p>
                      <p className="text-base font-bold text-brand-plum">
                        +54 11 6236-1106
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-brand-green transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>

                {/* Línea telefónica */}
                <a
                  href="tel:+541167039096"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-brand-plum/10 bg-white p-4 transition-colors hover:border-brand-green"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-yellow/35 text-brand-plum">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-brand-plum/60">
                        Línea exclusiva mayoristas
                      </p>
                      <p className="text-base font-bold text-brand-plum">
                        {siteContent.contact.wholesalePhone}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-brand-plum/45 group-hover:text-brand-green">
                    Llamar
                  </span>
                </a>

                {/* Pagos y administración */}
                <div className="rounded-2xl border border-brand-plum/10 bg-white p-4">
                  <p className="text-xs font-semibold text-brand-red">
                    Pagos y administración
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-brand-plum">
                    <a
                      href="tel:+541151355936"
                      className="hover:text-brand-green"
                    >
                      {siteContent.contact.paymentsPhone}
                    </a>
                    <a
                      href={`mailto:${siteContent.contact.email}`}
                      className="text-xs font-medium text-brand-plum/70 hover:text-brand-green"
                    >
                      {siteContent.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Derecha: Formulario visible de entrada en tarjeta blanca limpia */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                className="rounded-[28px] border border-brand-plum/10 bg-white p-6 sm:p-8"
              >
                <h2 className="text-2xl font-bold text-brand-plum">
                  Envianos tu consulta mayorista
                </h2>
                <p className="mt-1 text-sm text-brand-plum/65">
                  Completá tus datos y abrimos el mensaje listo en nuestro
                  WhatsApp comercial.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-brand-plum/75"
                    >
                      Nombre o comercio
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Carnicería San Martín"
                      className="mt-1.5 h-11 w-full rounded-2xl border border-brand-plum/14 bg-[#FAF9F5] px-4 text-sm font-medium text-brand-plum placeholder:text-brand-plum/40 focus:border-brand-green focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold text-brand-plum/75"
                    >
                      Rubro
                    </label>
                    <select
                      id="contact-type"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-2xl border border-brand-plum/14 bg-[#FAF9F5] px-4 text-sm font-medium text-brand-plum focus:border-brand-green focus:bg-white focus:outline-none"
                    >
                      <option value="Carnicería">Carnicería</option>
                      <option value="Supermercado">Supermercado</option>
                      <option value="Gastronomía">Gastronomía</option>
                      <option value="Distribuidor">Distribuidor</option>
                      <option value="Productor ganadero">
                        Productor ganadero
                      </option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-zone"
                    className="block text-xs font-semibold text-brand-plum/75"
                  >
                    Localidad / Zona
                  </label>
                  <input
                    id="contact-zone"
                    type="text"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    placeholder="Ej. Moreno, Pilar, La Matanza, Zona Norte..."
                    className="mt-1.5 h-11 w-full rounded-2xl border border-brand-plum/14 bg-[#FAF9F5] px-4 text-sm font-medium text-brand-plum placeholder:text-brand-plum/40 focus:border-brand-green focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-brand-plum/75"
                  >
                    ¿Qué cortes o productos estás buscando?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Contanos qué necesitás (media res, cortes al vacío, cerdo, congelados) y frecuencia aproximada..."
                    className="mt-1.5 w-full rounded-2xl border border-brand-plum/14 bg-[#FAF9F5] p-4 text-sm font-medium text-brand-plum placeholder:text-brand-plum/40 focus:border-brand-green focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-brand-plum/55">
                    Respuesta directa en horario comercial.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
                  >
                    <span>Enviar por WhatsApp</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Franja inferior limpia con horarios, sede y el gallo de atención sobre el verde exacto del logo */}
          <div className="mt-10 grid items-center gap-6 rounded-[28px] bg-brand-green p-7 text-white sm:p-9 md:grid-cols-[1fr_1fr_auto]">
            <div>
              <p className="text-xs font-semibold text-brand-yellow">
                Horarios de atención
              </p>
              <p className="mt-1.5 text-base font-semibold">
                {siteContent.contact.hours}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-brand-yellow">
                Dirección administrativa
              </p>
              <p className="mt-1.5 text-base font-semibold">
                {siteContent.contact.legalAddress}
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mx-auto flex shrink-0 items-center justify-center md:mx-0 md:justify-end"
            >
              <Image
                src="/images/contacto-rooster.webp"
                alt="Atención mayorista Granja 2 Cuñados"
                width={598}
                height={702}
                className="h-36 w-auto select-none object-contain sm:h-40"
              />
            </motion.div>
          </div>

          {/* Preguntas frecuentes mayoristas */}
          <div className="mt-12 rounded-[28px] border border-brand-plum/10 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-6 rounded-full bg-brand-green"
              />
              <span className="text-xs font-semibold text-brand-green">
                Dudas habituales
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-brand-plum">
              Preguntas frecuentes mayoristas
            </h2>

            <div className="mt-5 divide-y divide-brand-plum/10">
              {wholesaleFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-sm font-bold text-brand-plum transition-colors hover:text-brand-green sm:text-[15px]"
                    >
                      <span>{item.q}</span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FAF9F5] text-brand-green transition-transform duration-200 ${
                          isOpen ? "rotate-45 bg-brand-green text-white" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2.5 pr-10 text-sm leading-relaxed text-brand-plum/75">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
