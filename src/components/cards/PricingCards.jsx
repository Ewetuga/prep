import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { naira } from '../../utils/validators';
import { plans } from '../../data/mock';

export default function PricingCards({ list = plans, onSelect, currentId }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {list.map((p) => (
        <div key={p.id} className={`relative flex flex-col rounded-xl border bg-white p-6 shadow-card ${p.popular ? 'border-brand ring-2 ring-brand/30' : 'border-line'}`}>
          {p.popular && <Badge tone="brand" className="absolute -top-3 left-6">Most popular</Badge>}
          <h4>{p.name}</h4>
          <p className="mt-1 text-sm text-ink-muted">{p.blurb}</p>
          <p className="mt-4 text-3xl font-extrabold text-navy">
            {p.price === null ? 'Custom' : p.price === 0 ? 'Free' : naira(p.price)}
            {p.price ? <span className="text-sm font-medium text-ink-muted"> / {p.period}</span> : p.price === 0 ? <span className="text-sm font-medium text-ink-muted"> for {p.period}</span> : null}
          </p>
          <ul className="my-5 flex-1 space-y-2.5 text-sm">
            {p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />{f}</li>)}
          </ul>
          {onSelect
            ? <Button variant={p.popular ? 'primary' : 'secondary'} disabled={currentId === p.id} onClick={() => onSelect(p)}>{currentId === p.id
  ? 'Current plan'
  : `Switch to ${p.name}`}</Button>
            : <Button as={Link} to={p.id === 'school' ? '/contact' : '/register'} variant={p.popular ? 'primary' : 'secondary'}>{p.cta}</Button>}
        </div>
      ))}
    </div>
  );
}
