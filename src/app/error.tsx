"use client";

import Image from "next/image";
import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9F5] px-5 py-16 text-center">
      <Image
        src="/logo.svg"
        alt="Granja 2 Cuñados"
        width={168}
        height={54}
        className="h-12 w-auto"
      />

      <p className="mt-8 text-sm font-semibold text-brand-green">
        Ocurrió un inconveniente
      </p>

      <h1 className="mt-2 max-w-lg text-3xl font-bold leading-tight text-brand-plum sm:text-4xl">
        No pudimos cargar esta sección en este momento
      </h1>

      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brand-plum/70">
        Podés intentar recargar la vista o volver al inicio para seguir
        navegando nuestro catálogo mayorista.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-[#05732E]"
        >
          Reintentar
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full border border-brand-plum/15 bg-white px-6 text-sm font-semibold text-brand-plum transition-colors hover:border-brand-green hover:text-brand-green"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
