import { describe, expect, it } from 'vitest';
import { loadNotebookActivityHtml } from '@utils/notebookHtml';

describe('loadNotebookActivityHtml', () => {
  const cases = [
    ['EDPY-215', 'Page6.txt'],
    ['EDPY-215', 'Page7.txt'],
    ['EDPY-300', 'page6.txt'],
    ['EDPY-300', 'page7.txt'],
    ['EDPY-300', 'page8.txt'],
    ['EDPY-300', 'page9.txt'],
    ['EDPY-300', 'page10.txt'],
  ] as const;

  it('loads all 7 new activity pages cleanly with namespaced IDs and no mojibake', () => {
    for (const [course, file] of cases) {
      const inlineHtml = loadNotebookActivityHtml(course, file, 'inline');
      const modalHtml = loadNotebookActivityHtml(course, file, 'modal');

      expect(inlineHtml.length).toBeGreaterThan(500);
      expect(modalHtml.length).toBeGreaterThan(500);
      expect(inlineHtml).not.toContain('â€“');
      expect(inlineHtml).not.toContain('â€”');

      const prefix = course.toLowerCase().replace('-', '');
      expect(inlineHtml).toContain(`id="${prefix}-inline-`);
      expect(modalHtml).toContain(`id="${prefix}-modal-`);
    }
  });

  it('converts external iframe src attributes to lazy data-notebook-iframe-src', () => {
    const page7 = loadNotebookActivityHtml('EDPY-300', 'page7.txt', 'inline');
    expect(page7).toContain('data-notebook-iframe-src="https://');
    expect(page7).not.toMatch(/<iframe[^>]*\ssrc="https:\/\//i);
  });
});
