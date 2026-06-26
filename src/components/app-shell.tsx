import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight, IconPiggy } from "@/components/icons";
import { ThemeSwitch } from "@/components/theme-switch";

type AppShellProps = {
  children: ReactNode;
  title: string;
  eyebrow?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function AppShell({
  children,
  title,
  eyebrow,
  description,
  ctaHref = "/demo",
  ctaLabel = "Abrir demo",
}: AppShellProps) {
  return (
    <div className="app-shell min-h-dvh">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border focus:border-border focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Ir al contenido principal
      </a>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl border border-border bg-surface text-primary">
              <IconPiggy className="size-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold uppercase tracking-[0.28em] text-foreground-muted">
                Gaste
              </span>
              <span className="block text-base font-semibold text-foreground">Finanzas hogar</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeSwitch />
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              {ctaLabel}
              <IconArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-foreground-muted">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
          {description ? <p className="mt-3 max-w-3xl text-sm leading-6 text-foreground-soft">{description}</p> : null}
        </section>
        {children}
      </main>
    </div>
  );
}
