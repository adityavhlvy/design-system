export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";
/**
 * Inline this in <head> before any stylesheet paints, so the wrong palette
 * never flashes. Same storage key and resolution rules as setTheme.
 */
export declare const themeInitScript: string;
export declare function setTheme(next: ThemePreference): void;
export declare function useTheme(): {
    theme: Theme;
    preference: ThemePreference;
    toggle: () => void;
};
