import { TenantSectionPage } from "@/components/dashboard/layout/tenant-section-page";

export default async function TenantGoalsPage({
  params,
}: Readonly<{
  params: Promise<{ tenantId: string }>;
}>) {
  const { tenantId } = await params;

  return (
    <TenantSectionPage
      tenantId={tenantId}
      eyebrow="Metas"
      title="Ahorro y objetivos"
      description="Esta vista va a concentrar objetivos, progreso y fecha objetivo de cada meta."
    />
  );
}

