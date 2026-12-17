import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Drawer({ open, onClose, title, children, width = 'max-w-3xl' }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-navy/60" onClick={onClose} />
      <div className={`relative flex h-full w-full ${width} flex-col bg-white shadow-pop`}>
        <div className="flex items-center justify-between border-b border-line px-5 py-4"><h3 className="text-lg">{title}</h3><button onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-surface-blue"><X className="h-5 w-5" /></button></div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}
