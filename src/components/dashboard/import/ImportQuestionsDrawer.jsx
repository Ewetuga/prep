import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle2, SkipForward, XCircle } from 'lucide-react';
import Drawer from '../../common/Drawer';
import Tabs from '../../common/Tabs';
import Button from '../../common/Button';
import ImportUploadStep from './ImportUploadStep';
import ImportMapStep from './ImportMapStep';
import ImportReviewStep from './ImportReviewStep';
import ImageAttachPanel from './ImageAttachPanel';
import {
  parseCSV, matrixToObjects, autoMapHeaders, rowToRaw, parseJsonQuestions, buildRows, rowStatus, resolveRowImage,
  templateCsv, templateJson, TEMPLATE_HEADERS, TEMPLATE_ROWS, TEMPLATE_NOTES,
} from '../../../utils/questionImport';
import { downloadBlob } from '../../../utils/imageFiles';
import useExaminations from '../../../hooks/useExaminations';

const MAX_FILE = 5 * 1024 * 1024;
const fresh = { step: 'upload', fileName: '', headers: [], rawRows: [], mapping: {}, rows: [], imageLib: {}, error: '', loading: false, summary: null };

export default function ImportQuestionsDrawer({ open, onClose, existing, onImport, onAttachImages }) {
  const { items: examinations } = useExaminations();
  const [tab, setTab] = useState('file');
  const [s, setS] = useState(fresh);
  const patch = (p) => setS((x) => ({ ...x, ...p }));
  useEffect(() => { if (open) { setTab('file'); setS(fresh); } }, [open]);
  const changeTab = (t) => { setTab(t); setS({ ...fresh, imageLib: s.imageLib }); };

  const template = async (type) => {
    if (type === 'csv') downloadBlob(templateCsv(), 'prepup-questions-template.csv', 'text/csv;charset=utf-8');
    else if (type === 'json') downloadBlob(templateJson(), 'prepup-questions-template.json', 'application/json');
    else {
      try {
        const XLSX = await import('xlsx');
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet([TEMPLATE_HEADERS, ...TEMPLATE_ROWS]);
        ws['!cols'] = TEMPLATE_HEADERS.map((h) => ({ wch: Math.max(12, h.length + 2) }));
        XLSX.utils.book_append_sheet(wb, ws, 'Questions');
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Notes'], ...TEMPLATE_NOTES.map((n) => [n])]), 'Instructions');
        XLSX.writeFile(wb, 'prepup-questions-template.xlsx');
      } catch { toast.error('Could not create the Excel template. Try the CSV template instead.'); }
    }
  };

  const readFile = async (file) => {
    patch({ error: '', loading: true });
    try {
      if (file.size > MAX_FILE) throw new Error('File is larger than 5MB. Split it into smaller files.');
      const name = file.name.toLowerCase();
      if (tab === 'json') {
        if (!name.endsWith('.json')) throw new Error('Please choose a .json file.');
        const res = parseJsonQuestions(await file.text());
        if (res.error) throw new Error(res.error);
      patch({ fileName: file.name, rows: buildRows(res.items, existing, undefined, examinations), step: 'review', loading: false });
        return;
      }
      let matrix;
      if (name.endsWith('.csv')) matrix = parseCSV(await file.text());
      else if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
        const XLSX = await import('xlsx');
        const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' });
        if (!wb.SheetNames.length) throw new Error('The workbook has no sheets.');
        matrix = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '', raw: false, blankrows: false });
      } else throw new Error('Unsupported file type. Use .xlsx, .xls or .csv.');
      const { headers, rows } = matrixToObjects(matrix);
      if (!headers.length || rows.length === 0) throw new Error('No question rows found. Make sure the first row contains column headings.');
      patch({ fileName: file.name, headers, rawRows: rows, mapping: autoMapHeaders(headers), step: 'map', loading: false });
    } catch (e) { patch({ error: e.message || 'Could not read that file.', loading: false }); }
  };

  const toReview = () => {
    const list = s.rawRows.map((r) => ({ rowNumber: r.rowNumber, raw: rowToRaw(r.values, s.mapping) }));
  patch({ rows: buildRows(list, existing, undefined, examinations), step: 'review' });
  };

