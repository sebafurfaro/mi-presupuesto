import { TenantSectionPage } from "@/components/dashboard/layout/tenant-section-page";

export default async function TenantDebtsPage({
  params,
}: Readonly<{
  params: Promise<{ tenantId: string }>;
}>) {
  const { tenantId } = await params;

  return (
    <TenantSectionPage
      tenantId={tenantId}
      eyebrow="Deudas"
      title="Créditos y saldos"
      description="Acá se va a administrar el detalle de deudas, cuotas y estrategia de pago."
    />
  );
}

