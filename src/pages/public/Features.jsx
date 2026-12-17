import { Link } from 'react-router-dom';
import { BookOpenCheck, Timer, LineChart, Layers, Image as ImageIcon, Smartphone, Lightbulb, Bookmark, Check } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const blocks = [
  { icon: BookOpenCheck, title: 'Past questions that you can filter', text: 'Find exactly what you need to practise.', points: ['Filter by exam, year, subject and topic', 'See the correct answer and explanation instantly', 'Bookmark difficult questions for later'] },
  { icon: Timer, title: 'A proper CBT experience', text: 'Practise in conditions that match the real test.', points: ['Countdown timer with auto-submit', 'Question palette showing answered and flagged items', 'Mark for review and submit confirmation'] },
  { icon: LineChart, title: 'Analytics that guide your study', text: 'Know where to spend your time.', points: ['Score trends across mock exams', 'Subject and topic breakdowns', 'Weak-topic recommendations'] },
];
const small = [
  { icon: ImageIcon, title: 'Diagram questions', text: 'Questions with graphs, figures and images display clearly.' },
  { icon: Smartphone, title: 'Mobile first', text: 'A touch-friendly layout for phones and tablets.' },
  { icon: Lightbulb, title: 'Explanations', text: 'Every question includes a worked explanation.' },
  { icon: Bookmark, title: 'Review marking', text: 'Flag questions and revisit them before submitting.' },
  { icon: Layers, title: 'Multiple exams', text: 'JAMB, WAEC and NECO in one account.' },
];

export default function Features() {
  return (
    <>
      <section className="bg-gradient-to-b from-surface-soft to-white py-16 text-center">
        <div className="container-page max-w-3xl"><p className="text-sm font-semibold uppercase tracking-wider text-brand">Features</p><h1 className="mt-2">Tools built for serious exam preparation</h1><p className="mt-4 text-lg text-ink-muted">Everything you need to practise, test yourself and improve.</p></div>
      </section>
      <section className="container-page space-y-16 py-14">
        {blocks.map(({ icon: Icon, title, text, points }, i) => (
          <div key={title} className="grid items-center gap-8 lg:grid-cols-2">
            <div className={i % 2 ? 'lg:order-2' : ''}>
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-light text-brand"><Icon className="h-6 w-6" /></span>
              <h2 className="mt-4 text-2xl sm:text-3xl">{title}</h2><p className="mt-2 text-ink-muted">{text}</p>
              <ul className="mt-4 space-y-2.5">{points.map((p) => <li key={p} className="flex gap-2"><Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />{p}</li>)}</ul>
            </div>
            <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-line bg-gradient-to-br from-brand-light to-white"><Icon className="h-20 w-20 text-brand/40" /></div>
          </div>
        ))}
      </section>
      <section className="bg-surface-soft py-14">
        <div className="container-page">
          <SectionHeading title="And much more" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {small.map(({ icon: Icon, title, text }) => <Card key={title}><Icon className="h-6 w-6 text-brand" /><h4 className="mt-3">{title}</h4><p className="mt-1 text-sm text-ink-muted">{text}</p></Card>)}
          </div>
          <div className="mt-10 text-center"><Button as={Link} to="/register" size="lg">Start your free trial</Button></div>
        </div>
      </section>
    </>
  );
}
