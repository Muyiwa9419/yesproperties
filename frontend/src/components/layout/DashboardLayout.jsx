import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Building2, Users, MessageSquare, CalendarCheck,
  BarChart3, Settings, LogOut, Menu, X,
} from 'lucide-react';
import { useState } from 'react';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

const ADMIN_LINKS = [
  { to: '/admin', icon: LayoutDashboard, label: 'Overview', exact: true },
  { to: '/admin/properties', icon: Building2, label: 'Properties' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '/admin/inquiries', icon: MessageSquare, label: 'Inquiries' },
  { to: '/admin/inspections', icon: CalendarCheck, label: 'Inspections' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
];

const AGENT_LINKS = [
  { to: '/agent', icon: LayoutDashboard, label: 'Overview', exact: true },
  { to: '/agent/properties', icon: Building2, label: 'My Listings' },
  { to: '/agent/inquiries', icon: MessageSquare, label: 'Inquiries' },
  { to: '/agent/inspections', icon: CalendarCheck, label: 'Inspections' },
];

export default function DashboardLayout({ variant = 'admin' }) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = variant === 'admin' ? ADMIN_LINKS : AGENT_LINKS;
  const isActive = (link) => link.exact ? location.pathname === link.to : location.pathname.startsWith(link.to);

  const handleLogout = () => { logout(); toast.success('Signed out'); navigate('/login'); };

  return (
    <div className="min-h-screen bg-plaster flex">
      {mobileOpen && <div className="fixed inset-0 bg-charcoal/40 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />}

      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-taupe/60 flex flex-col z-40
                         transition-transform duration-200 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between h-20 px-5 border-b border-taupe/60">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-charcoal flex items-center justify-center">
              <span className="text-plaster font-display font-700 text-sm">Y</span>
            </div>
            <span className="font-display font-600 text-charcoal">YES Properties</span>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1.5"><X className="w-4 h-4" /></button>
        </div>

        <div className="px-5 py-3"><span className="badge-clay">{variant === 'admin' ? 'Admin' : 'Agent'} Panel</span></div>

        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {links.map(link => (
            <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
              className={isActive(link) ? 'sidebar-link-active' : 'sidebar-link'}>
              <link.icon className="w-4.5 h-4.5" /> {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-taupe/60">
          <div className="flex items-center gap-2.5 px-3 py-2 mb-1">
            <div className="w-8 h-8 bg-clay-100 flex items-center justify-center text-xs font-700 text-clay-600 flex-shrink-0">
              {user?.name?.[0]}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-600 text-charcoal truncate">{user?.name}</p>
              <p className="text-xs text-charcoal/40 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="sidebar-link w-full text-red-600 hover:bg-red-50 hover:text-red-700">
            <LogOut className="w-4.5 h-4.5" /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-20 bg-white border-b border-taupe/60 h-16 flex items-center px-4 lg:px-8">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2"><Menu className="w-5 h-5" /></button>
        </header>
        <div className="p-4 lg:p-8 max-w-7xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
