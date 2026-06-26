import type { ReactNode } from "react";
import { WorkspaceShell } from "../../components/dashboard/layout/workspace-shell";

export default async function TenantLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ tenantId: string }>;
}>) {
  const { tenantId } = await params;

  return <WorkspaceShell tenantId={tenantId}>{children}</WorkspaceShell>;
}
