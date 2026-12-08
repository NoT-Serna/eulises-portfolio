export type PublicationType = 'journal' | 'conference' | 'book' | 'chapter' | 'preprint';

export interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PublicationType;
  doi?: string;
  preprintUrl?: string;
  bibtex?: string;
  featured?: boolean;
}

export function sortPublicationsByYear<T extends { year: number; title: string }>(items: readonly T[]): T[] {
  return [...items].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return a.title.localeCompare(b.title);
  });
}

export function getPublicationYears(items: readonly { year: number }[]): number[] {
  return Array.from(new Set(items.map((item) => item.year))).sort((a, b) => b - a);
}

export function filterPublications<T extends { year: number; type: PublicationType }>(
  items: readonly T[],
  filters: { year?: number | 'all'; type?: PublicationType | 'all' },
): T[] {
  return items.filter((item) => {
    const yearMatch = !filters.year || filters.year === 'all' || item.year === filters.year;
    const typeMatch = !filters.type || filters.type === 'all' || item.type === filters.type;
    return yearMatch && typeMatch;
  });
}
