import fs from 'node:fs';
import path from 'node:path';
import type { Locale } from '@i18n/config';
import { getLocalizedPath } from '@i18n/utils';

const CLINIC_DIR = path.resolve(process.cwd(), 'src/data/language-clinic');
const ASSET_PREFIX = '/language-clinic';
const MEDIA_EXT_PATTERN = 'jpg|jpeg|png|svg|webp|mp3';

/** Known broken link aliases in the upstream repo */
const SLUG_ALIASES: Record<string, string> = {
  'unit5-pronunciation': 'unit5-appearance',
};

/** Pages that do not include their own back-link to the Language Clinic hub */
const PAGES_NEEDING_BACKLINK = new Set([
  'french',
  'activite1_ecoutez_pratiquez',
  'argot_activite',
  'matching_activite',
]);

export interface LanguageClinicPage {
  slug: string;
  title: string;
  fontHrefs: string[];
  scopedCss: string;
  bodyHtml: string;
}

export function getLanguageClinicSlugs(): string[] {
  return fs
    .readdirSync(CLINIC_DIR)
    .filter((file) => file.endsWith('.html'))
    .map((file) => file.replace(/\.html$/i, ''))
    .sort();
}

export function getLanguageClinicSubpageSlugs(): string[] {
  return getLanguageClinicSlugs().filter((slug) => slug !== 'index');
}

/**
 * Extracts all `@keyframes ... { ... }` blocks from CSS so they can be placed
 * at top-level outside `.lc-root { ... }` for full CSS Nesting compatibility.
 */
function extractKeyframes(css: string): { keyframes: string[]; rest: string } {
  const keyframes: string[] = [];
  let rest = '';
  let i = 0;

  while (i < css.length) {
    const matchIdx = css.indexOf('@keyframes', i);
    if (matchIdx === -1) {
      rest += css.slice(i);
      break;
    }

    rest += css.slice(i, matchIdx);
    const openBrace = css.indexOf('{', matchIdx);
    if (openBrace === -1) {
      rest += css.slice(matchIdx);
      break;
    }

    let depth = 0;
    let j = openBrace;
    for (; j < css.length; j++) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') {
        depth--;
        if (depth === 0) {
          j++;
          break;
        }
      }
    }

    keyframes.push(css.slice(matchIdx, j));
    i = j;
  }

  return { keyframes, rest };
}

/**
 * Scopes standalone Language Clinic page CSS under `.lc-root` so custom palettes,
 * typography, `body`, `footer`, and element rules never leak into the portfolio layout.
 */
