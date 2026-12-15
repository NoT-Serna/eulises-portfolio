export type NotebookSection = 'index' | 'start-here' | 'module-1';

export interface NotebookPageMeta {
  index: number;
  id: string;
  section: NotebookSection;
  badge: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  summary: string;
  metaLabel?: string;
}

export const NOTEBOOK_PAGES: readonly NotebookPageMeta[] = [
  {
    index: 0,
    id: 'contents',
    section: 'index',
    badge: 'Contents',
    shortTitle: 'Contents',
    fullTitle: 'Interactive Course Book — Contents',
    subtitle: 'Educational Psychology · EDPY 300-28651 · Spring 2027',
    summary: 'Table of contents and direct navigation index for Start Here and Module 1.',
  },
  {
    index: 1,
    id: 'intro',
    section: 'start-here',
    badge: 'Start Here',
    shortTitle: 'Course at a Glance',
    fullTitle: 'Educational Psychology',
    subtitle: 'Understanding How Students Learn to Become More Effective Teachers',
    summary: 'Course details, description, welcome video with bilingual script, and why this course matters.',
    metaLabel: 'Video + Script',
  },
  {
    index: 2,
    id: 'scholars',
    section: 'start-here',
    badge: 'Start Here',
    shortTitle: 'Featured Scholars',
    fullTitle: 'The Scholars of Educational Psychology',
    subtitle: 'Understanding the Ideas That Shaped the Field',
    summary: 'Field overview and featured profiles of Dr. Robert E. Slavin and Dr. Bruce D. Perry.',
    metaLabel: '2 Profiles',
  },
  {
    index: 3,
    id: 'm1p1',
    section: 'module-1',
    badge: 'Module 1 · Page 1',
    shortTitle: 'Module Overview',
    fullTitle: 'Educational Psychology: A Foundation for Teaching',
    subtitle: 'Module 1 Overview',
    summary: 'Module introduction, assigned Chapter 1 reading (Slavin, 2021), and interactive Key Concepts Explorer.',
    metaLabel: 'Interactive',
  },
  {
    index: 4,
    id: 'm1p2',
    section: 'module-1',
    badge: 'Module 1 · Page 2',
    shortTitle: 'Mapping the Module',
    fullTitle: 'Mapping the Module',
    subtitle: 'A visual guide to Educational Psychology: A Foundation for Teaching',
    summary: 'Zoomable Foundation of Effective Teaching infographic, audio guide, full transcript, and listening prompts.',
    metaLabel: 'Infographic + Audio',
  },
  {
    index: 5,
    id: 'm1p3',
    section: 'module-1',
    badge: 'Module 1 · Page 3',
    shortTitle: 'Learning Objectives',
    fullTitle: 'Module Learning Objectives',
    subtitle: 'What you will be able to do by the end of this module',
    summary: 'Five measurable Module Learning Objectives (MLO 1.1–1.5) aligned to CAEP, InTASC, and OSSE standards.',
    metaLabel: 'MLO 1.1–1.5',
  },
  {
    index: 6,
    id: 'm1p4',
    section: 'module-1',
    badge: 'Module 1 · Page 4',
    shortTitle: 'Materials & Activities',
    fullTitle: 'Module Overview: Learning Materials, Activities, and Assessments',
    subtitle: 'Readings, media, 5 learning activities, and 3 assessments (202 pts total)',
    summary: 'Complete roadmap of readings, videos, Activities 1–5, and graded module submissions.',
    metaLabel: '202 pts',
  },
  {
    index: 7,
    id: 'm1p5',
    section: 'module-1',
    badge: 'Module 1 · Page 5',
    shortTitle: 'Estimated Time',
    fullTitle: 'Estimated Time',
    subtitle: 'Plan your week so you can finish on time',
    summary: '6-hour workload breakdown, time-by-page schedule (Pages 1–14), and 5-session study plan.',
    metaLabel: '~6 hr',
  },
] as const;

export interface NotebookLabels {
  contents: string;
  jumpToPage: string;
  clickConceptHint: string;
  markReviewed: string;
  reviewed: string;
  previousPage: string;
  nextPage: string;
  pageOf: string;
  zoomInfographic: string;
  closeZoom: string;
  openBook: string;
  closeBook: string;
  focusMode: string;
  turnPageHint: string;
}

export const MODULE_1_CONCEPT_GROUPS = [
  {
    pillar: 'The Science Behind Teaching',
    accentClass: 'border-t-accent-dark',
    concepts: [
      {
        id: 'educational-psychology',
        name: 'Educational Psychology',
        definition:
          'The systematic study of how learners think, develop, and acquire knowledge, skills, and dispositions across diverse educational settings.',
        application:
          'Use developmental and cognitive principles to scaffold lessons rather than assuming every student learns through the same pathway.',
      },
      {
        id: 'educational-research',
        name: 'Educational Research',
        definition:
          'Empirical inquiry—experimental, correlational, and descriptive—that helps educators evaluate instructional strategies and distinguish evidence from assumptions.',
        application:
          'Weigh peer-reviewed findings alongside your own classroom data and students’ lived contexts before adopting a new instructional routine.',
      },
    ],
  },
  {
    pillar: 'Knowing Your Learners',
    accentClass: 'border-t-accent',
    concepts: [
      {
        id: 'student-development',
        name: 'Student Development',
        definition:
          'The cognitive, social, emotional, and linguistic growth trajectories that shape how students engage with academic tasks and classroom communities.',
        application:
          'Observe where students are developmentally and design tasks that stretch their thinking with appropriate social and instructional supports.',
      },
      {
        id: 'culturally-responsive-teaching',
        name: 'Culturally Responsive Teaching',
        definition:
          'Pedagogy that honors students’ cultural identities, linguistic repertoires, and lived experiences as intellectual assets for rigorous learning.',
        application:
          'Connect curriculum examples, texts, and classroom participation norms directly to the cultural and linguistic strengths of your learners.',
      },
    ],
  },
  {
    pillar: 'Becoming an Intentional Teacher',
    accentClass: 'border-t-gold',
    concepts: [
      {
        id: 'intentional-teaching',
        name: 'Intentional Teaching',
        definition:
          'Purposeful, goal-directed instruction in which teachers continuously evaluate the outcomes of their decisions and adapt to meet every learner’s needs.',
        application:
          'Before each lesson, articulate why a strategy fits your specific learners—and gather tangible classroom evidence of whether it worked.',
      },
      {
        id: 'reflective-practice',
        name: 'Reflective Practice',
        definition:
          'The ongoing habit of questioning established routines, examining personal biases, and revising one’s teaching in light of new evidence and student feedback.',
        application:
          'Keep brief post-lesson notes on what surprised you, whose voices were centered, and one concrete adjustment for your next class.',
      },
    ],
  },
] as const;
