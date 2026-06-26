"use client";

import Link from "next/link";
import {
  IconChart,
  IconLayers,
  IconPiggy,
  IconSettings,
  IconWallet,
  IconX,
} from "@/components/icons";

type AsideDrawerProps = {
  tenantId: string;
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

const navigation = [
  { href: "/", label: "Inicio", icon: IconChart },
  { href: "/movements", label: "Movimientos", icon: IconWallet },
  { href: "/goals", label: "Metas", icon: IconLayers },
  { href: "/settings", label: "Ajustes", icon: IconSettings },
];

const quickLinks = [{ href: "/movements", label: "Movimientos" }, { href: "/goals", label: "Metas" }];

export function AsideDrawer({
  tenantId,
  collapsed,
  mobileOpen,
  onCloseMobile,
}: AsideDrawerProps) {
  const panelWidth = collapsed ? "72px" : "200px";

  return (
    <>
      <aside className="hidden min-h-dvh overflow-hidden border-r border-border bg-background lg:block">
        <div
          className="flex min-h-dvh flex-col transition-[width,padding] duration-300 ease-out"
          style={{ width: panelWidth }}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
              <span className="flex size-11 items-center justify-center border border-border bg-surface text-primary">
                <IconPiggy className="size-5" />
              </span>
              {!collapsed ? (
                <div className="leading-tight transition-opacity duration-200 ease-out">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-foreground-muted">
                    Gaste
                  </p>
                  <p className="text-base font-semibold text-foreground">{tenantId}</p>
                </div>
              ) : null}
            </div>
          </div>

          {!collapsed ? (
            <div className="border-border px-4 py-4 transition-opacity duration-200 ease-out hidden">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-foreground-muted">
                Menu
              </p>
            </div>
          ) : null}

          <nav className="space-y-1 px-2 py-4">
            {navigation.map(({ href, label, icon: Icon }) => (
              <Link
                key={label}
                href={`/${tenantId}${href}`}
                className={`flex items-center gap-3 border border-transparent px-3 py-3 text-sm font-medium text-foreground-soft transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-border hover:bg-surface-muted hover:text-foreground ${
                  collapsed ? "justify-center" : ""
                }`}
              >
                <Icon className="size-5 shrink-0 text-primary" />
                {!collapsed ? <span className="transition-opacity duration-200 ease-out">{label}</span> : null}
              </Link>
            ))}
          </nav>

          {!collapsed ? (
            <div className="mt-auto border-t border-border px-4 py-4 transition-opacity duration-200 ease-out">
              <p className="text-sm font-medium text-foreground-muted">Quick links</p>
              <div className="mt-3 space-y-1">
                {quickLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={`/${tenantId}${item.href}`}
                    className="block border border-transparent px-3 py-2 text-sm text-foreground-soft transition hover:border-border hover:bg-surface-muted hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </aside>

      <button
        type="button"
        className={`fixed inset-0 z-40 bg-foreground/25 transition-opacity duration-200 ease-out lg:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-label="Cerrar navegación"
        onClick={onCloseMobile}
        tabIndex={mobileOpen ? 0 : -1}
      />

      <aside
        className={`fixed left-0 top-0 z-50 h-dvh w-[280px] border-r border-border bg-background px-4 py-4 transition-[transform,opacity] duration-200 ease-out lg:hidden ${
          mobileOpen ? "pointer-events-auto translate-x-0 opacity-100" : "pointer-events-none -translate-x-full opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-foreground-muted">Menu</p>
          <button
            type="button"
            onClick={onCloseMobile}
            className="inline-flex size-11 items-center justify-center border border-border bg-surface text-foreground"
            aria-label="Cerrar navegación"
          >
            <IconX className="size-5" />
          </button>
        </div>

        <nav className="mt-6 space-y-2">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={`/${tenantId}${href}`}
              onClick={onCloseMobile}
              className="flex items-center gap-3 border border-transparent px-3 py-3 text-sm font-medium text-foreground-soft transition hover:border-border hover:bg-surface-muted hover:text-foreground"
            >
              <Icon className="size-4 shrink-0 text-primary" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
