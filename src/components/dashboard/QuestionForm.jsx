import { useRef, useState } from 'react';
import { ImagePlus, X, CheckCircle2 } from 'lucide-react';
import Input from '../forms/Input';
import Select from '../forms/Select';
import Textarea from '../forms/Textarea';
import Button from '../common/Button';
import Tabs from '../common/Tabs';
import QuestionImage from '../common/QuestionImage';
import StatusBadge from '../common/StatusBadge';
import useSubjects from '../../hooks/useSubjects';
import useExamYears from '../../hooks/useExamYears';
import useExaminations from '../../hooks/useExaminations';
import { cn } from '../../utils/cn';

const L = ['A', 'B', 'C', 'D'];
const o = (a) => a.map((v) => ({ value: v, label: v }));
const blank = { exam: 'JAMB', year: '2023', subject: 'English', topic: '', text: '', options: ['', '', '', ''], answer: 0, explanation: '', difficulty: 'Medium', image: null };

export default function QuestionForm({ initial, onSave, onCancel }) {
  const [v, setV] = useState(initial ? { ...initial, year: String(initial.year) } : blank);
  const { items: subjects } = useSubjects();
  const { items: years } = useExamYears();
  const { items: examinations } = useExaminations();
  const [errors, setErrors] = useState({});
  const [tab, setTab] = useState('edit');
  const [imageFile, setImageFile] = useState(null);
const [imageRemoved, setImageRemoved] = useState(false);
  const fileRef = useRef(null);
  const topics = subjects.find((s) => s.name === v.subject)?.topics || [];
  const set = (k, val) => setV((p) => ({ ...p, [k]: val }));
  const setOpt = (i, val) => setV((p) => ({ ...p, options: p.options.map((x, j) => (j === i ? val : x)) }));

const onFile = (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    setErrors((p) => ({ ...p, image: 'Please choose an image file' }));
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    setErrors((p) => ({ ...p, image: 'Image must be under 2MB' }));
    return;
  }

  const r = new FileReader();

  r.onload = () => {
    set('image', r.result);
    setImageFile(file);
    setImageRemoved(false);
    setErrors((p) => ({ ...p, image: '' }));
  };

  r.readAsDataURL(file);
  e.target.value = '';
};

  const validate = () => {
    const e = {};
    if (!v.text.trim()) e.text = 'Question text is required';
    if (!v.topic) e.topic = 'Select a topic';
    v.options.forEach((x, i) => { if (!x.trim()) e[`o${i}`] = `Option ${L[i]} is required`; });
    if (!v.explanation.trim()) e.explanation = 'Add an explanation';
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const save = () => {
  if (validate()) {
    onSave({
      ...v,
      year: Number(v.year),
      imageFile,
      imageRemoved,
    });
  } else {
    setTab('edit');
  }
};

  return (
    <div>
      <Tabs value={tab} onChange={setTab} tabs={[{ value: 'edit', label: 'Edit' }, { value: 'preview', label: 'Preview' }]} />
      {tab === 'edit' ? (
        <div className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Select
  label="Examination"
  value={v.exam}
  onChange={(e) => set('exam', e.target.value)}
  options={examinations.map((exam) => ({
    value: exam.code,
    label: exam.name,
  }))}
/>
           <Select
  label="Year"
  value={v.year}
  onChange={(e) => set('year', e.target.value)}
  options={o(years)}
/>
            <Select label="Subject" value={v.subject} onChange={(e) => { set('subject', e.target.value); set('topic', ''); }} options={o(subjects.map((s) => s.name))} />
            <Select label="Topic" value={v.topic} onChange={(e) => set('topic', e.target.value)} placeholder="Select topic" options={o(topics)} error={errors.topic} />
          </div>
          <Textarea label="Question" rows={3} value={v.text} onChange={(e) => set('text', e.target.value)} error={errors.text} placeholder="Type the question…" />
          <div>
            <p className="mb-1.5 text-sm font-medium">Question image / diagram <span className="font-normal text-ink-muted">(optional)</span></p>
            {(v.image || v.imageId) ? (
              <div className="relative"><QuestionImage src={v.image} imageId={v.imageId} /><button onClick={() => {
  set('image', null);
  set('imageId', null);
  setImageFile(null);
  setImageRemoved(true);
}}className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow" aria-label="Remove image"><X className="h-4 w-4" /></button></div>
            ) : (
              <button type="button" onClick={() => fileRef.current?.click()} className="flex min-h-[96px] w-full flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-line text-sm text-ink-muted hover:border-brand hover:bg-surface-soft"><ImagePlus className="h-6 w-6" />Click to upload (PNG/JPG, max 2MB)</button>
            )}
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
            {errors.image && <p className="mt-1 text-xs text-danger">{errors.image}</p>}
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Options — select the correct answer</legend>
            <div className="space-y-3">
              {v.options.map((opt, i) => (
                <div key={i} className="flex items-start gap-3">
                  <button type="button" onClick={() => set('answer', i)} aria-label={`Mark option ${L[i]} as correct`} aria-pressed={v.answer === i}
                    className={cn('mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold', v.answer === i ? 'border-success bg-success text-white' : 'border-line text-ink-muted hover:border-success')}>
                    {v.answer === i ? <CheckCircle2 className="h-5 w-5" /> : L[i]}
                  </button>
                  <div className="flex-1"><Input placeholder={`Option ${L[i]}`} value={opt} onChange={(e) => setOpt(i, e.target.value)} error={errors[`o${i}`]} aria-label={`Option ${L[i]}`} /></div>
                </div>
              ))}
            </div>
          </fieldset>
          <Textarea label="Explanation" rows={3} value={v.explanation} onChange={(e) => set('explanation', e.target.value)} error={errors.explanation} placeholder="Explain why the answer is correct…" />
          <div className="max-w-xs"><Select label="Difficulty" value={v.difficulty} onChange={(e) => set('difficulty', e.target.value)} options={o(['Easy', 'Medium', 'Hard'])} /></div>
        </div>
      ) : (
        <div className="mt-5 rounded-lg border border-line bg-surface-soft p-5">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-ink-muted"><span>{v.exam} {v.year}</span>•<span>{v.subject}</span>•<span>{v.topic || 'No topic'}</span><StatusBadge status={v.difficulty} /></div>
          <p className="font-medium text-navy">{v.text || <span className="text-ink-muted">Question text will appear here…</span>}</p>
        <QuestionImage src={v.image} imageId={v.imageId} />
          <ul className="mt-3 space-y-2">{v.options.map((x, i) => <li key={i} className={cn('rounded-md border px-3 py-2.5 text-sm', v.answer === i ? 'border-success bg-green-50 font-semibold' : 'border-line bg-white')}>{L[i]}. {x || <span className="text-ink-muted">Option {L[i]}</span>}</li>)}</ul>
          <p className="mt-3 text-sm text-ink-muted"><strong className="text-navy">Explanation:</strong> {v.explanation || '—'}</p>
        </div>
      )}
      <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button onClick={save}>{initial ? 'Save changes' : 'Add question'}</Button>
      </div>
    </div>
  );
}
