import type { NotebookPageMeta } from './notebookPages';

export const URBAN_SCHOOLS_PAGES: readonly NotebookPageMeta[] = [
  {
    index: 0,
    id: 'contents',
    section: 'index',
    badge: 'Contents',
    shortTitle: 'Contents',
    fullTitle: 'Interactive Course Book — Contents',
    subtitle: 'Child & Youth in Urban Schools · Past Course',
    summary: 'Table of contents and direct navigation index for Child & Youth in Urban Schools.',
  },
  {
    index: 1,
    id: 'intro',
    section: 'start-here',
    badge: 'Start Here · Page 1',
    shortTitle: 'Course at a Glance',
    fullTitle: 'Child & Youth in Urban Schools',
    subtitle: 'Course Overview, Required Text & Learning Objectives',
    summary: 'Foundational course overview, required textbook, and the eight teacher-candidate learning objectives.',
    metaLabel: 'Overview',
  },
  {
    index: 2,
    id: 'standards',
    section: 'start-here',
    badge: 'Start Here · Page 2',
    shortTitle: 'Standards & Assessments',
    fullTitle: 'CAEP Standards & Course Assessments',
    subtitle: 'Accreditation Alignment, Grading Breakdown & Observation Project',
    summary: 'CAEP K–6 Standards (1, 3, and 4), weighted evaluation components, and clinical observation requirements.',
    metaLabel: 'CAEP · Grading',
  },
  {
    index: 3,
    id: 'reading',
    section: 'module-1',
    badge: 'Foundations · Page 1',
    shortTitle: 'Urban Education Overview',
    fullTitle: 'History & Contemporary Issues in Urban Education',
    subtitle: 'Synthesis of Massey, Warrington, & Holmes (2014)',
    summary: 'Historical trajectory from the 1820s to the 21st century, deficit framing, accountability pressures, and urban school reform.',
    metaLabel: 'Core Reading',
  },
  {
    index: 4,
    id: 'concepts',
    section: 'module-1',
    badge: 'Foundations · Page 2',
    shortTitle: 'Key Concepts Explorer',
    fullTitle: 'Key Concepts in Urban Education',
    subtitle: '12 foundational concepts across three interconnected pillars',
    summary: 'Interactive study cards covering urban framing, policy and accountability, and high-performing urban teaching practices.',
    metaLabel: '12 Concepts · Interactive',
  },
  {
    index: 5,
    id: 'schedule',
    section: 'module-1',
    badge: 'Foundations · Page 3',
    shortTitle: '17-Week Course Roadmap',
    fullTitle: 'Semester Arc & Course Schedule',
    subtitle: 'From Urban History to Leading Students to Love Learning',
    summary: 'Thematic four-phase roadmap of the 17-week semester, linking readings, video blogs, film analysis, and classroom observations.',
    metaLabel: '17 Weeks',
  },
] as const;

export const URBAN_SCHOOLS_OBJECTIVES: readonly string[] = [
  'Reflect on past experiences, or the lack of past experiences, in urban education that undergird personal biases both verbally and in writing.',
  'Create a classroom environment that emulates those in high-performing schools.',
  'Apply knowledge obtained through research to lesson plan and deliver instruction that reaches diverse students in urban schools.',
  'Produce academic writing that presents a stance on teaching practices grounded in the latest findings in teaching research.',
  'Critique and evaluate policies impacting children and youth in schools with support from research findings.',
  'Analyze contemporary issues related to urban education.',
  'Articulate the needs of teachers and students in urban schools.',
  'Scrutinize narratives circulating in American media and popular culture that inform national consciousness regarding urban education, urban youth, and urban educators.',
] as const;

export const URBAN_SCHOOLS_CAEP_STANDARDS = [
  {
    standard: 'Standard 1',
    title: "Understanding and Addressing Each Child's Developmental and Learning Needs",
    components: [
      {
        code: '1.b',
        text: "Use understanding of individual differences and diverse families, cultures, and communities to plan and implement inclusive learning experiences and environments that build on children's strengths and address individual needs.",
      },
      {
        code: '1.c',
        text: "Work respectfully and reciprocally with families to gain insight into each child in order to maximize development, learning, and motivation.",
      },
    ],
  },
  {
    standard: 'Standard 3',
    title: 'Assessing, Planning, and Designing Contexts for Learning',
    components: [
      {
        code: '3.a',
        text: "Administer formative and summative assessments regularly to determine students' competencies and learning needs.",
      },
      {
        code: '3.d',
        text: 'Differentiate instructional plans to meet the needs of diverse students in the classroom.',
      },
      {
        code: '3.f',
        text: 'Explicitly support motivation and engagement in learning through diverse evidence-based practices.',
      },
    ],
  },
  {
    standard: 'Standard 4',
    title: "Supporting Each Child's Learning Using Effective Instruction",
    components: [
      {
        code: '4.a',
        text: 'Use a variety of instructional practices that support the learning of every child.',
      },
      {
        code: '4.d',
        text: "Provide constructive feedback to guide children's learning, increase motivation, and improve student engagement.",
      },
    ],
  },
] as const;

