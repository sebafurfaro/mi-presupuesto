"use client";

import { IconMoon, IconSun } from "@/components/icons";
import { useTheme } from "@/components/theme-provider";

type ThemeSwitchProps = {
  compact?: boolean;
};

export function ThemeSwitch({ compact = false }: ThemeSwitchProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center gap-2 border border-border bg-surface text-sm font-medium text-foreground transition hover:-translate-y-0.5 hover:border-primary hover:text-primary ${
        compact ? "size-11 justify-center px-0 py-0" : "px-4 py-2"
      }`}
      aria-label="Cambiar tema"
    >
      {theme === "dark" ? <IconMoon className="size-4" /> : <IconSun className="size-4" />}
      {compact ? null : theme === "dark" ? "Oscuro" : "Claro"}
    </button>
  );
}
