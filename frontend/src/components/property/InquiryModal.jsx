import { useState } from 'react';
import { Modal, Button, Input, Textarea } from '../ui';
import { inquiryApi } from '../../api/mockApi';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

export default function InquiryModal({ open, onClose, property }) {
  const { user, isAuthenticated } = useAuthStore();
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', phone: '',
    message: `I'm interested in ${property?.title}. Please send me more information.`,
    requestCallback: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await inquiryApi.create({
        ...form,
        propertyId: property.id,
        propertyTitle: property.title,
        agentId: property.agentId,
        userId: isAuthenticated ? user.id : null,
      });
      toast.success('Inquiry sent — an agent will reach out shortly');
      onClose();
    } catch {
      toast.error('Could not send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Send an inquiry">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input label="Phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        </div>
        <Textarea label="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <label className="flex items-center gap-2 text-sm text-charcoal/70">
          <input type="checkbox" checked={form.requestCallback} onChange={(e) => setForm({ ...form, requestCallback: e.target.checked })} className="accent-clay-500" />
          Request a callback instead of email reply
        </label>
        <Button type="submit" variant="primary" className="w-full" loading={submitting}>Send inquiry</Button>
      </form>
    </Modal>
  );
}
