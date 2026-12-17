import { useRef, useState } from 'react';
import { FileSpreadsheet, FileJson, Download, UploadCloud, AlertCircle } from 'lucide-react';
import Button from '../../common/Button';
import { cn } from '../../../utils/cn';

export default function ImportUploadStep({ kind, onFile, onTemplate, loading, error }) {
  const ref = useRef(null);
  const [drag, setDrag] = useState(false);
  const isJson = kind === 'json';
  const accept = isJson ? '.json,application/json' : '.xlsx,.xls,.csv';
  const pick = (files) => { const f = files?.[0]; if (f) onFile(f); };
  return (
    <div className="space-y-5">
      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files); }}
        className={cn('flex flex-col items-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors', drag ? 'border-brand bg-brand-light' : 'border-line bg-surface-soft')}>
        {isJson ? <FileJson className="h-10 w-10 text-brand" /> : <FileSpreadsheet className="h-10 w-10 text-brand" />}
        <p className="mt-3 font-semibold text-navy">{isJson ? 'Upload a JSON file' : 'Upload an Excel or CSV file'}</p>
        <p className="mt-1 text-sm text-ink-muted">{isJson ? 'An array of questions, or { "questions": [ … ] }' : '.xlsx, .xls or .csv — the first sheet is used'}</p>
        <Button className="mt-4" loading={loading} onClick={() => ref.current?.click()}><UploadCloud className="h-4 w-4" />Choose file</Button>
        <p className="mt-2 text-xs text-ink-muted">or drag and drop it here (max 5MB)</p>
        <input ref={ref} type="file" accept={accept} className="hidden" data-testid={`import-input-${kind}`} onChange={(e) => { pick(e.target.files); e.target.value = ''; }} />
      </div>
      {error && <div className="flex items-start gap-2 rounded-md border border-danger/30 bg-red-50 p-3 text-sm text-danger" role="alert"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /><span>{error}</span></div>}
      <div className="rounded-lg border border-line p-4">
        <h4>Templates</h4>
        <p className="mt-1 text-sm text-ink-muted">Download a ready-made file with the correct columns and two sample rows.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {isJson ? <Button variant="secondary" size="sm" onClick={() => onTemplate('json')}><Download className="h-4 w-4" />JSON template</Button> : (
            <><Button variant="secondary" size="sm" onClick={() => onTemplate('xlsx')}><Download className="h-4 w-4" />Excel template (.xlsx)</Button>
              <Button variant="secondary" size="sm" onClick={() => onTemplate('csv')}><Download className="h-4 w-4" />CSV template</Button></>
          )}
        </div>
        <p className="mt-3 text-xs text-ink-muted">Correct answer can be A–D (or 1–4). To attach diagrams, add a <code>question_id</code> or <code>image_file</code> column and upload the images during review. Images embedded inside a spreadsheet are not extracted.</p>
      </div>
    </div>
  );
}
