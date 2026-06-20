import { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { analyticsApi } from '../../api/mockApi';
import { PageLoader, formatNumber } from '../../components/ui';

const COLORS = ['#8B5E3C', '#3D4F3E', '#A8754A', '#7B9874', '#D29B6E', '#56795A', '#C9C2B4'];

export default function AdminAnalytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { analyticsApi.dashboard().then(res => setStats(res.data)).finally(() => setLoading(false)); }, []);

  if (loading) return <PageLoader />;

  return (
    <div>
      <div className="mb-8">
        <p className="eyebrow mb-2">Analytics</p>
        <h1 className="font-display text-2xl font-500 text-charcoal">Platform performance</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <h3 className="font-display font-600 text-charcoal mb-4">Inquiry trend (last 6 months)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={stats.inquiryTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D5" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6b6864' }} />
              <YAxis tick={{ fontSize: 12, fill: '#6b6864' }} />
              <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #C9C2B4', borderRadius: 0 }} />
              <Line type="monotone" dataKey="count" stroke="#8B5E3C" strokeWidth={2} dot={{ fill: '#8B5E3C' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-display font-600 text-charcoal mb-4">Listings by category</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stats.byCategory} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E2D5" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#6b6864' }} />
              <YAxis type="category" dataKey="category" width={100} tick={{ fontSize: 11, fill: '#6b6864' }} />
              <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #C9C2B4', borderRadius: 0 }} />
              <Bar dataKey="count" fill="#3D4F3E" radius={[0, 2, 2, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <h3 className="font-display font-600 text-charcoal mb-4">Sale vs rental split</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={stats.byStatus} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={80} label>
                {stats.byStatus.map((entry, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #C9C2B4', borderRadius: 0 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-display font-600 text-charcoal mb-4">Most viewed properties</h3>
          <div className="space-y-3">
            {stats.topViewed.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="font-mono text-xs text-charcoal/30 w-4">0{i + 1}</span>
                <img src={p.images[0]} className="w-9 h-9 object-cover flex-shrink-0" />
                <span className="text-sm text-charcoal flex-1 line-clamp-1">{p.title}</span>
                <span className="font-mono text-sm font-600 text-clay-600">{formatNumber(p.views)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
