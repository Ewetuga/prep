import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Search, Pencil, Trash2, Eye, ImageIcon, FilterX, Upload, RotateCcw, AlertTriangle } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import StatusBadge from '../../components/common/StatusBadge';
import Pagination from '../../components/common/Pagination';
import Select from '../../components/forms/Select';
import Input from '../../components/forms/Input';
import Drawer from '../../components/common/Drawer';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import QuestionForm from '../../components/dashboard/QuestionForm';
import QuestionImage from '../../components/common/QuestionImage';
import DemoBanner from '../../components/common/DemoBanner';
import ImportQuestionsDrawer from '../../components/dashboard/import/ImportQuestionsDrawer';
import useQuestionBank from '../../hooks/useQuestionBank';
import useSubjects from '../../hooks/useSubjects';
import useExaminations from '../../hooks/useExaminations';
import { saveImage, deleteImage } from '../../utils/imageDatabase';

const PAGE = 8;
const opt = (a) => a.map((v) => ({ value: v, label: v }));
const empty = { q: '', exam: '', year: '', subject: '', topic: '', difficulty: '' };

export default function Questions() {
  const { items, setItems, reset, storageFull } = useQuestionBank();
  const { items: subjects } = useSubjects();
const { items: examinations } = useExaminations();
  const [importing, setImporting] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [f, setF] = useState(empty);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null); // null | 'new' | question
  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const set = (k) => (e) => { setF((p) => ({ ...p, [k]: e.target.value, ...(k === 'subject' ? { topic: '' } : {}) })); setPage(1); };
  const topics = [...new Set([
    ...(f.subject ? subjects.find((s) => s.name === f.subject).topics : subjects.flatMap((s) => s.topics)),
    ...items.filter((x) => !f.subject || x.subject === f.subject).map((x) => x.topic), // topics that came from imports
  ])].sort();
  const years = [...new Set(items.map((x) => String(x.year)))].sort().reverse();
  const list = useMemo(() => items.filter((x) =>
    (!f.exam || x.exam === f.exam) && (!f.year || String(x.year) === f.year) && (!f.subject || x.subject === f.subject) &&
    (!f.topic || x.topic === f.topic) && (!f.difficulty || x.difficulty === f.difficulty) &&
   (!f.q || [
  x.text,
  ...(x.options || []),
  x.explanation,
  x.subject,
  x.topic,
  x.exam,
].some((value) => String(value || '').toLowerCase().includes(f.q.toLowerCase())))), [items, f]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const shown = list.slice((Math.min(page, pages) - 1) * PAGE, Math.min(page, pages) * PAGE);
  const active = Object.values(f).some(Boolean);
  const safePage = Math.min(page, pages);

const importQuestions = async (qs) => {
  try {
    const start = Math.max(0, ...items.map((x) => Number(x.id) || 0)) + 1;

    const imported = await Promise.all(
      qs.map(async (q, i) => {
        const id = start + i;
     const imageUrl = q.image || q.image_url || '';
const imageId = imageUrl ? `question-${id}` : null;

        if (imageId) {
        const response = await fetch(imageUrl);
          const blob = await response.blob();
          await saveImage(imageId, blob);
        }

        return {
          ...q,
          id,
          image: null,
          imageId,
        };
      })
    );

    setItems((p) => [...imported, ...p]);
    setPage(1);
    setF(empty);
    toast.success(`${imported.length} questions imported`);

    return true;
  } catch (error) {
    console.error('Question import failed:', error);
    toast.error('Import failed. Please try again.');
    return false;
  }
};


const attachImages = async (map) => {
  try {
    const updates = await Promise.all(
      Object.entries(map).map(async ([id, dataUrl]) => {
        const imageId = `question-${id}`;
        const response = await fetch(dataUrl);
        const blob = await response.blob();

        await saveImage(imageId, blob);

        return [Number(id), imageId];
      })
    );

    const imageIds = Object.fromEntries(updates);

    setItems((p) =>
      p.map((x) =>
        imageIds[x.id]
          ? { ...x, image: null, imageId: imageIds[x.id] }
          : x
      )
    );

    toast.success(`${updates.length} images attached`);
  } catch (error) {
    console.error('Image attachment failed:', error);
    toast.error('Could not attach images. Please try again.');
  }
};

const save = async (data) => {
  try {
    const isNew = editing === 'new';
    const id = isNew
      ? Math.max(0, ...items.map((x) => Number(x.id) || 0)) + 1
      : editing.id;

    const { imageFile, imageRemoved, ...questionData } = data;

    let imageId = isNew ? null : editing.imageId || null;

    if (imageFile) {
      imageId = `question-${id}`;
      await saveImage(imageId, imageFile);

      if (!isNew && editing.imageId && editing.imageId !== imageId) {
        await deleteImage(editing.imageId);
      }

      questionData.image = null;
    } else if (imageRemoved) {
      if (imageId) await deleteImage(imageId);
      imageId = null;
      questionData.image = null;
    }

    const updatedQuestion = {
      ...questionData,
      id,
      imageId,
    };

    if (isNew) {
      setItems((p) => [updatedQuestion, ...p]);
      toast.success('Question added');
    } else {
      setItems((p) =>
        p.map((x) => (x.id === id ? { ...x, ...updatedQuestion } : x))
      );
      toast.success('Question updated');
    }

    setEditing(null);
  } catch (error) {
    console.error('Question save failed:', error);
    toast.error('Could not save the question image. Please try again.');
  }
};
  return (
    <div className="container-page">
      <DemoBanner>Demo question bank — changes are saved in this browser (localStorage) only, never to a database.</DemoBanner>
      {storageFull && <div className="mb-4 flex items-start gap-2 rounded-md border border-warning/40 bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />Browser storage is full, so recent changes will be lost on refresh. Delete some questions or images.</div>}
      <PageHeader title="Question bank" subtitle={`${items.length} questions across ${subjects.length} subjects`} actions={<><Button variant="ghost" onClick={() => setResetting(true)} aria-label="Reset demo data"><RotateCcw className="h-4 w-4" /><span className="hidden lg:inline">Reset demo data</span></Button><Button variant="secondary" onClick={() => setImporting(true)}><Upload className="h-4 w-4" />Import questions</Button><Button onClick={() => setEditing('new')}><Plus className="h-4 w-4" />Add question</Button></>} />
      <Card className="mb-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative sm:col-span-2"><Search className="pointer-events-none absolute left-3 top-[38px] h-4 w-4 text-ink-muted" /><Input label="Search" className="pl-9" placeholder="Search question text…" value={f.q} onChange={set('q')} /></div>
        <Select
  label="Exam"
  placeholder="All"
  options={examinations.map((exam) => ({
    value: exam.code,
    label: exam.name,
  }))}
  value={f.exam}
  onChange={set('exam')}
/>
          <Select label="Year" placeholder="All" options={opt(years)} value={f.year} onChange={set('year')} />
          <Select label="Subject" placeholder="All" options={opt(subjects.map((s) => s.name))} value={f.subject} onChange={set('subject')} />
          <Select label="Topic" placeholder="All" options={opt(topics)} value={f.topic} onChange={set('topic')} />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="max-w-[180px] flex-1"><Select aria-label="Difficulty" placeholder="Any difficulty" options={opt(['Easy', 'Medium', 'Hard'])} value={f.difficulty} onChange={set('difficulty')} /></div>
          {active && <Button variant="ghost" size="sm" onClick={() => { setF(empty); setPage(1); }}><FilterX className="h-4 w-4" />Clear filters</Button>}
        </div>
      </Card>

      {shown.length === 0 ? <EmptyState title="No questions found" description="Adjust your filters or add a new question." action={<Button onClick={() => setEditing('new')}>Add question</Button>} /> : (
        <>
          <div className="hidden overflow-x-auto rounded-lg border border-line bg-white md:block">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="bg-surface-soft text-xs uppercase tracking-wide text-ink-muted"><tr>{['#', 'Question', 'Exam / Year', 'Subject / Topic', 'Level', 'Actions'].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-line">
                {shown.map((x) => (
                  <tr key={x.id} className="hover:bg-surface-soft">
                    <td className="px-4 py-3 text-ink-muted">{x.id}</td>
                    <td className="max-w-sm px-4 py-3"><p className="line-clamp-2 font-medium text-navy">{x.text}</p>{(x.image || x.imageId) && <span className="mt-1 inline-flex items-center gap-1 text-xs text-brand"><ImageIcon className="h-3.5 w-3.5" />Has diagram</span>}</td>
                    <td className="px-4 py-3"><Badge tone="brand">{x.exam}</Badge> <span className="text-ink-muted">{x.year}</span></td>
                    <td className="px-4 py-3">{x.subject}<p className="text-xs text-ink-muted">{x.topic}</p></td>
                    <td className="px-4 py-3"><StatusBadge status={x.difficulty} /></td>
                    <td className="px-4 py-3"><div className="flex gap-1">
                      <button onClick={() => setViewing(x)} aria-label="Preview" className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-blue"><Eye className="h-4 w-4" /></button>
                      <button onClick={() => setEditing(x)} aria-label="Edit" className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface-blue"><Pencil className="h-4 w-4" /></button>
                      <button onClick={() => setDeleting(x)} aria-label="Delete" className="flex h-9 w-9 items-center justify-center rounded-md text-danger hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 md:hidden">
            {shown.map((x) => (
              <Card key={x.id}>
                <div className="flex flex-wrap gap-1.5"><Badge tone="brand">{x.exam} {x.year}</Badge><Badge>{x.subject}</Badge><StatusBadge status={x.difficulty} /></div>
                <p className="mt-2 line-clamp-3 font-medium text-navy">{x.text}</p>
                <div className="mt-3 flex gap-2"><Button size="sm" variant="secondary" onClick={() => setViewing(x)}>Preview</Button><Button size="sm" variant="secondary" onClick={() => setEditing(x)}>Edit</Button><Button size="sm" variant="ghost" className="text-danger" onClick={() => setDeleting(x)}>Delete</Button></div>
              </Card>
            ))}
          </div>
        </>
      )}
      <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row"><p className="text-sm text-ink-muted">Showing {shown.length} of {list.length}</p>{list.length > PAGE && <Pagination page={safePage} totalPages={pages} onChange={setPage} />}</div>

      <ImportQuestionsDrawer open={importing} onClose={() => setImporting(false)} existing={items} onImport={importQuestions} onAttachImages={attachImages} />
      <ConfirmDialog open={resetting} onClose={() => setResetting(false)} danger title="Reset demo data?" confirmLabel="Reset" message="This removes your added, edited and imported questions and restores the original 20 sample questions."
        onConfirm={() => { reset(); setPage(1); setF(empty); toast.success('Demo data reset'); }} />
      <Drawer open={!!editing} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add question' : 'Edit question'}>
        {editing && <QuestionForm key={editing === 'new' ? 'new' : editing.id} initial={editing === 'new' ? null : editing} onSave={save} onCancel={() => setEditing(null)} />}
      </Drawer>
      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Question preview">
        {viewing && <div><p className="text-xs text-ink-muted">{viewing.exam} {viewing.year} • {viewing.subject} • {viewing.topic}</p><p className="mt-2 font-medium text-navy">{viewing.text}</p><QuestionImage src={viewing.image} imageId={viewing.imageId} />
          <ul className="mt-3 space-y-2">{viewing.options.map((o, i) => <li key={i} className={`rounded-md border px-3 py-2 text-sm ${i === viewing.answer ? 'border-success bg-green-50 font-semibold' : 'border-line'}`}>{'ABCD'[i]}. {o}</li>)}</ul>
          <p className="mt-3 text-sm text-ink-muted"><strong className="text-navy">Explanation:</strong> {viewing.explanation}</p></div>}
      </Modal>
    <ConfirmDialog
  open={!!deleting}
  onClose={() => setDeleting(null)}
  danger
  title="Delete question?"
  confirmLabel="Delete"
  message="This removes the question and its stored image."
  onConfirm={async () => {
    try {
      if (deleting.imageId) {
        await deleteImage(deleting.imageId);
      }

      setItems((p) => p.filter((x) => x.id !== deleting.id));
      toast.success('Question deleted');
      setDeleting(null);
    } catch (error) {
      console.error('Question deletion failed:', error);
      toast.error('Could not delete the question. Please try again.');
    }
  }}
/>
    </div>
  );
}