import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface PageShellProps {
  children: ReactNode;
  fullBleedTop?: boolean;
}

export function PageShell({ children, fullBleedTop = false }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-soft">
      <Header />
      <main className={`flex-1 ${fullBleedTop ? "pt-0" : "pt-32 sm:pt-36"}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
