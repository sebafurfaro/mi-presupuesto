import { redirect } from "next/navigation";

export default async function TenantDashboardPage({
  params,
}: Readonly<{
  params: Promise<{ tenantId: string }>;
}>) {
  const { tenantId } = await params;
  redirect(`/${tenantId}`);
}
