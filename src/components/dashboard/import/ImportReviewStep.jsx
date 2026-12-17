import { useMemo, useRef, useState } from 'react';
import { ImagePlus, ImageIcon, XCircle, AlertTriangle, Ban } from 'lucide-react';
import toast from 'react-hot-toast';
import JSZip from 'jszip';
import Button from '../../common/Button';
import Badge from '../../common/Badge';
import Tabs from '../../common/Tabs';
import Pagination from '../../common/Pagination';
import { rowStatus, resolveRowImage, fileKey } from '../../../utils/questionImport';
import { readImageFile } from '../../../utils/imageFiles';

const PAGE = 8;
const tone = { valid: 'success', invalid: 'danger', duplicate: 'warning' };
const label = { valid: 'Valid', invalid: 'Invalid', duplicate: 'Possible duplicate' };

export default function ImportReviewStep({ rows, setRows, imageLib, setImageLib, fileName, onBack, onImport }) {
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const multiRef = useRef(null);
  const oneRef = useRef(null);
  const target = useRef(null);

  const counts = useMemo(() => {
    const c = { all: rows.length, valid: 0, invalid: 0, duplicate: 0 };
    rows.forEach((r) => { c[rowStatus(r)] += 1; });
    return c;
  }, [rows]);
  const selected = rows.filter((r) => r.include && !r.removed && !r.errors.length).length;
  const visible = rows.filter((r) => !r.removed && (filter === 'all' || rowStatus(r) === filter));
  const pages = Math.max(1, Math.ceil(visible.length / PAGE));
  const shown = visible.slice((Math.min(page, pages) - 1) * PAGE, Math.min(page, pages) * PAGE);
  const wantsImages = rows.filter((r) => r.data.imageFile || r.data.ref).length;
  const missingImages = rows.filter(
  (r) =>
    !r.removed &&
    !r.errors.length &&
    (r.data.imageFile || r.data.ref) &&
    !resolveRowImage(r, imageLib)
).length;

const unmatchedFiles = Object.keys(imageLib).filter(
  (key) =>
    !rows.some(
      (r) =>
        !r.removed &&
        resolveRowImage(r, imageLib)?.name &&
        fileKey(resolveRowImage(r, imageLib).name) === key
    )
).length;
  const matched = rows.filter((r) => !r.removed && resolveRowImage(r, imageLib)).length;

  const patch = (id, p) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...p } : r)));

const uploadMany = async (files) => {
  const lib = { ...imageLib };
  const errs = [];
  let ok = 0;

  const processImage = async (file) => {
    try {
      lib[fileKey(file.name)] = {
        name: file.name,
        dataUrl: await readImageFile(file),
      };
      ok += 1;
    } catch (e) {
      errs.push(`${file.name}: ${e.message}`);
    }
  };

  for (const file of Array.from(files)) {
    if (file.name.toLowerCase().endsWith('.zip')) {
      try {
        const zip = await JSZip.loadAsync(file);
        const imageEntries = Object.values(zip.files).filter(
          (entry) =>
            !entry.dir &&
            /\.(png|jpe?g|gif|webp|svg)$/i.test(entry.name)
        );

        for (const entry of imageEntries) {
          const blob = await entry.async('blob');
          const name = entry.name.split('/').pop();

          const imageFile = new File([blob], name, {
            type: blob.type || 'application/octet-stream',
          });

          await processImage(imageFile);
        }
      } catch (e) {
        errs.push(`${file.name}: Could not read this ZIP file.`);
      }
    } else {
      await processImage(file);
    }
  }

  setImageLib(lib);

  if (ok) {
    toast.success(`${ok} image${ok === 1 ? '' : 's'} loaded`);
  }

  if (errs.length) {
    toast.error(errs.slice(0, 2).join('\n'));
  }
};
  const uploadOne = async (file) => {
    if (!file || !target.current) return;
    try { patch(target.current, { manualImage: await readImageFile(file) }); } catch (e) { toast.error(e.message); }
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[['Detected', counts.all, 'text-navy'], ['Valid', counts.valid, 'text-success'], ['Invalid', counts.invalid, 'text-danger'], ['Possible duplicates', counts.duplicate, 'text-amber-600']].map(([l, n, c]) => (
          <div key={l} className="rounded-lg border border-line bg-white p-3 text-center"><p className={`text-2xl font-bold ${c}`}>{n}</p><p className="text-xs text-ink-muted">{l}</p></div>
        ))}
      </div>
      <p className="text-xs text-ink-muted">Source: {fileName}. Duplicates are matched on question text and are unticked by default — tick them to import anyway.</p>

      <div className="flex flex-col gap-2 rounded-lg border border-line bg-surface-soft p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm"><p className="font-semibold text-navy">Question images</p>
      <p className="text-xs text-ink-muted">
  Upload individual images or a ZIP. Name images after the question ID or image_file value (e.g. Q2.png).
  {wantsImages > 0 && ` ${matched} of ${wantsImages} referenced rows matched; ${missingImages} still missing.`}
  {` ${unmatchedFiles} unmatched image files.`}
