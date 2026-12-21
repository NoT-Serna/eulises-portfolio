import type { NotebookPageMeta } from './notebookPages';

export const CLASSROOM_MANAGEMENT_PAGES: readonly NotebookPageMeta[] = [
  {
    index: 0,
    id: 'contents',
    section: 'index',
    badge: 'Contents',
    shortTitle: 'Contents',
    fullTitle: 'Interactive Course Book — Contents',
    subtitle: 'Introduction to Classroom Management · Module 1 Sample',
    summary: 'Table of contents and direct navigation index for Module 1: Foundations of Classroom Management.',
  },
  {
    index: 1,
    id: 'm1p1',
    section: 'module-1',
    badge: 'Module 1 · Page 1',
    shortTitle: 'Module Overview',
    fullTitle: 'Foundations of Classroom Management',
    subtitle: 'Building Safe, Engaging, and Culturally Responsive Learning Environments',
    summary: 'Module introduction, the Classroom Management Cycle, guiding inquiry question, and foundational principles.',
    metaLabel: 'Overview',
  },
  {
    index: 2,
    id: 'm1p2',
    section: 'module-1',
    badge: 'Module 1 · Page 2',
    shortTitle: 'Key Concepts Explorer',
    fullTitle: 'Key Concepts in Classroom Management',
    subtitle: '14 foundational concepts across three interconnected pillars',
    summary: 'Interactive study cards for all 14 Module 1 concepts with definitions, classroom connections, and review tracking.',
    metaLabel: '14 Concepts · Interactive',
  },
] as const;

export const CLASSROOM_MANAGEMENT_CONCEPT_GROUPS = [
  {
    pillar: 'Foundations & Management Cycle',
    accentColor: '#163A63',
    concepts: [
      {
        id: 'classroom-management',
        name: 'Classroom Management',
        definition:
          'A continuous, intentional process of planning, teaching, observing, responding, and reflecting to create safe, respectful, and engaging learning environments.',
        application:
          'Shift from reactive discipline to designing routines, relationships, and structures that prevent disruptions before they occur.',
      },
      {
        id: 'classroom-management-cycle',
        name: 'Classroom Management Cycle',
        definition:
          'An iterative framework connecting proactive planning, immediate in-the-moment responses, and purposeful follow-up actions.',
        application:
          'Analyze classroom moments across all three phases so every response informs how you adjust future routines and supports.',
      },
      {
        id: 'proactive-planning',
        name: 'Proactive Planning',
        definition:
          'Anticipating learner needs, organizing physical and social environments, and explicitly teaching expectations before challenges arise.',
        application:
          'Model transitions, discussion norms, and independent work procedures early and revisit them consistently throughout the year.',
      },
      {
        id: 'immediate-responses',
        name: 'Immediate Responses',
        definition:
          'Calm, respectful, and proportionate actions taken in the moment to redirect behavior while preserving student dignity and instructional flow.',
        application:
          'Use proximity, quiet cues, or brief private check-ins to redirect students without escalating tension or derailing the lesson.',
      },
      {
        id: 'follow-up-actions',
        name: 'Follow-up Actions',
        definition:
          'Intentional steps taken after a classroom incident—such as restorative conversations, family communication, or instructional adjustments—to support lasting growth.',
        application:
          'Schedule a brief one-on-one conversation after class to understand root causes and co-create a constructive plan forward.',
      },
    ],
  },
  {
    pillar: 'Climate, Culture & Student Engagement',
    accentColor: '#2D6EA3',
    concepts: [
      {
        id: 'management-orientations',
        name: 'Management Orientations',
        definition:
          'Distinct theoretical perspectives—ranging from teacher-directed to collaborative and student-centered—that shape how educators approach authority and community.',
        application:
          'Evaluate where your instincts fall along the spectrum and align your orientation with your students’ developmental and cultural needs.',
      },
      {
        id: 'student-engagement',
        name: 'Student Engagement',
        definition:
          'Active cognitive, emotional, and behavioral participation in meaningful, appropriately challenging learning tasks.',
        application:
          'Examine off-task behavior through an instructional lens first: clarify directions, increase relevance, or add collaborative entry points.',
      },
      {
        id: 'positive-classroom-climate',
        name: 'Positive Classroom Climate',
        definition:
          'The shared emotional and social atmosphere in which every student feels physically safe, valued, respected, and supported to take intellectual risks.',
        application:
          'Greet students warmly, celebrate effort and progress, and establish community norms that protect mutual respect.',
      },
      {
        id: 'teacher-beliefs-and-expectations',
        name: 'Teacher Beliefs and Expectations',
        definition:
          'The assumptions and standards educators hold about students’ capabilities, which directly shape interactions, feedback, and academic outcomes.',
        application:
          'Hold consistently high expectations paired with high support, checking that implicit assumptions never lower standards for any learner.',
      },
      {
        id: 'culturally-linguistically-responsive-cm',
        name: 'Culturally and Linguistically Responsive Classroom Management',
        definition:
          'Management practices that honor students’ cultural norms, linguistic repertoires, families, and communities rather than enforcing a single dominant behavioral standard.',
        application:
          'Distinguish cultural communication styles from misbehavior and partner with families to create norms that affirm student identities.',
      },
    ],
  },
  {
    pillar: 'Professional Judgment & Reflection',
    accentColor: '#5E8FB7',
    concepts: [
      {
        id: 'professional-decision-making',
        name: 'Professional Decision-Making',
        definition:
          'Selecting and justifying classroom actions using educational psychology, classroom management theory, student knowledge, and classroom evidence.',
        application:
          'Ask yourself before and after key decisions: "What would I do, and why is that the most appropriate decision for my students?"',
      },
      {
        id: 'ethical-use-of-ai',
        name: 'Ethical Use of Artificial Intelligence',
        definition:
          'Using AI thoughtfully as a planning and reflection aid while safeguarding student privacy, checking for bias, and keeping human judgment central.',
        application:
          'Never enter identifiable student data into AI tools, and critically review any AI-suggested management strategy for cultural responsiveness.',
      },
      {
        id: 'reflective-practice',
        name: 'Reflective Practice',
        definition:
          'The ongoing examination of classroom outcomes, teacher actions, and student responses to continuously refine your classroom management philosophy.',
        application:
          'After challenging days, note what worked, what triggered friction, and one concrete adjustment you will test next time.',
      },
      {
        id: 'teacher-self-awareness',
        name: 'Teacher Self-Awareness',
        definition:
          'Recognizing how your own cultural identity, lived experiences, emotional triggers, and communication habits influence classroom dynamics.',
        application:
          'Pause to notice your own stress responses and cultural lens so you respond with calm intentionality rather than habit.',
      },
    ],
  },
] as const;
