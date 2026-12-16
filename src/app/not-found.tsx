import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-[#FAF9F5] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-40"
        />

        <div className="relative mx-auto max-w-2xl px-5 text-center sm:px-8">
          <div className="mx-auto flex justify-center">
            <Image
              src="/logo.svg"
              alt="Granja 2 Cuñados"
              width={168}
              height={54}
              className="h-12 w-auto"
            />
          </div>

          <p className="mt-8 text-sm font-semibold text-brand-green">
            Error 404
          </p>

          <h1 className="mt-2 text-3xl font-bold leading-tight text-brand-plum sm:text-5xl">
            No encontramos esta{" "}
            <span className="relative inline-block text-brand-green">
              página
              <svg
                viewBox="0 0 180 12"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
              >
                <path
                  d="M3 8.5C48 2.5 130 2.5 177 8"
                  stroke="#EDD43E"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-brand-plum/70">
            Puede que el enlace haya cambiado o que la sección ya no exista.
            Podés volver al inicio o explorar directamente nuestro catálogo
            mayorista.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center justify-center rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
            >
              Volver al inicio
            </Link>
            <Link
              href="/tienda"
              className="inline-flex h-11 items-center justify-center rounded-full border border-brand-plum/15 bg-white px-6 text-sm font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
            >
              Ver catálogo mayorista →
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
