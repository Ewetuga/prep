import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailCheck, ArrowLeft } from 'lucide-react';
import Input from '../../components/forms/Input';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { required, email, compose } from '../../utils/validators';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm({ email: '' }, { email: compose(required, email) });
  if (sent) {
    return (
      <div className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-success"><MailCheck className="h-7 w-7" /></span>
        <h3 className="mt-4 text-2xl">Check your email</h3>
        <p className="mt-2 text-sm text-ink-muted">If an account exists for <strong>{values.email}</strong>, a reset link would be sent. (Demo only — no email is sent.)</p>
        <Button as={Link} to="/login" className="mt-6 w-full">Back to log in</Button>
      </div>
    );
  }
  return (
    <>
      <h3 className="text-2xl">Forgot your password?</h3>
      <p className="mt-1 text-sm text-ink-muted">Enter your email and we will send you a reset link.</p>
      <form onSubmit={handleSubmit(() => setSent(true))} className="mt-6 space-y-4" noValidate>
        <Input label="Email address" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} />
        <Button type="submit" className="w-full" size="lg">Send reset link</Button>
      </form>
      <Link to="/login" className="mt-6 flex items-center justify-center gap-1 text-sm font-semibold text-brand hover:underline"><ArrowLeft className="h-4 w-4" />Back to log in</Link>
    </>
  );
}
