
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import useSubjects from '../../hooks/useSubjects';
import useQuestionBank from '../../hooks/useQuestionBank';
import useExaminations from '../../hooks/useExaminations';

export default function MockExams() {
  const { items: subjects } = useSubjects();
  const { items: questionBank } = useQuestionBank();
  const { items: examinations } = useExaminations();

  const [selectedExam, setSelectedExam] = useState('JAMB-UTME');
  const [selectedSubjects, setSelectedSubjects] = useState(['English']);

  const currentExam = examinations.find(
    (exam) => exam.code === selectedExam
  );
const questionExamCode = {
  'JAMB-UTME': 'JAMB',
  'WAEC-SSCE': 'WAEC',
  'NECO-SSCE': 'NECO',
}[selectedExam] || selectedExam;

  const availableSubjects = subjects.filter((subject) =>
    questionBank.some(
      (question) =>
        question.exam === questionExamCode &&
        question.subject === subject.name
    )
  );

 const availableQuestions = questionBank.filter(
  (question) =>
    question.exam === questionExamCode &&
    selectedSubjects.includes(question.subject)
);

const requiredQuestions =
  selectedExam === 'JAMB-UTME'
    ? { English: 60, ...Object.fromEntries(
        selectedSubjects
          .filter((subject) => subject !== 'English')
          .map((subject) => [subject, 40])
      )}
    : Object.fromEntries(
        selectedSubjects.map((subject) => [subject, 40])
      );

const totalRequiredQuestions = Object.values(requiredQuestions).reduce(
  (total, count) => total + count,
  0
);
  return (
    <div className="container-page">
      <PageHeader
        title="Mock examinations"
        subtitle="Experience realistic examination conditions and test your readiness."
      />

      <Card className="mb-6">
        <label className="mb-2 block text-sm font-medium">
          Choose examination
        </label>

        <select
          value={selectedExam}
      onChange={(e) => {
  setSelectedExam(e.target.value);
  setSelectedSubjects(
    e.target.value === 'JAMB-UTME' ? ['English'] : []
  );
}}
          className="w-full rounded-lg border border-border bg-white p-3 text-sm"
        >
          {examinations.map((exam) => (
            <option key={exam.code} value={exam.code}>
              {exam.name}
            </option>
          ))}
        </select>
      </Card>

      <Card className="mb-6">
      <h3 className="mb-3 font-semibold">Choose subjects</h3>

{selectedExam === 'JAMB-UTME' && (
  <p className="mb-3 text-sm text-ink-muted">
    English is compulsory. Select 3 additional subjects.
    ({selectedSubjects.filter((s) => s !== 'English').length}/3 selected)
  </p>
)}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {availableSubjects.map((subject) => (
            <label
              key={subject.name}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-border p-3"
            >
              <input
                type="checkbox"
                checked={selectedSubjects.includes(subject.name)}
  disabled={
  selectedExam === 'JAMB-UTME' &&
  subject.name !== 'English' &&
  selectedSubjects.filter((s) => s !== 'English').length >= 3 &&
  !selectedSubjects.includes(subject.name)
}
                onChange={(e) => {
                 setSelectedSubjects((previous) => {
  if (e.target.checked) {
    if (
      selectedExam === 'JAMB-UTME' &&
      previous.filter((name) => name !== 'English').length >= 3
    ) {
      return previous;
    }

    return [...previous, subject.name];
  }

  return previous.filter((name) => name !== subject.name);
});
                }}
              />
              <span className="text-sm">{subject.name}</span>
            </label>
          ))}
        </div>

        {availableSubjects.length === 0 && (
          <p className="text-sm text-ink-muted">
            No questions are currently available for this examination.
          </p>
        )}
      </Card>

      <Card className="mb-6">
        <h3 className="font-semibold">Your mock examination</h3>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-ink-muted">Selected subjects</p>
            <p className="mt-1 text-xl font-semibold">
              {selectedSubjects.length}
            </p>
          </div>

          <div>
            <p className="text-sm text-ink-muted">Available questions</p>
            <p className="mt-1 text-xl font-semibold">
              {availableQuestions.length}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm text-ink-muted">
          {currentExam?.name || selectedExam} mock examination
        </p>
      </Card>

      <div className="mb-6">
        <Button
          as={Link}
        disabled={
  (selectedExam === 'JAMB-UTME' && selectedSubjects.length !== 4) ||
  (selectedExam !== 'JAMB-UTME' && selectedSubjects.length === 0) ||
  availableQuestions.length === 0
}
          to={`/cbt/mock?exam=${questionExamCode}&title=${encodeURIComponent(
            `${selectedExam} Mock Examination`
          )}&subjects=${selectedSubjects.join(',')}&minutes=${selectedExam === 'JAMB-UTME' ? 120 : 90}&count=${totalRequiredQuestions}`}
        >
          <Play className="h-4 w-4" />
          Start mock examination
        </Button>
      </div>

      <p className="text-sm text-ink-muted">
        Rules: The timer starts immediately. Answers are submitted
        automatically when the time runs out.
      </p>
    </div>
  );
}
