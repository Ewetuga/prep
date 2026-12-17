import { Check, Minus } from 'lucide-react';
import PricingCards from '../../components/cards/PricingCards';
import Accordion from '../../components/common/Accordion';
import SectionHeading from '../../components/common/SectionHeading';
import { plans, faqs } from '../../data/mock';

const rows = [
  ['Past questions', true, true, true],
  ['Practice sessions', 'Limited', 'Unlimited', 'Unlimited'],
  ['Mock examinations', '2', 'Unlimited', 'Unlimited'],
  ['Answer explanations', true, true, true],
  ['Performance analytics', 'Basic', 'Detailed', 'Detailed'],
  ['3-month performance tracking', false, false, true],
  ['Performance improvement comparisons', false, false, true],
  ['Weak-topic recommendations', false, false, true],
  ['Printable result reports', false, false, true],
  ['Priority support', false, false, true],
];
const cell = (v) => v === true ? <Check className="mx-auto h-5 w-5 text-success" /> : v === false ? <Minus className="mx-auto h-5 w-5 text-slate-300" /> : <span className="text-sm">{v}</span>;

export default function Pricing() {
  return (
    <>
      <section className="bg-gradient-to-b from-surface-soft to-white py-16 text-center">
        <div className="container-page max-w-3xl"><p className="text-sm font-semibold uppercase tracking-wider text-brand">Pricing</p><h1 className="mt-2">Simple, student-friendly pricing</h1><p className="mt-4 text-lg text-ink-muted">Start with 1 week free. Upgrade only when you are ready.</p></div>
      </section>
      <section className="container-page py-12">
        <PricingCards list={plans} />
   <p className="mt-4 text-center text-xs text-ink-muted">
  All plans are billed in Nigerian Naira (₦). Choose the plan that works best for you.
</p>
      </section>
      <section className="container-page pb-14">
        <SectionHeading title="Compare plans" />
        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-surface-soft text-sm"><tr><th className="px-4 py-3">Feature</th><th className="px-4 py-3 text-center">Free Trial</th><th className="px-4 py-3 text-center">Monthly</th><th className="px-4 py-3 text-center">Quarterly</th></tr></thead>
            <tbody className="divide-y divide-line">{rows.map(([f, a, b, c]) => <tr key={f}><td className="px-4 py-3 text-sm font-medium">{f}</td><td className="px-4 py-3 text-center">{cell(a)}</td><td className="px-4 py-3 text-center">{cell(b)}</td><td className="px-4 py-3 text-center">{cell(c)}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="bg-surface-soft py-14">
        <div className="container-page max-w-3xl"><SectionHeading title="Frequently asked questions" /><Accordion items={faqs} /></div>
      </section>
    </>
  );
}
