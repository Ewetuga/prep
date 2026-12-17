import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Input from '../../components/forms/Input';
import PasswordInput from '../../components/forms/PasswordInput';
import Checkbox from '../../components/forms/Checkbox';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { required, email, compose } from '../../utils/validators';
import { useAuth } from '../../context/AuthContext';
export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm(
    { email: '', password: '', remember: true },
    { email: compose(required, email), password: required }
  );
const onSubmit = () => {
  const demoAccounts = {
    'admin@prepup.com.ng': { role: 'admin', name: 'PrepUp Admin' },
    'partner@prepup.com.ng': { role: 'partner', name: 'PrepUp Partner' },
    'student@prepup.com.ng': { role: 'student', name: 'PrepUp Student' },
  };

  const account = demoAccounts[values.email.trim().toLowerCase()];

  if (!account || values.password !== 'PrepUp@123') {
    toast.error('Invalid email or password.');
    return;
  }

  login({
    ...account,
    email: values.email.trim().toLowerCase(),
  });

  toast.success('Login successful!');

  const dashboardRoutes = {
    admin: '/admin',
    partner: '/partner',
    student: '/dashboard',
  };

  navigate(dashboardRoutes[account.role]);
};
  return (
    <>
      <h3 className="text-2xl">Welcome back</h3>
      <p className="mt-1 text-sm text-ink-muted">Log in to continue your preparation.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <Input label="Email address" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} />
        <PasswordInput label="Password" name="password" autoComplete="current-password" placeholder="Enter your password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={errors.password} />
        <div className="flex items-center justify-between">
          <Checkbox label="Remember me" name="remember" checked={values.remember} onChange={handleChange} />
          <Link to="/forgot-password" className="text-sm font-semibold text-brand hover:underline">Forgot password?</Link>
        </div>
        <Button type="submit" className="w-full" size="lg">Log in</Button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-muted">New to PrepUp? <Link to="/register" className="font-semibold text-brand hover:underline">Create an account</Link></p>
      <p className="mt-4 rounded-md bg-surface-soft p-3 text-center text-xs text-ink-muted">PREPUP</p>
    </>
  );
}
