import { getEntry, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, type Locale } from '@i18n/config';

export async function getLocalizedPage(
  slug: 'bio' | 'teaching' | 'service' | 'research',
  locale: Locale,
): Promise<{ entry: CollectionEntry<'pages'>; isFallback: boolean }> {
  const localized = await getEntry('pages', `${locale}/${slug}`);
  if (localized) {
    return { entry: localized, isFallback: false };
  }

  const fallback = await getEntry('pages', `${DEFAULT_LOCALE}/${slug}`);
  if (!fallback) {
    throw new Error(`Missing required default English page content: ${DEFAULT_LOCALE}/${slug}`);
  }
  return { entry: fallback, isFallback: locale !== DEFAULT_LOCALE };
}

export async function getSiteProfile() {
  const entry = await getEntry('profile', 'profile');
  if (!entry) throw new Error('Missing src/content/data/profile.yaml');
  return entry.data;
}

export async function getHeroSlides() {
  const entry = await getEntry('slides', 'slides');
  if (!entry) throw new Error('Missing src/content/data/slides.yaml');
  return entry.data.items;
}

export async function getCoursesData() {
  const entry = await getEntry('courses', 'courses');
  if (!entry) throw new Error('Missing src/content/data/courses.yaml');
  return entry.data;
}

export async function getServiceData() {
  const entry = await getEntry('service', 'service');
  if (!entry) throw new Error('Missing src/content/data/service.yaml');
  return entry.data;
}

export async function getPublicationsData() {
  const entry = await getEntry('publications', 'publications');
  if (!entry) throw new Error('Missing src/content/data/publications.yaml');
  return entry.data;
}

export async function getTripsData() {
  const entry = await getEntry('trips', 'trips');
  if (!entry) throw new Error('Missing src/content/data/trips.yaml');
  return entry.data;
}
