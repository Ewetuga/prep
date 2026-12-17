import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { plans } from '../../data/mock';
import toast from 'react-hot-toast';
import Input from '../../components/forms/Input';
import Select from '../../components/forms/Select';
import PasswordInput from '../../components/forms/PasswordInput';
import Checkbox from '../../components/forms/Checkbox';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { useAuth } from '../../context/AuthContext';
import { required, email, phone, minLength, matches, compose } from '../../utils/validators';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
const [selectedPlan, setSelectedPlan] = useState(null);
  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm(
{ name: '', email: '', phone: '', exams: [], referral: '', password: '', confirm: '', terms: false },
    {
  name: required, email: compose(required, email), phone: compose(required, phone), exams: required,
referral: () => '',
      password: compose(required, minLength(8)), confirm: compose(required, matches('password', 'Passwords do not match')),
      terms: (v) => (v ? '' : 'You must accept the terms to continue'),
    }
  );
  const strength = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(values.password)).length;
const onSubmit = () => {
  if (!selectedPlan) {
    toast.error('Please select a subscription plan.');
    return;
  }

  const isFreeTrial = selectedPlan.id === 'trial';

  register({
    name: values.name,
    email: values.email,
    phone: values.phone,
    exams: values.exams,
    referral: values.referral,
    role: 'student',
    plan: selectedPlan.id,
    subscriptionStatus: isFreeTrial ? 'active' : 'pending',
    paymentStatus: isFreeTrial ? 'not_required' : 'pending',
  });

  if (isFreeTrial) {
    toast.success('Your 7-day free trial has started!');
    navigate('/dashboard');
  } else {
    toast.success(`${selectedPlan.name} selected. Payment is pending.`);
    navigate('/dashboard/subscription');
  }
};
  return (
    <>
      <h3 className="text-2xl">Create your account</h3>
<p className="mt-1 text-sm text-ink-muted">
  {selectedPlan
    ? selectedPlan.id === 'trial'
      ? 'Start your 7-day free trial. No payment needed.'
      : `You selected ${selectedPlan.name}. Payment will be required to activate your plan.`
    : 'Please select a subscription plan to continue.'}
</p>
 
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <Input label="Full name" name="name" autoComplete="name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={errors.name} />
        <Input label="Email address" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} />
        <Input label="Phone number" name="phone" type="tel" autoComplete="tel" placeholder="0801 234 5678" value={values.phone} onChange={handleChange} onBlur={handleBlur} error={errors.phone} />
      <div>
  <p className="mb-2 text-sm font-medium text-ink">
    Which examination(s) are you preparing for? <span className="text-ink-muted">(Required)</span>
  </p>

   <div className="space-y-1">
    {['JAMB UTME', 'WAEC SSCE', 'NECO SSCE', 'Common Entrance'].map((exam) => (
      <Checkbox
        key={exam}
        name="exams"
        value={exam}
        checked={values.exams.includes(exam)}
        onChange={handleChange}
        label={exam}
      />
    ))}
  </div>

  {errors.exams && (
    <p className="mt-2 text-sm text-red-600">
      Please select at least one examination.
    </p>
  )}
</div>

          <Input
  label="Referral code (Optional)"
  name="referral"
  value={values.referral}
  onChange={handleChange}
  onBlur={handleBlur}
  placeholder="Enter referral code"
/>
<div className="mt-6">
  <Select
    label="Choose your subscription plan"
    name="plan"
value={selectedPlan?.id || ''}
placeholder="Select a plan"
 onChange={(e) => {
  const plan = plans.find((item) => item.id === e.target.value);
  setSelectedPlan(plan || null);
}}
    options={plans
      .filter((plan) => plan.id !== 'school')
      .map((plan) => ({
        value: plan.id,
        label: `${plan.name} - ${
          plan.price === 0 ? 'Free for 7 days' : `₦${plan.price.toLocaleString()} / ${plan.period}`
        }`,
      }))}
  />
</div>
        <div>
          <PasswordInput label="Password" name="password" autoComplete="new-password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={errors.password} hint="At least 8 characters" />
          {values.password && (
            <div className="mt-2 flex gap-1" aria-label={`Password strength ${strength} of 4`}>
              {[1, 2, 3, 4].map((i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= strength ? (strength < 3 ? 'bg-warning' : 'bg-success') : 'bg-line'}`} />)}
            </div>
          )}
        </div>
        <PasswordInput label="Confirm password" name="confirm" autoComplete="new-password" value={values.confirm} onChange={handleChange} onBlur={handleBlur} error={errors.confirm} />
        <Checkbox name="terms" checked={values.terms} onChange={handleChange} error={errors.terms} label={<>I agree to the <span className="font-semibold text-brand">Terms</span> and <span className="font-semibold text-brand">Privacy Policy</span></>} />
        <Button type="submit" className="w-full" size="lg">Create account</Button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-muted">Already registered? <Link to="/login" className="font-semibold text-brand hover:underline">Log in</Link></p>
    </>
  );
}
