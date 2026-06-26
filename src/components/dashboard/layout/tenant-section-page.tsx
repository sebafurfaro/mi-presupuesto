import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@/components/icons";
import { TenantPageHeader } from "@/components/dashboard/layout/tenant-page-header";

type TenantSectionPageProps = {
  tenantId: string;
  eyebrow: string;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  children?: ReactNode;
};

export function TenantSectionPage({
  tenantId,
  eyebrow,
  title,
  description,
  actionHref = `/${tenantId}`,
  actionLabel = "Volver al inicio",
  children,
}: TenantSectionPageProps) {
  return (
    <div className="space-y-6">
      <TenantPageHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={
          <Link
            href={actionHref}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
          >
            {actionLabel}
            <IconArrowRight className="size-4" />
          </Link>
        }
      />

      {children ? <div className="space-y-6">{children}</div> : null}

      <section className="panel rounded-[28px] p-6">
        <p className="text-sm font-medium text-foreground-muted">Estructura</p>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-foreground-soft">
          Este módulo está preparado como scaffold. El siguiente paso es conectar datos reales y
          reemplazar el contenido base por formularios, tablas y métricas de cada dominio.
        </p>
      </section>
    </div>
  );
}

