import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { ImagePlus, CheckCircle2, XCircle } from 'lucide-react';
import Button from '../../common/Button';
import { bankIdFromFileName } from '../../../utils/questionImport';
import { readImageFile } from '../../../utils/imageFiles';

// Attach images to EXISTING questions by question ID (file name = ID, e.g. 12.png or Q12.jpg).
export default function ImageAttachPanel({ items, onApply }) {
  const ref = useRef(null);
  const [files, setFiles] = useState([]);
  const load = async (list) => {
    const out = [];
    for (const f of Array.from(list)) {
      const id = bankIdFromFileName(f.name); const q = id != null ? items.find((x) => x.id === id) : null;
      try { out.push({ name: f.name, id, q, dataUrl: await readImageFile(f) }); } catch (e) { out.push({ name: f.name, id, q: null, error: e.message }); }
    }
    setFiles(out);
  };
  const ok = files.filter((f) => f.q && !f.error);
  return (
    <div className="space-y-5">
      <div className="rounded-xl border-2 border-dashed border-line bg-surface-soft px-6 py-8 text-center">
        <ImagePlus className="mx-auto h-9 w-9 text-brand" />
        <p className="mt-2 font-semibold text-navy">Attach images to existing questions</p>
        <p className="mt-1 text-sm text-ink-muted">Name each file with the question ID shown in the table — e.g. <code>12.png</code> or <code>Q12.jpg</code>.</p>
        <Button className="mt-4" onClick={() => ref.current?.click()}>Choose images</Button>
        <input ref={ref} type="file" accept="image/*" multiple className="hidden" data-testid="attach-images-input" onChange={(e) => { load(e.target.files); e.target.value = ''; }} />
      </div>
      {files.length > 0 && (
        <ul className="divide-y divide-line rounded-lg border border-line">
          {files.map((f) => (
            <li key={f.name} className="flex items-center gap-3 p-3 text-sm">
              {f.dataUrl ? <img src={f.dataUrl} alt="" className="h-12 w-16 rounded border border-line object-cover" /> : <span className="h-12 w-16 rounded bg-slate-100" />}
              <div className="min-w-0 flex-1"><p className="truncate font-medium">{f.name}</p>
                {f.error ? <p className="flex items-center gap-1 text-xs text-danger"><XCircle className="h-3.5 w-3.5" />{f.error}</p>
                  : f.q ? <p className="flex items-center gap-1 text-xs text-success"><CheckCircle2 className="h-3.5 w-3.5" /><span className="truncate">Question #{f.q.id}: {f.q.text}</span></p>
                    : <p className="flex items-center gap-1 text-xs text-danger"><XCircle className="h-3.5 w-3.5" />{f.id == null ? 'File name is not a question ID' : `No question with ID ${f.id}`}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="flex justify-end border-t border-line pt-4">
        <Button disabled={ok.length === 0} onClick={() => { onApply(Object.fromEntries(ok.map((f) => [f.q.id, f.dataUrl]))); toast.success(`${ok.length} image${ok.length > 1 ? 's' : ''} attached`); setFiles([]); }}>Attach {ok.length} image{ok.length === 1 ? '' : 's'}</Button>
      </div>
    </div>
  );
}
