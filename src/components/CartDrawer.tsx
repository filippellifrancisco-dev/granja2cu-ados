"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "@/context/CartContext";
import { MiniBrandedTruckSvg } from "@/components/MiniBrandedTruckSvg";
import { FREE_SHIPPING_THRESHOLD, formatArs } from "@/data/catalog";

type DeliveryMode = "envio" | "retiro";

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("envio");
  const [businessInfo, setBusinessInfo] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

  const whatsappCheckoutUrl = (() => {
    const trimmedBusiness = businessInfo.trim();
    const lines = [
      "Hola Granja 2 Cuñados, quiero realizar este pedido mayorista:",
      ...(trimmedBusiness ? ["", `Comercio / zona: ${trimmedBusiness}`] : []),
      "",
      ...items.map(
        (item) =>
          `• ${item.quantity}x ${item.product.name} (${item.product.unit}) - ${formatArs(
            item.product.price * item.quantity
          )}`
      ),
      "",
      `Modalidad: ${
        deliveryMode === "envio" ? "Reparto refrigerado" : "Retiro en sucursal"
      }`,
      `Total estimado: ${formatArs(subtotal)}`,
    ];
    return `https://wa.me/541162361106?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  })();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Fondo oscuro translúcido */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-[#06140C]/50 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Panel flotante limpio alineado a la estética editorial de la web */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Tu pedido mayorista - Granja 2 Cuñados"
            initial={{ x: 56, opacity: 0, scale: 0.97 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 56, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-x-3 bottom-3 top-3 z-[80] my-auto flex max-h-[760px] flex-col sm:inset-x-auto sm:bottom-7 sm:right-7 sm:top-7 sm:w-[calc(100%-2rem)] sm:max-w-[430px]"
          >
            {/* Botón de cierre limpio montado en la esquina superior derecha */}
            <motion.button
              type="button"
              onClick={closeCart}
              aria-label="Cerrar pedido"
              whileHover={{ rotate: 90, scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
              className="absolute right-3 top-3 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white/80 bg-brand-green text-white transition-colors hover:bg-brand-red sm:-right-3 sm:-top-3 sm:h-9 sm:w-9 sm:border-white"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </motion.button>

            <div className="flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-brand-plum/15 bg-white shadow-[0_24px_60px_rgba(6,20,12,0.28)]">
              {/* Cabecera institucional en el verde exacto del logo */}
              <div className="relative shrink-0 bg-brand-green text-white">
                {/* Cinta tricolor fina de marca */}
                <div
                  aria-hidden="true"
                  className="grid h-1.5 w-full grid-cols-3"
                >
                  <span className="bg-brand-green" />
                  <span className="bg-brand-yellow" />
                  <span className="bg-brand-red" />
                </div>

                <div className="px-6 pb-4 pt-5">
                  <div className="flex justify-center">
                    <Link
                      href="/"
                      onClick={closeCart}
                      className="inline-block focus:outline-none"
                      aria-label="Granja 2 Cuñados"
                    >
                      <Image
                        src="/logo-white.svg"
                        alt="Logo Granja 2 Cuñados"
                        width={200}
                        height={50}
                        className="h-11 w-auto select-none sm:h-12"
                      />
                    </Link>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/12 pt-3">
                    <span className="text-sm font-semibold text-white/90">
                      Tu pedido mayorista
                    </span>
                    <motion.span
                      key={totalItems}
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-white"
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          totalItems > 0 ? "bg-brand-yellow" : "bg-white/40"
                        }`}
                      />
                      <span>
                        {totalItems} {totalItems === 1 ? "ítem" : "ítems"}
                      </span>
                    </motion.span>
                  </div>
                </div>
              </div>

              {/* Barra de envío sin cargo con aire suficiente para el camión */}
              <div className="shrink-0 border-b border-brand-plum/10 bg-[#FAF9F5] px-5 py-3.5">
                <div className="rounded-2xl border border-brand-plum/10 bg-white px-4 pb-3.5 pt-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    {hasFreeShipping ? (
                      <span className="inline-flex items-center gap-1.5 text-brand-green">
                        <span className="h-2 w-2 rounded-full bg-brand-green" />
                        ¡Envío sin cargo desbloqueado!
                      </span>
                    ) : (
                      <span className="text-brand-plum/85">
                        Faltan{" "}
                        <span className="font-bold text-brand-red">
                          {formatArs(remainingForFreeShipping)}
                        </span>{" "}
                        para envío sin cargo
                      </span>
                    )}
                    <span
                      className={`shrink-0 text-[11px] font-bold ${
                        hasFreeShipping
                          ? "text-brand-green"
                          : "text-brand-plum/55"
                      }`}
                    >
                      {hasFreeShipping ? "Listo" : `${freeShippingProgress}%`}
                    </span>
                  </div>

                  {/* Pista con camión refrigerado animado y espacio limpio arriba */}
                  <div className="relative mt-7 pb-0.5">
                    <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-brand-plum/10">
                      <motion.div
                        initial={false}
                        animate={{ width: `${freeShippingProgress}%` }}
                        transition={{
                          type: "spring",
                          stiffness: 180,
                          damping: 26,
                        }}
                        className="h-full rounded-full bg-brand-green"
                      />
                    </div>

                    <motion.div
                      initial={false}
                      animate={{
                        left: `${Math.min(82, Math.max(0, freeShippingProgress - 8))}%`,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 24,
                      }}
                      className="pointer-events-none absolute -top-[21px]"
                    >
                      <MiniBrandedTruckSvg />
                    </motion.div>

                    <div
                      aria-hidden="true"
                      className={`absolute -top-[7px] right-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white ${
                        hasFreeShipping
                          ? "bg-brand-green text-white"
                          : "bg-brand-plum/14 text-brand-plum/60"
                      }`}
                    >
                      <svg
                        className="h-2.5 w-2.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contenido del pedido */}
              <div className="flex-1 overflow-y-auto bg-[#FAF9F5]/60 px-5 py-5">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center px-3 text-center">
                    <div className="h-14 w-14">
                      <Image
                        src="/favicon.svg"
                        alt="Granja 2 Cuñados"
                        width={56}
                        height={56}
                        className="h-full w-full select-none object-contain"
                      />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-brand-plum">
                      Tu pedido está vacío
                    </h3>
                    <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-brand-plum/70">
                      Sumá media res, cortes al vacío, cerdo, embutidos o
                      congelados y armá tu orden mayorista en minutos.
                    </p>
                    <Link
                      href="/tienda"
                      onClick={closeCart}
                      className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-green px-7 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
                    >
                      <span>Explorar catálogo</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <AnimatePresence initial={false}>
                      {items.map(({ product, quantity }) => (
                        <motion.div
                          key={product.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 36 }}
                          transition={{ duration: 0.2 }}
                          className="flex gap-3.5 rounded-2xl border border-brand-plum/10 bg-white p-3"
                        >
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-soft">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="truncate text-sm font-bold text-brand-plum">
                                  {product.name}
                                </h3>
                                <p className="text-xs font-medium text-brand-green">
                                  {product.unit}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(product.id)}
                                aria-label={`Quitar ${product.name}`}
                                className="cursor-pointer p-0.5 text-brand-plum/40 transition-colors hover:text-brand-red"
                              >
                                <svg
                                  className="h-4 w-4"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.1"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M18 6 6 18" />
                                  <path d="m6 6 12 12" />
                                </svg>
                              </button>
                            </div>

                            <div className="mt-2 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center rounded-full border border-brand-plum/15 bg-[#FAF9F5]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(product.id, quantity - 1)
                                  }
                                  aria-label="Disminuir cantidad"
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-sm font-bold text-brand-plum transition-colors hover:text-brand-red"
                                >
                                  −
                                </button>
                                <span className="min-w-[24px] text-center text-xs font-bold text-brand-plum">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(product.id, quantity + 1)
                                  }
                                  aria-label="Aumentar cantidad"
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-sm font-bold text-brand-plum transition-colors hover:text-brand-green"
                                >
                                  +
                                </button>
                              </div>

                              <p className="text-sm font-bold text-brand-plum">
                                {formatArs(product.price * quantity)}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Pie de checkout limpio y redondeado */}
              {items.length > 0 && (
                <div className="shrink-0 border-t border-brand-plum/10 bg-white px-5 pb-5 pt-4">
                  {/* Modalidad: toggle redondeado en verde de marca */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-full bg-[#FAF9F5] p-1">
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("envio")}
                      className={`inline-flex h-8 cursor-pointer items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                        deliveryMode === "envio"
                          ? "bg-brand-green text-white"
                          : "text-brand-plum/75 hover:text-brand-green"
                      }`}
                    >
                      Reparto refrigerado
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("retiro")}
                      className={`inline-flex h-8 cursor-pointer items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                        deliveryMode === "retiro"
                          ? "bg-brand-green text-white"
                          : "text-brand-plum/75 hover:text-brand-green"
                      }`}
                    >
                      Retiro en sucursal
                    </button>
                  </div>

                  {/* Identificación rápida opcional del comercio */}
                  <div className="mt-3">
                    <label htmlFor="cart-business-info" className="sr-only">
                      Nombre de tu comercio y localidad (opcional)
                    </label>
                    <input
                      id="cart-business-info"
                      type="text"
                      value={businessInfo}
                      onChange={(e) => setBusinessInfo(e.target.value)}
                      placeholder="Tu comercio y localidad (opcional)"
                      className="h-9 w-full rounded-full border border-brand-plum/12 bg-[#FAF9F5] px-4 text-xs text-brand-plum placeholder:text-brand-plum/45 focus:border-brand-green focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="mt-3.5 flex items-baseline justify-between">
                    <span className="text-sm font-medium text-brand-plum/70">
                      Total estimado
                    </span>
                    <span className="text-xl font-bold text-brand-plum">
                      {formatArs(subtotal)}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={whatsappCheckoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
                    >
                      <svg
                        className="h-4 w-4 shrink-0"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12.031 2C6.508 2 2.016 6.486 2.014 12.002c0 1.763.461 3.484 1.337 5.002L2 22l5.121-1.342a10.01 10.01 0 0 0 4.906 1.248h.004c5.522 0 10.014-4.487 10.016-10.002C22.05 6.49 17.556 2 12.031 2Zm5.825 14.129c-.246.693-1.434 1.326-1.992 1.409-.508.076-1.168.108-1.885-.119-.435-.138-.993-.323-1.708-.632-3.005-1.298-4.967-4.327-5.117-4.528-.15-.2-1.222-1.627-1.222-3.104s.774-2.203 1.049-2.504c.275-.301.6-.376.8-.376.2 0 .4.002.575.011.184.009.431-.07.674.514.25.601.85 2.078.925 2.228.075.15.125.325.025.525-.1.2-.15.325-.3.501-.15.175-.315.391-.45.525-.15.15-.306.313-.131.613.175.3.778 1.283 1.67 2.078 1.148 1.024 2.115 1.341 2.415 1.491.3.15.475.125.65-.075.175-.2.75-.876.95-1.176.2-.3.4-.25.675-.15.275.1 1.749.825 2.049.976.3.15.5.225.575.35.075.126.075.726-.17 1.42Z" />
                      </svg>
                      <span>Enviar pedido por WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="cursor-pointer py-1 text-xs font-semibold text-brand-plum/55 transition-colors hover:text-brand-red"
                    >
                      Vaciar pedido
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
