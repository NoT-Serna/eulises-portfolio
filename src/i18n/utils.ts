import en from './en.json';
import es from './es.json';
import it from './it.json';
import fr from './fr.json';
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from './config';

export type Dictionary = typeof en;

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  es,
  it,
  fr,
};

type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T & string]: T[K] extends object
        ? `${K}.${NestedKeyOf<T[K]>}`
        : K;
    }[keyof T & string]
  : never;

export type TranslationKey = NestedKeyOf<Dictionary>;

function resolveKey(dict: Record<string, unknown>, key: string): string | undefined {
  const segments = key.split('.');
  let current: unknown = dict;
  for (const segment of segments) {
    if (current && typeof current === 'object' && segment in current) {
      current = (current as Record<string, unknown>)[segment];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

export function t(locale: Locale, key: TranslationKey, vars?: Record<string, string | number>): string {
  const value =
    resolveKey(DICTIONARIES[locale] as unknown as Record<string, unknown>, key) ??
    resolveKey(DICTIONARIES[DEFAULT_LOCALE] as unknown as Record<string, unknown>, key) ??
    key;

  if (!vars) return value;
  return Object.entries(vars).reduce(
    (acc, [k, v]) => acc.replaceAll(`{${k}}`, String(v)),
    value,
  );
}

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}

/**
 * Strips any leading locale prefix (/es, /it, /fr, /en) from a pathname
 * and returns a normalized route starting with "/" (e.g. "/", "/bio", "/research").
 */
export function stripLocalePrefix(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  const match = trimmed.match(/^\/([a-z]{2})(\/.*)?$/i);
  if (match && isLocale(match[1].toLowerCase())) {
    return match[2] || '/';
  }
  return trimmed;
}

/**
 * Builds a localized URL path for a given base path (e.g. "/", "/bio", "/research").
 * English uses unprefixed paths; es, it, fr use "/es/...", "/it/...", "/fr/...".
 */
export function getLocalizedPath(path: string, locale: Locale): string {
  const base = stripLocalePrefix(path.startsWith('/') ? path : `/${path}`);
  if (locale === DEFAULT_LOCALE) {
    return base;
  }
  return base === '/' ? `/${locale}/` : `/${locale}${base}`;
}

export interface AlternateLink {
  hreflang: string;
  href: string;
}

export function getAlternateLinks(currentPath: string, siteUrl: string): AlternateLink[] {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const basePath = stripLocalePrefix(currentPath);

  const links: AlternateLink[] = LOCALES.map((loc) => ({
    hreflang: loc,
    href: `${cleanSite}${getLocalizedPath(basePath, loc)}`,
  }));

  links.push({
    hreflang: 'x-default',
    href: `${cleanSite}${getLocalizedPath(basePath, DEFAULT_LOCALE)}`,
  });

  return links;
}

export type LocalizedRecord = {
  en: string;
  es?: string;
  it?: string;
  fr?: string;
};

export function getLocalizedText(
  record: LocalizedRecord,
  locale: Locale,
): { text: string; isFallback: boolean } {
  const direct = record[locale];
  if (direct && direct.trim().length > 0) {
    return { text: direct, isFallback: false };
  }
  return { text: record.en, isFallback: locale !== DEFAULT_LOCALE };
}

export function detectLocaleFromPath(pathname: string): Locale {
  const match = pathname.match(/^\/([a-z]{2})(\/|$)/i);
  if (match && isLocale(match[1].toLowerCase())) {
    return match[1].toLowerCase() as Locale;
  }
  return DEFAULT_LOCALE;
}
