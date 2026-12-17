import { Construction } from 'lucide-react';
import Card from './Card';
import Badge from './Badge';

export default function PagePlaceholder({ title, group, path }) {
  return (
    <div className="container-page py-8">
      <Card className="text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand"><Construction className="h-6 w-6" /></span>
        <h2 className="mt-4 text-2xl">{title}</h2>
        <p className="mt-2 text-ink-muted">Placeholder page — content arrives in a later stage.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Badge tone="brand">{group}</Badge>
          <Badge>{path}</Badge>
        </div>
      </Card>
    </div>
  );
}
