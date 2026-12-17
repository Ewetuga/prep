import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import useDisclosure from '../../hooks/useDisclosure';
import useOnClickOutside from '../../hooks/useOnClickOutside';

export default function DropdownMenu({ label, items, align = 'right' }) {
  const ref = useRef(null);
  const { isOpen, toggle, close } = useDisclosure();
  useOnClickOutside(ref, close);
  return (
    <div className="relative" ref={ref}>
      <button onClick={toggle} aria-haspopup="menu" aria-expanded={isOpen}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-line bg-white px-3 text-sm font-medium hover:bg-surface-soft">
        {label}<ChevronDown className="h-4 w-4" />
      </button>
      {isOpen && (
        <div role="menu" className={`absolute z-30 mt-2 w-48 overflow-hidden rounded-md border border-line bg-white py-1 shadow-pop ${align === 'right' ? 'right-0' : 'left-0'}`}>
          {items.map((it) => (
            <button key={it.label} role="menuitem" onClick={() => { it.onClick?.(); close(); }}
              className="flex min-h-[44px] w-full items-center px-4 text-left text-sm hover:bg-surface-blue">{it.label}</button>
          ))}
        </div>
      )}
    </div>
  );
}
