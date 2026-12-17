
import { useEffect, useState } from 'react';
import { examsAdmin as defaultExams } from '../data/mock';

const STORAGE_KEY = 'prepup_demo_examinations_v1';

function loadExaminations() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);
   if (Array.isArray(parsed)) {
  return parsed.map((exam) => ({
    ...exam,
    subjectNames: Array.isArray(exam.subjectNames)
      ? exam.subjectNames
      : [],
  }));
}
    }
  } catch (error) {
    console.error('Could not load examinations:', error);
  }

  return defaultExams.map((exam) => ({
    ...exam,
    code: exam.code || getExamCode(exam.name),
  }));
}

export function getExamCode(name) {
  return name
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function useExaminations() {
  const [items, setItems] = useState(loadExaminations);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  return { items, setItems };
}
