"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  IconBell,
  IconChevronDown,
  IconDots,
  IconLogout,
  IconMenu,
  IconPiggy,
  IconSearch,
  IconUser,
  IconX,
} from "@/components/icons";
import { ThemeSwitch } from "@/components/theme-switch";

type TopBarProps = {
  tenantId: string;
  mobileSidebarOpen: boolean;
  mobileActionsOpen: boolean;
  onToggleDesktopCollapse: () => void;
  onToggleMobileSidebar: () => void;
  onCloseMobileSidebar: () => void;
  onToggleMobileActions: () => void;
  onCloseMobileActions: () => void;
};

export function TopBar({
  tenantId,
  mobileSidebarOpen,
  mobileActionsOpen,
  onToggleDesktopCollapse,
  onToggleMobileSidebar,
  onCloseMobileSidebar,
  onToggleMobileActions,
  onCloseMobileActions,
}: TopBarProps) {
  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95">
        <div className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth >= 1024) {
                  onToggleDesktopCollapse();
                  return;
                }
                onToggleMobileSidebar();
                onCloseMobileActions();
              }}
              className="inline-flex size-11 items-center justify-center border border-border bg-surface text-foreground"
              aria-label="Alternar navegación"
            >
              {mobileSidebarOpen ? <IconX className="size-5" /> : <IconMenu className="size-5" />}
            </button>

            <Link href={`/${tenantId}`} className="inline-flex items-center gap-3 lg:hidden">
              <span className="flex size-11 items-center justify-center border border-border bg-surface text-primary">
                <IconPiggy className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-base font-semibold text-foreground">Gaste</span>
                <span className="block text-xs font-medium text-foreground-muted">{tenantId}</span>
              </span>
            </Link>
          </div>

          <div className="hidden items-center justify-self-center lg:flex">
            <label className="flex w-[min(100%,620px)] items-center gap-3 border border-border bg-surface px-2 py-2.5 text-sm text-foreground-soft">
              <IconSearch className="size-4 shrink-0 text-foreground-muted" />
              <input
                className="w-full bg-transparent outline-none placeholder:text-foreground-muted"
                placeholder="Search or type command..."
              />
            </label>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                onCloseMobileSidebar();
                onToggleMobileActions();
              }}
              className="inline-flex size-11 items-center justify-center border border-border bg-surface text-foreground lg:hidden"
              aria-label="Abrir acciones"
            >
              <IconDots className="size-5" />
            </button>

            <div className="hidden items-center gap-2 lg:flex">
              <ThemeSwitch compact />
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center border border-border bg-surface text-foreground"
                aria-label="Notificaciones"
              >
                <span className="relative inline-flex">
                  <IconBell className="size-5" />
                  <span className="absolute right-0 top-0 size-2 bg-danger" />
                </span>
              </button>
              <UserMenu tenantId={tenantId} />
            </div>
          </div>
        </div>
      </header>

      <div
        className={`fixed left-0 top-[65px] z-50 w-full border-b border-border bg-background px-4 py-4 transition-[transform,opacity] duration-200 ease-out lg:hidden ${
          mobileActionsOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="grid gap-3">
          <div className="flex items-center justify-between gap-3">
            <ThemeSwitch compact />
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center bg-surface text-foreground"
              aria-label="Notificaciones"
            >
              <span className="relative inline-flex">
                <IconBell className="size-5" />
                <span className="absolute right-0 top-0 size-2 bg-danger" />
              </span>
            </button>
          </div>
          <UserMenu tenantId={tenantId} mobile />
        </div>
      </div>

      <button
        type="button"
        className={`fixed inset-0 z-40 bg-foreground/15 transition-opacity duration-200 ease-out lg:hidden ${
          mobileActionsOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-label="Cerrar acciones"
        onClick={onCloseMobileActions}
        tabIndex={mobileActionsOpen ? 0 : -1}
      />
    </>
  );
}

function UserMenu({ tenantId, mobile = false }: { tenantId: string; mobile?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div ref={ref} className={`relative ml-3 ${mobile ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={`flex items-center gap-3 text-left text-foreground ${
          mobile ? "w-full justify-between" : ""
        }`}
        aria-expanded={open}
      >
        <span className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center border border-border bg-background text-foreground">
            <IconUser className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-foreground">Usuario</span>
            <span className="block text-xs text-foreground-muted">{tenantId}</span>
          </span>
        </span>
        <IconChevronDown className="size-4 text-foreground-muted" />
      </button>

      {open ? (
        <div
          className={`absolute z-50 mt-2 border border-border bg-surface p-3 ${
            mobile ? "left-0 right-0" : "right-0 min-w-[260px]"
          }`}
        >
          <div className="border-b border-border px-1 pb-3">
            <p className="text-sm font-semibold text-foreground">Musharof Chowdhury</p>
            <p className="mt-1 text-xs text-foreground-muted">randomuser@pimjo.com</p>
          </div>

          <div className="space-y-1 py-3">
            {["Editar perfil", "Ajustes de cuenta", "Soporte"].map((label) => (
              <button
                key={label}
                type="button"
                className="flex w-full items-center gap-3 px-2 py-2 text-left text-sm font-medium text-foreground-soft transition hover:bg-surface-muted hover:text-foreground"
              >
                <IconUser className="size-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="border-t border-border pt-3">
            <button
              type="button"
              className="flex w-full items-center gap-3 px-2 py-2 text-left text-sm font-semibold text-danger transition hover:bg-danger-soft"
            >
              <IconLogout className="size-4" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
