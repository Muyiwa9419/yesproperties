import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Button, Input, Textarea } from '../../components/ui';
import { COMPANY } from '../../data/mockData';
import { inquiryApi } from '../../api/mockApi';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

export default function Contact() {
  const { user, isAuthenticated } = useAuthStore();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await inquiryApi.create({ ...form, type: 'general', userId: isAuthenticated ? user.id : null });
      setSent(true);
    } catch {
      toast.error('Could not send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <div className="mb-10">
        <p className="eyebrow mb-2">Get in touch</p>
        <h1 className="font-display text-3xl sm:text-4xl font-500 text-charcoal">We're easy to reach</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 card p-6 sm:p-8">
          {sent ? (
            <div className="text-center py-10">
              <h2 className="font-display text-xl font-600 text-charcoal mb-2">Message sent</h2>
              <p className="text-sm text-charcoal/60">Thanks for reaching out — a member of our team will respond within one business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <Input label="Phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
              </div>
              <Input label="Email address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <Textarea label="Message" rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
              <Button type="submit" variant="primary" size="lg" loading={submitting}>Send message</Button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          {COMPANY.offices.map(office => (
            <div key={office.city} className="card p-5">
              <p className="font-display font-600 text-charcoal mb-3">{office.city} Office</p>
              <div className="space-y-2.5 text-sm text-charcoal/70">
                <p className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-charcoal/40" /> {office.address}</p>
                <p className="flex items-center gap-2"><Phone className="w-4 h-4 flex-shrink-0 text-charcoal/40" /> {office.phone}</p>
              </div>
            </div>
          ))}
          <div className="card p-5">
            <p className="flex items-center gap-2 text-sm text-charcoal/70"><Mail className="w-4 h-4 text-charcoal/40" /> {COMPANY.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
