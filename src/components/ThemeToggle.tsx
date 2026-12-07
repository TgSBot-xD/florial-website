import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "@phosphor-icons/react";

type Theme = "light" | "dark";
const storageKey = "florial-theme";
const mediaQuery = "(prefers-color-scheme: dark)";

function readPreference(): Theme | null {
  try {
    const value = window.localStorage.getItem(storageKey);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content", theme === "dark" ? "#211e1c" : "#f6f1ed",
  );
}

export function ThemeToggle() {
  const preference = useRef<Theme | null>(null);
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );

  useEffect(() => {
    const media = window.matchMedia(mediaQuery);
    const sync = () => {
      const next = preference.current ?? (media.matches ? "dark" : "light");
      applyTheme(next);
      setTheme(next);
    };
    preference.current = readPreference();
    sync();
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        preference.current = readPreference();
        sync();
      }
    };
    media.addEventListener("change", sync);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    preference.current = next;
    applyTheme(next);
    setTheme(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // The selection still works for the current page.
    }
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label="Тёмная тема"
      aria-pressed={theme === "dark"}
      title={theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}
      onClick={toggle}
    >
      {theme === "dark" ? <Sun size={21} aria-hidden="true" /> : <Moon size={21} aria-hidden="true" />}
    </button>
  );
}