const confirm = async () => {
  const chosen = s.rows.filter(
    (r) => r.include && !r.removed && !r.errors.length
  );

  const questions = chosen.map((r) => {
    const img = resolveRowImage(r, s.imageLib);

    const {
      exam,
      year,
      subject,
      topic,
      text,
      options,
      answer,
      explanation,
      difficulty,
    } = r.data;

    return {
      exam,
      year,
      subject,
      topic,
      text,
      options,
      answer,
      explanation,
      difficulty,
      image: img ? img.src : null,
    };
  });

  const success = await onImport(questions);

  if (!success) return;

  const invalid = s.rows.filter((r) => r.errors.length).length;

  const summary = {
    detected: s.rows.length,
    imported: questions.length,
    invalid,
    skipped: s.rows.length - questions.length - invalid,
    withImages: questions.filter((q) => q.image).length,
    invalidList: s.rows
      .filter((r) => r.errors.length)
      .slice(0, 8)
      .map((r) => `Row ${r.rowNumber}: ${r.errors[0]}`),
  };

  patch({ summary, step: 'done' });
};

  const title = tab === 'images' ? 'Attach images' : 'Import questions';
  const sample = s.rawRows[0]?.values;
  const stepLabel = useMemo(() => ({ upload: '1. Upload', map: '2. Map columns', review: tab === 'json' ? '2. Review' : '3. Review', done: 'Done' }[s.step]), [s.step, tab]);

  return (
    <Drawer open={open} onClose={onClose} title={title} width="max-w-4xl">
      {s.step !== 'done' && s.step === 'upload' && (
        <div className="mb-5"><Tabs value={tab} onChange={changeTab} tabs={[{ value: 'file', label: 'Excel / CSV' }, { value: 'json', label: 'JSON' }, { value: 'images', label: 'Attach images' }]} /></div>
      )}
      {s.step !== 'upload' && s.step !== 'done' && tab !== 'images' && <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-brand">{stepLabel}</p>}

      {tab === 'images' && <ImageAttachPanel items={existing} onApply={(map) => { onAttachImages(map); onClose(); }} />}
      {tab !== 'images' && s.step === 'upload' && <ImportUploadStep kind={tab === 'json' ? 'json' : 'file'} onFile={readFile} onTemplate={template} loading={s.loading} error={s.error} />}
      {tab !== 'images' && s.step === 'map' && <ImportMapStep headers={s.headers} mapping={s.mapping} setMapping={(m) => patch({ mapping: m })} sample={sample} rowCount={s.rawRows.length} onBack={() => patch({ step: 'upload' })} onContinue={toReview} />}
      {tab !== 'images' && s.step === 'review' && (
        <ImportReviewStep rows={s.rows} setRows={(fn) => setS((x) => ({ ...x, rows: typeof fn === 'function' ? fn(x.rows) : fn }))}
          imageLib={s.imageLib} setImageLib={(lib) => patch({ imageLib: lib })} fileName={s.fileName}
          onBack={() => patch({ step: tab === 'json' ? 'upload' : 'map' })} onImport={confirm} />
      )}
      {tab !== 'images' && s.step === 'done' && s.summary && (
        <div className="space-y-5" data-testid="import-summary">
          <div className="text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-success"><CheckCircle2 className="h-7 w-7" /></span><h3 className="mt-3">Import complete</h3><p className="text-sm text-ink-muted">{s.summary.detected} questions were detected in {s.fileName}.</p></div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-green-50 p-4 text-center"><CheckCircle2 className="mx-auto h-5 w-5 text-success" /><p className="text-2xl font-bold text-success">{s.summary.imported}</p><p className="text-xs text-ink-muted">Imported{s.summary.withImages ? ` (${s.summary.withImages} with images)` : ''}</p></div>
            <div className="rounded-lg bg-amber-50 p-4 text-center"><SkipForward className="mx-auto h-5 w-5 text-amber-600" /><p className="text-2xl font-bold text-amber-600">{s.summary.skipped}</p><p className="text-xs text-ink-muted">Skipped (duplicates / unticked)</p></div>
            <div className="rounded-lg bg-red-50 p-4 text-center"><XCircle className="mx-auto h-5 w-5 text-danger" /><p className="text-2xl font-bold text-danger">{s.summary.invalid}</p><p className="text-xs text-ink-muted">Invalid (not imported)</p></div>
          </div>
          {s.summary.invalidList.length > 0 && <div className="rounded-lg border border-line p-4 text-sm"><p className="font-semibold text-navy">Why some rows were invalid</p><ul className="mt-2 list-disc space-y-1 pl-5 text-ink-muted">{s.summary.invalidList.map((x) => <li key={x}>{x}</li>)}</ul></div>}
          <div className="flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end"><Button variant="secondary" onClick={() => setS({ ...fresh, imageLib: s.imageLib })}>Import another file</Button><Button onClick={onClose}>View question bank</Button></div>
        </div>
      )}
    </Drawer>
  );
}
