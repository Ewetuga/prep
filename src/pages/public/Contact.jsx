import { Mail, Phone, MapPin, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/forms/Input';
import Select from '../../components/forms/Select';
import Textarea from '../../components/forms/Textarea';
import useForm from '../../hooks/useForm';
import { required, email, compose, minLength } from '../../utils/validators';

export default function Contact() {
  const form = useForm({ name: '', email: '', topic: '', message: '' }, {
    name: required, email: compose(required, email), topic: required, message: compose(required, minLength(10)),
  });
  const { values, errors, handleChange, handleBlur, handleSubmit, reset } = form;
  const submit = () => { toast.success('Message ready — sending is not connected yet (demo).'); reset(); };
  return (
    <>
      <section className="bg-gradient-to-b from-surface-soft to-white py-16 text-center">
        <div className="container-page max-w-3xl"><p className="text-sm font-semibold uppercase tracking-wider text-brand">Contact</p><h1 className="mt-2">We would love to hear from you</h1><p className="mt-4 text-lg text-ink-muted">Questions about plans, schools or partnerships? Send us a message.</p></div>
      </section>
      <section className="container-page grid gap-8 py-12 lg:grid-cols-3">
        <div className="space-y-4">
          {[[Mail, 'Email', 'support@prepup.com.ng'], [Phone, 'Phone / WhatsApp', '+234 800 000 0000'], [MapPin, 'Location', 'Nigeria']].map(([Icon, t, v]) => (
            <Card key={t} className="flex items-center gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-light text-brand"><Icon className="h-5 w-5" /></span><div><p className="text-sm text-ink-muted">{t}</p><p className="font-semibold text-navy">{v}</p></div></Card>
          ))}
          <p className="text-xs text-ink-muted">Contact details are placeholders for this preview.</p>
        </div>
        <Card className="lg:col-span-2">
          <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Full name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={errors.name} />
              <Input label="Email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} />
            </div>
            <Select label="Topic" name="topic" value={values.topic} onChange={handleChange} onBlur={handleBlur} error={errors.topic} placeholder="Select a topic"
              options={['Student support', 'Schools & bulk accounts', 'Partnerships', 'Other'].map((t) => ({ value: t, label: t }))} />
            <Textarea label="Message" name="message" rows={5} value={values.message} onChange={handleChange} onBlur={handleBlur} error={errors.message} />
            <Button type="submit"><Send className="h-4 w-4" />Send message</Button>
          </form>
        </Card>
      </section>
    </>
  );
}
