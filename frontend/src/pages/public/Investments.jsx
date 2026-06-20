import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Calendar, Layers } from 'lucide-react';
import { propertyApi } from '../../api/mockApi';
import { formatPrice, PageLoader, Empty } from '../../components/ui';
import { Modal, Button, Input, Textarea } from '../../components/ui';
import useAuthStore from '../../store/authStore';
import { inquiryApi } from '../../api/mockApi';
import toast from 'react-hot-toast';

export default function Investments() {
  const { user, isAuthenticated } = useAuthStore();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeProperty, setActiveProperty] = useState(null);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    propertyApi.list({ category: 'investment', limit: 20 }).then(res => setProperties(res.data)).finally(() => setLoading(false));
  }, []);

  const openInquiry = (property) => {
    setActiveProperty(property);
    setForm({ name: user?.name || '', email: user?.email || '', phone: '', message: `I'd like more information on investing in ${property.title}.` });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await inquiryApi.create({
        ...form, propertyId: activeProperty.id, propertyTitle: activeProperty.title,
        agentId: activeProperty.agentId, userId: isAuthenticated ? user.id : null, type: 'investment',
      });
      toast.success('Investment inquiry sent');
      setActiveProperty(null);
    } catch {
      toast.error('Could not submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div>
      <section className="bg-sage-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <p className="eyebrow text-sage-100 mb-4">Investment Opportunities</p>
          <h1 className="font-display text-4xl font-500 leading-tight mb-4">Numbers first. Renders second.</h1>
          <p className="text-sage-50/90 max-w-xl mx-auto">Every opportunity here comes with projected ROI, completion timelines and unit availability — laid out plainly before you talk to anyone.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {properties.length === 0 ? (
          <Empty icon={TrendingUp} title="No active investment opportunities" description="Check back soon, or contact us directly to discuss off-market options" />
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {properties.map(p => (
              <div key={p.id} className="card overflow-hidden">
                <img src={p.images[0]} className="w-full aspect-[16/9] object-cover" />
                <div className="p-5">
                  <Link to={`/properties/${p.slug}`} className="font-display text-lg font-600 text-charcoal hover:text-clay-600 block mb-1">{p.title}</Link>
                  <p className="text-xs text-charcoal/50 mb-4">{p.location.area}, {p.location.city}</p>

                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <InvestMini icon={TrendingUp} label="Exp. ROI" value={`${p.investment.expectedROI}%`} />
                    <InvestMini icon={Calendar} label="Completion" value={p.investment.completionDate.slice(0, 7)} />
                    <InvestMini icon={Layers} label="Units left" value={`${p.investment.unitsAvailable}/${p.investment.unitsTotal}`} />
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-charcoal/50">Starting from</span>
                    <span className="font-mono text-lg font-600 text-sage-600">{formatPrice(p.investment.minInvestment)}</span>
                  </div>

                  <Button variant="sage" className="w-full" onClick={() => openInquiry(p)}>Request investment info</Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={!!activeProperty} onClose={() => setActiveProperty(null)} title="Investment inquiry">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <Input label="Phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </div>
          <Textarea label="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <Button type="submit" variant="sage" className="w-full" loading={submitting}>Send inquiry</Button>
        </form>
      </Modal>
    </div>
  );
}

function InvestMini({ icon: Icon, label, value }) {
  return (
    <div className="bg-plaster-dark p-2.5 text-center">
      <Icon className="w-3.5 h-3.5 text-sage-500 mx-auto mb-1" />
      <p className="text-[10px] text-charcoal/50 uppercase">{label}</p>
      <p className="font-mono text-xs font-600 text-charcoal">{value}</p>
    </div>
  );
}
