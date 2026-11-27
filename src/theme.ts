import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";

const KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Inline this in <head> before any stylesheet paints, so the wrong palette
 * never flashes. Same storage key and resolution rules as setTheme.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(KEY)});if(t!=="light"&&t!=="dark")t=matchMedia(${JSON.stringify(DARK_QUERY)}).matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})();`;

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function readPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

const systemTheme = (): Theme => (matchMedia(DARK_QUERY).matches ? "dark" : "light");

/** Browser chrome follows the chosen theme, not only the OS one. */
function syncThemeColor() {
  const paper = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
  if (!paper) return;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = paper;
  });
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  syncThemeColor();
  notify();
}

export function setTheme(next: ThemePreference) {
  try {
    if (next === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, next);
  } catch {
    // Private mode: the choice just will not persist.
  }
  apply(next === "system" ? systemTheme() : next);
}

function subscribe(listener: () => void) {
  // The meta tags in the HTML only know the OS theme. Correct them once.
  if (listeners.size === 0) syncThemeColor();
  listeners.add(listener);
  const media = matchMedia(DARK_QUERY);
  const onSystemChange = () => readPreference() === "system" && apply(systemTheme());
  media.addEventListener("change", onSystemChange);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", onSystemChange);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => "light" as Theme);
  const preference = useSyncExternalStore(subscribe, readPreference, () => "system" as ThemePreference);
  return { theme, preference, toggle: () => setTheme(theme === "dark" ? "light" : "dark") };
}
