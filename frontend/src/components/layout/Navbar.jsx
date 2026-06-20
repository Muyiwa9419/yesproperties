import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Heart, User, LogOut, LayoutDashboard } from 'lucide-react';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

const NAV_LINKS = [
  { to: '/properties', label: 'Listings' },
  { to: '/investments', label: 'Investments' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Insights' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => { if (!menuRef.current?.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleLogout = () => {
    logout();
    toast.success('Signed out');
    navigate('/');
  };

  const dashboardLink = user?.role === 'ADMIN' ? '/admin' : user?.role === 'AGENT' ? '/agent' : '/account';

  return (
    <header className={`sticky top-0 z-40 transition-all duration-200 ${scrolled ? 'bg-plaster/95 backdrop-blur-sm border-b border-charcoal/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-charcoal flex items-center justify-center flex-shrink-0">
              <span className="text-plaster font-display font-700 text-sm">Y</span>
            </div>
            <span className="font-display font-600 text-lg tracking-tight text-charcoal">YES Properties</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <Link key={link.to} to={link.to}
                className={`text-sm font-medium transition-colors ${location.pathname.startsWith(link.to) ? 'text-clay-600' : 'text-charcoal/70 hover:text-charcoal'}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative" ref={menuRef}>
                <button onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 px-2 py-1.5 hover:bg-charcoal/5 transition-colors">
                  <div className="w-7 h-7 bg-clay-100 flex items-center justify-center text-xs font-700 text-clay-600">
                    {user.name[0]}
                  </div>
                  <span className="text-sm font-medium text-charcoal">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-charcoal/40" />
                </button>
                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-charcoal/10 shadow-card-hover py-1.5 animate-fade-up">
                    <Link to={dashboardLink} onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-sm text-charcoal/80 hover:bg-plaster">
                      <LayoutDashboard className="w-4 h-4 text-charcoal/40" /> Dashboard
                    </Link>
                    {user.role === 'CUSTOMER' && (
                      <Link to="/account/favorites" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-sm text-charcoal/80 hover:bg-plaster">
                        <Heart className="w-4 h-4 text-charcoal/40" /> Favorites
                      </Link>
                    )}
                    <Link to="/account" onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2 text-sm text-charcoal/80 hover:bg-plaster">
                      <User className="w-4 h-4 text-charcoal/40" /> Account
                    </Link>
                    <div className="border-t border-charcoal/10 mt-1 pt-1">
                      <button onClick={handleLogout} className="flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left">
                        <LogOut className="w-4 h-4" /> Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-ghost btn-sm">Sign in</Link>
                <Link to="/register" className="btn-primary btn-sm">Get started</Link>
              </>
            )}
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-plaster border-t border-charcoal/10 px-4 py-4 space-y-1">
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to} className="block px-2 py-2.5 text-sm font-medium text-charcoal/80">
              {link.label}
            </Link>
          ))}
          <div className="border-t border-charcoal/10 mt-2 pt-3 flex gap-2">
            {isAuthenticated ? (
              <>
                <Link to={dashboardLink} className="btn-outline btn-sm flex-1">Dashboard</Link>
                <button onClick={handleLogout} className="btn-ghost btn-sm flex-1">Sign out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline btn-sm flex-1">Sign in</Link>
                <Link to="/register" className="btn-primary btn-sm flex-1">Get started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
