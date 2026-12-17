import { Link } from 'react-router-dom';

export default function Logo({ to = '/', light = false }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2" aria-label="PrepUp home">
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand text-sm font-extrabold text-white">PU</span>
      <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>PrepUp</span>
    </Link>
  );
}
