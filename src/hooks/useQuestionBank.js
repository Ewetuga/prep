import { useCallback, useEffect, useState } from 'react';
import { questionBank } from '../data/mock';

const STORAGE_KEY = 'prepup_demo_questions_v1';

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) { const parsed = JSON.parse(raw); if (Array.isArray(parsed)) return parsed; }
  } catch { /* corrupted or unavailable storage: fall back to sample data */ }
  return questionBank;
}

// Demo-only question store persisted in localStorage (no backend / database).
export default function useQuestionBank() {
  const [items, setItems] = useState(load);
  const [storageFull, setStorageFull] = useState(false);

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); setStorageFull(false); }
    catch { setStorageFull(true); }
  }, [items]);

  const reset = useCallback(() => {
    try { window.localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setItems(questionBank);
  }, []);

  return { items, setItems, reset, storageFull };
}
