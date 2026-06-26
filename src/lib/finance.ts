export type Currency = "ARS" | "USD" | "EUR";
export type MovementType = "income" | "expense";

export type Movement = {
  id: string;
  type: MovementType;
  label: string;
  category: string;
  amount: number;
  currency: Currency;
  date: string;
  recurring?: boolean;
  split?: string;
  note?: string;
};

export type Goal = {
  name: string;
  target: number;
  saved: number;
  currency: Currency;
  deadline: string;
  description: string;
};

export type Debt = {
  name: string;
  balance: number;
  installment: number;
  paid: number;
  total: number;
  currency: Currency;
  strategy: "bola de nieve" | "avalancha";
};

export type Collaborator = {
  name: string;
  role: "admin" | "editor" | "visor";
  status: "activo" | "invitado";
};

export type BudgetLine = {
  category: string;
  spent: number;
  limit: number;
  currency: Currency;
};

export type MonthlyBalance = {
  month: string;
  income: number;
  expense: number;
  balance: number;
};

export const exchangeRates: Record<Currency, number> = {
  ARS: 1,
  USD: 1200,
  EUR: 1315,
};

export const sampleMovements: Movement[] = [
  {
    id: "m-001",
    type: "income",
    label: "Sueldo mensual",
    category: "Ingresos fijos",
    amount: 1850000,
    currency: "ARS",
    date: "2026-06-01",
    recurring: true,
  },
  {
    id: "m-002",
    type: "income",
    label: "Proyecto freelance",
    category: "Ingresos variables",
    amount: 320,
    currency: "USD",
    date: "2026-06-12",
    note: "Cobro parcial",
  },
  {
    id: "m-003",
    type: "expense",
    label: "Alquiler",
    category: "Hogar",
    amount: 620000,
    currency: "ARS",
    date: "2026-06-05",
    recurring: true,
  },
  {
    id: "m-004",
    type: "expense",
    label: "Supermercado",
    category: "Comida",
    amount: 145000,
    currency: "ARS",
    date: "2026-06-16",
    split: "50/50",
  },
  {
    id: "m-005",
    type: "expense",
    label: "Internet",
    category: "Servicios",
    amount: 41000,
    currency: "ARS",
    date: "2026-06-10",
    recurring: true,
  },
];

export const sampleGoals: Goal[] = [
  {
    name: "Fondo de emergencia",
    target: 5400000,
    saved: 2310000,
    currency: "ARS",
    deadline: "2027-01-31",
    description: "Meta equivalente a tres meses de gastos esenciales.",
  },
  {
    name: "Viaje familiar",
    target: 1800,
    saved: 860,
    currency: "USD",
    deadline: "2026-11-30",
    description: "Ahorro flexible con aportes mensuales automáticos.",
  },
];

export const sampleDebts: Debt[] = [
  {
    name: "Tarjeta de crédito",
    balance: 780000,
    installment: 78000,
    paid: 5,
    total: 12,
    currency: "ARS",
    strategy: "bola de nieve",
  },
  {
    name: "Préstamo personal",
    balance: 1450,
    installment: 140,
    paid: 8,
    total: 24,
    currency: "USD",
    strategy: "avalancha",
  },
];

export const sampleCollaborators: Collaborator[] = [
  { name: "Sofía", role: "admin", status: "activo" },
  { name: "Martín", role: "editor", status: "activo" },
  { name: "Lucía", role: "visor", status: "invitado" },
];

export const sampleBudgets: BudgetLine[] = [
  { category: "Comida", spent: 145000, limit: 180000, currency: "ARS" },
  { category: "Servicios", spent: 78000, limit: 120000, currency: "ARS" },
  { category: "Movilidad", spent: 42000, limit: 60000, currency: "ARS" },
  { category: "Ocio", spent: 53000, limit: 50000, currency: "ARS" },
];

export const sampleMonthlyHistory: MonthlyBalance[] = [
  { month: "Ene", income: 1680000, expense: 1320000, balance: 360000 },
  { month: "Feb", income: 1725000, expense: 1385000, balance: 340000 },
  { month: "Mar", income: 1790000, expense: 1470000, balance: 320000 },
  { month: "Abr", income: 1815000, expense: 1525000, balance: 290000 },
  { month: "May", income: 1840000, expense: 1570000, balance: 270000 },
  { month: "Jun", income: 1850000, expense: 1610000, balance: 240000 },
];

export function formatMoney(amount: number, currency: Currency) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "ARS" ? 0 : 2,
  }).format(amount);
}

export function toBase(amount: number, currency: Currency) {
  return amount * exchangeRates[currency];
}

export function sumMovementsByType(movements: Movement[], type: MovementType) {
  return movements
    .filter((movement) => movement.type === type)
    .reduce((accumulator, movement) => accumulator + toBase(movement.amount, movement.currency), 0);
}

export function monthBalance(movements: Movement[]) {
  const income = sumMovementsByType(movements, "income");
  const expense = sumMovementsByType(movements, "expense");
  return income - expense;
}

export function savingsRate(movements: Movement[]) {
  const income = sumMovementsByType(movements, "income");

  if (income === 0) {
    return 0;
  }

  return Math.max(0, Math.round((monthBalance(movements) / income) * 100));
}

export function formatRate(amount: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(amount / 100);
}

export function topExpenseCategory(movements: Movement[]) {
  const spending = new Map<string, number>();

  movements
    .filter((movement) => movement.type === "expense")
    .forEach((movement) => {
      spending.set(
        movement.category,
        (spending.get(movement.category) ?? 0) + toBase(movement.amount, movement.currency)
      );
    });

  const top = [...spending.entries()].sort((left, right) => right[1] - left[1])[0];

  return top ? { category: top[0], amount: top[1] } : null;
}

export function recurringMovements(movements: Movement[]) {
  return movements.filter((movement) => movement.recurring);
}

export function groupMovementsByCategory(movements: Movement[], type: MovementType) {
  const totals = new Map<string, number>();

  movements
    .filter((movement) => movement.type === type)
    .forEach((movement) => {
      totals.set(movement.category, (totals.get(movement.category) ?? 0) + toBase(movement.amount, movement.currency));
    });

  return [...totals.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((left, right) => right.amount - left.amount);
}
