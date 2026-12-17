"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteContent } from "@/data/site-content";

const heroSlides = [
  {
    id: "institucional",
    centered: true,
    shortLabel: "Granja 2 Cuñados",
    headlinePrefix: "La calidad que ya conocés, ahora para",
    headlineHighlight: "tu negocio",
    description:
      "Hace más de 50 años acompañamos a negocios como el tuyo, brindando productos frescos, calidad constante y un abastecimiento en el que podés confiar día a día.",
    primaryCta: { label: "Explorar catálogo", href: "/tienda" },
    secondaryCta: { label: "Contacto mayorista", href: "/contacto" },
    image: "/videos/slide-1-poster.jpg",
    video: "/videos/slide-1-opt.mp4",
  },
  {
    id: "flota",
    centered: false,
    shortLabel: "Flota refrigerada",
    headlinePrefix: "Reparto refrigerado directo a",
    headlineHighlight: "tu comercio",
    description:
      "Flota propia con entregas programadas en 8 zonas de Buenos Aires y envíos sin cargo en compras desde $150.000.",
    primaryCta: { label: "Ver zonas de envío", href: "/zonas-de-envio" },
    secondaryCta: { label: "Puntos de retiro", href: "/puntos-de-retiro" },
    image: siteContent.images.flota,
    video: "/videos/slide-2-opt.mp4",
  },
  {
    id: "reses",
    centered: false,
    shortLabel: "Media res y troceo",
    headlinePrefix: "Media res y cortes frescos con",
    headlineHighlight: "rinde real",
    description:
      "Abastecimiento diario desde cámara propia para carnicerías, supermercados y gastronomía con trazabilidad y calidad constante.",
    primaryCta: { label: "Ver productos", href: "/tienda" },
    secondaryCta: { label: "Contacto mayorista", href: "/contacto" },
    image: siteContent.images.mediaRes,
    video: "/videos/slide-3-opt.mp4",
  },
  {
    id: "vacio",
    centered: false,
    shortLabel: "Envasado al vacío",
    headlinePrefix: "Tecnología de punta para",
    headlineHighlight: "máxima frescura",
    description:
      "Envasado al vacío en planta propia para conservar la terneza, optimizar tu stock y mantener el estándar de excelencia desde 1970.",
    primaryCta: { label: "Conocé nuestra historia", href: "/nosotros" },
    secondaryCta: { label: "Explorar catálogo", href: "/tienda" },
    image: siteContent.images.envasado,
    video: "/videos/slide-4-opt.mp4",
  },
];

function RoosterPerchSvg() {
  return (
    <svg
      viewBox="28 12 80 106"
      fill="none"
      className="h-9 w-auto select-none sm:h-10"
      aria-hidden="true"
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Patitas apoyadas justo sobre el puntito */}
        <path
          d="M57 86 L53 100 L70 102 L79 97"
          stroke="#F7D92E"
          strokeWidth="4.6"
        />
        <path
          d="M65 86 L61 113 M52 114 L67 114"
          stroke="#F7D92E"
          strokeWidth="4.6"
        />
        {/* Cresta roja */}
        <path
          d="M47 26 C46 19, 53 15, 58 18 C61 12, 70 14, 70 21 C74 22, 74 28, 69 30 L50 30 Z"
          fill="#DB1D18"
          stroke="#1B211E"
          strokeWidth="1.8"
        />
        {/* Cuerpo y cola arqueada */}
        <path
          d="M52 27 C46 28, 45 36, 48 45 C49 51, 47 58, 45 64 C42 74, 48 87, 60 89 C72 91, 80 80, 82 67 C84 61, 86 58, 92 55 C98 52, 102 48, 105 45 C97 46, 91 45, 86 42 C89 37, 94 37, 95 40 C100 34, 98 22, 88 21 C78 20, 72 30, 74 42 C70 49, 64 56, 59 55 C56 54, 57 46, 61 38 C64 33, 66 28, 62 25 C59 24, 55 26, 52 27 Z"
          fill="#F7D92E"
          stroke="#1B211E"
          strokeWidth="2"
        />
        {/* Pico */}
        <path
          d="M49 32 C42 32, 38 36, 39 41 C42 39, 46 39, 49 38 Z"
          fill="#FAF4DF"
          stroke="#1B211E"
          strokeWidth="1.6"
        />
        {/* Barbilla roja */}
        <path
          d="M49 39 C45 43, 45 50, 49 52 C53 51, 54 45, 51 40 Z"
          fill="#DB1D18"
          stroke="#1B211E"
          strokeWidth="1.5"
        />
        {/* Ojo */}
        <ellipse
          cx="55.5"
          cy="32"
          rx="2.6"
          ry="3.4"
          fill="#FFFFFF"
          stroke="#1B211E"
          strokeWidth="1.4"
        />
        <circle cx="54.8" cy="32.2" r="1.5" fill="#2A263D" />
        {/* Ala izquierda sosteniendo el mate */}
        <path
          d="M47 52 C35 53, 30 66, 36 77 C41 84, 52 86, 60 82 C54 78, 49 69, 47 52 Z"
          fill="#F7D92E"
          stroke="#1B211E"
          strokeWidth="1.8"
        />
        {/* Bombilla */}
        <path d="M50 64 L42 46" stroke="#1B211E" strokeWidth="3.2" />
        <path d="M50 64 L42 46" stroke="#E6E4EE" strokeWidth="1.2" />
        {/* Mate */}
        <circle
          cx="51"
          cy="70"
          r="9.5"
          fill="#1B211E"
          stroke="#2B2640"
          strokeWidth="1.6"
        />
      </g>
    </svg>
  );
}

