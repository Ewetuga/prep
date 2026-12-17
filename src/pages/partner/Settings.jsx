import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Input from '../../components/forms/Input';
import Select from '../../components/forms/Select';
import Button from '../../components/common/Button';
import useForm from '../../hooks/useForm';
import { required, email, phone, compose } from '../../utils/validators';

export default function Settings() {
  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm(
    { name: 'Bright Minds Tutorials', email: 'partner@example.com', phone: '08012345678', bank: 'GTBank', account: '0123454821' },
    { name: required, email: compose(required, email), phone: compose(required, phone), account: (v) => (/^\d{10}$/.test(v) ? '' : 'Account number must be 10 digits') }
  );
  const p = { onChange: handleChange, onBlur: handleBlur };
  return (
    <div className="container-page max-w-3xl">
      <PageHeader title="Partner settings" subtitle="Profile and payout details." />
      <Card>
        <form onSubmit={handleSubmit(() => toast.success('Settings saved (demo).'))} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Input label="Business / partner name" name="name" value={values.name} error={errors.name} {...p} />
          <Input label="Email" name="email" value={values.email} error={errors.email} {...p} />
          <Input label="Phone" name="phone" value={values.phone} error={errors.phone} {...p} />
          <Select label="Bank" name="bank" value={values.bank} {...p} options={['GTBank', 'Access Bank', 'Zenith Bank', 'UBA', 'First Bank'].map((b) => ({ value: b, label: b }))} />
          <Input label="Account number" name="account" value={values.account} error={errors.account} inputMode="numeric" {...p} />
          <div className="sm:col-span-2"><Button type="submit">Save changes</Button></div>
        </form>
      </Card>
    </div>
  );
}
