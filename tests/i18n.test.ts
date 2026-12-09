import { describe, expect, it } from 'vitest';
import en from '@i18n/en.json';
import es from '@i18n/es.json';
import itDict from '@i18n/it.json';
import fr from '@i18n/fr.json';
import {
  getAlternateLinks,
  getLocalizedPath,
  getLocalizedText,
  stripLocalePrefix,
  t,
} from '@i18n/utils';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return collectKeys(value as Record<string, unknown>, fullKey);
    }
    return [fullKey];
  });
}

describe('i18n dictionaries', () => {
  const enKeys = collectKeys(en).sort();

  it('keeps identical translation keys across EN, ES, IT, and FR', () => {
    expect(collectKeys(es).sort()).toEqual(enKeys);
    expect(collectKeys(itDict).sort()).toEqual(enKeys);
    expect(collectKeys(fr).sort()).toEqual(enKeys);
  });

  it('interpolates variables in translations', () => {
    expect(t('en', 'hero.slideStatus', { current: 2, total: 4 })).toBe('Slide 2 of 4');
    expect(t('es', 'hero.slideStatus', { current: 2, total: 4 })).toBe('Diapositiva 2 de 4');
    expect(t('it', 'hero.slideStatus', { current: 2, total: 4 })).toBe('Diapositiva 2 di 4');
    expect(t('fr', 'hero.slideStatus', { current: 2, total: 4 })).toBe('Diapositive 2 sur 4');
  });
});

describe('i18n routing helpers', () => {
  it('strips locale prefixes cleanly', () => {
    expect(stripLocalePrefix('/')).toBe('/');
    expect(stripLocalePrefix('/es/')).toBe('/');
    expect(stripLocalePrefix('/it/research')).toBe('/research');
    expect(stripLocalePrefix('/fr/bio/')).toBe('/bio');
    expect(stripLocalePrefix('/teaching')).toBe('/teaching');
  });

  it('generates localized URLs preserving default unprefixed English', () => {
    expect(getLocalizedPath('/research', 'en')).toBe('/research');
    expect(getLocalizedPath('/research', 'es')).toBe('/es/research');
    expect(getLocalizedPath('/es/research', 'it')).toBe('/it/research');
    expect(getLocalizedPath('/it/research', 'en')).toBe('/research');
    expect(getLocalizedPath('/', 'fr')).toBe('/fr/');
    expect(getLocalizedPath('/fr/', 'en')).toBe('/');
  });

  it('generates hreflang alternate links including x-default', () => {
    const links = getAlternateLinks('/es/bio', 'https://example.edu');
    expect(links).toEqual([
      { hreflang: 'en', href: 'https://example.edu/bio' },
      { hreflang: 'es', href: 'https://example.edu/es/bio' },
      { hreflang: 'fr', href: 'https://example.edu/fr/bio' },
      { hreflang: 'it', href: 'https://example.edu/it/bio' },
      { hreflang: 'x-default', href: 'https://example.edu/bio' },
    ]);
  });

  it('falls back to English when a localized YAML field is missing', () => {
    const record = { en: 'English Title', es: 'Título en español' };
    expect(getLocalizedText(record, 'es')).toEqual({ text: 'Título en español', isFallback: false });
    expect(getLocalizedText(record, 'fr')).toEqual({ text: 'English Title', isFallback: true });
    expect(getLocalizedText(record, 'en')).toEqual({ text: 'English Title', isFallback: false });
  });
});
