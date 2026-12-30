import type { NotebookPageMeta } from './notebookPages';

export const EDPY215_NOTEBOOK_PAGES: readonly NotebookPageMeta[] = [
  {
    index: 0,
    id: 'contents',
    section: 'index',
    badge: 'Contents',
    shortTitle: 'Contents',
    fullTitle: 'Interactive Course Book — Contents',
    subtitle: 'Technology for Teachers · EDPY 215-02 · Spring 2027',
    summary: 'Table of contents and direct navigation index for Start Here and Module 1.',
  },
  {
    index: 1,
    id: 'intro',
    section: 'start-here',
    badge: 'Start Here',
    shortTitle: 'Welcome & Course Overview',
    fullTitle: 'Technology for Teachers',
    subtitle: 'Welcome and Course Overview',
    summary: 'Course details, description, welcome video with script, 7-step instructional design process, and what you will create.',
    metaLabel: 'Video + Script',
  },
  {
    index: 2,
    id: 'outcomes',
    section: 'start-here',
    badge: 'Start Here',
    shortTitle: 'Course Learning Outcomes',
    fullTitle: 'Course Learning Outcomes',
    subtitle: 'What you will be able to do by the end of EDPY 215',
    summary: 'Eight Course Learning Outcomes (CLO 1–8), standards alignment, 8-module coverage matrix, and outcome progression.',
    metaLabel: '8 CLOs',
  },
  {
    index: 3,
    id: 'materials',
    section: 'start-here',
    badge: 'Start Here',
    shortTitle: 'Required Materials',
    fullTitle: 'Required Materials',
    subtitle: 'Textbook, equipment, and free accounts for Technology for Teachers',
    summary: 'Kilbane & Milman (2024) textbook, required computer, microphone, recording light, classroom access, and GitHub/Claude setup.',
    metaLabel: 'Textbook + Gear',
  },
  {
    index: 4,
    id: 'm1p1',
    section: 'module-1',
    badge: 'Module 1 · Page 1',
    shortTitle: 'Module Overview',
    fullTitle: 'Course Orientation and Foundations of Multimedia Production',
    subtitle: 'Module 1 Overview',
    summary: 'Module introduction, Read with a Purpose prompts, and interactive Key Concepts Explorer across 3 pillars.',
    metaLabel: 'Interactive',
  },
  {
    index: 5,
    id: 'm1p2',
    section: 'module-1',
    badge: 'Module 1 · Page 2',
    shortTitle: 'Mapping the Module',
    fullTitle: 'Mapping the Module',
    subtitle: 'A visual guide to Course Orientation and Foundations of Multimedia Production',
    summary: 'Zoomable Orientation & Foundations infographic, Kaltura audio guide, full text transcript, and listening prompts.',
    metaLabel: 'Infographic + Audio',
  },
  {
    index: 6,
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
    index: 7,
    id: 'm1p4',
    section: 'module-1',
    badge: 'Module 1 · Page 4',
    shortTitle: 'Materials & Activities',
    fullTitle: 'Module Overview: Learning Materials, Activities, and Assessments',
    subtitle: 'Readings, videos, 5 learning activities, and Weekly Learning Journal',
    summary: 'Complete roadmap of readings, videos, Activities 1–5, and your Week 1 reflection journal entry.',
    metaLabel: '5 Activities',
  },
  {
    index: 8,
    id: 'm1p5',
    section: 'module-1',
    badge: 'Module 1 · Page 5',
    shortTitle: 'Estimated Time',
    fullTitle: 'Estimated Time',
    subtitle: 'Plan your week so you can finish on time',
    summary: '5 hr 30 min workload breakdown, time-by-page schedule (Pages 1–10 and journal), and 5-session study plan.',
    metaLabel: '~5 hr 30 min',
  },
  {
    index: 9,
    id: 'm1p6',
    section: 'module-1',
    badge: 'Module 1 · Page 6',
    shortTitle: 'Activity 1: Warm-Up',
    fullTitle: 'Activity 1: Warm-Up',
    subtitle: 'Building our learning community from day one',
    summary: 'Interactive warm-up activity: Meeting My Professor, Introducing Myself, and Meeting Other Members.',
    metaLabel: '15 min · Interactive',
  },
  {
    index: 10,
    id: 'm1p7',
    section: 'module-1',
    badge: 'Module 1 · Page 7',
    shortTitle: 'Activity 2: Meet Your Professor',
    fullTitle: 'Activity 2: Meet Your Professor',
    subtitle: 'Watch the introduction video and complete the learning check',
    summary: 'Instructor introduction video paired with an interactive 10-question learning check.',
    metaLabel: '25 min · Video + Quiz',
  },
] as const;

