
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, CalendarDays } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import DemoBanner from '../../components/common/DemoBanner';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/forms/Input';

const STORAGE_KEY = 'prepup_demo_exam_years_v1';

function loadYears() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.error('Could not load exam years:', error);
  }

  return ['2024', '2023', '2022', '2021', '2020', '2019'];
}

export default function ExamYears() {
  const [years, setYears] = useState(loadYears);
  const [year, setYear] = useState('');

  const addYear = () => {
    const value = year.trim();

    if (!/^\d{4}$/.test(value)) {
      toast.error('Enter a valid four-digit year');
      return;
    }

    if (years.includes(value)) {
      toast.error('This year already exists');
      return;
    }

    const updated = [...years, value].sort((a, b) => Number(b) - Number(a));

    setYears(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setYear('');
    toast.success('Exam year added');
  };

  const removeYear = (value) => {
    const updated = years.filter((y) => y !== value);
    setYears(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    toast.success('Exam year removed');
  };

  return (
    <div className="container-page">
      <DemoBanner />

      <PageHeader
        title="Exam Years"
        subtitle="Manage the years available when adding examination questions."
      />

      <Card>
        <h4 className="mb-3">Add examination year</h4>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <Input
              label="Year"
              placeholder="e.g. 2027"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </div>

          <div className="sm:pt-6">
            <Button onClick={addYear}>
              <Plus className="h-4 w-4" />
              Add year
            </Button>
          </div>
        </div>
      </Card>

      <div className="mt-5">
        <Card>
          <div className="mb-4 flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-brand" />
            <h4>Available examination years ({years.length})</h4>
          </div>

          <div className="space-y-2">
            {years.map((y) => (
              <div
                key={y}
                className="flex items-center justify-between rounded-lg border border-line p-3"
              >
                <span className="font-semibold">{y}</span>

                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => removeYear(y)}
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
