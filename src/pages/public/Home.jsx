import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Timer, LineChart, Smartphone, Lightbulb, ShieldCheck, UserPlus, ListChecks, Trophy, GraduationCap, School, Check, Clock } from 'lucide-react';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Card from '../../components/common/Card';
import PricingCards from '../../components/cards/PricingCards';
import { plans, examTypes } from '../../data/mock';

const features = [
  { icon: BookOpenCheck, title: 'Past questions', text: 'Practise real examination-style questions by exam, subject, topic and year.' },
  { icon: Timer, title: 'Realistic CBT mocks', text: 'Timed computer-based tests with a question palette, review marking and instant scoring.' },
  { icon: Lightbulb, title: 'Clear explanations', text: 'Every answer comes with an explanation so you understand, not just memorise.' },
  { icon: LineChart, title: 'Performance analytics', text: 'See strong and weak subjects and topics, and track improvement week by week.' },
  { icon: Smartphone, title: 'Works on any device', text: 'Study on your phone, tablet or laptop with a layout built for small screens.' },
  { icon: ShieldCheck, title: 'Exam-day confidence', text: 'Get used to the timer, the screen and the pressure before the real thing.' },
];
const steps = [
  { icon: UserPlus, title: 'Create your account', text: 'Register in minutes and start your 3-week free trial.' },
  { icon: ListChecks, title: 'Choose exam & subjects', text: 'Pick JAMB, WAEC or NECO and the subjects you are preparing for.' },
  { icon: Timer, title: 'Practise and take mocks', text: 'Work through past questions, then test yourself under timed conditions.' },
  { icon: Trophy, title: 'Review and improve', text: 'Study your results, fix weak topics and watch your score climb.' },
];

