import type { NotebookPageMeta } from './notebookPages';

export const BEGINNING_FRENCH_PAGES: readonly NotebookPageMeta[] = [
  {
    index: 0,
    id: 'contents',
    section: 'index',
    badge: 'Contents',
    shortTitle: 'Contents',
    fullTitle: 'Interactive Course Book — Contents',
    subtitle: 'Beginning French 1 · Past Course',
    summary: 'Table of contents and direct navigation index for Beginning French 1.',
  },
  {
    index: 1,
    id: 'intro',
    section: 'start-here',
    badge: 'Start Here · Page 1',
    shortTitle: 'Course Overview & Success Guide',
    fullTitle: 'Beginning French 1 — Course Orientation',
    subtitle: 'Expectations, Core Policies & Strategies for Language Success',
    summary: 'Course workflow on Blackboard Ultra, attendance and academic integrity expectations, and seven habits for mastering French.',
    metaLabel: 'Orientation',
  },
  {
    index: 2,
    id: 'calendar',
    section: 'module-1',
    badge: 'Pour Commencer · Page 1',
    shortTitle: 'Days, Months & Seasons',
    fullTitle: 'Les Jours, Les Mois et Les Saisons',
    subtitle: 'Core Calendar Vocabulary & Everyday Q&A Patterns',
    summary: 'Days of the week, twelve months, four seasons with en/au prepositions, and authentic conversational questions and answers.',
    metaLabel: 'Vocabulary',
  },
  {
    index: 3,
    id: 'dialogue',
    section: 'module-1',
    badge: 'Pour Commencer · Page 2',
    shortTitle: 'Dialogue & Useful Expressions',
    fullTitle: 'Dialogue et Expressions Utiles',
    subtitle: 'Formal vs. Informal Greetings, Introductions & Everyday Phrases',
    summary: 'Side-by-side tu vs. vous greetings, introductions, farewells, phone numbers, birthdays, dates, and French courtesy titles.',
    metaLabel: 'Conversation',
  },
  {
    index: 4,
    id: 'practice',
    section: 'module-1',
    badge: 'Pour Commencer · Page 3',
    shortTitle: 'Interactive Phrase Studio',
    fullTitle: 'Interactive French Expression Explorer',
    subtitle: '12 essential expressions across three communicative pillars',
    summary: 'Click any French phrase to study its English meaning, formal vs. informal register, and natural reply—with review tracking.',
    metaLabel: '12 Phrases · Interactive',
  },
  {
    index: 5,
    id: 'resources',
    section: 'module-1',
    badge: 'Pour Commencer · Page 4',
    shortTitle: 'Cultural Spotlight & Resources',
    fullTitle: 'Cultural Spotlight & Extra Practice',
    subtitle: 'Francophone Culture, Curated Study Links & Week 1 Checklist',
    summary: 'Cultural spotlight on French lawmaker Danièle Obono, curated video and reading resources, and the orientation checklist.',
    metaLabel: 'Culture & Links',
  },
] as const;

export const FRENCH_DAYS = [
  { fr: 'lundi', en: 'Monday' },
  { fr: 'mardi', en: 'Tuesday' },
  { fr: 'mercredi', en: 'Wednesday' },
  { fr: 'jeudi', en: 'Thursday' },
  { fr: 'vendredi', en: 'Friday' },
  { fr: 'samedi', en: 'Saturday' },
  { fr: 'dimanche', en: 'Sunday' },
] as const;

export const FRENCH_MONTHS = [
  { fr: 'janvier', en: 'January' },
  { fr: 'février', en: 'February' },
  { fr: 'mars', en: 'March' },
  { fr: 'avril', en: 'April' },
  { fr: 'mai', en: 'May' },
  { fr: 'juin', en: 'June' },
  { fr: 'juillet', en: 'July' },
  { fr: 'août', en: 'August' },
  { fr: 'septembre', en: 'September' },
  { fr: 'octobre', en: 'October' },
  { fr: 'novembre', en: 'November' },
  { fr: 'décembre', en: 'December' },
] as const;

