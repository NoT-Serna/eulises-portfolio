import { describe, expect, it } from 'vitest';
import {
  getLanguageClinicNavContext,
  getLanguageClinicSlugs,
  loadLanguageClinicPage,
  scopeLanguageClinicCss,
} from '@utils/languageClinic';

describe('Language Clinic loader and rewriter', () => {
  it('loads every imported HTML page with a title and body', () => {
    const slugs = getLanguageClinicSlugs();
    expect(slugs.length).toBeGreaterThanOrEqual(30);
    expect(slugs).toContain('index');
    expect(slugs).toContain('english');
    expect(slugs).toContain('french');
    expect(slugs).toContain('spanish');
    expect(slugs).toContain('gre');

    for (const slug of slugs) {
      const page = loadLanguageClinicPage(slug, 'en');
      expect(page.title.length).toBeGreaterThan(0);
      expect(page.bodyHtml.length).toBeGreaterThan(0);
      expect(page.scopedCss).toContain('.lc-root {');
    }
  });

  it('scopes CSS under .lc-root, hoists @keyframes, and preserves .topic-body', () => {
    const css = `
      :root { --ink: #111; }
      body { background: url('udc-building.jpg'); }
      .topic-body { padding: 8px; }
      @keyframes pulse { 0% { opacity: 0; } 100% { opacity: 1; } }
    `;
    const scoped = scopeLanguageClinicCss(css);
    expect(scoped).toContain('.lc-root {');
    expect(scoped).toContain('& { --ink: #111; }');
    expect(scoped).toContain("url('/language-clinic/udc-building.jpg')");
    expect(scoped).toContain('.topic-body { padding: 8px; }');
    expect(scoped.indexOf('@keyframes pulse')).toBeGreaterThan(scoped.lastIndexOf('}\n\n@keyframes'));
  });

  it('rewrites internal links and media paths for English and localized routes', () => {
    const enIndex = loadLanguageClinicPage('index', 'en');
    expect(enIndex.bodyHtml).toContain('href="/language-clinic/english"');
    expect(enIndex.bodyHtml).toContain('href="/language-clinic/gre"');
    expect(enIndex.bodyHtml).toContain('src="/language-clinic/dr-avellaneda.jpg"');

    const esIndex = loadLanguageClinicPage('index', 'es');
    expect(esIndex.bodyHtml).toContain('href="/es/language-clinic/english"');
    expect(esIndex.bodyHtml).toContain('<button data-lang="es" class="active">');

    const noviceLow = loadLanguageClinicPage('novice-low', 'en');
    expect(noviceLow.bodyHtml).toContain('href="/language-clinic/unit5-appearance"');

    const unit2 = loadLanguageClinicPage('unit2-introductions', 'en');
    expect(unit2.bodyHtml).toContain('/language-clinic/intro-formal.jpg');
    expect(unit2.bodyHtml).toContain('/language-clinic/brain-icon.jpg');

    const french = loadLanguageClinicPage('french', 'fr');
    expect(french.bodyHtml).toContain('href="/fr/language-clinic"');
  });

  it('builds notebook navigation context covering every Language Clinic slug', () => {
    const allSlugs = getLanguageClinicSlugs();
    const hubNav = getLanguageClinicNavContext('index', 'en');
    const groupedSlugs = hubNav.groups.flatMap((g) => g.items.map((i) => i.slug));

    expect(groupedSlugs.sort()).toEqual(allSlugs);
    expect(hubNav.current.slug).toBe('index');
    expect(hubNav.prev).toBeNull();
    expect(hubNav.next?.slug).toBe('spanish');

    const greNav = getLanguageClinicNavContext('gre-quant-1', 'es');
    expect(greNav.current.track).toBe('GRE Prep');
    expect(greNav.current.href).toBe('/es/language-clinic/gre-quant-1');
    expect(greNav.prev?.slug).toBe('gre');
    expect(greNav.next?.slug).toBe('gre-quant-2');
  });
});