export const URBAN_SCHOOLS_ASSESSMENTS = [
  {
    name: 'Reflective Video Blog',
    weight: 30,
    summary:
      'Recorded YouTube video reflections paired with short academic essays connecting observable facts to course theory, plus structured peer comments and academic replies.',
  },
  {
    name: 'Class Observations Paper & Presentation',
    weight: 30,
    summary:
      'Three clinical observations of an urban classroom teacher, a 500-word APA paper with in-text citations and evidence portfolio, and a visual slide presentation.',
  },
  {
    name: 'In-Class & Online Activities',
    weight: 20,
    summary:
      'Reading comprehension quizzes, collaborative in-class inquiries, film/media analyses, and short reflective paragraphs.',
  },
  {
    name: 'Midterm & Final Exam',
    weight: 20,
    summary:
      'Comprehensive assessments evaluating mastery of urban education history, policy critique, and high-performing instructional practices.',
  },
] as const;

export const URBAN_SCHOOLS_TIMELINE = [
  {
    era: '1820s–1890s',
    title: 'Industrialization & the Factory Model',
    detail:
      'Rapid urban immigration prompted cities to replace one-room schoolhouses with centralized, business-like bureaucracies, standardized curricula, and early high schools—simultaneously expanding access while reinforcing class and racial privilege (Tyack, 1974; Rury, 2005).',
  },
  {
    era: '1890s–1940s',
    title: 'Standardization, IQ Testing & Tracking',
    detail:
      'Critics like Joseph Mayer Rice questioned mechanical recitation. Early 20th-century IQ testing sorted millions of diverse and low-income urban students into non-college-preparatory tracks, even as attendance rose and specialized programs emerged (Cuban, 1993).',
  },
  {
    era: '1960s–1970s',
    title: 'Civil Rights, White Flight & Community Control',
    detail:
      'Education became central to the War on Poverty and community empowerment, yet suburbanization ("White flight") and deindustrialization shrank urban tax bases and deepened racial and economic segregation (Tolbert & Theobald, 2006).',
  },
  {
    era: '1980s–Present',
    title: 'Accountability, School Choice & Equity Reform',
    detail:
      'From A Nation at Risk and No Child Left Behind to Race to the Top and charter expansion, high-stakes testing and privatization reshaped urban districts—highlighting the need for asset-based, community-partnered reform (Anyon, 2005; Noguera, 2003).',
  },
] as const;

