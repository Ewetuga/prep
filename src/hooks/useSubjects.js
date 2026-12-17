import { useEffect, useState } from 'react';
import { subjects as defaultSubjects } from '../data/mock';

const STORAGE_KEY = 'prepup_demo_subjects_v1';

function loadSubjects() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.error('Could not load subjects:', error);
  }

  return defaultSubjects;
}

export default function useSubjects() {
  const [items, setItems] = useState(loadSubjects);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  return { items, setItems };
}