export function scopeLanguageClinicCss(rawCss: string): string {
  const withAssets = rawCss.replace(
    new RegExp(`url\\((['"]?)([a-zA-Z0-9_-]+\\.(?:${MEDIA_EXT_PATTERN}))\\1\\)`, 'gi'),
    `url($1${ASSET_PREFIX}/$2$1)`,
  );

  const { keyframes, rest } = extractKeyframes(withAssets);

  // Replace standalone :root, html, body selectors with `&` inside `.lc-root`
  // Negative lookbehind prevents matching `.topic-body` or `#body-wrap`
  const scopedInner = rest.replace(
    /(?<![.\w#-])(?::root|html|body)(?=\s*[{,:.[\s>+~])/g,
    '&',
  );

  const blocks = [
    `.lc-root {\n  display: block;\n  min-height: 100%;\n${scopedInner}\n}`,
    ...keyframes,
  ];

  return blocks.join('\n\n');
}

/**
 * Rewrites internal `.html` links and relative media paths inside a Language Clinic page body.
 */
export function rewriteLanguageClinicBody(
  rawBody: string,
  slug: string,
  locale: Locale,
): string {
  const baseHref = getLocalizedPath('/language-clinic', locale);

  // 1. Rewrite relative `.html` hrefs to native Astro routes
  let html = rawBody.replace(
    /href="([a-zA-Z0-9_-]+)\.html(#[^"]*)?"/gi,
    (_full, rawSlug: string, hash = '') => {
      const normalized = rawSlug.toLowerCase();
      if (normalized === 'index') {
        return `href="${baseHref}${hash}"`;
      }
      const targetSlug = SLUG_ALIASES[rawSlug] ?? rawSlug;
      return `href="${baseHref}/${targetSlug}${hash}"`;
    },
  );

  // 2. Rewrite relative media assets in HTML attributes, inline CSS url(), and JS string literals
  html = html.replace(
    new RegExp(`url\\((['"]?)([a-zA-Z0-9_-]+\\.(?:${MEDIA_EXT_PATTERN}))\\1\\)`, 'gi'),
    `url($1${ASSET_PREFIX}/$2$1)`,
  );

  html = html.replace(
    new RegExp(`(['"])([a-zA-Z0-9_-]+\\.(?:${MEDIA_EXT_PATTERN}))\\1`, 'gi'),
    `$1${ASSET_PREFIX}/$2$1`,
  );

  // 3. On the landing page, default the EN/ES/FR welcome toggle to match ES or FR portfolio locale
  if (slug === 'index' && (locale === 'es' || locale === 'fr')) {
    html = html
      .replace(/<button data-lang="en" class="active">EN<\/button>/, '<button data-lang="en">EN</button>')
      .replace(
        new RegExp(`<button data-lang="${locale}">`),
        `<button data-lang="${locale}" class="active">`,
      )
      .replace(
        /<div class="welcome-block active" data-lang="en">/,
        '<div class="welcome-block" data-lang="en">',
      )
      .replace(
        new RegExp(`<div class="welcome-block" data-lang="${locale}">`),
        `<div class="welcome-block active" data-lang="${locale}">`,
      );
  }

  // 4. Add a consistent back-link bar on standalone French pages that lack one
  if (PAGES_NEEDING_BACKLINK.has(slug)) {
    const backBar = `<div class="lc-injected-backbar" style="display:flex;justify-content:space-between;align-items:center;max-width:1152px;margin:0 auto;padding:18px 16px 0;font-family:var(--font-sans,sans-serif);font-size:0.74rem;font-weight:600;letter-spacing:0.08em;color:#5F5F5F;text-transform:uppercase;"><a href="${baseHref}" style="color:#B7312C;text-decoration:none;border-bottom:2px solid #EFBD47;padding-bottom:2px;">&larr; My Language Clinic</a><span>UDC &middot; School of Education</span></div>`;
    html = `${backBar}\n${html}`;
  }

  return html;
}

export function loadLanguageClinicPage(slug: string, locale: Locale): LanguageClinicPage {
  const filePath = path.join(CLINIC_DIR, `${slug}.html`);
  const rawHtml = fs.readFileSync(filePath, 'utf-8');

  const titleMatch = rawHtml.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : 'The Language Clinic';

  const fontHrefs = Array.from(
    new Set(
      Array.from(
        rawHtml.matchAll(/<link[^>]+href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"[^>]*>/gi),
      ).map((m) => m[1]),
    ),
  );

  const styleMatches = Array.from(rawHtml.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi));
  const rawCss = styleMatches.map((m) => m[1]).join('\n');
  const scopedCss = scopeLanguageClinicCss(rawCss);

  const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const rawBody = bodyMatch ? bodyMatch[1] : rawHtml;
  const bodyHtml = rewriteLanguageClinicBody(rawBody, slug, locale);

  return {
    slug,
    title,
    fontHrefs,
    scopedCss,
    bodyHtml,
  };
}

export interface LanguageClinicNavItem {
  slug: string;
  label: string;
  href: string;
  track: string;
}

export interface LanguageClinicNavGroup {
  id: string;
  label: string;
  items: LanguageClinicNavItem[];
}

export interface LanguageClinicNavContext {
  current: LanguageClinicNavItem;
  currentIndex: number;
  totalPages: number;
  prev: LanguageClinicNavItem | null;
  next: LanguageClinicNavItem | null;
  groups: LanguageClinicNavGroup[];
}

