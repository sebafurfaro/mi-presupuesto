import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight } from "@/components/icons";

type AuthCardProps = {
  mode: "login" | "register";
};

export function AuthCard({ mode }: AuthCardProps) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="panel rounded-[28px] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-foreground-muted">
            {mode === "login" ? "Acceso" : "Registro"}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {mode === "login"
              ? "Entrá para seguir el flujo financiero de tu hogar."
              : "Creá tu espacio financiero y arrancá con una base ordenada."}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-foreground-soft sm:text-base">
            Esta pantalla queda preparada para el auth real del producto. Por ahora funciona como scaffold de
            la experiencia de acceso, roles y onboarding.
          </p>

          <form className="mt-8 space-y-4">
            {mode === "register" ? (
              <Field label="Nombre del perfil">
                <input className="input" placeholder="Hogar Fernández" />
              </Field>
            ) : null}

            <Field label="Correo electrónico">
              <input className="input" type="email" placeholder="tu@email.com" />
            </Field>

            <Field label="Contraseña">
              <input className="input" type="password" placeholder="••••••••" />
            </Field>

            {mode === "register" ? (
              <Field label="Rol inicial">
                <select className="input">
                  <option>admin</option>
                  <option>editor</option>
                  <option>visor</option>
                </select>
              </Field>
            ) : null}

            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              {mode === "login" ? "Ingresar" : "Crear cuenta"}
              <IconArrowRight className="size-4" />
            </button>
          </form>
        </div>

        <aside className="panel rounded-[28px] p-6 sm:p-8">
          <div className="rounded-3xl border border-warning/20 bg-warning-soft px-4 py-4">
            <p className="text-sm leading-6 text-foreground-soft">
              Auth y persistencia quedan listos para enchufar backend real. La experiencia de producto ya
              muestra roles, acceso y contexto del hogar.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            {[
              "Resumen mensual siempre visible",
              "Movimiento manual de ingresos y egresos",
              "Ahorro, metas y deudas con progreso",
              "Multi-moneda y vista colaborativa",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-surface-muted px-4 py-4 text-sm font-medium"
              >
                {item}
              </div>
            ))}
          </div>

          <Link
            href="/demo"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
          >
            Ir al tenant de ejemplo
            <IconArrowRight className="size-4" />
          </Link>
        </aside>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-foreground-soft">
      <span>{label}</span>
      {children}
    </label>
  );
}
