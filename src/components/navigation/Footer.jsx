import { Link } from 'react-router-dom';
import Logo from '../common/Logo';
import { publicNav } from '../../data/navigation';

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo light />
          <p className="mt-2 text-sm">Practise. Learn. Improve.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {publicNav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}
        </ul>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} PrepUp. All rights reserved.</div>
    </footer>
  );
}
