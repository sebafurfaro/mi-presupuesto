import { AppShell } from "@/components/app-shell";
import { AuthCard } from "@/components/auth-card";

export default function RegisterPage() {
  return (
    <AppShell
      title="Registro"
      eyebrow="Comenzar"
      description="Creá la base de tu hogar financiero y definí roles desde el inicio."
      ctaHref="/login"
      ctaLabel="Ya tengo cuenta"
    >
      <AuthCard mode="register" />
    </AppShell>
  );
}
