import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Eye, MessageSquare, Users, ArrowRight } from 'lucide-react';
import { analyticsApi, propertyApi } from '../../api/mockApi';
import { formatNumber, PageLoader, StatusBadge } from '../../components/ui';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([analyticsApi.dashboard(), propertyApi.list({ sort: 'newest', limit: 5 })])
      .then(([a, p]) => { setStats(a.data); setRecent(p.data); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  const cards = [
    { label: 'Total Properties', value: stats.totalProperties, icon: Building2 },
    { label: 'Total Views', value: formatNumber(stats.totalViews), icon: Eye },
    { label: 'Inquiries', value: stats.totalInquiries, icon: MessageSquare },
    { label: 'Registered Users', value: stats.totalUsers, icon: Users },
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="eyebrow mb-2">Overview</p>
        <h1 className="font-display text-2xl font-500 text-charcoal">Platform dashboard</h1>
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
        <div className="flex items-center justify-between p-5 border-b border-taupe/60">
          <h3 className="font-display font-600 text-charcoal">Recently added properties</h3>
          <Link to="/admin/properties" className="text-xs text-clay-600 hover:text-clay-700 flex items-center gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[560px]">
          <thead><tr><th className="table-th">Property</th><th className="table-th">Category</th><th className="table-th">Status</th><th className="table-th text-right">Views</th></tr></thead>
          <tbody>
            {recent.map(p => (
              <tr key={p.id} className="table-row">
                <td className="table-td">
                  <div className="flex items-center gap-2.5">
                    <img src={p.images[0]} className="w-9 h-9 object-cover" />
                    <span className="font-500 line-clamp-1">{p.title}</span>
                  </div>
                </td>
                <td className="table-td capitalize">{p.category}</td>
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
