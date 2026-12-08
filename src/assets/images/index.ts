import heroLibrary from './hero-library.svg';
import heroManuscripts from './hero-manuscripts.svg';
import heroCloister from './hero-cloister.svg';
import heroLecture from './hero-lecture.svg';
import portraitEulises from './portrait-eulises.svg';

export const HERO_IMAGES = {
  'hero-library': heroLibrary,
  'hero-manuscripts': heroManuscripts,
  'hero-cloister': heroCloister,
  'hero-lecture': heroLecture,
} as const;

export type HeroImageKey = keyof typeof HERO_IMAGES;

export { portraitEulises };