export const EDPY215_M1_CONCEPT_GROUPS = [
  {
    pillar: 'Building a Learning Community',
    accentColor: '#13406E',
    concepts: [
      {
        id: 'professional-learning-community',
        name: 'Professional Learning Community',
        definition:
          'A collaborative group of educators who share ideas, examine practice together, and support one another’s growth throughout the semester.',
        application:
          'Treat classmates as colleagues whose perspectives and feedback strengthen your own instructional decisions.',
      },
      {
        id: 'communication-guidelines',
        name: 'Communication Guidelines',
        definition:
          'Shared norms for respectful, clear, and purposeful professional exchanges across in-person workshops and online video discussions.',
        application:
          'Refer to the course communication guidelines before recording video responses so every colleague feels respected and heard.',
      },
      {
        id: 'professional-identity',
        name: 'Professional Identity',
        definition:
          'Your evolving sense of purpose, values, strengths, and voice as an educator and designer of learning experiences.',
        application:
          'Share your academic preparation, teaching experiences, and learning goals thoughtfully when introducing yourself to colleagues and families.',
      },
      {
        id: 'constructive-feedback',
        name: 'Constructive Feedback',
        definition:
          'Specific, actionable, and supportive commentary that identifies concrete strengths and offers practical suggestions for improvement.',
        application:
          'Move beyond general praise by naming one specific strength in a colleague’s video and one concrete idea to elevate it further.',
      },
    ],
  },
  {
    pillar: 'Course Foundations',
    accentColor: '#2A6DAE',
    concepts: [
      {
        id: 'course-learning-outcomes',
        name: 'Course Learning Outcomes',
        definition:
          'The eight core competencies describing what you will design, evaluate, publish, and reflect on by the end of EDPY 215.',
        application:
          'Use the CLOs as a compass so every weekly activity connects to your standards-aligned instructional unit and portfolio.',
      },
      {
        id: 'assessment-and-grading',
        name: 'Assessment and Grading',
        definition:
          'The transparent structure of Module Activities, Video Discussions, and the Weekly Learning Journal used to evaluate your progress.',
        application:
          'Review syllabus policies early so you can budget time for high-effort multimedia tasks and consistent weekly reflections.',
      },
      {
        id: 'instructional-technology',
        name: 'Instructional Technology',
        definition:
          'Digital tools, media, and platforms selected purposefully to deepen understanding, broaden access, and engage diverse learners.',
        application:
          'Choose tools based on learning goals and student needs rather than novelty, ensuring every learner can participate fully.',
      },
      {
        id: 'ai-in-teaching',
        name: 'Artificial Intelligence in Teaching',
        definition:
          'Using generative AI as a critical thinking and creation partner while maintaining human professional judgment, accuracy, and ethics.',
        application:
          'Evaluate every AI-assisted draft for factual accuracy, bias, instructional alignment, and cultural and linguistic responsiveness.',
      },
    ],
  },
  {
    pillar: 'Foundations of Multimedia Production',
    accentColor: '#5FD3F3',
    concepts: [
      {
        id: 'planning-and-scripting',
        name: 'Planning and Scripting',
        definition:
          'Structuring your key points into a concise outline or script before pressing record so your message stays focused and clear.',
        application:
          'Draft a brief 2–3 minute script covering your background, technology experience, and course goal before recording Activity 4.',
      },
      {
        id: 'framing-and-lighting',
        name: 'Framing and Lighting',
        definition:
          'Positioning your camera at eye level with balanced front-facing light so viewers can clearly see your expressions and feel connected.',
        application:
          'Place your ring light or window in front of you—not behind you—and keep your head and shoulders centered in the frame.',
      },
      {
        id: 'audio-clarity',
        name: 'Audio Clarity',
        definition:
          'Recording crisp, steady speech free of distracting background noise so every listener can follow effortlessly.',
        application:
          'Use a USB microphone or headset in a quiet space and test a 10-second clip before recording your full presentation.',
      },
      {
        id: 'captions-and-accessibility',
        name: 'Captions and Accessibility',
        definition:
          'Accurate, synchronized text captions that make video content usable for deaf or hard-of-hearing viewers, multilingual families, and anyone watching without sound.',
        application:
          'Always review and correct auto-generated captions for punctuation, names, and technical terms before sharing a video.',
      },
      {
        id: 'publishing-on-youtube',
        name: 'Publishing on YouTube',
        definition:
          'Uploading instructional videos with appropriate privacy settings (such as Unlisted) so only people with the link can view them.',
        application:
          'Set your introduction video to Unlisted on YouTube to balance reliable cross-device playback with classroom privacy.',
      },
      {
        id: 'embedding-in-blackboard',
        name: 'Embedding in Blackboard',
        definition:
          'Placing your video directly inside a course page or discussion post so colleagues can watch it immediately without leaving the platform.',
        application:
          'Verify your embedded player loads cleanly inside Blackboard so classmates can watch and respond seamlessly.',
      },
    ],
  },
] as const;
