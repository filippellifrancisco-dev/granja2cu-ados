import Link from "next/link";
import { siteContent } from "@/data/site-content";

export function AnnouncementBar() {
  return (
    <div className="fixed left-0 right-0 top-0 z-50 w-full px-2 sm:px-4">
      <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between gap-4 rounded-b-2xl bg-brand-green px-4 text-xs font-medium text-white sm:px-6 sm:text-[13px]">
        <div className="hidden w-40 shrink-0 lg:block" aria-hidden="true" />
        {/* Mensaje central-derecho con ícono de camión (libre del medallón izquierdo) */}
        <Link
          href="/zonas-de-envio"
          className="flex min-w-0 flex-1 items-center justify-center gap-2 truncate transition-opacity hover:opacity-90"
        >
          <svg
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
            <path d="M15 18H9" />
            <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
            <circle cx="17" cy="18" r="2" />
            <circle cx="7" cy="18" r="2" />
          </svg>
          <span className="truncate">
            Envíos sin cargo desde $150.000 · La Matanza, Moreno, Merlo, Luján,
            Caseros, Pilar, Zona Norte, San Miguel y Buenos Aires.
          </span>
        </Link>

        {/* Accesos rápidos a la derecha */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <span className="h-4 w-px bg-white/30" aria-hidden="true" />
          <a
            href={siteContent.contact.whatsappWholesaleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-90"
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.031 2C6.508 2 2.016 6.486 2.014 12.002c0 1.763.461 3.484 1.337 5.002L2 22l5.121-1.342a10.01 10.01 0 0 0 4.906 1.248h.004c5.522 0 10.014-4.487 10.016-10.002C22.05 6.49 17.556 2 12.031 2Zm5.825 14.129c-.246.693-1.434 1.326-1.992 1.409-.508.076-1.168.108-1.885-.119-.435-.138-.993-.323-1.708-.632-3.005-1.298-4.967-4.327-5.117-4.528-.15-.2-1.222-1.627-1.222-3.104s.774-2.203 1.049-2.504c.275-.301.6-.376.8-.376.2 0 .4.002.575.011.184.009.431-.07.674.514.25.601.85 2.078.925 2.228.075.15.125.325.025.525-.1.2-.15.325-.3.501-.15.175-.315.391-.45.525-.15.15-.306.313-.131.613.175.3.778 1.283 1.67 2.078 1.148 1.024 2.115 1.341 2.415 1.491.3.15.475.125.65-.075.175-.2.75-.876.95-1.176.2-.3.4-.25.675-.15.275.1 1.749.825 2.049.976.3.15.5.225.575.35.075.126.075.726-.17 1.42Z" />
            </svg>
            <span>Contacto</span>
          </a>
          <a
            href="tel:+541167039096"
            aria-label="Llamar a línea mayorista"
            className="inline-flex items-center transition-opacity hover:opacity-90"
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
