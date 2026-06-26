import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { IconChart, IconLayers, IconPiggy, IconWallet } from "@/components/icons";

const pillars = [
  {
    icon: IconWallet,
    title: "Ingresos y egresos",
    text: "Carga manual simple para ordenar el flujo del mes desde el primer día.",
  },
  {
    icon: IconPiggy,
    title: "Ahorro y metas",
    text: "Objetivos visuales para fondo de emergencia, viajes y compras importantes.",
  },
  {
    icon: IconChart,
    title: "Analítica clara",
    text: "KPIs base, comparativas y lectura rápida del saldo disponible.",
  },
  {
    icon: IconLayers,
    title: "Escala futura",
    text: "La arquitectura queda lista para multi-perfil, inversiones y reportes.",
  },
];

export default function Home() {
  return (
    <AppShell
      title="Gaste"
      eyebrow="Plataforma financiera"
      description="Una base clara para controlar hogares, luego comercios y después empresas o freelancers."
      ctaHref="/demo"
      ctaLabel="Ver demo"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="panel rounded-[28px] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-foreground-muted">
              MVP hogar listo para crecer
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Controlá ingresos, gastos, metas y deudas desde una sola base financiera.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-foreground-soft sm:text-lg">
              El primer corte del producto ya deja montado el dashboard, las pantallas de auth y la estructura
              para multi-moneda, ahorro, analítica y colaboración.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Abrir demo
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
              >
                Iniciar sesión
              </Link>
            </div>
          </div>

          <aside className="panel rounded-[28px] p-6 sm:p-8">
            <p className="text-sm font-medium text-foreground-muted">Estado de la base</p>
            <div className="mt-4 space-y-3">
              {[
                "Auth y roles preparados",
                "Dashboard con KPIs base",
                "Alta manual de movimientos",
                "Ahorro, deuda y colaboración",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-border bg-surface-muted px-4 py-4 text-sm font-medium"
                >
                  {item}
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }) => (
            <article key={title} className="panel rounded-[28px] p-5">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <Icon className="size-5" />
              </div>
              <h2 className="mt-5 text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-foreground-soft">{text}</p>
            </article>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
