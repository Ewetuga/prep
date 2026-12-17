import { CheckCircle2, AlertTriangle } from 'lucide-react';
import Select from '../../forms/Select';
import Button from '../../common/Button';
import { FIELDS, missingRequiredMappings } from '../../../utils/questionImport';

export default function ImportMapStep({ headers, mapping, setMapping, sample, rowCount, onBack, onContinue }) {
  const missing = missingRequiredMappings(mapping);
  const opts = headers.map((h) => ({ value: h, label: h }));
  return (
    <div className="space-y-5">
      <p className="text-sm text-ink-muted">We found <strong className="text-navy">{rowCount}</strong> rows and {headers.length} columns. Check that each question field points to the right column.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.key}>
            <Select label={`${f.label}${f.required ? ' *' : ''}`} placeholder="— not mapped —" options={opts} value={mapping[f.key]} onChange={(e) => setMapping({ ...mapping, [f.key]: e.target.value })} />
            {sample && mapping[f.key] && <p className="mt-1 truncate text-xs text-ink-muted">e.g. {sample[mapping[f.key]] || '(empty)'}</p>}
          </div>
        ))}
      </div>
      {missing.length > 0
        ? <div className="flex items-start gap-2 rounded-md bg-amber-50 p-3 text-sm text-amber-800"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />Map these required fields to continue: {missing.join(', ')}.</div>
        : <div className="flex items-center gap-2 rounded-md bg-green-50 p-3 text-sm text-green-800"><CheckCircle2 className="h-4 w-4" />All required fields are mapped.</div>}
      <div className="flex justify-between gap-2 border-t border-line pt-4"><Button variant="secondary" onClick={onBack}>Back</Button><Button disabled={missing.length > 0} onClick={onContinue}>Validate &amp; preview</Button></div>
    </div>
  );
}
