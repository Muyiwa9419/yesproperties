import { useEffect, useState } from 'react';
import { Building2, Eye, MessageSquare, CalendarCheck } from 'lucide-react';
import { propertyApi, inquiryApi, inspectionApi } from '../../api/mockApi';
import { PageLoader, StatusBadge, formatNumber } from '../../components/ui';
import useAuthStore from '../../store/authStore';

export default function AgentDashboard() {
  const { user } = useAuthStore();
  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      propertyApi.byAgent(user.agentId),
      inquiryApi.list({ agentId: user.agentId }),
      inspectionApi.list({ agentId: user.agentId }),
    ]).then(([p, i, ins]) => { setProperties(p.data); setInquiries(i.data); setInspections(ins.data); })
      .finally(() => setLoading(false));
  }, [user.agentId]);

  if (loading) return <PageLoader />;

  const totalViews = properties.reduce((s, p) => s + p.views, 0);
  const newInquiries = inquiries.filter(i => i.status === 'NEW').length;
  const pendingInspections = inspections.filter(i => i.status === 'PENDING').length;

  const cards = [
    { label: 'My Listings', value: properties.length, icon: Building2 },
    { label: 'Total Views', value: formatNumber(totalViews), icon: Eye },
    { label: 'New Inquiries', value: newInquiries, icon: MessageSquare },
    { label: 'Pending Inspections', value: pendingInspections, icon: CalendarCheck },
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="eyebrow mb-2">Overview</p>
        <h1 className="font-display text-2xl font-500 text-charcoal">Welcome back, {user.name.split(' ')[0]}</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(c => (
          <div key={c.label} className="card p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="label !mb-0">{c.label}</span>
              <c.icon className="w-4 h-4 text-clay-500" />
            </div>
            <p className="font-mono text-2xl font-600 text-charcoal">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="p-5 border-b border-taupe/60"><h3 className="font-display font-600 text-charcoal">My listings</h3></div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[480px]">
          <thead><tr><th className="table-th">Property</th><th className="table-th">Status</th><th className="table-th text-right">Views</th></tr></thead>
          <tbody>
            {properties.map(p => (
              <tr key={p.id} className="table-row">
                <td className="table-td">
                  <div className="flex items-center gap-2.5"><img src={p.images[0]} className="w-9 h-9 object-cover" /><span className="font-500 line-clamp-1">{p.title}</span></div>
                </td>
                <td className="table-td"><StatusBadge status={p.status} /></td>
                <td className="table-td text-right font-mono">{p.views}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
