export type Language = 'tr' | 'en';

export const LANGUAGE_STORAGE_KEY = 'tarkovsky-lang';

export function parseStoredLanguage(value: string | null | undefined): Language {
  return value === 'en' ? 'en' : 'tr';
}