const slide1RotatingPhrases = [
  "tu negocio",
  "tu carnicería",
  "tu supermercado",
  "tu restaurante",
];

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [loadedUpTo, setLoadedUpTo] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const currentSlide = heroSlides[activeIdx];
  const isCentered = currentSlide.centered;
  const hasVideo = Boolean(currentSlide.video);

  // Respaldo de cascada secuencial: si un navegador no dispara canplaythrough en un video pausado, destraba el siguiente a los 2.5s
  useEffect(() => {
    if (loadedUpTo >= heroSlides.length - 1) return;
    const cascadeFallback = setTimeout(() => {
      setLoadedUpTo((prev) => Math.min(heroSlides.length - 1, prev + 1));
    }, 2500);
    return () => clearTimeout(cascadeFallback);
  }, [loadedUpTo]);

  // En la Slide 1 rota suavemente entre los 4 segmentos mientras corre el video de 10s
  useEffect(() => {
    if (!isCentered) return;
    const phraseTimer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % slide1RotatingPhrases.length);
    }, 2400);
    return () => clearInterval(phraseTimer);
  }, [isCentered]);

  // Comunica al Header la slide activa para ocultar el medallón en Slide 1 y evitar duplicación con el logo grande
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent<number>("granja2:hero-slide", { detail: activeIdx })
    );
  }, [activeIdx]);

  // Al cambiar de slide, reiniciamos y reproducimos el video activo ya precargado (cero cortes)
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIdx) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise) {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [activeIdx]);

  useEffect(() => {
    // Avanza al terminar el video (onEnded), con respaldo de 11s por si el navegador frena autoplay.
    const delayMs = hasVideo ? 11000 : 5200;
    const timer = setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % heroSlides.length);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [activeIdx, hasVideo]);

  return (
    <section id="inicio" className="relative flex flex-col overflow-hidden">
      {/* Escenario cinematográfico a altura exacta de la pantalla (100svh) */}
      <div className="relative flex h-[100svh] min-h-[640px] w-full flex-col justify-between overflow-hidden bg-[#0B120E] pt-24 sm:pt-28">
        {/* Los 4 videos permanecen montados y precargados para cambiar de slide sin ningún corte */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {heroSlides.map((slide, idx) => {
            const isSlideActive = idx === activeIdx;
            const shouldLoad = idx <= loadedUpTo || isSlideActive;
            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  opacity: isSlideActive ? 1 : 0,
                  scale: isSlideActive ? 1 : 1.03,
                }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="absolute inset-0"
              >
                {slide.video ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={shouldLoad ? slide.video : undefined}
                    poster={slide.image}
                    preload={shouldLoad ? "auto" : "none"}
                    autoPlay={idx === 0}
                    muted
                    playsInline
                    onLoadedData={() => {
                      if (idx === 0) {
                        window.dispatchEvent(
                          new Event("granja2:hero-video-ready")
                        );
                      }
                    }}
                    onCanPlayThrough={() => {
                      if (idx === 0) {
                        window.dispatchEvent(
                          new Event("granja2:hero-video-ready")
                        );
                      }
                      if (idx < heroSlides.length - 1) {
                        setLoadedUpTo((prev) => Math.max(prev, idx + 1));
                      }
                    }}
                    onEnded={() => {
                      if (idx === activeIdx) {
                        setActiveIdx((prev) => (prev + 1) % heroSlides.length);
                      }
                    }}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    sizes="100vw"
                    preload
                    className="object-cover object-center"
                  />
                )}
              </motion.div>
            );
          })}

          {/* Velo cinematográfico sobrio sobre el video de Slide 1 (preserva colores reales y despega de la barra verde) */}
          <motion.div
            animate={{ opacity: isCentered ? 1 : 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 48%, rgba(12, 24, 18, 0.56) 0%, rgba(10, 26, 18, 0.62) 55%, rgba(8, 20, 14, 0.80) 100%)",
            }}
          />

          {/* Degradé profundo sobrio desde la izquierda hacia transparente a la derecha (sin teñir la carne ni chocar con la barra verde) */}
          <motion.div
            animate={{ opacity: isCentered ? 0 : 1 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10, 28, 19, 0.92) 0%, rgba(12, 34, 22, 0.78) 34%, rgba(12, 34, 22, 0.36) 56%, rgba(12, 34, 22, 0.06) 76%, rgba(12, 34, 22, 0) 100%)",
            }}
          />

          {/* Sombra muy sutil en el borde inferior para los puntitos */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081A10]/65 to-transparent" />
        </div>

        {/* Contenedor de contenido con transición limpia y sin saltos entre Slide 1 (centrada) y Slides 2–4 (izquierda) */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-4 sm:px-8 lg:py-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={
                isCentered
                  ? { opacity: 0, y: 18 }
                  : { opacity: 0, x: 24 }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={
                isCentered
                  ? { opacity: 0, x: -24 }
                  : { opacity: 0, y: -12 }
              }
              transition={{ duration: 0.36, ease: "easeOut" }}
              className={`flex w-full flex-col ${
                isCentered
                  ? "mx-auto max-w-2xl items-center text-center"
                  : "max-w-2xl items-start text-left"
              }`}
            >
              {/* Logo completo únicamente en la Slide 1 */}
              {isCentered && (
                <div className="mb-4">
                  <Image
                    src="/logo-white.svg"
                    alt="Granja 2 Cuñados - Alimentos frescos"
                    width={528}
                    height={132}
                    preload
                    className="h-[76px] w-auto select-none sm:h-28 lg:h-[132px]"
                  />
                </div>
              )}

              <h1
                className={`text-[30px] font-bold leading-[1.08] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.42)] sm:text-5xl lg:text-[56px] ${
                  isCentered ? "" : "max-w-xl lg:max-w-[620px]"
                }`}
              >
                <span>{currentSlide.headlinePrefix} </span>
                <span className="relative inline-flex min-h-[1.15em] items-center text-brand-yellow">
                  {isCentered ? (
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={slide1RotatingPhrases[phraseIdx]}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 24,
                        }}
                        className="inline-block"
                      >
                        {slide1RotatingPhrases[phraseIdx]}
                      </motion.span>
                    </AnimatePresence>
                  ) : (
                    <span>{currentSlide.headlineHighlight}</span>
                  )}
                  <svg
                    viewBox="0 0 260 14"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 left-0 w-full"
                  >
                    <motion.path
                      d="M4 10C62 3 164 2 256 9"
                      stroke="#EDD43E"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.15,
                        ease: "easeOut",
                      }}
                    />
                  </svg>
                </span>
              </h1>

              <p
                className={`mt-3.5 text-[15px] text-white/92 [text-shadow:0_1px_10px_rgba(0,0,0,0.45)] sm:mt-4 sm:text-lg ${
                  isCentered
                    ? "max-w-xl leading-[1.35]"
                    : "max-w-xl leading-relaxed"
                }`}
              >
                {currentSlide.description}
              </p>

              {/* CTAs propios de cada slide (sin resplandores externos) */}
              <div
                className={`mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3.5 ${
                  isCentered ? "justify-center" : "justify-start"
                }`}
              >
                <Link
                  href={currentSlide.primaryCta.href}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand-green transition-colors hover:bg-brand-yellow hover:text-brand-plum sm:h-12 sm:px-7 sm:text-base"
                >
                  <span>{currentSlide.primaryCta.label}</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>

                <Link
                  href={currentSlide.secondaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/70 bg-[#0A1C13]/35 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-brand-green hover:bg-brand-green hover:text-white sm:h-12 sm:px-7 sm:text-base"
                >
                  {currentSlide.secondaryCta.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Puntitos de navegación con el gallo posado encima de la slide activa */}
        <div className="relative z-10 flex w-full items-center justify-center pb-6 pt-6">
          <div
            role="tablist"
            aria-label="Seleccionar slide de portada"
            className="flex items-end gap-3.5"
          >
            {heroSlides.map((slide, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={slide.shortLabel}
                  onClick={() => setActiveIdx(idx)}
                  className="relative flex cursor-pointer flex-col items-center focus:outline-none"
                >
                  {isActive && (
                    <motion.span
                      layoutId="hero-rooster-perch"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                      className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2"
                    >
                      <RoosterPerchSvg />
                    </motion.span>
                  )}
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-9 bg-brand-yellow"
                        : "w-2.5 bg-white/45 hover:bg-white/80"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sección editorial luminosa entre el Hero oscuro y Congelados: ritmo claro/oscuro */}
      <div className="relative overflow-hidden bg-[#FAF9F5] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          {/* Encabezado editorial centrado y limpio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="mx-auto mb-5 w-[195px] sm:w-[225px]">
              <Image
                src="/logo-desde-1970.svg"
                alt="Granja 2 Cuñados · Desde 1970"
                width={225}
                height={56}
                className="h-auto w-full select-none"
              />
            </div>

            <h2 className="text-3xl font-bold leading-[1.1] text-brand-plum sm:text-4xl lg:text-[44px]">
              Todo lo que tu comercio necesita, en un mismo{" "}
              <span className="relative inline-block text-brand-green">
                respaldo
                <svg
                  viewBox="0 0 180 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                >
                  <path
                    d="M3 8.5C48 2.5 132 2.5 177 8"
                    stroke="#EDD43E"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-brand-plum/70 sm:text-base">
              Más de cinco décadas uniendo compra directa en campo, cámara
              frigorífica propia y flota refrigerada en Buenos Aires.
            </p>
          </motion.div>

          {/* 3 tarjetas editoriales limpias: fotografía viva 16:10 arriba + contenido nítido abajo */}
          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-14 lg:gap-7">
            {[
              {
                href: "/nosotros",
                eyebrow: "Desde 1970",
                eyebrowColor: "text-brand-green",
                accentBar: "bg-brand-green",
                title: "56 años de trayectoria",
                description:
                  "Acompañamos la mesa argentina evolucionando con tecnología de punta y calidad constante para el canal mayorista.",
                cta: "Conocé nuestra historia",
                image: siteContent.images.asado,
                alt: "Trayectoria de 56 años de Granja 2 Cuñados",
              },
              {
                href: "/zonas-de-envio",
                eyebrow: "8 zonas · 5 sucursales",
                eyebrowColor: "text-brand-green",
                accentBar: "bg-brand-yellow",
                title: "Zonas de envío y retiro",
                description:
                  "Flota refrigerada propia en Buenos Aires y 5 puntos de retiro en Zona Oeste para comercios.",
                cta: "Ver días y sucursales",
                image: siteContent.images.flota,
                alt: "Flota propia refrigerada de Granja 2 Cuñados",
              },
              {
                href: "/productores",
                eyebrow: "Frigorífico de Chivilcoy",
                eyebrowColor: "text-brand-red",
                accentBar: "bg-brand-red",
                title: "Compra de hacienda",
                description:
                  "Retiro directo en campo, pagos ágiles y trazabilidad completa trabajando codo a codo con productores.",
                cta: "Sumate como productor",
                image: siteContent.images.hacienda,
                alt: "Compra directa de hacienda en campo",
              },
            ].map((card, index) => (
              <motion.div
                key={card.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
              >
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-brand-plum/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-green/35"
                >
                  {/* Fotografía nítida en proporción horizontal natural, sin velos oscuros */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-soft">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                  </div>

                  {/* Cuerpo blanco editorial limpio */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-6 rounded-full ${card.accentBar}`}
                        />
                        <span
                          className={`text-xs font-semibold ${card.eyebrowColor}`}
                        >
                          {card.eyebrow}
                        </span>
                      </div>

                      <h3 className="mt-3 text-xl font-bold leading-snug text-brand-plum transition-colors group-hover:text-brand-green">
                        {card.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-brand-plum/72">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-brand-plum/8 pt-4">
                      <span className="text-sm font-semibold text-brand-green">
                        {card.cta}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-soft text-brand-green transition-all duration-300 group-hover:bg-brand-green group-hover:text-white">
                        <svg
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
