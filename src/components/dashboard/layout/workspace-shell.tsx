"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { AsideDrawer } from "@/components/dashboard/layout/aside-drawer";
import { TopBar } from "@/components/dashboard/layout/top-bar";

type WorkspaceShellProps = {
  tenantId: string;
  children: ReactNode;
};

export function WorkspaceShell({ tenantId, children }: WorkspaceShellProps) {
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [mobileTopOpen, setMobileTopOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileSidebarOpen(false);
        setMobileTopOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const desktopRailWidth = desktopCollapsed ? "72px" : "200px";

  return (
    <div className="min-h-dvh">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-border focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Ir al contenido principal
      </a>

      <div
        className="min-h-dvh lg:grid lg:transition-[grid-template-columns] lg:duration-300 lg:ease-out"
        style={{ gridTemplateColumns: `minmax(0, ${desktopRailWidth}) minmax(0, 1fr)` }}
      >
        <AsideDrawer
          tenantId={tenantId}
          collapsed={desktopCollapsed}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <div className="min-w-0">
          <TopBar
            tenantId={tenantId}
            mobileSidebarOpen={mobileSidebarOpen}
            mobileActionsOpen={mobileTopOpen}
            onToggleDesktopCollapse={() => setDesktopCollapsed((current) => !current)}
            onToggleMobileSidebar={() => setMobileSidebarOpen((current) => !current)}
            onCloseMobileSidebar={() => setMobileSidebarOpen(false)}
            onToggleMobileActions={() => setMobileTopOpen((current) => !current)}
            onCloseMobileActions={() => setMobileTopOpen(false)}
          />

          <main id="content" className="w-full px-4 py-4 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
