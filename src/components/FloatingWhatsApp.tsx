"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { useCart } from "@/context/CartContext";
import { siteContent } from "@/data/site-content";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const { isOpen, totalItems } = useCart();

  // Oculto en el panel /admin y mientras el carrito está abierto
  if (pathname.startsWith("/admin") || isOpen) return null;

  // En /tienda cuando aparece la barra flotante inferior del carrito, lo subimos un poco en móvil para que no se pise
  const bottomClass =
    pathname === "/tienda" && totalItems > 0
      ? "bottom-24 sm:bottom-6"
      : "bottom-5 sm:bottom-6";

  return (
    <motion.a
      href={siteContent.contact.whatsappWholesaleUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp mayorista"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={`fixed right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full border-2 border-white bg-brand-green text-white transition-colors hover:bg-[#05732E] sm:right-6 ${bottomClass}`}
    >
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.031 2C6.508 2 2.016 6.486 2.014 12.002c0 1.763.461 3.484 1.337 5.002L2 22l5.121-1.342a10.01 10.01 0 0 0 4.906 1.248h.004c5.522 0 10.014-4.487 10.016-10.002C22.05 6.49 17.556 2 12.031 2Zm5.825 14.129c-.246.693-1.434 1.326-1.992 1.409-.508.076-1.168.108-1.885-.119-.435-.138-.993-.323-1.708-.632-3.005-1.298-4.967-4.327-5.117-4.528-.15-.2-1.222-1.627-1.222-3.104s.774-2.203 1.049-2.504c.275-.301.6-.376.8-.376.2 0 .4.002.575.011.184.009.431-.07.674.514.25.601.85 2.078.925 2.228.075.15.125.325.025.525-.1.2-.15.325-.3.501-.15.175-.315.391-.45.525-.15.15-.306.313-.131.613.175.3.778 1.283 1.67 2.078 1.148 1.024 2.115 1.341 2.415 1.491.3.15.475.125.65-.075.175-.2.75-.876.95-1.176.2-.3.4-.25.675-.15.275.1 1.749.825 2.049.976.3.15.5.225.575.35.075.126.075.726-.17 1.42Z" />
      </svg>
    </motion.a>
  );
}