export const FRENCH_SEASONS = [
  { fr: "l'automne (m.)", prep: 'en automne', en: 'fall / in the fall' },
  { fr: "l'été (m.)", prep: 'en été', en: 'summer / in (the) summer' },
  { fr: "l'hiver (m.)", prep: 'en hiver', en: 'winter / in (the) winter' },
  { fr: 'le printemps (m.)', prep: 'au printemps', en: 'spring / in (the) spring' },
] as const;

export const FRENCH_SUCCESS_TIPS: readonly string[] = [
  'Come to class consistently and engage with live pronunciation practice.',
  'Participate actively in paired dialogues and oral drills.',
  'Ask questions whenever a structure or sound feels unfamiliar.',
  "Ask for clarification right away if you don't understand something.",
  'Use office hours and campus resources (Academic Coach, Writing Center) early.',
  "Don't be afraid to make mistakes—trial and error is how fluency grows.",
  'Review graded homework and quizzes carefully to learn from every correction.',
] as const;

export const FRENCH_CONCEPT_GROUPS = [
  {
    pillar: 'Greetings & Introductions',
    accentClass: 'border-t-accent',
    concepts: [
      {
        id: 'bonjour-salut',
        name: 'Bonjour! / Salut!',
        definition:
          '"Bonjour" is the universal polite greeting ("Hello / Good morning") suitable in any setting; "Bonsoir" is used in the evening; "Salut" is informal ("Hi / Bye") for friends and peers.',
        application:
          'Reply naturally with "Bonjour!" to professors or strangers, and "Salut!" with classmates.',
      },
      {
        id: 'comment-allez-vous',
        name: 'Comment allez-vous? / Comment ça va?',
        definition:
          '"Comment allez-vous?" is the formal way to ask "How are you?", while "Comment vas-tu?" and "Comment ça va?" are informal everyday variants.',
        application:
          'Respond with "Je vais (très) bien, merci" (formal) or "Ça va bien / Super bien / Pas mal / Ça va mal" (informal).',
      },
      {
        id: 'je-mappelle',
        name: "Tu t'appelles comment? / Comment vous appelez-vous?",
        definition:
          'Used to ask someone’s name in informal (tu) or formal (vous) register. Followed naturally by "Ça s’écrit comment?" ("How is it spelled?").',
        application:
          'Answer with "Je m’appelle [Name]" and spell it aloud: "Ça s’écrit D-A-N-I-E-L."',
      },
      {
        id: 'enchante-farewells',
        name: 'Enchanté(e) & Farewells',
        definition:
          '"Enchanté(e)" means "Nice to meet you." Common farewells include "Au revoir!" (Goodbye), "À bientôt!" (See you soon), "À demain!" (See you tomorrow), "À ce soir!" (See you tonight), and "À plus tard!" (See you later).',
        application:
          'Add an extra "-e" in writing when a woman introduces herself ("Enchantée").',
      },
    ],
  },
  {
    pillar: 'Calendar, Dates & Seasons',
    accentClass: 'border-t-gold',
    concepts: [
      {
        id: 'quel-jour',
        name: "Quel jour sommes-nous aujourd'hui?",
        definition:
          'Formal/standard way to ask "What day is it today?" Informal spoken alternative: "On est quel jour aujourd’hui?" Note that French days of the week are not capitalized.',
        application:
          'Answer with "Aujourd’hui, nous sommes mardi" or "On est mardi / C’est mardi."',
      },
      {
        id: 'jour-prefere',
        name: 'Quel est ton / votre jour préféré?',
        definition:
          'Asks "What is your favorite day?" Notice the possessive shift: "ton" (informal) vs. "votre" (formal). You can also use "favori / favorite".',
        application:
          'Answer with "Samedi est mon jour préféré" or "Mon jour favori de la semaine, c’est samedi."',
      },
      {
        id: 'mois-naissance',
        name: 'Tu es né(e) / Vous êtes né(e) en quel mois?',
        definition:
          'Asks "In what month were you born?" Months in French are lowercase and take the preposition "en" ("en avril").',
        application:
          'Answer with "Je suis né(e) en avril" or share a favorite month: "Je préfère le mois d’avril."',
      },
      {
        id: 'saisons-prepositions',
        name: 'en été / en hiver / en automne vs. au printemps',
        definition:
          'Three French seasons begin with a vowel or silent h and use "en" (en été, en hiver, en automne), whereas "le printemps" (spring) begins with a consonant and takes "au" (au printemps).',
        application:
          'Use "Je suis né(e) en été" or "Ma saison favorite, c’est le printemps / J’aime l’été."',
      },
    ],
  },
  {
    pillar: 'Everyday Questions & Politeness',
    accentClass: 'border-t-ink',
    concepts: [
      {
        id: 'anniversaire-date',
        name: "C'est quand, ton anniversaire? / Quelle est la date?",
        definition:
          'Asks for someone’s birthday or today’s date. French dates place the number before the month using "le" (e.g., "le 3 avril").',
        application:
          'Answer with "Mon anniversaire, c’est le 3 avril" or "C’est en hiver."',
      },
      {
        id: 'numero-telephone',
        name: 'Quel est ton / votre numéro de téléphone?',
        definition:
          'Asks for a phone number in informal (ton) or formal (votre) conversation.',
        application:
          'Answer with "Mon numéro de téléphone, c’est le…" followed by the digits.',
      },
      {
        id: 'quest-ce-que-cest',
        name: "Qu'est-ce que c'est? / Qui est-ce? / Qu'est-ce qu'il y a?",
        definition:
          'Essential identification questions: "Qu’est-ce que c’est?" ("What is it?"), "Qui est-ce?" ("Who is it?"), and "Qu’est-ce qu’il y a…?" ("What is there…?").',
        application:
          'Reply using "C’est…" (singular), "Ce sont…" (plural), or "Il y a…" ("There is / There are…").',
      },
      {
        id: 'courtesy-titles',
        name: 'M., Mme, Mlle & Et toi? / Et vous?',
        definition:
          'Standard courtesy titles—monsieur (M.), madame (Mme), mademoiselle (Mlle), messieurs (m. pl.), mesdames (f. pl.)—paired with "Et toi?" / "Et vous(-même)?" ("And you?") to keep a conversation flowing.',
        application:
          'After answering "Ça va bien, merci," bounce the question back politely with "Et vous?" or "Et toi?"',
      },
    ],
  },
] as const;