export const URBAN_SCHOOLS_CONCEPT_GROUPS = [
  {
    pillar: 'Defining & Framing Urban Education',
    accentClass: 'border-t-accent',
    concepts: [
      {
        id: 'urban-as-code',
        name: '"Urban" as a Loaded Term',
        definition:
          'Beyond geographic density, "urban" is frequently used in public discourse as a coded label for under-resourced schools serving African American and Latino students (Milner, 2012; Watson, 2011).',
        application:
          'Interrogate assumptions hidden behind the word "urban" and describe school communities accurately by their strengths, contexts, and structural resources.',
      },
      {
        id: 'deficit-perspectives',
        name: 'Deficit Perspectives',
        definition:
          'Normalized beliefs that locate educational disparities in students, families, or communities ("at-risk" labels) rather than in inequitable policies and funding (Delpit, 2012; Ladson-Billings, 2006).',
        application:
          'Reframe classroom challenges by examining instructional design, access to resources, and school expectations rather than blaming learners.',
      },
      {
        id: 'asset-based-framing',
        name: 'Asset-Based Framing',
        definition:
          'Viewing urban students, families, languages, and neighborhoods as intellectual and cultural assets rather than liabilities to be fixed (Milner, 2008; Jackson, 2011).',
        application:
          'Design lessons that draw directly on students’ lived experiences, community knowledge, and linguistic repertoires to inspire high intellectual performance.',
      },
      {
        id: 'white-flight-segregation',
        name: 'White Flight & Structural Inequity',
        definition:
          'Mid-20th-century suburban migration and deindustrialization concentrated poverty in urban districts while eroding local tax bases and school funding (Rury, 2005; Tolbert & Theobald, 2006).',
        application:
          'Connect contemporary school resource gaps to historical housing and economic policies when evaluating urban education policy.',
      },
    ],
  },
  {
    pillar: 'Policy, Accountability & Staffing',
    accentClass: 'border-t-gold',
    concepts: [
      {
        id: 'teacher-tracking',
        name: 'Teacher Tracking',
        definition:
          'A policy disparity in which urban teachers are required to follow rigid, scripted programs focused on compliance, while suburban peers enjoy autonomy and creative discretion (Achinstein et al., 2004).',
        application:
          'Advocate for rigorous, inquiry-rich instruction that develops critical and independent thinking alongside foundational skills.',
      },
      {
        id: 'scripted-curriculum',
        name: 'Scripted Curriculum & Narrowing',
        definition:
          'High-stakes accountability pressures often push under-resourced districts toward test-focused coverage and scripted reading programs that crowd out depth and critical inquiry (Diamond & Spillane, 2004).',
        application:
          'Pair clear learning objectives with authentic discussion, writing, and problem-solving so accountability never reduces learning to rote memorization.',
      },
      {
        id: 'value-added-models',
        name: 'Value-Added Evaluation Models',
        definition:
          'Accountability systems popularized under Race to the Top that estimate teacher effectiveness primarily through standardized student test scores, often generating fear rather than instructional growth (Papay, 2010).',
        application:
          'Use balanced formative and summative classroom assessments to guide constructive feedback and genuine student growth.',
      },
      {
        id: 'teacher-retention',
        name: 'Teacher Qualification & Retention',
        definition:
          'High-poverty urban schools experience disproportionate teacher turnover and emergency credentialing; targeted urban preparation and fieldwork significantly improve retention (Darling-Hammond & Sykes, 2003; Ingersoll & Merrill, 2010).',
        application:
          'Build sustainable professional habits, mentorship networks, and deep community roots to thrive long-term in urban schools.',
      },
    ],
  },
  {
    pillar: 'High-Performing Practice & Reform',
    accentClass: 'border-t-ink',
    concepts: [
      {
        id: 'clr-teaching',
        name: 'Culturally, Socially & Personally Responsive Teaching',
        definition:
          'Instructional practice that honors students’ cultural identities, social realities, and personal strengths while maintaining high academic standards (Johnson, Uline, & Pérez, 2019).',
        application:
          'Pair SMART academic objectives with explicit cultural and linguistic objectives in every lesson plan.',
      },
      {
        id: 'gatekeeper-vocabulary',
        name: 'Gatekeeper Vocabulary Fluency',
        definition:
          'Explicitly teaching the high-leverage academic language that unlocks complex texts, disciplinary reasoning, and equitable access to higher-level coursework.',
        application:
          'Pre-teach, model, and practice disciplinary vocabulary through structured academic talk and writing routines.',
      },
      {
        id: 'shared-community-leadership',
        name: 'Shared Community Leadership',
        definition:
          'Collaborative reform uniting administrators, teachers, families, and community organizations to pool social capital and sustain equitable change (Ishimaru, 2013; Warren, 2011).',
        application:
          'Engage families as reciprocal partners—listening to their insights about their children rather than limiting communication to one-way notices.',
      },
      {
        id: 'clinical-observation',
        name: 'Clinical Observation & Reflective Practice',
        definition:
          'Systematically observing urban classrooms, collecting evidence, and analyzing instructional decisions through research to refine one’s teaching philosophy.',
        application:
          'Connect every classroom observation to concrete theory—identifying both high-impact strengths and research-backed areas for growth.',
      },
    ],
  },
] as const;

export const URBAN_SCHOOLS_ROADMAP = [
  {
    phase: 'Phase I · Weeks 1–3',
    title: 'Foundations, Urban History & Knowing Students',
    topics: [
      'Syllabus Review, Video-Blog Setup & Academic Reflection Writing',
      'The Urban History of Education & An Overview on Urban Education (Massey et al., 2014)',
      'Knowing Students & Film Analysis: Stand & Deliver (connecting theory to practice)',
    ],
    milestones: 'Video Blog Entry 1 & Peer Comments',
  },
  {
    phase: 'Phase II · Weeks 4–7',
    title: 'Mastery, Objectives & Instructional Clarity',
    topics: [
      'Focusing on Understanding and Mastery: From Standards to Lesson Objectives',
      'Writing SMART Objectives alongside Cultural & Linguistic Objectives',
      'Promoting Clarity in Explanations, Modeling, and Student Expectations',
    ],
    milestones: 'Blog Entry 1 Due · Video Blog Entry 2 Published',
  },
  {
    phase: 'Phase III · Weeks 8–11',
    title: 'Responsive Teaching, Feedback & Adaptation',
    topics: [
      'Ensuring Culturally, Socially, and Personally Responsive Teaching',
      'Checking for Understanding, Providing Constructive Feedback, and Adapting Instruction',
      'Connecting Formative Assessment to Equitable Student Engagement',
    ],
    milestones: 'Midterm Exam · Blog Entry 2 Due · Video Blog Entry 3 Published',
  },
  {
    phase: 'Phase IV · Weeks 12–17',
    title: 'Gatekeeper Vocabulary, Practice & Love of Learning',
    topics: [
      'Building Fluency with Gatekeeper Vocabulary across Content Areas',
      'Promoting Successful, Scaffolded Practice',
      'Leading Students to Love Learning & Clinical Observation Findings',
    ],
    milestones: 'Blog Entry 3 Due · Observation Paper & Presentations · Final Exam',
  },
] as const;
