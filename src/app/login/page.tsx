import { AppShell } from "@/components/app-shell";
import { AuthCard } from "@/components/auth-card";

export default function LoginPage() {
  return (
    <AppShell
      title="Login"
      eyebrow="Acceso"
      description="Ingresá al espacio financiero del hogar o del grupo colaborativo."
      ctaHref="/register"
      ctaLabel="Crear cuenta"
    >
      <AuthCard mode="login" />
    </AppShell>
  );
}
