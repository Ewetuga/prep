
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'prepup_demo_exam_years_v1';

const defaultYears = ['2024', '2023', '2022', '2021', '2020', '2019'];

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

  return defaultYears;
}

export default function useExamYears() {
  const [items, setItems] = useState(loadYears);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  return { items, setItems };
}
