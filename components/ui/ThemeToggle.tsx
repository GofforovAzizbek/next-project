"use client";

import { useEffect, useMemo, useState } from "react";

type ThemePreference = "light" | "dark" | "system";

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(pref: ThemePreference) {
  const theme = pref === "system" ? getSystemTheme() : pref;
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function ThemeToggle() {
  const [pref, setPref] = useState<ThemePreference>(() => {
    if (typeof window === "undefined") return "system";
    const stored = window.localStorage.getItem("theme") as ThemePreference | null;
    return stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
  });
  const label = useMemo(() => {
    const theme = pref === "system" ? `System (${getSystemTheme()})` : pref;
    return theme[0]!.toUpperCase() + theme.slice(1);
  }, [pref]);

  useEffect(() => {
    applyTheme(pref);
  }, [pref]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (pref === "system") applyTheme("system");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  function cycle() {
    const next: ThemePreference =
      pref === "system" ? "light" : pref === "light" ? "dark" : "system";
    setPref(next);
    window.localStorage.setItem("theme", next);
  }

  return (
    <button
      type="button"
      onClick={cycle}
      className="inline-flex h-9 items-center justify-center rounded-full border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900/40"
      aria-label={`Theme: ${label}. Click to change.`}
      title={`Theme: ${label}`}
    >
      {label}
    </button>
  );
}
