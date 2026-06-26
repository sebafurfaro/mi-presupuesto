"use client";

import { useEffect, useMemo, useState, type ComponentType, type ReactElement } from "react";
import {
  formatMoney,
  formatRate,
  groupMovementsByCategory,
  monthBalance,
  recurringMovements,
  sampleBudgets,
  sampleMonthlyHistory,
  sampleMovements,
  sumMovementsByType,
} from "@/lib/finance";
import {
  IconArrowDown,
  IconArrowUp,
  IconChart,
  IconCircleCheck,
  IconDots,
  IconLayers,
  IconWallet,
} from "@/components/icons";

type PanelId = "summary" | "income" | "expense" | "categories" | "history";

const DEFAULT_PANEL_ORDER: PanelId[] = ["summary", "income", "expense", "categories", "history"];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-foreground-muted">{eyebrow}</p>
      <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h2>
      <p className="text-sm leading-6 text-foreground-soft sm:text-base">{description}</p>
    </div>
  );
}

export function FinancialDashboard({ tenantId }: { tenantId: string }) {
  const [panelOrder, setPanelOrder] = useState<PanelId[]>(DEFAULT_PANEL_ORDER);
  const [draggedPanel, setDraggedPanel] = useState<PanelId | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const storageKey = useMemo(() => `gaste:tenant:${tenantId}:home-panel-order`, [tenantId]);

  const incomeMovements = useMemo(() => sampleMovements.filter((movement) => movement.type === "income"), []);
  const expenseMovements = useMemo(() => sampleMovements.filter((movement) => movement.type === "expense"), []);
  const incomeCategories = useMemo(() => groupMovementsByCategory(sampleMovements, "income"), []);
  const expenseCategories = useMemo(() => groupMovementsByCategory(sampleMovements, "expense"), []);
  const recurringCount = useMemo(() => recurringMovements(sampleMovements).length, []);
  const incomeTotal = useMemo(() => sumMovementsByType(sampleMovements, "income"), []);
  const expenseTotal = useMemo(() => sumMovementsByType(sampleMovements, "expense"), []);
  const balance = useMemo(() => monthBalance(sampleMovements), []);
  const savings = useMemo(
    () => formatRate(Math.max(0, Math.round((balance / Math.max(incomeTotal, 1)) * 100))),
    [balance, incomeTotal]
  );
  const topExpense = expenseCategories[0];
  const topIncome = incomeCategories[0];
  const maxHistory = Math.max(...sampleMonthlyHistory.map((entry) => Math.max(entry.income, entry.expense, entry.balance)));

  useEffect(() => {
    let nextOrder = DEFAULT_PANEL_ORDER;

    try {
      const stored = window.localStorage.getItem(storageKey);

      if (stored) {
        const parsed = JSON.parse(stored) as unknown;

        if (
          Array.isArray(parsed) &&
          parsed.every((item) => DEFAULT_PANEL_ORDER.includes(item as PanelId)) &&
          parsed.length === DEFAULT_PANEL_ORDER.length
        ) {
          nextOrder = parsed as PanelId[];
        }
      }
    } catch {
      // Fall back to the default layout if storage is unavailable or malformed.
    }

    setPanelOrder(nextOrder);
    setHydrated(true);
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(panelOrder));
    } catch {
      // Ignore persistence failures in the browser.
    }
  }, [hydrated, panelOrder, storageKey]);

  const panels: Record<
    PanelId,
    {
      className: string;
      title: string;
      eyebrow: string;
      render: () => ReactElement;
    }
  > = {
    summary: {
      className: "lg:col-span-2",
      title: "Resumen",
      eyebrow: "MVP hogar",
      render: () => (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={IconArrowUp}
            label="Ingresos del mes"
            value={formatMoney(incomeTotal, "ARS")}
            note={`${incomeMovements.length} movimientos cargados`}
          />
          <StatCard
            icon={IconArrowDown}
            label="Egresos del mes"
            value={formatMoney(expenseTotal, "ARS")}
            note={`${expenseMovements.length} movimientos cargados`}
            accent="danger"
          />
          <StatCard
            icon={IconChart}
            label="Balance mensual"
            value={formatMoney(balance, "ARS")}
            note="Ingresos menos egresos"
            accent={balance >= 0 ? "success" : "danger"}
          />
          <StatCard
            icon={IconLayers}
            label="Movimientos recurrentes"
            value={`${recurringCount}`}
            note={`Ahorro estimado ${savings}`}
          />
        </section>
      ),
    },
    income: {
      className: "",
      title: "Ingresos",
      eyebrow: "Fuentes",
      render: () => (
        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-medium text-foreground-muted">Total disponible</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-balance">{formatMoney(incomeTotal, "ARS")}</p>
            <p className="mt-3 text-sm leading-6 text-foreground-soft">
              El hogar parte de ingresos fijos y variables, listos para registrar nuevos cobros y detectar
              cambios de base.
            </p>

            <div className="mt-6 space-y-3">
              {incomeMovements.map((movement) => (
                <MovementRow key={movement.id} movement={movement} />
              ))}
            </div>
          </div>

          <div className="border border-border bg-surface-muted p-5">
            <p className="text-sm font-medium text-foreground-muted">Origen por categoría</p>
            <div className="mt-4 space-y-4">
              {incomeCategories.map((category, index) => (
                <CategoryRow
                  key={category.category}
                  label={category.category}
                  amount={category.amount}
                  total={incomeTotal}
                  tint={index === 0 ? "primary" : "success"}
                />
              ))}
              {topIncome ? (
                <div className="border-t border-border pt-4 text-sm text-foreground-soft">
                  Mayor origen: <span className="font-semibold text-foreground">{topIncome.category}</span>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ),
    },
    expense: {
      className: "",
      title: "Egresos",
      eyebrow: "Salidas",
      render: () => (
        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-sm font-medium text-foreground-muted">Total comprometido</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-balance">
              {formatMoney(expenseTotal, "ARS")}
            </p>
            <p className="mt-3 text-sm leading-6 text-foreground-soft">
              El tablero deja ver el peso de alquiler, comida, servicios y el resto de los gastos del mes.
            </p>

            <div className="mt-6 space-y-3">
              {expenseMovements.map((movement) => (
                <MovementRow key={movement.id} movement={movement} />
              ))}
            </div>
          </div>

          <div className="border border-border bg-surface-muted p-5">
            <p className="text-sm font-medium text-foreground-muted">Categoría principal</p>
            <div className="mt-4 space-y-4">
              {expenseCategories.map((category, index) => (
                <CategoryRow
                  key={category.category}
                  label={category.category}
                  amount={category.amount}
                  total={expenseTotal}
                  tint={index === 0 ? "danger" : "warning"}
                />
              ))}
              {topExpense ? (
                <div className="border-t border-border pt-4 text-sm text-foreground-soft">
                  Gasto más alto: <span className="font-semibold text-foreground">{topExpense.category}</span>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ),
    },
    categories: {
      className: "lg:col-span-2",
      title: "Categorias",
      eyebrow: "Distribución",
      render: () => (
        <section className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm font-medium text-foreground-muted">Ingresos</p>
            {incomeCategories.map((category, index) => (
              <CategoryRow
                key={category.category}
                label={category.category}
                amount={category.amount}
                total={incomeTotal}
                tint={index === 0 ? "primary" : "success"}
              />
            ))}
          </div>

          <div className="space-y-4">
            <p className="text-sm font-medium text-foreground-muted">Gastos y presupuesto</p>
            {sampleBudgets.map((budget) => {
              const percentage = Math.min(100, Math.round((budget.spent / budget.limit) * 100));

              return (
                <div key={budget.category} className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-medium">{budget.category}</p>
                    <p className={`text-sm font-semibold ${percentage > 100 ? "text-danger" : "text-foreground-soft"}`}>
                      {formatMoney(budget.spent, budget.currency)} / {formatMoney(budget.limit, budget.currency)}
                    </p>
                  </div>
                  <ProgressBar value={percentage} tone={percentage > 100 ? "danger" : "warning"} />
                </div>
              );
            })}
          </div>
        </section>
      ),
    },
    history: {
      className: "lg:col-span-2",
      title: "Balance mensual",
      eyebrow: "Historial",
      render: () => (
        <section className="space-y-4">
          {sampleMonthlyHistory.map((entry) => {
            const balancePercentage = Math.round((Math.abs(entry.balance) / maxHistory) * 100);

            return (
              <div
                key={entry.month}
                className="grid gap-3 border border-border bg-surface-muted px-4 py-4 lg:grid-cols-[72px_1fr_1fr_1fr] lg:items-center"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-foreground-muted">
                  {entry.month}
                </p>
                <HistoryMetric label="Ingresos" value={formatMoney(entry.income, "ARS")} tone="success" />
                <HistoryMetric label="Egresos" value={formatMoney(entry.expense, "ARS")} tone="danger" />
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground-soft">Balance</span>
                    <span className={`font-semibold ${entry.balance >= 0 ? "text-success" : "text-danger"}`}>
                      {formatMoney(entry.balance, "ARS")}
                    </span>
                  </div>
                  <ProgressBar value={balancePercentage} tone={entry.balance >= 0 ? "success" : "danger"} />
                </div>
              </div>
            );
          })}
        </section>
      ),
    },
  };

  const orderedPanels = panelOrder.map((panelId) => ({
    id: panelId,
    ...panels[panelId],
  }));

  const movePanel = (fromId: PanelId, toId: PanelId) => {
    if (fromId === toId) {
      return;
    }

    setPanelOrder((current) => {
      const next = [...current];
      const fromIndex = next.indexOf(fromId);
      const toIndex = next.indexOf(toId);

      if (fromIndex === -1 || toIndex === -1) {
        return current;
      }

      next.splice(fromIndex, 1);
      next.splice(toIndex, 0, fromId);
      return next;
    });
  };

  return (
    <div className="w-full space-y-6">
      <section className="panel rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <SectionTitle
            eyebrow="MVP hogar"
            title="Ingresos, egresos, categorias y balance mensual"
            description="Lectura operativa del hogar con los paneles principales del flujo mensual."
          />
          <span className="inline-flex size-10 items-center justify-center border border-border bg-background text-foreground-muted">
            <IconDots className="size-4" />
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatSummary label="Ingresos" value={formatMoney(incomeTotal, "ARS")} />
          <StatSummary label="Egresos" value={formatMoney(expenseTotal, "ARS")} />
          <StatSummary label="Balance" value={formatMoney(balance, "ARS")} />
          <StatSummary label="Recurrentes" value={`${recurringCount}`} />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {orderedPanels.map((panel) => (
          <article
            key={panel.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.effectAllowed = "move";
              event.dataTransfer.setData("text/plain", panel.id);
              setDraggedPanel(panel.id);
            }}
            onDragEnd={() => setDraggedPanel(null)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              const source = event.dataTransfer.getData("text/plain") as PanelId;
              if (source) {
                movePanel(source, panel.id);
              }
            }}
            className={`panel rounded-[28px] p-6 sm:p-8 ${
              panel.className
            } ${draggedPanel === panel.id ? "opacity-70" : ""}`}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-foreground-muted">
                  {panel.eyebrow}
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{panel.title}</h2>
              </div>
              <span className="inline-flex size-10 items-center justify-center border border-border bg-background text-foreground-muted">
                <IconDots className="size-4" />
              </span>
            </div>

            {panel.render()}
          </article>
        ))}
      </div>
    </div>
  );
}

function StatSummary({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border bg-surface-muted px-4 py-4">
      <p className="text-sm font-medium text-foreground-muted">{label}</p>
      <p className="mt-2 text-lg font-semibold tracking-tight text-balance">{value}</p>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  note,
  accent = "default",
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
  note: string;
  accent?: "default" | "success" | "danger";
}) {
  return (
    <article className="border border-border bg-surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex size-12 items-center justify-center ${
            accent === "success"
              ? "bg-success-soft text-success"
              : accent === "danger"
                ? "bg-danger-soft text-danger"
                : "bg-primary-soft text-primary"
          }`}
        >
          <Icon className="size-5" />
        </div>
      </div>
      <p className="mt-5 text-sm font-medium text-foreground-muted">{label}</p>
      <p className="mt-2 text-xl font-semibold tracking-tight text-balance">{value}</p>
      <p className="mt-2 text-sm leading-6 text-foreground-soft">{note}</p>
    </article>
  );
}

function MovementRow({
  movement,
}: {
  movement: (typeof sampleMovements)[number];
}) {
  return (
    <div className="flex items-start justify-between gap-4 border border-border bg-surface-muted px-4 py-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold">{movement.label}</p>
          <span
            className={`px-2.5 py-1 text-xs font-semibold ${
              movement.type === "income" ? "bg-success-soft text-success" : "bg-danger-soft text-danger"
            }`}
          >
            {movement.type === "income" ? "Ingreso" : "Egreso"}
          </span>
          {movement.recurring ? <span className="bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">Recurrente</span> : null}
        </div>
        <p className="mt-1 text-sm text-foreground-soft">
          {movement.category} · {movement.currency} · {movement.date}
        </p>
      </div>
      <p className={`text-sm font-semibold ${movement.type === "income" ? "text-success" : "text-danger"}`}>
        {movement.type === "income" ? "+" : "-"}
        {formatMoney(movement.amount, movement.currency)}
      </p>
    </div>
  );
}

function CategoryRow({
  label,
  amount,
  total,
  tint,
}: {
  label: string;
  amount: number;
  total: number;
  tint: "primary" | "success" | "warning" | "danger";
}) {
  const percentage = Math.max(0, Math.min(100, Math.round((amount / Math.max(total, 1)) * 100)));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4">
        <p className="font-medium">{label}</p>
        <p className="text-sm font-semibold text-foreground-soft">{percentage}%</p>
      </div>
      <ProgressBar value={percentage} tone={tint} />
    </div>
  );
}

function HistoryMetric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "success" | "danger";
}) {
  return (
    <div>
      <p className="text-sm font-medium text-foreground-muted">{label}</p>
      <p className={`mt-1 text-sm font-semibold ${tone === "success" ? "text-success" : "text-danger"}`}>{value}</p>
    </div>
  );
}

function ProgressBar({
  value,
  tone,
}: {
  value: number;
  tone: "primary" | "success" | "warning" | "danger";
}) {
  return (
    <div className="h-2 bg-background">
      <div
        className={`h-2 ${
          tone === "primary"
            ? "bg-primary"
            : tone === "success"
              ? "bg-success"
              : tone === "warning"
                ? "bg-warning"
                : "bg-danger"
        }`}
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  );
}
