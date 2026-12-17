import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Input from '../../components/forms/Input';
import Select from '../../components/forms/Select';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import useExaminations from '../../hooks/useExaminations';
import { useAuth } from '../../context/AuthContext';
import { required, email, phone, compose } from '../../utils/validators';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm(
{
  name: user?.name || '',
  email: user?.email || '',
  phone: user?.phone || '',
  exam: user?.exam || 'JAMB UTME',
  state: user?.state || '',
  school: user?.school || ''
},
    { name: required, email: compose(required, email), phone: compose(required, phone) }
  );
  const { items: examinations } = useExaminations();
  const p = { onChange: handleChange, onBlur: handleBlur };
  return (
    <div className="container-page">
      <PageHeader title="Profile" subtitle="Update your personal details." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="h-fit text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand text-2xl font-bold text-white">{values.name
  .trim()
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((part) => part[0].toUpperCase())
  .join('')}</span>
          <h4 className="mt-3">{values.name}</h4><p className="text-sm text-ink-muted">{values.exam} candidate</p>
         
        </Card>
        <Card className="lg:col-span-2">
          <form onSubmit={handleSubmit(() => {
  updateUser(values);
  toast.success('Profile updated successfully.');
})} className="grid gap-4 sm:grid-cols-2" noValidate>
            <Input label="Full name" name="name" value={values.name} error={errors.name} {...p} />
            <Input label="Email" name="email" type="email" value={values.email} error={errors.email} {...p} />
            <Input label="Phone" name="phone" value={values.phone} error={errors.phone} {...p} />
            <Select label="Examination" name="exam" value={values.exam} {...p}options={examinations.map((exam) => ({
  value: exam.name,
  label: exam.name,
}))} />
            <Input label="State" name="state" value={values.state} {...p} />
            <Input label="School" name="school" value={values.school} {...p} />
            <div className="sm:col-span-2"><Button type="submit">Save changes</Button></div>
          </form>
        </Card>
      </div>
    </div>
  );
}
