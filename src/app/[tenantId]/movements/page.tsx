import { TenantSectionPage } from "@/components/dashboard/layout/tenant-section-page";

export default async function TenantMovementsPage({
  params,
}: Readonly<{
  params: Promise<{ tenantId: string }>;
}>) {
  const { tenantId } = await params;

  return (
    <TenantSectionPage
      tenantId={tenantId}
      eyebrow="Movimientos"
      title="Ingresos y egresos"
      description="Acá va a vivir el registro, filtrado y edición de movimientos del tenant."
    />
  );
}

