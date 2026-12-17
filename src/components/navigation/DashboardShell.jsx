import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import Logo from '../common/Logo';
import NavItems from './NavItems';

// Shared sidebar + topbar shell used by Student, Admin and Partner layouts.
export default function DashboardShell({ nav, roleLabel, homePath }) {
  const [open, setOpen] = useState(false);
  const sidebar = (
    <div className="flex h-full flex-col bg-navy p-4">
      <div className="mb-6 flex items-center justify-between">
        <Logo to={homePath} light />
        <button className="flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
      </div>
      <div className="flex-1 overflow-y-auto"><NavItems items={nav} onNavigate={() => setOpen(false)} /></div>
      <Link to="/login" className="mt-4 flex min-h-[44px] items-center gap-3 rounded-md px-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white"><LogOut className="h-5 w-5" />Log out</Link>
    </div>
  );
  return (
    <div className="min-h-screen bg-surface-soft">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw]">{sidebar}</aside>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-white px-4 sm:px-6">
          <button className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-surface-blue lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-6 w-6" /></button>
          <span className="text-sm font-semibold text-navy">{roleLabel}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-light text-xs font-bold text-brand">PU</span>
        </header>
        <main className="py-6"><Outlet /></main>
      </div>
    </div>
  );
}