const RAW_CLINIC_GROUPS: Array<{
  id: string;
  label: string;
  items: Array<{ slug: string; label: string }>;
}> = [
  {
    id: 'hub',
    label: 'My Language Clinic',
    items: [{ slug: 'index', label: 'Welcome & Language Selector' }],
  },
  {
    id: 'spanish',
    label: 'Español',
    items: [{ slug: 'spanish', label: 'Español — Overview' }],
  },
  {
    id: 'english',
    label: 'English',
    items: [
      { slug: 'english', label: 'English — Proficiency Map' },
      { slug: 'novice-low', label: 'Novice Low' },
      { slug: 'novice-mid', label: 'Novice Mid' },
      { slug: 'novice-high', label: 'Novice High' },
      { slug: 'intermediate-low', label: 'Intermediate Low' },
      { slug: 'intermediate-mid', label: 'Intermediate Mid' },
      { slug: 'intermediate-high', label: 'Intermediate High' },
      { slug: 'advanced-low', label: 'Advanced Low' },
      { slug: 'advanced-mid', label: 'Advanced Mid' },
      { slug: 'advanced-high', label: 'Advanced High' },
      { slug: 'superior', label: 'Superior' },
      { slug: 'unit1-greetings', label: 'Unit 1 — Greetings & Saying Goodbye' },
      { slug: 'unit2-introductions', label: 'Unit 2 — Introductions' },
      { slug: 'unit3-origin', label: 'Unit 3 — Origin' },
      { slug: 'unit4-feelings', label: 'Unit 4 — Feelings' },
      { slug: 'unit5-appearance', label: 'Unit 5 — Appearance' },
      { slug: 'unit6-places', label: 'Unit 6 — Places' },
      { slug: 'unit7-jobs', label: 'Unit 7 — Jobs' },
      { slug: 'unit8-review', label: 'Unit 8 — Review' },
    ],
  },
  {
    id: 'french',
    label: 'Français',
    items: [
      { slug: 'french', label: 'Français — Course Hub' },
      { slug: 'activite1_ecoutez_pratiquez', label: 'Activité 1 — Écoutez et Pratiquez' },
      { slug: 'argot_activite', label: 'Activité — Argot Français' },
      { slug: 'matching_activite', label: 'Activité — Associations' },
    ],
  },
  {
    id: 'gre',
    label: 'GRE Prep',
    items: [
      { slug: 'gre', label: 'GRE Prep — Overview' },
      { slug: 'gre-quant-1', label: 'GRE Quantitative — Practice 1' },
      { slug: 'gre-quant-2', label: 'GRE Quantitative — Practice 2' },
      { slug: 'gre-quant-3', label: 'GRE Quantitative — Practice 3' },
      { slug: 'gre-verbal-1', label: 'GRE Verbal — Practice 1' },
      { slug: 'gre-verbal-2', label: 'GRE Verbal — Practice 2' },
      { slug: 'gre-verbal-3', label: 'GRE Verbal — Practice 3' },
    ],
  },
];

export function getLanguageClinicNavContext(
  slug: string,
  locale: Locale,
): LanguageClinicNavContext {
  const toHref = (targetSlug: string) =>
    getLocalizedPath(
      targetSlug === 'index' ? '/language-clinic' : `/language-clinic/${targetSlug}`,
      locale,
    );

  const groups: LanguageClinicNavGroup[] = RAW_CLINIC_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    items: group.items.map((item) => ({
      slug: item.slug,
      label: item.label,
      href: toHref(item.slug),
      track: group.label,
    })),
  }));

  const flat = groups.flatMap((g) => g.items);
  const foundIdx = flat.findIndex((item) => item.slug === slug);
  const currentIndex = foundIdx >= 0 ? foundIdx : 0;
  const current = flat[currentIndex];

  return {
    current,
    currentIndex,
    totalPages: flat.length,
    prev: currentIndex > 0 ? flat[currentIndex - 1] : null,
    next: currentIndex < flat.length - 1 ? flat[currentIndex + 1] : null,
    groups,
  };
}
