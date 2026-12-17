import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../common/Logo';
import Button from '../common/Button';
import NavItems from './NavItems';
import useDisclosure from '../../hooks/useDisclosure';
import { publicNav } from '../../data/navigation';

export default function Navbar() {
  const { isOpen, toggle, close } = useDisclosure();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />
        <div className="hidden lg:block"><NavItems items={publicNav} variant="top" /></div>
        <div className="hidden items-center gap-2 lg:flex">
          <Button as={Link} to="/login" variant="ghost">Log in</Button>
          <Button as={Link} to="/register">Get started</Button>
        </div>
        <button onClick={toggle} className="flex h-11 w-11 items-center justify-center rounded-md hover:bg-surface-blue lg:hidden" aria-label="Toggle menu" aria-expanded={isOpen}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {isOpen && (
        <div className="border-t border-line bg-white px-4 pb-4 pt-2 lg:hidden">
          <NavItems items={publicNav} variant="top" onNavigate={close} />
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button as={Link} to="/login" variant="secondary" onClick={close}>Log in</Button>
            <Button as={Link} to="/register" onClick={close}>Get started</Button>
          </div>
        </div>
      )}
    </header>
  );
}
