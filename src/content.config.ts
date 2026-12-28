import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localizedString = z.object({
  en: z.string(),
  es: z.string().optional(),
  it: z.string().optional(),
  fr: z.string().optional(),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lead: z.string().optional(),
    updatedDate: z.string().optional(),
  }),
});

const profile = defineCollection({
  loader: glob({ pattern: 'profile.yaml', base: './src/content/data' }),
  schema: z.object({
    name: z.string(),
    shortName: z.string(),
    honorificTitle: localizedString,
    department: localizedString,
    university: localizedString,
    shortBio: localizedString,
    email: z.string().email(),
    personalEmail: z.string().email().optional(),
    phone: z.string().optional(),
    officeAddress: localizedString,
    officeHours: localizedString,
    bookingUrl: z.string().url().optional(),
    mapUrl: z.string().url(),
    cvPath: z.string(),
    lastUpdated: z.string(),
    profiles: z.array(
      z.object({
        label: z.string(),
        url: z.string().url(),
        icon: z.enum(['scholar', 'orcid', 'linkedin', 'github', 'website']),
      }),
    ),
    education: z.array(
      z.object({
        degree: localizedString,
        institution: z.string(),
        year: z.string(),
        logoKey: z.enum(['usf', 'usm', 'unal']).optional(),
        notes: localizedString.optional(),
      }),
    ),
    appointments: z.array(
      z.object({
        role: localizedString,
        institution: z.string(),
        period: z.string(),
      }),
    ),
    awards: z.array(
      z.object({
        title: localizedString,
        organization: z.string(),
        year: z.string(),
      }),
    ),
    timeline: z
      .array(
        z.object({
          id: z.string(),
          period: localizedString,
          title: localizedString,
          location: localizedString,
          caption: localizedString,
          imageKey: z.enum(['school', 'unal-grad', 'trip', 'usm-grad', 'usf-grad', 'udc-present']),
          logoKey: z.enum(['usf', 'usm', 'unal']).optional(),
          imagePosition: z.enum(['top', 'center']).optional(),
        }),
      )
      .optional(),
  }),
});

const slides = defineCollection({
  loader: glob({ pattern: 'slides.yaml', base: './src/content/data' }),
  schema: z.object({
    items: z.array(
      z.object({
        id: z.string(),
        imageKey: z.enum([
          'hero-img1',
          'hero-img2',
          'hero-library',
          'hero-manuscripts',
          'hero-cloister',
          'hero-lecture',
          'branched-1',
          'branched-2',
          'nxtgen-1',
          'nxtgen-2',
        ]),
        objectPosition: z.enum(['right-top', 'center', 'top-quarter']).optional(),
        eyebrow: localizedString,
        title: localizedString,
        subtitle: localizedString,
        alt: localizedString,
        ctaLabel: localizedString.optional(),
        ctaRoute: z.string().optional(),
      }),
    ),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: 'courses.yaml', base: './src/content/data' }),
  schema: z.object({
    courses: z.array(
      z.object({
        id: z.string(),
        code: z.string(),
        title: localizedString,
        term: localizedString,
        year: z.number(),
        level: z.enum(['undergraduate', 'graduate', 'seminar']),
        current: z.boolean().default(false),
        description: localizedString,
        syllabusUrl: z.string().optional(),
        notebookRoute: z.string().optional(),
      }),
    ),
    supervision: z
      .array(
        z.object({
          student: z.string(),
          level: localizedString,
          topic: localizedString,
          period: z.string(),
        }),
      )
      .optional(),
  }),
});

const featuredEventSchema = z.object({
  id: z.string(),
  date: z.string(),
  dateDisplay: localizedString,
  year: z.number(),
  status: z.enum(['upcoming', 'past']).optional(),
  title: z.string(),
  authors: z.string(),
  event: z.string(),
  theme: z.string().optional(),
  location: z.string().optional(),
  role: localizedString.optional(),
  imageKey: z.enum(['gu', 'branched', 'udc', 'icfte', 'osse']).optional(),
  eventPhotos: z
    .array(
      z.object({
        photoKey: z.enum(['branched-1', 'branched-2', 'nxtgen-1', 'nxtgen-2']),
        caption: localizedString,
      }),
    )
    .optional(),
  summary: localizedString.optional(),
  narrative: localizedString.optional(),
  acceptanceLetterUrl: z.string().optional(),
  serviceLetterUrl: z.string().optional(),
  flyerUrl: z.string().optional(),
  programUrl: z.string().optional(),
  materialUrl: z.string().optional(),
  doi: z.string().optional(),
  url: z.string().url().optional(),
});

const service = defineCollection({
  loader: glob({ pattern: 'service.yaml', base: './src/content/data' }),
  schema: z.object({
    featuredInitiatives: z.array(featuredEventSchema).optional(),
    committees: z.array(
      z.object({
        role: localizedString,
        body: localizedString,
        period: z.string(),
        featured: z.boolean().default(false),
        description: localizedString.optional(),
      }),
    ),
    editorial: z.array(
      z.object({
        role: localizedString,
        journal: z.string(),
        period: z.string(),
        featured: z.boolean().default(false),
      }),
    ),
    reviewing: z.array(
      z.object({
        venue: z.string(),
        type: localizedString,
        period: z.string(),
      }),
    ),
    outreach: z.array(
      z.object({
        title: localizedString,
        organization: localizedString,
        year: z.string(),
        description: localizedString,
      }),
    ),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: 'publications.yaml', base: './src/content/data' }),
  schema: z.object({
    publications: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        authors: z.string(),
        venue: z.string(),
        year: z.number(),
        type: z.enum(['journal', 'conference', 'book', 'chapter', 'preprint']),
        summary: localizedString.optional(),
        doi: z.string().optional(),
        preprintUrl: z.string().optional(),
        bibtex: z.string().optional(),
        featured: z.boolean().default(false),
      }),
    ),
    conferences: z.array(featuredEventSchema).optional(),
    projects: z.array(
      z.object({
        id: z.string(),
        title: localizedString,
        funder: z.string(),
        period: z.string(),
        role: localizedString,
        description: localizedString,
      }),
    ),
  }),
});

const tripPhoto = z.object({
  src: z.string(),
  caption: localizedString,
});

const trips = defineCollection({
  loader: glob({ pattern: 'trips.yaml', base: './src/content/data' }),
  schema: z.object({
    entries: z.array(
      z.object({
        id: z.string(),
        isoNumeric: z.string(),
        country: localizedString,
        region: localizedString,
        year: z.string(),
        purpose: localizedString,
        title: localizedString,
        reflection: localizedString,
        highlight: localizedString.optional(),
        photos: z.array(tripPhoto).optional(),
        cities: z.array(
          z.object({
            id: z.string(),
            name: localizedString,
            lat: z.number(),
            lng: z.number(),
            year: z.string(),
            purpose: localizedString,
            reflection: localizedString,
            highlight: localizedString.optional(),
            photos: z.array(tripPhoto).optional(),
          }),
        ),
      }),
    ),
  }),
});

export const collections = {
  pages,
  profile,
  slides,
  courses,
  service,
  publications,
  trips,
};