function CbtPreview() {
  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-line bg-white p-4 shadow-pop">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div><p className="text-xs text-ink-muted">JAMB UTME • Mathematics</p><p className="text-sm font-semibold text-navy">Question 6 of 40</p></div>
        <span className="flex items-center gap-1 rounded-md bg-navy px-2.5 py-1 text-sm font-semibold text-white"><Clock className="h-4 w-4" />01:12:45</span>
      </div>
      <p className="mt-4 text-sm font-medium text-navy">Evaluate log₂ 32.</p>
      <div className="mt-3 space-y-2">
        {['4', '5', '6', '3'].map((o, i) => (
          <div key={o} className={`flex items-center gap-3 rounded-md border px-3 py-2.5 text-sm ${i === 1 ? 'border-brand bg-brand-light font-medium text-navy' : 'border-line'}`}>
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${i === 1 ? 'bg-brand text-white' : 'bg-surface-blue text-brand'}`}>{'ABCD'[i]}</span>{o}
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-10 gap-1.5">
        {Array.from({ length: 20 }, (_, i) => <span key={i} className={`flex h-6 items-center justify-center rounded text-[10px] font-semibold ${i < 5 ? 'bg-success text-white' : i === 5 ? 'bg-brand text-white' : 'bg-surface-blue text-ink-muted'}`}>{i + 1}</span>)}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-surface-soft to-white">
        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand">🇳🇬 Built for Nigerian students</span>
            <h1 className="mt-5">Practise. Learn. <span className="text-brand">Improve.</span></h1>
            <p className="mt-5 max-w-xl text-lg text-ink-muted">PrepUp is an online examination preparation and CBT practice platform for JAMB, WAEC and NECO. Practise past questions, take timed mock exams and see exactly where to improve.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as={Link} to="/register" size="lg">Start 3 weeks free <ArrowRight className="h-5 w-5" /></Button>
              <Button as={Link} to="/login" size="lg" variant="secondary">Log in</Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
              {['No card needed to start', 'Works on phones', 'Answers explained'].map((t) => <li key={t} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-success" />{t}</li>)}
            </ul>
          </div>
          <CbtPreview />
        </div>
      </section>

      {/* Exams strip */}
      <section className="border-y border-line bg-white">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-6 text-sm font-semibold text-ink-muted">
          <span className="uppercase tracking-wider text-xs">Prepare for</span>
          {examTypes.map((e) => <span key={e.key} className="text-navy">{e.name}</span>)}
        </div>
      </section>

      {/* What is PrepUp */}
      <section className="container-page py-16 lg:py-20">
        <SectionHeading eyebrow="What is PrepUp?" title="Everything you need to prepare, in one place" subtitle="PrepUp combines a growing bank of past questions, a realistic CBT engine and clear analytics so you can study smarter and walk into the exam hall ready." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="transition-shadow hover:shadow-pop">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-light text-brand"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-4 text-lg">{title}</h3><p className="mt-1.5 text-sm text-ink-muted">{text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Past questions + mocks */}
      <section className="bg-surface-soft py-16 lg:py-20">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <Card className="p-8">
            <BookOpenCheck className="h-8 w-8 text-brand" />
            <h3 className="mt-4 text-2xl">Past questions by year, subject & topic</h3>
            <p className="mt-2 text-ink-muted">Filter the question bank, attempt questions at your own pace and read the explanation straight away. Questions with diagrams and images are fully supported.</p>
            <ul className="mt-4 space-y-2 text-sm">{['Filter by exam, year, subject and topic', 'Instant answer and explanation', 'Diagram and image questions'].map((t) => <li key={t} className="flex gap-2"><Check className="h-4 w-4 text-success" />{t}</li>)}</ul>
            <Button as={Link} to="/examinations" variant="secondary" className="mt-6">Browse examinations</Button>
          </Card>
          <Card className="bg-navy p-8 text-white">
            <Timer className="h-8 w-8 text-sky-300" />
            <h3 className="mt-4 text-2xl !text-white">Mock examinations that feel real</h3>
            <p className="mt-2 text-slate-300">Countdown timer, question palette, mark-for-review and a submit confirmation, just like a real computer-based test. Get a full score breakdown at the end.</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">{['Countdown timer and auto-submit', 'Question palette and review marking', 'Score summary by subject'].map((t) => <li key={t} className="flex gap-2"><Check className="h-4 w-4 text-sky-300" />{t}</li>)}</ul>
            <Button as={Link} to="/register" className="mt-6">Try a mock exam</Button>
          </Card>
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-16 lg:py-20">
        <SectionHeading eyebrow="How it works" title="From sign-up to exam-ready in four steps" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="relative rounded-xl border border-line bg-white p-6 shadow-card">
              <span className="absolute -top-3 left-6 rounded-full bg-navy px-2.5 py-0.5 text-xs font-bold text-white">Step {i + 1}</span>
              <Icon className="h-7 w-7 text-brand" /><h4 className="mt-3">{title}</h4><p className="mt-1 text-sm text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-surface-soft py-16 lg:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Benefits" title="Built for students and the schools that teach them" />
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-8">
              <GraduationCap className="h-8 w-8 text-brand" /><h3 className="mt-3">For students</h3>
              <ul className="mt-4 space-y-2.5 text-sm">{['Practise anywhere, on any device', 'Build speed and accuracy under timed conditions', 'Know your weak topics and fix them', 'Learn from clear explanations'].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />{t}</li>)}</ul>
            </Card>
            <Card className="p-8">
              <School className="h-8 w-8 text-brand" /><h3 className="mt-3">For schools & tutorial centres</h3>
              <ul className="mt-4 space-y-2.5 text-sm">{['Bulk student accounts', 'Class-level performance reports', 'Run internal mock examinations', 'Dedicated onboarding support'].map((t) => <li key={t} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />{t}</li>)}</ul>
              <Button as={Link} to="/contact" variant="secondary" className="mt-5">Talk to us</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="container-page py-16 lg:py-20">
        <SectionHeading eyebrow="Pricing" title="Simple plans, starting free" subtitle="Try everything free for 3 weeks, then pick the plan that fits your exam timeline." />
        <PricingCards list={plans} />
        <p className="mt-6 text-center text-sm"><Link to="/pricing" className="font-semibold text-brand hover:underline">Compare all plans →</Link></p>
      </section>

      {/* CTA */}
      <section className="container-page pb-16 lg:pb-20">
        <div className="rounded-2xl bg-navy px-6 py-12 text-center sm:px-12">
          <h2 className="!text-white">Ready to start preparing?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">Create your free account and take your first practice session today.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button as={Link} to="/register" size="lg">Create free account</Button>
            <Button as={Link} to="/login" size="lg" variant="secondary">I already have an account</Button>
          </div>
        </div>
      </section>
    </>
  );
}
