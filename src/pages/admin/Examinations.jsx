import { useState } from 'react';
import { Plus } from 'lucide-react';
import Input from '../../components/forms/Input';
import Modal from '../../components/common/Modal';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { questionBank } from '../../data/mock';
import useExaminations, { getExamCode } from '../../hooks/useExaminations';
import useSubjects from '../../hooks/useSubjects';
export default function Examinations() {
  const { items: rows, setItems: setRows } = useExaminations();
  const { items: availableSubjects } = useSubjects();
const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [target, setTarget] = useState(null);
  const [editingExam, setEditingExam] = useState(null);
const [deleteTarget, setDeleteTarget] = useState(null);
  const [showModal, setShowModal] = useState(false);
const [examName, setExamName] = useState('');

  const toggle = () => { setRows((p) => p.map((r) => (r.id === target.id ? { ...r, status: r.status === 'Published' ? 'Draft' : 'Published' } : r))); toast.success('Status updated'); };

  const startEditing = (exam) => {
  setEditingExam(exam);
  setExamName(exam.name);
  setSelectedSubjects(exam.subjectNames || []);
  setShowModal(true);
};

const updateExamination = () => {
  const name = examName.trim();

  if (!name) {
    toast.error('Enter an examination name');
    return;
  }

  if (selectedSubjects.length === 0) {
    toast.error('Select at least one subject');
    return;
  }

  const code = getExamCode(name);

  if (rows.some((exam) => exam.code === code && exam.id !== editingExam.id)) {
    toast.error('Another examination already has this name');
    return;
  }

  setRows((previous) =>
    previous.map((exam) =>
      exam.id === editingExam.id
        ? {
            ...exam,
            name,
            code,
            subjects: selectedSubjects.length,
            subjectNames: selectedSubjects,
          }
        : exam
    )
  );

  setEditingExam(null);
  setExamName('');
  setSelectedSubjects([]);
  setShowModal(false);
  toast.success('Examination updated');
};
const deleteExamination = () => {
  setRows((previous) =>
    previous.filter((exam) => exam.id !== deleteTarget.id)
  );

  setDeleteTarget(null);
  toast.success('Examination deleted. Questions were preserved.');
};
const addExamination = () => {
  const name = examName.trim();

  if (!name) {
    toast.error('Enter an examination name');
    return;
  }
if (selectedSubjects.length === 0) {
  toast.error('Select at least one subject');
  return;
}
  const code = getExamCode(name);

  if (rows.some((exam) => exam.code === code)) {
    toast.error('This examination already exists');
    return;
  }

  const newExam = {
    id: Date.now(),
    name,
    code,
    subjects: selectedSubjects.length,
subjectNames: selectedSubjects,
    questions: 0,
    status: 'Draft',
  };

  setRows((previous) => [...previous, newExam]);
  setExamName('');
setSelectedSubjects([]);
  setShowModal(false);
  toast.success('Examination added');
};

  return (
    <div className="container-page">
      <DemoBanner />
   <PageHeader
  title="Examinations"
  subtitle="Control which exams are visible to students."
  actions={
    <Button
  onClick={editingExam ? updateExamination : addExamination}
  className="w-full"
>
  {editingExam ? 'Save Changes' : 'Add Examination'}
</Button>
  }
/>

<Modal
  open={showModal}
  onClose={() => setShowModal(false)}
  title="Add Examination"
>
  <div className="space-y-4">
    <Input
      label="Examination Name"
      placeholder="e.g. Common Entrance"
      value={examName}
      onChange={(e) => setExamName(e.target.value)}
    />

  <div>
  <p className="mb-2 text-sm font-medium text-ink">
    Select Subjects
  </p>

  <div className="grid grid-cols-2 gap-3">
    {availableSubjects.map((subject) => (
      <label key={subject.name} className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={selectedSubjects.includes(subject.name)}
          onChange={(e) => {
            setSelectedSubjects((previous) =>
              e.target.checked
                ? [...previous, subject.name]
                : previous.filter((name) => name !== subject.name)
            );
          }}
        />
        {subject.name}
      </label>
    ))}
  </div>
</div>
    <Button onClick={addExamination} className="w-full">
      Add Examination
    </Button>
  </div>
</Modal>

      <Table rows={rows} columns={[
        { key: 'name', header: 'Examination', render: (r) => <span className="font-medium text-navy">{r.name}</span> },
        { key: 'subjects', header: 'Subjects' },
        { key: 'questions', header: 'Questions', render: (r) => questionBank.filter((q) => r.name.startsWith(q.exam)).length },
        { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    {
  key: 'edit',
  header: 'Edit',
  render: (r) => (
    <Button size="sm" variant="secondary" onClick={() => startEditing(r)}>
      Edit
    </Button>
  ),
},
{
  key: 'delete',
  header: 'Delete',
  render: (r) => (
    <Button
      size="sm"
      variant="danger"
      onClick={() => setDeleteTarget(r)}
    >
      Delete
    </Button>
  ),
},
{
  key: 'a',
  header: '',
  render: (r) => (
    <Button size="sm" variant="secondary" onClick={() => setTarget(r)}>
      {r.status === 'Published' ? 'Unpublish' : 'Publish'}
    </Button>
  ),
},
      ]} />
      <ConfirmDialog open={!!target} onClose={() => setTarget(null)} onConfirm={toggle} title={`${target?.status === 'Published' ? 'Unpublish' : 'Publish'} ${target?.name}?`} message="This changes visibility in the sample data only." confirmLabel="Confirm" />

        <ConfirmDialog
  open={!!deleteTarget}
  onClose={() => setDeleteTarget(null)}
  onConfirm={deleteExamination}
  title={`Delete ${deleteTarget?.name}?`}
  message="This will remove the examination from PrepUp. Its questions will be preserved."
  confirmLabel="Delete"
 />
    </div>
  );
}
