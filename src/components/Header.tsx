"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { AnnouncementBar } from "./AnnouncementBar";
import { useCart } from "@/context/CartContext";
import { formatArs } from "@/data/catalog";

const leftNavItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Zonas de envío", href: "/zonas-de-envio" },
  { label: "Blog", href: "/blog" },
];

const rightNavItems = [
  { label: "Puntos de retiro", href: "/puntos-de-retiro" },
  { label: "Productores", href: "/productores" },
  { label: "Contacto", href: "/contacto" },
];

const allNavItems = [
  ...leftNavItems,
  ...rightNavItems,
  { label: "Catálogo", href: "/tienda" },
];

export function Header() {
  const pathname = usePathname();
  const { totalItems, subtotal, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 260);
  });

  useEffect(() => {
    const handleHeroSlide = (event: Event) => {
      const idx = (event as CustomEvent<number>).detail;
      if (typeof idx === "number") {
        setHeroSlideIdx(idx);
      }
    };
    window.addEventListener("granja2:hero-slide", handleHeroSlide);
    return () => {
      window.removeEventListener("granja2:hero-slide", handleHeroSlide);
    };
  }, []);

  const activeNavHref = pathname.startsWith("/blog") ? "/blog" : pathname;
  const highlightedHref = hoveredHref ?? activeNavHref;
  // En Home, Nosotros, Zonas de envío y Productores (portadas oscuras a sangre), el header arranca transparente y pasa a blanco al scrollear
  const hasDarkHero =
    pathname === "/" ||
    pathname === "/nosotros" ||
    pathname === "/zonas-de-envio" ||
    pathname === "/productores";
  const isTransparent = hasDarkHero && !scrolled;
  const isHomeTop = pathname === "/" && !scrolled;
  const showMedallion = isHomeTop && heroSlideIdx > 0;
  const hideCenterLogo = isHomeTop && heroSlideIdx === 0;

  return (
    <>
      <AnnouncementBar />
      {/* Degradé superior sutil desde top-0 (debajo de la barra verde) para cubrir también los costados sin cortes */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-[45] h-40 bg-gradient-to-b from-[#06140C]/70 via-[#06140C]/30 to-transparent transition-opacity duration-300 ${
          isTransparent ? "opacity-100" : "opacity-0"
        }`}
      />
      <header className="fixed left-0 right-0 top-8 z-[55] w-full px-4 sm:px-6">
        {/* Barra angosta clásica: transparente sobre el Hero y blanca pegada a la barra verde al scrollear */}
        <div
          className={`relative mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-b-2xl rounded-t-none border-x border-b border-t-0 px-3 transition-all duration-300 sm:gap-3 sm:px-6 ${
            isTransparent
              ? "border-transparent bg-transparent shadow-none backdrop-blur-none"
              : "border-brand-plum/15 bg-white/95 shadow-[0_6px_20px_rgba(27,33,30,0.06)] backdrop-blur-md"
          }`}
        >
          {/* Izquierda: navegación desktop / botón menú móvil */}
          <div className="flex items-center justify-start">
            <nav
              aria-label="Navegación izquierda"
              onMouseLeave={() => setHoveredHref(null)}
              className="hidden items-center gap-1 lg:flex"
            >
              {leftNavItems.map((item) => {
                const isHighlighted = highlightedHref === item.href;
                const isActive = activeNavHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={`relative inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-[14px] transition-colors duration-200 ${
                      isTransparent
                        ? isHighlighted
                          ? "font-bold text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]"
                          : "font-semibold text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] hover:text-white"
                        : isHighlighted
                          ? "font-bold text-brand-green"
                          : "font-semibold text-brand-plum hover:text-brand-green"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full border border-brand-yellow bg-brand-red"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {isHighlighted && (
                      <motion.span
                        layoutId="header-nav-swoosh"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="pointer-events-none absolute -bottom-0.5 left-2 right-2 flex justify-center"
                      >
                        <svg
                          viewBox="0 0 80 8"
                          fill="none"
                          preserveAspectRatio="none"
                          className="h-2 w-full"
                          aria-hidden="true"
                        >
                          <path
                            d="M2 5.5C24 1.5 56 1.5 78 5"
                            stroke="#EDD43E"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </motion.span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden ${
                isTransparent
                  ? "border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-brand-yellow hover:bg-white/20"
                  : "border-brand-plum/15 bg-surface-soft text-brand-plum hover:border-brand-green hover:text-brand-green"
              }`}
            >
              {menuOpen ? (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </svg>
              )}
            </motion.button>
          </div>

          {/* Centro: en Slide 1 del Hero se oculta para no duplicar el logo; entra en Slides 2–4 y rota al logo completo al scrollear */}
          <div
            className={`relative flex h-16 shrink-0 items-center justify-center transition-all duration-300 [perspective:900px] ${
              isHomeTop ? "w-20 sm:w-28" : "w-[128px] sm:w-[205px]"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {hideCenterLogo ? null : showMedallion ? (
                <motion.div
                  key="medallion-logo"
                  initial={{ opacity: 0, scale: 0.68, y: -14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.65, rotateY: 90 }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 22,
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="absolute left-1/2 top-1.5 z-20 -translate-x-1/2"
                >
                  <Link
                    href="/"
                    aria-label="Granja 2 Cuñados - Ir al inicio"
                    className="flex h-[84px] w-[84px] items-center justify-center rounded-full border-[3px] border-brand-green bg-white p-2 shadow-[0_10px_24px_rgba(27,33,30,0.14)] focus:outline-none sm:h-[98px] sm:w-[98px] sm:p-2.5"
                  >
                    <motion.div
                      whileHover={{ scale: 1.06, rotate: -3 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 20,
                      }}
                      className="flex h-full w-full items-center justify-center"
                    >
                      <Image
                        src="/favicon.svg"
                        alt="Isotipo Granja 2 Cuñados"
                        width={90}
                        height={90}
                        preload
                        className="h-full w-full select-none object-contain"
                      />
                    </motion.div>
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key="full-logo"
                  initial={{ opacity: 0, scale: 0.82, rotateY: -90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.82, rotateY: 90 }}
                  transition={{ duration: 0.34, ease: "easeInOut" }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="flex h-16 items-center justify-center"
                >
                  <Link
                    href="/"
                    aria-label="Granja 2 Cuñados - Ir al inicio"
                    className="flex items-center justify-center focus:outline-none"
                  >
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 22,
                      }}
                    >
                      <Image
                        src={isTransparent ? "/logo-white.svg" : "/logo.svg"}
                        alt="Logo Granja 2 Cuñados"
                        width={210}
                        height={52}
                        preload
                        className="h-8 w-auto select-none sm:h-12"
                      />
                    </motion.div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Derecha: navegación + Tu pedido (rojo de marca) */}
          <div className="flex items-center justify-end gap-1.5">
            <nav
              aria-label="Navegación derecha"
              onMouseLeave={() => setHoveredHref(null)}
              className="hidden items-center gap-1 lg:flex"
            >
              {rightNavItems.map((item) => {
                const isHighlighted = highlightedHref === item.href;
                const isActive = activeNavHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={`relative inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-[14px] transition-colors duration-200 ${
                      isTransparent
                        ? isHighlighted
                          ? "font-bold text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]"
                          : "font-semibold text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] hover:text-white"
                        : isHighlighted
                          ? "font-bold text-brand-green"
                          : "font-semibold text-brand-plum hover:text-brand-green"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full border border-brand-yellow bg-brand-red"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {isHighlighted && (
                      <motion.span
                        layoutId="header-nav-swoosh"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="pointer-events-none absolute -bottom-0.5 left-2 right-2 flex justify-center"
                      >
                        <svg
                          viewBox="0 0 80 8"
                          fill="none"
                          preserveAspectRatio="none"
                          className="h-2 w-full"
                          aria-hidden="true"
                        >
                          <path
                            d="M2 5.5C24 1.5 56 1.5 78 5"
                            stroke="#EDD43E"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </motion.span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Cápsula unificada Tienda | Carrito: blanca sobre el Hero y verde de marca en la barra blanca */}
            <div
              className={`inline-flex h-9 items-center rounded-full p-0.5 transition-colors duration-300 sm:h-10 ${
                isTransparent
                  ? "bg-white text-brand-green"
                  : "bg-brand-green text-white"
              }`}
            >
              <Link
                href="/tienda"
                className={`inline-flex h-full items-center gap-1.5 rounded-l-full pl-3 pr-2.5 text-[13px] font-bold transition-colors duration-200 sm:pl-4 sm:pr-3.5 sm:text-[14px] ${
                  isTransparent
                    ? "text-brand-green hover:bg-brand-green/10"
                    : "text-white hover:bg-white/15"
                }`}
              >
                {pathname === "/tienda" && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-brand-yellow"
                  />
                )}
                <span>Catálogo</span>
              </Link>

              <span
                aria-hidden="true"
                className={`h-5 w-px shrink-0 transition-colors duration-300 ${
                  isTransparent ? "bg-brand-plum/15" : "bg-white/25"
                }`}
              />

              <motion.button
                type="button"
                onClick={openCart}
                whileTap={{ scale: 0.92 }}
                aria-label={`Abrir tu pedido${
                  totalItems > 0 ? ` (${totalItems} productos)` : ""
                }`}
                className={`relative inline-flex h-full cursor-pointer items-center justify-center gap-1.5 rounded-r-full pl-2.5 pr-3 transition-colors duration-200 sm:pl-3 sm:pr-3.5 ${
                  isTransparent
                    ? "text-brand-plum hover:bg-brand-green/10 hover:text-brand-green"
                    : "text-white hover:bg-white/15"
                }`}
              >
                <svg
                  className="h-[18px] w-[18px] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="8" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                </svg>
                {totalItems > 0 && (
                  <>
                    <span className="hidden whitespace-nowrap text-[13px] font-bold sm:inline">
                      {formatArs(subtotal)}
                    </span>
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-brand-red px-1 text-[10px] font-bold text-white">
                      {totalItems}
                    </span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className={`mx-auto max-w-6xl overflow-hidden rounded-2xl border border-brand-plum/15 bg-white/98 p-4 shadow-[0_12px_28px_rgba(27,33,30,0.08)] backdrop-blur-md lg:hidden ${
                showMedallion ? "mt-10" : "mt-2.5"
              }`}
            >
              <nav
                aria-label="Navegación móvil"
                className="flex flex-col gap-1"
              >
                {allNavItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-brand-green/10 font-semibold text-brand-green"
                          : "text-brand-plum hover:bg-surface-soft hover:text-brand-green"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
