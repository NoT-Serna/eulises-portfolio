import heroImg1 from './hero-img1.jpg';
import heroImg2 from './hero-img2.jpg';
import heroLibrary from './hero-library.svg';
import heroManuscripts from './hero-manuscripts.svg';
import heroCloister from './hero-cloister.svg';
import heroLecture from './hero-lecture.svg';
import portraitEulises from './portrait-img1.jpg';
import udcLogo from './udc-logo.png';
import udcLogoWhite from './udc-logo-white.png';
import logoUsf from './USF.png';
import logoUsm from './USM.jpeg';
import logoUnal from './UNAL.jpeg';
import edpy300Ch1 from './edpy300-ch1.jpg';
import edpy300M1P2Infographic from './edpy300-m1p2-infographic.jpg';
import edpy300Udc175 from './edpy300-udc-175.jpg';
import edpy300ScholarSlavin from './edpy300-scholar-slavin.jpg';
import edpy300ScholarPerry from './edpy300-scholar-perry.jpg';

export const HERO_IMAGES = {
  'hero-img1': heroImg1,
  'hero-img2': heroImg2,
  'hero-library': heroLibrary,
  'hero-manuscripts': heroManuscripts,
  'hero-cloister': heroCloister,
  'hero-lecture': heroLecture,
} as const;

export type HeroImageKey = keyof typeof HERO_IMAGES;

export const UNIVERSITY_LOGOS = {
  usf: logoUsf,
  usm: logoUsm,
  unal: logoUnal,
} as const;

export type UniversityLogoKey = keyof typeof UNIVERSITY_LOGOS;

export {
  portraitEulises,
  udcLogo,
  udcLogoWhite,
  edpy300Ch1,
  edpy300M1P2Infographic,
  edpy300Udc175,
  edpy300ScholarSlavin,
  edpy300ScholarPerry,
};
