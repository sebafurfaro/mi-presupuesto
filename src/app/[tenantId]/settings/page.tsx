import { TenantSectionPage } from "@/components/dashboard/layout/tenant-section-page";

export default async function TenantSettingsPage({
  params,
}: Readonly<{
  params: Promise<{ tenantId: string }>;
}>) {
  const { tenantId } = await params;

  return (
    <TenantSectionPage
      tenantId={tenantId}
      eyebrow="Ajustes"
      title="Configuración del tenant"
      description="Esta zona va a concentrar branding, usuarios, permisos y parámetros del espacio."
    />
  );
}

