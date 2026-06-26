import Link from "next/link";
import { IconArrowRight, IconChart, IconLayers, IconPiggy, IconWallet } from "@/components/icons";
import { TenantPageHeader } from "@/components/dashboard/layout/tenant-page-header";

type TenantOverviewProps = {
  tenantId: string;
};

const summaryCards = [
  {
    icon: IconWallet,
    title: "Ingresos y egresos",
    text: "Movimiento manual y lectura simple del flujo del mes.",
  },
  {
    icon: IconPiggy,
    title: "Metas y ahorro",
    text: "Objetivos financieros con progreso visible desde el primer corte.",
  },
  {
    icon: IconChart,
    title: "Dashboard",
    text: "Indicadores iniciales para tomar decisiones sin fricción.",
  },
  {
    icon: IconLayers,
    title: "Escala multitenant",
    text: "Todo el sitio cuelga de /{tenantId} para mantener el aislamiento.",
  },
];

export function TenantOverview({ tenantId }: TenantOverviewProps) {
  return (
    <div className="space-y-6">
      <TenantPageHeader
        eyebrow="Vista inicial"
        title={`Espacio de trabajo ${tenantId}`}
        description="Esta es la estructura base del tenant. Desde acá vamos a colgar dashboard, movimientos, metas, deudas y ajustes."
        action={
          <Link
            href={`/${tenantId}/dashboard`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            Ir al dashboard
            <IconArrowRight className="size-4" />
          </Link>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map(({ icon: Icon, title, text }) => (
          <article key={title} className="panel rounded-[28px] p-5">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <Icon className="size-5" />
            </div>
            <h2 className="mt-5 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-foreground-soft">{text}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="panel rounded-[28px] p-6">
          <p className="text-sm font-medium text-foreground-muted">Próximos módulos</p>
          <div className="mt-4 space-y-3">
            {["Movimientos", "Metas", "Deudas", "Ajustes"].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-surface-muted px-4 py-4 text-sm font-medium"
              >
                {item}
              </div>
            ))}
          </div>
        </article>

        <article className="panel rounded-[28px] p-6">
          <p className="text-sm font-medium text-foreground-muted">Regla de estructura</p>
          <p className="mt-4 text-sm leading-7 text-foreground-soft">
            Cada módulo interno va a vivir debajo de src/app/[tenantId] y cada pieza visual reusable
            va a quedar fuera del router en src/components.
          </p>
        </article>
      </section>
    </div>
  );
}
