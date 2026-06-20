import { useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { inquiryApi } from '../../api/mockApi';
import { formatDate, Empty, PageLoader, StatusBadge, Button } from '../../components/ui';
import toast from 'react-hot-toast';

const STATUS_FLOW = { NEW: 'CONTACTED', CONTACTED: 'CLOSED' };

export default function InquiriesManager({ agentId }) {
  const [inquiries, setInquiries] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  const fetchInquiries = () => {
    setLoading(true);
    const params = agentId ? { agentId } : {};
    if (statusFilter !== 'ALL') params.status = statusFilter;
    inquiryApi.list(params).then(res => setInquiries(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchInquiries(); }, [agentId, statusFilter]);

  const handleAdvance = async (inquiry) => {
    const next = STATUS_FLOW[inquiry.status];
    if (!next) return;
    await inquiryApi.updateStatus(inquiry.id, next);
    toast.success(`Marked as ${next.toLowerCase()}`);
    fetchInquiries();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <p className="eyebrow mb-2">Inquiries</p>
          <h1 className="font-display text-2xl font-500 text-charcoal">{agentId ? 'Your inquiries' : 'All inquiries'}</h1>
        </div>
        <div className="flex gap-2 flex-wrap">
          {['ALL', 'NEW', 'CONTACTED', 'CLOSED'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-medium border transition-colors
                ${statusFilter === s ? 'bg-charcoal text-plaster border-charcoal' : 'border-taupe text-charcoal/70'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? <PageLoader /> : inquiries.length === 0 ? (
        <Empty icon={MessageSquare} title="No inquiries found" />
      ) : (
        <div className="space-y-3">
          {inquiries.map(i => (
            <div key={i.id} className="card p-4 flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <p className="font-600 text-sm text-charcoal">{i.name}</p>
                  <StatusBadge status={i.status} />
                  {i.type === 'investment' && <span className="badge-sage">Investment</span>}
                </div>
                <p className="text-xs text-charcoal/50 mb-2">{i.email} · {i.phone}</p>
                {i.propertyTitle && <p className="text-xs font-mono text-clay-600 mb-1.5">Re: {i.propertyTitle}</p>}
                <p className="text-sm text-charcoal/70">{i.message}</p>
                <p className="text-xs text-charcoal/40 mt-2">{formatDate(i.createdAt)}</p>
              </div>
              {STATUS_FLOW[i.status] && (
                <Button size="sm" variant="outline" onClick={() => handleAdvance(i)} className="flex-shrink-0">
                  Mark {STATUS_FLOW[i.status].toLowerCase()}
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
