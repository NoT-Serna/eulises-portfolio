import { describe, expect, it } from 'vitest';
import {
  filterPublications,
  getPublicationYears,
  sortPublicationsByYear,
  type PublicationItem,
} from '@utils/publications';

const SAMPLE: PublicationItem[] = [
  { id: '1', title: 'Beta Study', authors: 'Eulises', venue: 'Journal A', year: 2024, type: 'journal' },
  { id: '2', title: 'Alpha Monograph', authors: 'Eulises', venue: 'Press B', year: 2026, type: 'book' },
  { id: '3', title: 'Archive Paper', authors: 'Eulises', venue: 'Conf C', year: 2026, type: 'conference' },
  { id: '4', title: 'Draft Preprint', authors: 'Eulises', venue: 'Preprint D', year: 2025, type: 'preprint' },
];

describe('publication helpers', () => {
  it('sorts publications reverse-chronologically and alphabetically within the same year', () => {
    const sorted = sortPublicationsByYear(SAMPLE);
    expect(sorted.map((p) => p.id)).toEqual(['2', '3', '4', '1']);
  });

  it('returns unique years in descending order', () => {
    expect(getPublicationYears(SAMPLE)).toEqual([2026, 2025, 2024]);
  });

  it('filters by year, type, and combined criteria', () => {
    expect(filterPublications(SAMPLE, { year: 'all', type: 'all' })).toHaveLength(4);
    expect(filterPublications(SAMPLE, { year: 2026, type: 'all' }).map((p) => p.id)).toEqual(['2', '3']);
    expect(filterPublications(SAMPLE, { year: 'all', type: 'journal' }).map((p) => p.id)).toEqual(['1']);
    expect(filterPublications(SAMPLE, { year: 2026, type: 'conference' }).map((p) => p.id)).toEqual(['3']);
    expect(filterPublications(SAMPLE, { year: 2024, type: 'book' })).toHaveLength(0);
  });
});
