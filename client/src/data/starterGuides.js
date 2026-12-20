/**
 * Curated fallback guides rendered when the MongoDB posts collection is empty
 * or offline in local development. Live database articles always take priority.
 */
export const starterGuides = [
  {
    _id: 'starter-1',
    title: 'Complete Roadmap for July & October 2027 Japan Student Intakes',
    slug: 'complete-roadmap-july-october-2027-japan-student-intakes',
    category: 'Study in Japan',
    excerpt:
      'Learn the exact COE submission deadlines, language hour requirements, and financial document checklist for Nepali students targeting 2027 intakes.',
    publishedAt: '2026-12-01T00:00:00.000Z',
    content: `
      <p>Planning early is the single biggest advantage for Nepali students aiming to study in Japan for the <strong>July 2027</strong> or <strong>October 2027</strong> intake. Japanese Immigration Services carefully evaluate academic continuity, language preparedness, and financial sponsorship.</p>
      <h2>Key Intake Deadlines</h2>
      <ul>
        <li><strong>July 2027 Intake:</strong> Begin JLPT N5 classes by late 2026; complete school interviews and COE paperwork by February 2027.</li>
        <li><strong>October 2027 Intake:</strong> Begin language training by January 2027; finalize COE documentation by May 2027.</li>
      </ul>
      <h2>Essential Documents to Prepare Early</h2>
      <ol>
        <li>Valid passport and academic transcripts (+2 or Bachelor with character certificates).</li>
        <li>150+ hours Japanese language study certificate plus JLPT N5 or NAT-TEST 5Q result.</li>
        <li>Sponsor income verification, tax clearance certificates, and bank balance documentation.</li>
      </ol>
      <blockquote>Visit Global Study Network Pvt. Ltd. at Putalisadak-28, Adwait Marg for a complimentary document eligibility review before starting your application.</blockquote>
    `,
  },
  {
    _id: 'starter-2',
    title: 'How to Pass JLPT N5 in 14 Weeks: Study Strategy for Beginners',
    slug: 'how-to-pass-jlpt-n5-in-14-weeks-study-strategy',
    category: 'JLPT N5',
    excerpt:
      'A practical week-by-week plan covering Hiragana, Katakana, Minna no Nihongo Lessons 1–25, core Kanji, and daily listening habits.',
    publishedAt: '2026-12-08T00:00:00.000Z',
    content: `
      <p>Passing <strong>JLPT N5</strong> (or NAT-TEST 5Q) shows Japanese language schools and immigration officers that you are serious about thriving in Japan. With consistent daily practice, beginners in Kathmandu can reach exam readiness in 14 weeks.</p>
      <h2>Phase 1 (Weeks 1–2): Master the Scripts</h2>
      <p>Commit fully to reading and writing all 46 Hiragana and 46 Katakana characters without relying on Romaji. Early script fluency accelerates grammar retention dramatically.</p>
      <h2>Phase 2 (Weeks 3–10): Core Grammar &amp; 100 Essential Kanji</h2>
      <ul>
        <li>Complete <em>Minna no Nihongo</em> Lessons 1 through 25 systematically.</li>
        <li>Practice particles (は, が, を, に, で, へ) in spoken daily sentences.</li>
        <li>Shadow native audio recordings for 20 minutes every evening.</li>
      </ul>
      <h2>Phase 3 (Weeks 11–14): Timed Mock Tests</h2>
      <p>At Global Study Network, every student completes weekly timed mock exams covering vocabulary, grammar, reading comprehension, and listening to build confidence before test day.</p>
    `,
  },
];