</p></div>
        <Button size="sm" variant="secondary" onClick={() => multiRef.current?.click()}><ImagePlus className="h-4 w-4" />Upload images</Button>
        <input ref={multiRef} type="file" accept="image/*,.zip" multiple className="hidden" data-testid="import-images-input" onChange={(e) => { uploadMany(e.target.files); e.target.value = ''; }} />
        <input ref={oneRef} type="file" accept="image/*" className="hidden" onChange={(e) => { uploadOne(e.target.files?.[0]); e.target.value = ''; }} />
      </div>

      <Tabs value={filter} onChange={(v) => { setFilter(v); setPage(1); }} tabs={[
        { value: 'all', label: `All (${counts.all})` }, { value: 'valid', label: `Valid (${counts.valid})` },
        { value: 'invalid', label: `Invalid (${counts.invalid})` }, { value: 'duplicate', label: `Duplicates (${counts.duplicate})` }]} />
      {counts.invalid > 0 && rows.some((r) => r.errors.length && !r.removed) && (
        <Button size="sm" variant="ghost" onClick={() => setRows((all) => all.map((r) => (r.errors.length ? { ...r, removed: true } : r)))}><Ban className="h-4 w-4" />Exclude all invalid questions</Button>
      )}

      {shown.length === 0 ? <p className="rounded-lg border border-dashed border-line p-8 text-center text-sm text-ink-muted">No questions in this view.</p> : (
        <ul className="space-y-3">
          {shown.map((r) => {
            const st = rowStatus(r); const img = resolveRowImage(r, imageLib);
            return (
              <li key={r.id} className={`rounded-lg border p-4 ${st === 'invalid' ? 'border-danger/40 bg-red-50/40' : 'border-line bg-white'}`} data-status={st}>
                <div className="flex gap-3">
                  <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 rounded border-line text-brand focus:ring-brand disabled:opacity-40" aria-label={`Include row ${r.rowNumber}`}
                    checked={r.include && st !== 'invalid'} disabled={st === 'invalid'} onChange={(e) => patch(r.id, { include: e.target.checked })} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5"><Badge>Row {r.rowNumber}</Badge><Badge tone={tone[st]}>{label[st]}</Badge>
                      {r.data.exam && <Badge tone="brand">{r.data.exam} {r.data.year}</Badge>}{r.data.subject && <Badge>{r.data.subject}{r.data.topic ? ` · ${r.data.topic}` : ''}</Badge>}</div>
                    <p className="mt-2 line-clamp-2 font-medium text-navy">{r.data.text || <span className="text-ink-muted">(no question text)</span>}</p>
                    {st !== 'invalid' && <p className="mt-1 text-xs text-ink-muted">Answer: <strong className="text-success">{'ABCD'[r.data.answer]}. {r.data.options[r.data.answer]}</strong> · {r.data.difficulty}</p>}
                    {r.duplicateOf && <p className="mt-2 flex items-start gap-1.5 text-xs text-amber-700"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />Same text as {r.duplicateOf}.</p>}
                    {r.errors.map((e) => <p key={e} className="mt-1 flex items-start gap-1.5 text-xs text-danger"><XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />{e}</p>)}
                    {r.warnings.map((w) => <p key={w} className="mt-1 flex items-start gap-1.5 text-xs text-amber-700"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />{w}</p>)}
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    {st !== 'invalid' && (img
                      ? <div className="text-right"><img src={img.src} alt="" className="ml-auto h-12 w-16 rounded border border-line object-cover" /><button className="mt-1 text-xs font-medium text-brand hover:underline" onClick={() => { target.current = r.id; oneRef.current?.click(); }}>Change</button></div>
                      : <Button size="sm" variant="ghost" onClick={() => { target.current = r.id; oneRef.current?.click(); }}><ImageIcon className="h-4 w-4" />Attach</Button>)}
                    {st === 'invalid' && <Button size="sm" variant="secondary" onClick={() => patch(r.id, { removed: true })}>Exclude</Button>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {visible.length > PAGE && <Pagination page={Math.min(page, pages)} totalPages={pages} onChange={setPage} />}

      <div className="sticky bottom-0 -mx-5 flex flex-col-reverse gap-2 border-t border-line bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="secondary" onClick={onBack}>Back</Button>
        <Button disabled={selected === 0} onClick={onImport}>Import {selected} question{selected === 1 ? '' : 's'}</Button>
      </div>
    </div>
  );
}
