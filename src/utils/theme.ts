export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'tarkovsky-theme';

export function parseStoredTheme(value: string | null | undefined): ThemeMode {
  return value === 'dark' ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}
