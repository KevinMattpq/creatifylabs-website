export const languages = ["en", "es"] as const;
export type Lang = (typeof languages)[number];

export const defaultLang: Lang = "en";
export const LANG_COOKIE = "lang";

export function isLang(value: string | undefined): value is Lang {
  return languages.includes(value as Lang);
}

// Text that exists in both languages
export type Localized<T = string> = Record<Lang, T>;
