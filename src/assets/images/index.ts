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
import edpy215IntroHero from './edpy215-intro-hero.webp';
import edpy215ClosHero from './edpy215-clos-hero.jpg';
import edpy215Textbook from './edpy215-textbook.jpg';
import edpy215EquipComputer from './edpy215-equip-computer.jpg';
import edpy215EquipMic from './edpy215-equip-mic.jpg';
import edpy215EquipLight from './edpy215-equip-light.jpg';
import edpy215EquipClassroom from './edpy215-equip-classroom.jpg';
import edpy215M1P2Infographic from './edpy215-m1p2-infographic.jpg';
import confGu from './GU.png';
import confBranchEd from './BranchED.jpeg';
import confUdc from './UDC.jpeg';
import confIcfte from './ICFTE.png';
import serviceOsse from './OSSE.png';
import branchEdPhoto1 from './BranchED_1.jpeg';
import branchEdPhoto2 from './BranchED_2.jpeg';
import nxtGenPhoto1 from './NxtGen.jpeg';
import nxtGenPhoto2 from './NxtGen_2_hero.jpeg';
import timelineSchool from './school.jpeg';
import timelineUnalGrad from './UNAL_grad.jpeg';
import timelineTrip from './trip.jpeg';
import timelineUsmGrad from './USM_grad.jpeg';
import timelineUsfGrad from './USF_grad.jpeg';
import timelineUdcPresent from './img2_red_gown.jpg';
import narrativeTrip1 from './trip_1.jpeg';
import narrativeTrip2 from './trip_2.jpeg';
import narrativeTrip3 from './trip_3.jpeg';
import narrativeTrip4 from './trip_4.jpeg';
import narrativeTrip5 from './trip_5.jpeg';

export const HERO_IMAGES = {
  'hero-img1': heroImg1,
  'hero-img2': heroImg2,
  'hero-library': heroLibrary,
  'hero-manuscripts': heroManuscripts,
  'hero-cloister': heroCloister,
  'hero-lecture': heroLecture,
  'branched-1': branchEdPhoto1,
  'branched-2': branchEdPhoto2,
  'nxtgen-1': nxtGenPhoto1,
  'nxtgen-2': nxtGenPhoto2,
} as const;

export type HeroImageKey = keyof typeof HERO_IMAGES;

export const UNIVERSITY_LOGOS = {
  usf: logoUsf,
  usm: logoUsm,
  unal: logoUnal,
} as const;

export type UniversityLogoKey = keyof typeof UNIVERSITY_LOGOS;

export const CONFERENCE_IMAGES = {
  gu: confGu,
  branched: confBranchEd,
  udc: confUdc,
  icfte: confIcfte,
  osse: serviceOsse,
} as const;

export type ConferenceImageKey = keyof typeof CONFERENCE_IMAGES;

export const CONFERENCE_EVENT_PHOTOS = {
  'branched-1': branchEdPhoto1,
  'branched-2': branchEdPhoto2,
  'nxtgen-1': nxtGenPhoto1,
  'nxtgen-2': nxtGenPhoto2,
} as const;

export type ConferenceEventPhotoKey = keyof typeof CONFERENCE_EVENT_PHOTOS;

export const TIMELINE_IMAGES = {
  school: timelineSchool,
  'unal-grad': timelineUnalGrad,
  trip: timelineTrip,
  'usm-grad': timelineUsmGrad,
  'usf-grad': timelineUsfGrad,
  'udc-present': timelineUdcPresent,
} as const;

export type TimelineImageKey = keyof typeof TIMELINE_IMAGES;

export const NARRATIVE_IMAGES = {
  'trip-1': narrativeTrip1,
  'trip-2': narrativeTrip2,
  flight: timelineTrip,
  'trip-3': narrativeTrip3,
  'trip-4': narrativeTrip4,
  'trip-5': narrativeTrip5,
} as const;

export type NarrativeImageKey = keyof typeof NARRATIVE_IMAGES;

export {
  portraitEulises,
  udcLogo,
  udcLogoWhite,
  edpy300Ch1,
  edpy300M1P2Infographic,
  edpy300Udc175,
  edpy300ScholarSlavin,
  edpy300ScholarPerry,
  edpy215IntroHero,
  edpy215ClosHero,
  edpy215Textbook,
  edpy215EquipComputer,
  edpy215EquipMic,
  edpy215EquipLight,
  edpy215EquipClassroom,
  edpy215M1P2Infographic,
};
