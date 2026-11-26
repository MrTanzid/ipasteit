"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "./button";
import { safeLocalStorageGet, safeLocalStorageSet } from "@/lib/utils";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const isDarkStored =
      (safeLocalStorageGet("ipasteit_theme") ||
        safeLocalStorageGet("pastebin_theme")) === "dark";
    setIsDark(isDarkStored);
    if (isDarkStored) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    const root = document.documentElement;
    root.classList.add("theme-switching");
    setIsDark(nextDark);
    if (nextDark) {
      root.classList.add("dark");
      safeLocalStorageSet("ipasteit_theme", "dark");
    } else {
      root.classList.remove("dark");
      safeLocalStorageSet("ipasteit_theme", "light");
    }
    window.dispatchEvent(new CustomEvent("ipasteit-theme-change", { detail: { isDark: nextDark } }));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      {isDark ? <Sun className="w-4 h-4 text-primary" /> : <Moon className="w-4 h-4 text-secondary" />}
    </Button>
  );
}
