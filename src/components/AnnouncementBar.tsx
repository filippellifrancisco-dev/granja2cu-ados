import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 h-8 w-full bg-brand-green">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-center px-4 text-xs font-medium text-white sm:px-6 sm:text-[13px]">
        <Link
          href="/zonas-de-envio"
          className="group inline-flex min-w-0 items-center gap-2 truncate transition-opacity hover:opacity-95"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow"
          />
          <span className="truncate">
            Envío refrigerado sin cargo desde{" "}
            <strong className="font-bold text-brand-yellow">$150.000</strong>
            <span className="hidden sm:inline"> · 8 zonas de Buenos Aires</span>
          </span>
          <span className="hidden shrink-0 items-center gap-0.5 font-semibold text-white/85 underline-offset-2 group-hover:text-white group-hover:underline md:inline-flex">
            Ver días
            <svg
              className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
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
        </Link>
      </div>
    </div>
  );
}
