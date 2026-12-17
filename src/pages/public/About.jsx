import { Link } from 'react-router-dom';
import { Target, Eye, Heart, Users, Lightbulb, ShieldCheck } from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const values = [
  { icon: Target, title: 'Practice-first', text: 'Real improvement comes from consistent, focused practice.' },
  { icon: Lightbulb, title: 'Understanding over memorising', text: 'Clear explanations help students learn the why behind every answer.' },
  { icon: Users, title: 'Accessible to all', text: 'Fair pricing and a mobile-friendly design so more students can prepare well.' },
  { icon: ShieldCheck, title: 'Trustworthy', text: 'Carefully reviewed questions and honest performance feedback.' },
];

export default function About() {
  return (
    <>
      <section className="bg-gradient-to-b from-surface-soft to-white py-16 text-center">
        <div className="container-page max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">About PrepUp</p>
          <h1 className="mt-2">Helping Nigerian students walk into exams with confidence</h1>
          <p className="mt-4 text-lg text-ink-muted">PrepUp is an online examination preparation and computer-based test (CBT) practice platform built for students preparing for JAMB, WAEC and NECO.</p>
        </div>
      </section>
      <section className="container-page grid gap-6 py-14 md:grid-cols-2">
        <Card className="p-8"><Target className="h-8 w-8 text-brand" /><h3 className="mt-3">Our mission</h3><p className="mt-2 text-ink-muted">To make high-quality examination practice available to every Nigerian student, with realistic CBT conditions and feedback that shows exactly how to improve.</p></Card>
        <Card className="p-8"><Eye className="h-8 w-8 text-brand" /><h3 className="mt-3">Our vision</h3><p className="mt-2 text-ink-muted">A future where no student enters the exam hall unprepared or unfamiliar with computer-based testing.</p></Card>
      </section>
      <section className="bg-surface-soft py-14">
        <div className="container-page">
          <SectionHeading title="What we believe" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <Card key={title}><Icon className="h-6 w-6 text-brand" /><h4 className="mt-3">{title}</h4><p className="mt-1 text-sm text-ink-muted">{text}</p></Card>
            ))}
          </div>
        </div>
      </section>
      <section className="container-page py-14">
        <SectionHeading title="Why a CBT-focused platform?" subtitle="JAMB UTME and a growing number of examinations are computer-based. Students who have practised on-screen are calmer, faster and make fewer avoidable mistakes." />
        <div className="grid gap-5 sm:grid-cols-3">
          {[['Familiar interface', 'Timer, palette and navigation you will recognise on exam day.'], ['Safe to fail', 'Make mistakes in practice, learn from them, and improve.'], ['Measurable progress', 'Track scores and weak topics over time.']].map(([t, d]) => (
            <Card key={t}><Heart className="h-6 w-6 text-brand" /><h4 className="mt-3">{t}</h4><p className="mt-1 text-sm text-ink-muted">{d}</p></Card>
          ))}
        </div>
        <div className="mt-10 text-center"><Button as={Link} to="/register" size="lg">Start free today</Button></div>
      </section>
    </>
  );
}
