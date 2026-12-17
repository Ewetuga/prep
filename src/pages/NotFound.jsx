import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-soft px-4 text-center">
      <p className="text-6xl font-extrabold text-brand">404</p>
      <h2 className="mt-2">Page not found</h2>
      <p className="mt-2 text-ink-muted">The page you are looking for does not exist.</p>
      <Button as={Link} to="/" className="mt-6">Back to home</Button>
    </div>
  );
}
