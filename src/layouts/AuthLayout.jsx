import { Outlet } from 'react-router-dom';
import Logo from '../components/common/Logo';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-soft px-4 py-10">
      <Logo />
      <div className="mt-6 w-full max-w-md rounded-xl border border-line bg-white p-6 shadow-card sm:p-8"><Outlet /></div>
    </div>
  );
}
