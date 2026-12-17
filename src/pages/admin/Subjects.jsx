
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, BookOpen } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/forms/Input';
import useSubjects from '../../hooks/useSubjects';
import useQuestionBank from '../../hooks/useQuestionBank';

export default function Subjects() {
  const { items: list, setItems } = useSubjects();
  const { items: questions } = useQuestionBank();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [topics, setTopics] = useState('');
  const [err, setErr] = useState('');

  const add = () => {
    if (!name.trim()) {
      setErr('Subject name is required');
      return;
    }

    if (list.some((s) => s.name.toLowerCase() === name.trim().toLowerCase())) {
      setErr('This subject already exists');
      return;
    }

    setItems((p) => [
      ...p,
      {
        name: name.trim(),
        topics: topics.split(',').map((t) => t.trim()).filter(Boolean),
        color: 'bg-slate-100 text-slate-700',
      },
    ]);

    toast.success('Subject added');
    setOpen(false);
    setName('');
    setTopics('');
    setErr('');
  };

  return (
    <div className="container-page">
      <DemoBanner />
      <PageHeader
        title="Subjects"
        subtitle="Subjects and their topics."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Add subject
          </Button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((s) => (
          <Card key={s.name}>
            <div className="flex items-center gap-3">
              <span className={`flex h-10 w-10 items-center justify-center rounded-md ${s.color}`}>
                <BookOpen className="h-5 w-5" />
              </span>
              <div>
                <h4>{s.name}</h4>
                <p className="text-xs text-ink-muted">
                  {questions.filter((q) => q.subject === s.name).length} questions • {s.topics.length} topics
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.topics.map((t) => (
                <span key={t} className="rounded-full bg-surface-blue px-2.5 py-0.5 text-xs font-medium text-brand">
                  {t}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add subject"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={add}>Add subject</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Subject name" value={name} onChange={(e) => { setName(e.target.value); setErr(''); }} error={err} />
          <Input label="Topics" hint="Separate topics with commas" value={topics} onChange={(e) => setTopics(e.target.value)} />
        </div>
      </Modal>
    </div>
  );
}
