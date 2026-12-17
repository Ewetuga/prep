import { useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Switch from '../../components/forms/Switch';
import PasswordInput from '../../components/forms/PasswordInput';
import Button from '../../components/common/Button';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import useForm from '../../hooks/useForm';
import { required, minLength, matches, compose } from '../../utils/validators';

export default function Settings() {
  const [prefs, setPrefs] = useState({ email: true, reminders: true, tips: false });
  const [del, setDel] = useState(false);
  const { values, errors, handleChange, handleBlur, handleSubmit, reset } = useForm({ current: '', next: '', confirm: '' },
    { current: required, next: compose(required, minLength(8)), confirm: compose(required, matches('next', 'Passwords do not match')) });
  const p = { onChange: handleChange, onBlur: handleBlur };
  return (
    <div className="container-page max-w-3xl">
      <PageHeader title="Settings" subtitle="Notifications, security and account." />
      <Card>
        <h4>Notifications</h4>
        <div className="mt-2 divide-y divide-line">
          <Switch label="Email updates" description="Results and account notices" checked={prefs.email} onChange={(v) => setPrefs({ ...prefs, email: v })} />
          <Switch label="Study reminders" description="A daily nudge to practise" checked={prefs.reminders} onChange={(v) => setPrefs({ ...prefs, reminders: v })} />
          <Switch label="Tips & offers" checked={prefs.tips} onChange={(v) => setPrefs({ ...prefs, tips: v })} />
        </div>
      </Card>
      <Card className="mt-6">
        <h4>Change password</h4>
        <form onSubmit={handleSubmit(() => { toast.success('Password updated (demo).'); reset(); })} className="mt-4 space-y-4" noValidate>
          <PasswordInput label="Current password" name="current" value={values.current} error={errors.current} {...p} />
          <PasswordInput label="New password" name="next" value={values.next} error={errors.next} {...p} />
          <PasswordInput label="Confirm new password" name="confirm" value={values.confirm} error={errors.confirm} {...p} />
          <Button type="submit">Update password</Button>
        </form>
      </Card>
      <Card className="mt-6 border-danger/30">
        <h4 className="text-danger">Danger zone</h4><p className="mt-1 text-sm text-ink-muted">Permanently delete your account and data.</p>
        <Button variant="danger" className="mt-4" onClick={() => setDel(true)}>Delete account</Button>
      </Card>
      <ConfirmDialog open={del} onClose={() => setDel(false)} onConfirm={() => toast('Demo only — nothing was deleted.')} danger title="Delete account?" confirmLabel="Delete" message="This is a demo. No account will actually be deleted." />
    </div>
  );
}