export const FRENCH_EXTRA_RESOURCES = [
  {
    category: 'Days of the Week',
    links: [
      { label: 'Les jours de la semaine — Video Practice 1', url: 'https://www.youtube.com/watch?v=rim94Xp2XQ4' },
      { label: 'Les jours de la semaine — Video Practice 2', url: 'https://www.youtube.com/watch?v=Lpwf5N0rfVE' },
      { label: 'Français avec Pierre — Days of the Week Guide', url: 'https://www.francaisavecpierre.com/les-jours-de-la-semaine-en-francais/' },
    ],
  },
  {
    category: 'Months & Seasons',
    links: [
      { label: 'Les mois de l’année — Pronunciation Video', url: 'https://www.youtube.com/watch?v=Hdj_Iw5ZwmU' },
      { label: 'Les saisons en français — Video Practice 1', url: 'https://www.youtube.com/watch?v=y8oKddDGjog' },
      { label: 'Les saisons en français — Video Practice 2', url: 'https://www.youtube.com/watch?v=Kq4Luegns8c' },
    ],
  },
  {
    category: 'Greetings & Expressions',
    links: [
      { label: 'FluentU — Guide to French Greetings', url: 'https://www.fluentu.com/blog/french/learn-french-greetings/' },
      { label: 'French Greetings & Introductions — Video 1', url: 'https://www.youtube.com/watch?v=lhUUXZxglG4' },
      { label: 'French Greetings & Introductions — Video 2', url: 'https://www.youtube.com/watch?v=0YdspkvIJPE' },
    ],
  },
] as const;
