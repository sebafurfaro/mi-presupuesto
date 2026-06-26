import { FinancialDashboard } from "@/components/financial-dashboard";

export default async function TenantHomePage({
  params,
}: Readonly<{
  params: Promise<{ tenantId: string }>;
}>) {
  const { tenantId } = await params;

  return <FinancialDashboard tenantId={tenantId} />;
}
