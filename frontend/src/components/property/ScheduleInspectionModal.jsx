import { useState } from 'react';
import { Modal, Button, Input, Select } from '../ui';
import { inspectionApi } from '../../api/mockApi';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

const TIME_SLOTS = ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM'];

export default function ScheduleInspectionModal({ open, onClose, property }) {
  const { user, isAuthenticated } = useAuthStore();
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', phone: '',
    date: '', timeSlot: TIME_SLOTS[0], notes: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const minDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Please sign in to schedule an inspection');
    setSubmitting(true);
    try {
      await inspectionApi.schedule({
        ...form,
        propertyId: property.id,
        propertyTitle: property.title,
        agentId: property.agentId,
        userId: user.id,
      });
      toast.success('Inspection request sent — you\'ll get a confirmation shortly');
      onClose();
    } catch {
      toast.error('Could not schedule. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Schedule an inspection">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <Input label="Phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Preferred date" type="date" min={minDate} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <Select label="Time slot" value={form.timeSlot} onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}>
            {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
          </Select>
        </div>
        <Input label="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Anything specific you'd like to see" />
        {!isAuthenticated && (
          <p className="text-xs text-clay-600 bg-clay-50 border border-clay-200 px-3 py-2">
            You'll need to sign in before this request can be submitted.
          </p>
        )}
        <Button type="submit" variant="sage" className="w-full" loading={submitting}>Request inspection</Button>
      </form>
    </Modal>
  );
}
