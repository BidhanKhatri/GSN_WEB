import { siteMedia } from '../config/siteMedia.js';

const images = siteMedia.hero.featuredProgramImages;

/**
 * Authoritative catalog of Featured Programs shown inside the Hero Torii Gate Slider
 * and rendered on dedicated `/programs/:slug` detail pages.
 * Follows AGENT.md factual editorial guidelines for Global Study Network Pvt. Ltd.
 */
export const FEATURED_PROGRAMS = [
  {
    slug: 'study-in-japan',
    order: 1,
    eyebrow: 'Student Visa Pathway',
    japaneseTag: '留学ビザ',
    title: 'Study in Japan',
    shortLabel: 'Study in Japan',
    fullTitle: 'Study in Japan (Student Visa) — July & October 2027 Intakes',
    subtitle: 'July & Oct 2027 • Language, Senmon & Univ',
    badge: 'Student Visa',
    ctaText: 'Explore Student Visa',
    to: '/programs/study-in-japan',
    image: {
      src: images.studyInJapan,
      alt: 'Nepali student preparing to study in Japan for July and October 2027 intakes',
    },
    summary:
      'Complete academic counseling, partner Japanese language school matching across Tokyo, Osaka, and Kyoto, Certificate of Eligibility (COE) documentation review, and pre-departure orientation from our Putalisadak office.',
    bestFor:
      '+2, Diploma, and Bachelor graduates aiming for Japanese Language Schools, Vocational Colleges (Senmon Gakko), or Universities (Daigaku) for the July 2027 and October 2027 intakes.',
    highlights: [
      { label: 'Target Intakes', value: 'July & October 2027' },
      { label: 'Study Tracks', value: 'Language School, Senmon Gakko, University' },
      { label: 'Key Destinations', value: 'Tokyo, Osaka, Kyoto & Major Student Hubs' },
      { label: 'Language Baseline', value: '150+ hrs (JLPT N5 / NAT-TEST 5Q)' },
    ],
    whatYouGet: [
      'Academic profile review and honest intake eligibility check with parents/sponsors',
      'School shortlisting matched to city preference, tuition budget, and progression goal',
      'Structured 150+ hour Japanese language preparation & mock school admission interviews',
      'Step-by-step Certificate of Eligibility (COE) and financial sponsor documentation guidance',
      'Transparent breakdown of direct school/immigration fees vs. consultancy service charges',
      'Embassy visa submission prep and practical pre-departure orientation for life in Japan',
    ],
    roadmap: [
      {
        step: '01',
        title: 'Profile Review & Intake Selection',
        detail:
          'Meet our Putalisadak counselors to review academic transcripts, gap history, and choose between July 2027 and October 2027 intakes.',
      },
      {
        step: '02',
        title: 'Japanese Language & Exam Readiness',
        detail:
          'Complete 150+ hours of JLPT N5 / NAT-TEST 5Q training alongside interview speaking practice.',
      },
      {
        step: '03',
        title: 'Partner School Interview & Offer',
        detail:
          'Shortlist accredited Japanese institutions in Tokyo, Osaka, or Kyoto and attend your admission interview.',
      },
      {
        step: '04',
        title: 'COE & Sponsor Documentation',
        detail:
          'Verify relationship, income, tax clearance, and bank balance records carefully ahead of immigration filing deadlines.',
      },
      {
        step: '05',
        title: 'Visa Issuance & Pre-Departure Briefing',
        detail:
          'Finalize tuition transfer directly to the school, lodge your embassy visa application, and prepare for housing and part-time work rules.',
      },
    ],
    requirements: [
      'Minimum +2 / Higher Secondary (or equivalent) with valid transcripts and character certificates',
      '150+ hours of Japanese language study certificate or JLPT N5 / NAT-TEST 5Q score',
      'Valid passport and verifiable family financial sponsor documents',
      'Clear study plan linking Japanese language study to Senmon Gakko, University, or career goals',
    ],
    faqs: [
      {
        q: 'When should I start preparing for the July or October 2027 intake?',
        a: 'Starting 6 to 9 months ahead gives you enough time to complete JLPT N5 classes, pass your school interview, and organize sponsor documents calmly without last-minute rush.',
      },
      {
        q: 'Can parents or sponsors join the counseling session?',
        a: 'Yes. We strongly encourage parents and financial sponsors to attend counseling at Putalisadak-28, Adwait Marg so timelines, direct school fees, and documentation expectations are completely transparent.',
      },
    ],
  },
  {
    slug: 'ssw-pathway',
    order: 2,
    eyebrow: 'Specified Skilled Worker',
    japaneseTag: '特定技能 (SSW)',
    title: 'SSW Work Pathway',
    shortLabel: 'SSW Pathway',
    fullTitle: 'SSW (Specified Skilled Worker) Pathway to Japan',
    subtitle: 'JFT-Basic / JLPT N4 • Sector Skill Test Prep',
    badge: 'SSW Visa',
    ctaText: 'Explore SSW Pathway',
    to: '/programs/ssw-pathway',
    image: {
      src: images.sswPathway,
      alt: 'Nepali professional preparing for Japan Specified Skilled Worker SSW pathway',
    },
    summary:
      'Structured preparation and transparent pathway guidance for Japan’s Specified Skilled Worker (Tokutei Ginou / SSW) route—covering JFT-Basic or JLPT N4 language milestones, sector skill exam readiness, and verified interview preparation.',
    bestFor:
      'Job-ready Nepali applicants (18+) who want to qualify for Japan’s Specified Skilled Worker (SSW Type 1) sectors through legitimate language and skill testing.',
    highlights: [
      { label: 'Language Target', value: 'JFT-Basic A2 or JLPT N4' },
      { label: 'Skill Requirement', value: 'Sector-Specific Prometric Skill Test' },
      { label: 'Key Sectors', value: 'Nursing Care, Food Service, Hospitality, Agriculture' },
      { label: 'Guidance Scope', value: 'Language, Mock Interviews & Document Readiness' },
    ],
    whatYouGet: [
      'Clear explanation of SSW Type 1 eligibility, age/health criteria, and official testing sequence',
      'Japanese language roadmap progressing from beginner N5 foundation toward JFT-Basic / JLPT N4',
      'Study guidance and vocabulary drills tailored to sector skill exams (Nursing Care, Food Service, Accommodation)',
      'Japanese workplace etiquette (Horenso), resume (Rirekisho) formatting, and employer interview coaching',
      'Fact-first counseling on lawful documentation and avoiding unverified middlemen promises',
    ],
    roadmap: [
      {
        step: '01',
        title: 'Sector & Eligibility Assessment',
        detail:
          'Choose an SSW sector that matches your background, physical readiness, and long-term career plan in Japan.',
      },
      {
        step: '02',
        title: 'Japanese Language Progression (N5 → JFT-Basic / N4)',
        detail:
          'Build practical daily conversation, listening, and reading skills required to clear the JFT-Basic or JLPT N4 test.',
      },
      {
        step: '03',
        title: 'Sector Skill Test Preparation',
        detail:
          'Prepare sector-specific terminology, hygiene/safety concepts, and practice questions for the official skill assessment.',
      },
      {
        step: '04',
        title: 'Rirekisho & Employer Interview Readiness',
        detail:
          'Practice self-introductions (Jikoshoukai), workplace scenarios, and structured Japanese interview etiquette.',
      },
      {
        step: '05',
        title: 'Documentation & Pre-Departure Orientation',
        detail:
          'Organize verified certificates, contract checklists, and orientation on living and working responsibly in Japan.',
      },
    ],
    requirements: [
      'Applicant must be at least 18 years old with a valid passport and clean medical/police record',
      'Pass JFT-Basic (Japan Foundation Test for Basic Japanese) or JLPT N4 (or higher)',
      'Pass the official Specified Skilled Worker sector skill evaluation test for the chosen field',
      'Readiness to adapt to Japanese workplace standards and full-time shift schedules',
    ],
    faqs: [
      {
        q: 'Do I need a university degree for the SSW pathway?',
        a: 'No university degree is required for SSW Type 1, provided you pass both the required Japanese language test (JFT-Basic or JLPT N4) and the relevant sector skill test.',
      },
      {
        q: 'Can I start SSW language preparation from scratch at Global Study Network?',
        a: 'Yes. Complete beginners start with our structured N5 foundation classes and transition smoothly into JFT-Basic / N4 exam and interview preparation.',
      },
    ],
  },
  {
    slug: 'gijinkoku-pathway',
    order: 3,
    eyebrow: 'Engineer / Specialist Visa',
    japaneseTag: '技術・人文知識・国際業務',
    title: 'Gijinkoku Pathway',
    shortLabel: 'Gijinkoku Visa',
    fullTitle: 'Gijinkoku (Engineer / Specialist in Humanities / International Services) Pathway',
    subtitle: 'IT, Engineering & Business • Graduate Careers',
    badge: 'Work Visa',
    ctaText: 'Explore Gijinkoku',
    to: '/programs/gijinkoku-pathway',
    image: {
      src: images.gijinkokuPathway,
      alt: 'Nepali engineer and specialist professional pursuing Gijinkoku career pathway in Japan',
    },
    summary:
      'Career-focused counseling and business Japanese preparation for Bachelor/Diploma graduates targeting Japan’s Engineer / Specialist in Humanities / International Services (Gijinkoku) visa category.',
    bestFor:
      'University graduates in IT, Engineering, Management, Hospitality Management, or International Business planning long-term skilled careers in Japan.',
    highlights: [
      { label: 'Visa Category', value: 'Engineer / Specialist / Intl. Services' },
      { label: 'Academic Baseline', value: 'Bachelor’s Degree (or relevant technical experience)' },
      { label: 'Language Goal', value: 'Business Japanese (N4 → N3 / N2 Progression)' },
      { label: 'Career Focus', value: 'IT, Engineering, Hospitality & Corporate Roles' },
    ],
    whatYouGet: [
      'Degree-to-job-role alignment check so your academic major matches Japanese immigration criteria',
      'Structured Japanese communication training including polite Keigo and business interview etiquette',
      'Japanese-format Rirekisho (resume) and Shokumu Keirekisho (work history) preparation workshops',
      'Clear comparison between direct Gijinkoku readiness vs. upgrading language via Japanese Language School first',
      'Transparent documentation guidance covering degree verification, transcripts, and employment contracts',
    ],
    roadmap: [
      {
        step: '01',
        title: 'Academic & Career Alignment Review',
        detail:
          'Verify how your Bachelor’s degree or technical specialization aligns with eligible Gijinkoku job categories in Japan.',
      },
      {
        step: '02',
        title: 'Japanese & Business Communication Prep',
        detail:
          'Strengthen everyday and workplace Japanese—including Keigo, phone/email etiquette, and technical self-presentation.',
      },
      {
        step: '03',
        title: 'Japanese Resume & Portfolio Formatting',
        detail:
          'Prepare accurate Rirekisho and Shokumu Keirekisho documents highlighting projects, internships, and core skills.',
      },
      {
        step: '04',
        title: 'Mock Corporate Interviews',
        detail:
          'Practice structured Japanese HR and technical interviews with constructive feedback from our counselors.',
      },
      {
        step: '05',
        title: 'COE & Relocation Readiness',
        detail:
          'Review contract terms, COE supporting documents, and practical transition steps for settling in Japan.',
      },
    ],
    requirements: [
      'Recognized Bachelor’s degree (or equivalent qualifying work experience as defined by Japanese immigration)',
      'Direct relevance between academic major/skills and the prospective job duties in Japan',
      'Functional Japanese communication ability (higher JLPT levels significantly widen employer opportunities)',
      'Valid passport, verified transcripts, and complete employment/project documentation',
    ],
    faqs: [
      {
        q: 'What if my Japanese level is still beginner, even though I hold a Bachelor’s degree?',
        a: 'During counseling we compare starting with intensive Japanese training in Kathmandu versus entering a Japanese language school in Japan first to reach N3/N2 before transitioning to a Gijinkoku work visa.',
      },
      {
        q: 'Does Global Study Network guarantee job placement or visa approval?',
        a: 'No ethical consultancy can guarantee immigration decisions. We provide honest profile evaluation, thorough language and interview preparation, and accurate documentation guidance.',
      },
    ],
  },
  {
    slug: 'jlpt-n5-fast-track',
    order: 4,
    eyebrow: 'Japanese Language Training',
    japaneseTag: '日本語能力試験 N5',
    title: 'JLPT N5 Fast-Track',
    shortLabel: 'N5 Classes',
    fullTitle: 'JLPT N5 & NAT 5Q Fast-Track Language Classes',
    subtitle: '150+ hrs • Shifts: 7:00 AM – 5:00 PM',
    badge: 'Morning & Day',
    ctaText: 'Explore JLPT N5',
    to: '/programs/jlpt-n5-fast-track',
    image: {
      src: images.jlptN5FastTrack,
      alt: 'JLPT N5 and NAT 5Q Japanese language class at Global Study Network Putalisadak',
    },
    summary:
      'Structured 150+ hour Japanese language classes in Putalisadak covering Hiragana, Katakana, Minna no Nihongo Lessons 1–25, essential Kanji, listening drills, and weekly mock tests across flexible 7:00 AM – 5:00 PM shifts.',
    bestFor:
      'Beginners preparing for the JLPT N5 or NAT-TEST 5Q exam required before Japanese language school interviews and Certificate of Eligibility (COE) filing.',
    highlights: [
      { label: 'Course Duration', value: '150+ Hours (Minna no Nihongo L1–25)' },
      { label: 'Class Shifts', value: '7:00 AM – 5:00 PM (Morning & Day)' },
      { label: 'Exam Focus', value: 'JLPT N5 & NAT-TEST 5Q' },
      { label: 'Campus Location', value: 'Putalisadak-28, Adwait Marg, Kathmandu' },
    ],
    whatYouGet: [
      'Complete mastery of Hiragana, Katakana, 100+ essential Kanji, and 800+ core N5 vocabulary',
      'Full 150+ hour attendance certification aligned with Japanese language school & immigration expectations',
      'Flexible morning and day batch timings between 7:00 AM and 5:00 PM for college students and working learners',
      'Weekly JLPT N5 / NAT-TEST 5Q mock tests covering grammar, reading comprehension, and audio listening',
      'Dedicated speaking practice for school admission interviews and everyday Japanese politeness',
      'Small interactive Kathmandu batches with direct instructor feedback and free initial demo session',
    ],
    roadmap: [
      {
        step: '01',
        title: 'Scripts & Pronunciation (Weeks 1–2)',
        detail:
          'Read and write Hiragana and Katakana fluently with accurate Japanese pitch, rhythm, and classroom greetings.',
      },
      {
        step: '02',
        title: 'Core Grammar — Minna no Nihongo L1–13',
        detail:
          'Master sentence structure, particles, verb conjugations, dates, shopping, and everyday conversational patterns.',
      },
      {
        step: '03',
        title: 'Expanded Structures — Minna no Nihongo L14–25',
        detail:
          'Learn te-form, dictionary/plain forms, polite requests, and essential N5 Kanji used in real exams.',
      },
      {
        step: '04',
        title: 'Listening Drills & Weekly Mock Exams',
        detail:
          'Train under timed JLPT N5 and NAT-TEST 5Q conditions to build speed and listening confidence.',
      },
      {
        step: '05',
        title: 'School Interview & Completion Certificate',
        detail:
          'Complete mock admission interviews in Japanese and receive your 150+ hour language study documentation.',
      },
    ],
    requirements: [
      'Zero prior Japanese knowledge needed—designed specifically for complete beginners',
      'Consistent daily attendance across your selected shift (between 7:00 AM and 5:00 PM)',
      'Notebook and recommended Minna no Nihongo textbook/workbook set (guided at enrollment)',
      'Commitment to 30–45 minutes of daily Kana/vocabulary review outside class',
    ],
    faqs: [
      {
        q: 'Which shift timings are available for JLPT N5 classes?',
        a: 'We run multiple morning and day shifts between 7:00 AM and 5:00 PM at our Putalisadak campus so you can pick a slot that fits your college or work schedule.',
      },
      {
        q: 'Does the course prepare for both JLPT N5 and NAT-TEST 5Q?',
        a: 'Yes. Both exams test equivalent N5-level grammar, vocabulary, Kanji, reading, and listening—our curriculum and mock exams cover both formats.',
      },
    ],
  },
  {
    slug: 'career-counseling',
    order: 5,
    eyebrow: 'Career Counseling & Pathway Assessment',
    japaneseTag: '個別進路相談',
    title: '1-on-1 Career Counseling',
    shortLabel: 'Counseling',
    fullTitle: '1-on-1 Career Counseling & Japan Pathway Assessment',
    subtitle: 'Free First Session • Profile & City Matching',
    badge: 'Book Now',
    ctaText: 'Book Counseling Session',
    to: '/programs/career-counseling',
    image: {
      src: images.careerCounseling,
      alt: 'Friendly counselor sitting with student and parents at Global Study Network Putalisadak',
    },
    summary:
      'Sit down 1-on-1 with our Putalisadak counseling team—together with your parents or sponsors—to compare Student Visa, SSW, and Gijinkoku pathways with honest timelines, city comparisons, and transparent cost breakdowns.',
    bestFor:
      'Undecided students and parents who want clear comparisons between Student, SSW, and Gijinkoku options, realistic timelines, and transparent direct expenses.',
    highlights: [
      { label: 'First Session', value: 'Free 1-on-1 Assessment' },
      { label: 'Pathways Compared', value: 'Student Visa, SSW & Gijinkoku' },
      { label: 'Session Format', value: 'In-Person (Putalisadak) or Guided Call' },
      { label: 'Parents Welcome', value: 'Family & Sponsor Q&A Included' },
    ],
    whatYouGet: [
      'Side-by-side comparison of Student Visa, SSW, and Gijinkoku pathways tailored to your education & goals',
      'Honest evaluation of academic grades, study gaps, language timeline, and financial documentation readiness',
      'City and institution matching across Tokyo, Osaka, Kyoto, and regional student hubs based on budget & lifestyle',
      'Plain-language breakdown of direct tuition/exam/immigration expenses vs. consultancy service charges',
      'Personalized month-by-month action plan for July 2027, October 2027, or upcoming language/work tracks',
      'No-pressure family consultation where parents can ask every practical question directly',
    ],
    roadmap: [
      {
        step: '01',
        title: 'Book Your Preferred Date & Shift',
        detail:
          'Reserve a convenient slot online or visit Putalisadak-28, Adwait Marg between 7:00 AM and 5:00 PM.',
      },
      {
        step: '02',
        title: 'Academic & Goal Discovery',
        detail:
          'Review your +2/Bachelor background, preferred field, and whether study or skilled work fits best right now.',
      },
      {
        step: '03',
        title: 'Pathway & City Comparison',
        detail:
          'Compare Student Visa, SSW, and Gijinkoku timelines, language milestones, and living costs across Japanese cities.',
      },
      {
        step: '04',
        title: 'Transparent Cost & Document Checklist',
        detail:
          'Walk through direct fees, sponsor document rules, and exact preparation deadlines with zero hidden surprises.',
      },
      {
        step: '05',
        title: 'Leave with a Written Next-Step Plan',
        detail:
          'Walk away with a clear checklist covering language batch dates, exam targets, and intake milestones.',
      },
    ],
    requirements: [
      'Bring copies (or phone photos) of your latest academic transcripts (SEE, +2, or Bachelor)',
      'Optional: bring your parents or financial sponsor so everyone stays aligned from day one',
      'List of your top questions about cities, intakes, language classes, or living expenses in Japan',
      'No prior Japanese language study or commitment is required for your first counseling session',
    ],
    faqs: [
      {
        q: 'Is the first 1-on-1 career counseling session really free?',
        a: 'Yes. Your initial profile review, pathway comparison, and intake timeline session at Global Study Network Pvt. Ltd. is completely free with no obligation.',
      },
      {
        q: 'Where is your Kathmandu counseling office located?',
        a: 'Visit us at Putalisadak-28, Adwait Marg, Kathmandu, Nepal, or book a confirmed date and time slot online through our Appointments page.',
      },
    ],
  },
];

export function getFeaturedProgramBySlug(slug) {
  return FEATURED_PROGRAMS.find((program) => program.slug === slug) || null;
}
