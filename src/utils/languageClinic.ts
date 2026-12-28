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
    const backBar = `<div style="display:flex;justify-content:space-between;align-items:center;max-width:1152px;margin:0 auto;padding:18px 16px 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.74rem;letter-spacing:0.04em;color:#55606d;text-transform:uppercase;"><a href="${baseHref}" style="color:inherit;text-decoration:none;border-bottom:1px solid #b9c6d6;">&larr; The Language Clinic</a><span>UDC &middot; School of Education</span></div>`;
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
