export const LOCALES = ['en', 'es', 'it', 'fr'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const NON_DEFAULT_LOCALES = ['es', 'it', 'fr'] as const;

export const LOCALE_META: Record<
  Locale,
  { code: Locale; shortLabel: string; nativeName: string; ogLocale: string }
> = {
  en: { code: 'en', shortLabel: 'EN', nativeName: 'English', ogLocale: 'en_US' },
  es: { code: 'es', shortLabel: 'ES', nativeName: 'Español', ogLocale: 'es_ES' },
  it: { code: 'it', shortLabel: 'IT', nativeName: 'Italiano', ogLocale: 'it_IT' },
  fr: { code: 'fr', shortLabel: 'FR', nativeName: 'Français', ogLocale: 'fr_FR' },
};

export const PAGE_SLUGS = ['bio', 'teaching', 'service', 'research', 'contact'] as const;
export type PageSlug = (typeof PAGE_SLUGS)[number];

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}
