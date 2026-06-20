import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, Heart, MessageSquare, CalendarCheck } from 'lucide-react';
import { favoritesApi, inquiryApi, inspectionApi } from '../../api/mockApi';
import { formatDate, formatPrice, StatusBadge, PageLoader, Empty } from '../../components/ui';
import PropertyCard from '../../components/property/PropertyCard';
import useAuthStore from '../../store/authStore';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'favorites', label: 'Favorites', icon: Heart },
  { id: 'inquiries', label: 'My Inquiries', icon: MessageSquare },
  { id: 'inspections', label: 'Inspections', icon: CalendarCheck },
];

export default function Account() {
  const { user } = useAuthStore();
  const location = useLocation();
  const [tab, setTab] = useState(location.pathname.endsWith('/favorites') ? 'favorites' : 'profile');

  useEffect(() => {
    if (location.pathname.endsWith('/favorites')) setTab('favorites');
  }, [location.pathname]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="eyebrow mb-2">Account</p>
        <h1 className="font-display text-3xl font-500 text-charcoal">Welcome, {user.name.split(' ')[0]}</h1>
      </div>

      <div className="flex gap-8">
        <aside className="w-52 flex-shrink-0">
          <nav className="space-y-1">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} className={tab === t.id ? 'sidebar-link-active w-full' : 'sidebar-link w-full'}>
                <t.icon className="w-4 h-4" /> {t.label}
              </button>
            ))}
          </nav>
        </aside>
        <div className="flex-1">
          {tab === 'profile' && <ProfileTab user={user} />}
          {tab === 'favorites' && <FavoritesTab userId={user.id} />}
          {tab === 'inquiries' && <InquiriesTab userId={user.id} />}
          {tab === 'inspections' && <InspectionsTab userId={user.id} />}
        </div>
      </div>
    </div>
  );
}

function ProfileTab({ user }) {
  return (
    <div className="card p-6 max-w-md">
      <h2 className="font-display font-600 text-charcoal mb-5">Profile information</h2>
      <div className="space-y-4">
        <div>
          <p className="label">Full name</p>
          <p className="text-sm text-charcoal">{user.name}</p>
        </div>
        <div>
          <p className="label">Email</p>
          <p className="text-sm text-charcoal">{user.email}</p>
        </div>
        <div>
          <p className="label">Account type</p>
          <p className="text-sm text-charcoal capitalize">{user.role.toLowerCase()}</p>
        </div>
      </div>
      <p className="text-xs text-charcoal/40 mt-6">This is a demo account — profile editing isn't wired up in this preview build.</p>
    </div>
  );
}

function FavoritesTab({ userId }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { favoritesApi.list(userId).then(res => setProperties(res.data)).finally(() => setLoading(false)); }, [userId]);

  if (loading) return <PageLoader />;
  if (properties.length === 0) {
    return <Empty icon={Heart} title="No favorites yet" description="Tap the heart icon on any listing to save it here"
      action={<Link to="/properties" className="btn-primary btn-sm">Browse listings</Link>} />;
  }
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {properties.map(p => <PropertyCard key={p.id} property={p} />)}
    </div>
  );
}

function InquiriesTab({ userId }) {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { inquiryApi.list({ userId }).then(res => setInquiries(res.data)).finally(() => setLoading(false)); }, [userId]);

  if (loading) return <PageLoader />;
  if (inquiries.length === 0) return <Empty icon={MessageSquare} title="No inquiries yet" description="Inquiries you send from any listing will appear here" />;
  return (
    <div className="space-y-3">
      {inquiries.map(i => (
        <div key={i.id} className="card p-4">
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <p className="font-600 text-sm text-charcoal">{i.propertyTitle || 'General inquiry'}</p>
            <StatusBadge status={i.status} />
          </div>
          <p className="text-sm text-charcoal/60 mb-2">{i.message}</p>
          <p className="text-xs font-mono text-charcoal/40">{formatDate(i.createdAt)}</p>
        </div>
      ))}
    </div>
  );
}

function InspectionsTab({ userId }) {
  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { inspectionApi.list({ userId }).then(res => setInspections(res.data)).finally(() => setLoading(false)); }, [userId]);

  if (loading) return <PageLoader />;
  if (inspections.length === 0) return <Empty icon={CalendarCheck} title="No inspections scheduled" description="Schedule a viewing from any property page" />;
  return (
    <div className="space-y-3">
      {inspections.map(i => (
        <div key={i.id} className="card p-4">
          <div className="flex items-start justify-between gap-3 mb-1.5">
            <p className="font-600 text-sm text-charcoal">{i.propertyTitle}</p>
            <StatusBadge status={i.status} />
          </div>
          <p className="text-xs font-mono text-charcoal/50">{i.date} at {i.timeSlot}</p>
        </div>
      ))}
    </div>
  );
}
