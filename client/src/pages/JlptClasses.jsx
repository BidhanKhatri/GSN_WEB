import { Link } from 'react-router-dom';
import { Award, BookOpen, Clock, Users } from 'lucide-react';

const modules = [
  {
    icon: BookOpen,
    title: 'Scripts & Vocabulary',
    detail: 'Master Hiragana, Katakana, 100+ essential Kanji, and 800+ core N5 words.',
  },
  {
    icon: Clock,
    title: '150+ Hours Curriculum',
    detail: 'Structured around Minna no Nihongo (Lessons 1–25) to meet immigration hours.',
  },
  {
    icon: Users,
    title: 'Small Interactive Batches',
    detail: 'Focused speaking, listening, and weekly mock tests at our Putalisadak campus.',
  },
  {
    icon: Award,
    title: 'JLPT N5 & NAT-TEST 5Q Prep',
    detail: 'Exam-oriented drills covering grammar, reading comprehension, and listening.',
  },
];

export default function JlptClasses() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full bg-brand-panel px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-ink">
          Japanese Language Training
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-brand-primary sm:text-4xl">
          JLPT N5 Language Classes in Putalisadak, Kathmandu
        </h1>
        <p className="mt-4 text-base leading-relaxed text-brand-muted">
          Build a strong foundation in Japanese before your school interview and COE
          submission. New morning and day batches start every month at Global Study
          Network Pvt. Ltd.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {modules.map(({ icon: Icon, title, detail }) => (
          <div
            key={title}
            className="rounded-xl border border-slate-200 bg-brand-surface p-6"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary text-brand-white">
              <Icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-bold text-brand-primary">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">{detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-xl bg-brand-primary p-8 text-brand-white">
        <h2 className="text-xl font-bold">Ready to Join the Next JLPT N5 Batch?</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-200">
          Visit us at Putalisadak-28, Adwait Marg, Kathmandu for a free demo class and
          level assessment, or submit an online inquiry to reserve your seat.
        </p>
        <Link
          to="/contact"
          className="mt-6 inline-flex items-center rounded-full bg-brand-panel px-5 py-3 text-sm font-bold text-brand-ink hover:bg-brand-panel-hover"
        >
          Enroll in JLPT N5
        </Link>
      </div>
    </div>
  );
}
