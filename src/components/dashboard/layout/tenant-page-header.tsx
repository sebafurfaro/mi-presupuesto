import type { ReactNode } from "react";

type TenantPageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
};

export function TenantPageHeader({ eyebrow, title, description, action }: TenantPageHeaderProps) {
  return (
    <section className="panel rounded-[28px] p-6 sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="w-full">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-foreground-muted">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-foreground-soft sm:text-base">{description}</p>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </section>
  );
}

