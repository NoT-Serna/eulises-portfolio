import fs from 'node:fs';
import path from 'node:path';

export type NotebookCourseFolder = 'EDPY-215' | 'EDPY-300';
export type NotebookRenderMode = 'inline' | 'modal';

const NOTEBOOK_ROOT = path.resolve(process.cwd(), 'notebook');

/**
 * Repairs common UTF-8-read-as-Windows-1252 mojibake sequences present in
 * exported Blackboard HTML snippets while leaving valid UTF-8 untouched.
 */
function cleanMojibake(input: string): string {
  return input
    .replace(/\u00e2\u20ac\u201c/g, '\u2013') // â€“ -> –
    .replace(/\u00e2\u20ac\u201d/g, '\u2014') // â€” -> —
    .replace(/\u00e2\u20ac\u2122/g, '\u2019') // â€™ -> ’
    .replace(/\u00e2\u20ac\u02dc/g, '\u2018') // â€˜ -> ‘
    .replace(/\u00e2\u20ac\u0153/g, '\u201c') // â€œ -> “
    .replace(/\u00e2\u20ac\u009d/g, '\u201d') // â€ -> ”
    .replace(/\u00e2\u20ac\u00a6/g, '\u2026') // â€¦ -> …
    .replace(/\u00e2\u20ac\u00a2/g, '\u2022') // â€¢ -> •
    .replace(/\u00c2\u00b7/g, '\u00b7') // Â· -> ·
    .replace(/\u00c2\u00a0/g, ' '); // Â  -> space
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Loads a raw interactive activity HTML fragment from `notebook/<course>/<filename>`,
 * namespaces all DOM IDs (and matching CSS/JS references) by course + render mode so
 * multiple notebooks on `/teaching` never collide, and converts `<iframe src>` to
 * `data-notebook-iframe-src` for lazy hydration on page turn.
 */
export function loadNotebookActivityHtml(
  course: NotebookCourseFolder,
  filename: string,
  mode: NotebookRenderMode,
): string {
  const filePath = path.join(NOTEBOOK_ROOT, course, filename);
  let html = cleanMojibake(fs.readFileSync(filePath, 'utf-8'));

  const prefix = `${course.toLowerCase().replace(/[^a-z0-9]/g, '')}-${mode}-`;

  // Collect all unique id="..." attributes defined in this fragment
  const ids = Array.from(
    new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g)).map((m) => m[1])),
  ).sort((a, b) => b.length - a.length); // longest first to prevent partial prefix matches

  for (const id of ids) {
    const escaped = escapeRegExp(id);
    const nextId = `${prefix}${id}`;

    // HTML attributes referencing the ID
    html = html.replace(
      new RegExp(`\\b(id|for|aria-controls|aria-labelledby|aria-describedby)="${escaped}"`, 'g'),
      `$1="${nextId}"`,
    );

    // CSS selectors & querySelector("#id") / '#id'
    html = html.replace(
      new RegExp(`#${escaped}(?![a-zA-Z0-9_-])`, 'g'),
      `#${nextId}`,
    );

    // JS getElementById('id') / getElementById("id")
    html = html.replace(
      new RegExp(`getElementById\\((['"])${escaped}\\1\\)`, 'g'),
      `getElementById($1${nextId}$1)`,
    );
  }

  // Convert external iframe src to lazy data-notebook-iframe-src so media loads on page view
  html = html.replace(
    /(<iframe\b[^>]*?)\ssrc="(https?:\/\/[^"]+)"/gi,
    '$1 data-notebook-iframe-src="$2"',
  );

  return html;
}
