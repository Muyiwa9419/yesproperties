import { X, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useEffect } from 'react';

// ── SPINNER ───────────────────────────────────────────────────────────────────
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-8 h-8' };
  return <Loader2 className={`animate-spin text-clay-500 ${sizes[size]} ${className}`} />;
};

export const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="flex flex-col items-center gap-3">
      <Spinner size="lg" />
      <p className="text-sm text-charcoal/50 font-mono uppercase tracking-wide">Loading</p>
    </div>
  </div>
);

// ── BUTTON ────────────────────────────────────────────────────────────────────
export const Button = ({ children, variant = 'primary', size = 'md', loading, disabled, className = '', ...props }) => {
  const variants = {
    primary: 'btn-primary', clay: 'btn-clay', outline: 'btn-outline', ghost: 'btn-ghost', sage: 'btn-sage',
  };
  const sizes = { sm: 'btn-sm', md: 'btn-md', lg: 'btn-lg' };
  return (
    <button className={`${sizes[size]} ${variants[variant]} ${className}`} disabled={disabled || loading} {...props}>
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  );
};

// ── INPUT ─────────────────────────────────────────────────────────────────────
export const Input = ({ label, error, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="label">{label}</label>}
    <input className={`input ${error ? 'border-red-400' : ''} ${className}`} {...props} />
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

export const Select = ({ label, error, className = '', children, ...props }) => (
  <div className="w-full">
    {label && <label className="label">{label}</label>}
    <select className={`input ${error ? 'border-red-400' : ''} ${className}`} {...props}>{children}</select>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

export const Textarea = ({ label, error, rows = 4, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="label">{label}</label>}
    <textarea rows={rows} className={`input resize-none ${error ? 'border-red-400' : ''} ${className}`} {...props} />
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

// ── MODAL ─────────────────────────────────────────────────────────────────────
export const Modal = ({ open, onClose, title, children, size = 'md' }) => {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  if (!open) return null;
  const sizes = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-5xl' };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={`relative w-full ${sizes[size]} bg-plaster border border-charcoal/10 shadow-2xl animate-fade-up max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal/10 sticky top-0 bg-plaster">
          <h3 className="font-display text-lg font-600 text-charcoal">{title}</h3>
          <button onClick={onClose} className="btn-ghost p-1.5 rounded"><X className="w-4 h-4" /></button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
};

// ── EMPTY ─────────────────────────────────────────────────────────────────────
export const Empty = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    {Icon && (
      <div className="w-14 h-14 border border-taupe flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-charcoal/40" />
      </div>
    )}
    <p className="font-display text-base font-600 text-charcoal">{title}</p>
    {description && <p className="text-sm text-charcoal/50 mt-1.5 max-w-sm">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

// ── ALERT ─────────────────────────────────────────────────────────────────────
export const Alert = ({ type = 'info', message, onClose }) => {
  const styles = {
    info: 'bg-charcoal/5 border-charcoal/15 text-charcoal',
    success: 'bg-sage-50 border-sage-200 text-sage-600',
    error: 'bg-red-50 border-red-200 text-red-700',
  };
  const Icon = type === 'success' ? CheckCircle2 : type === 'error' ? AlertCircle : AlertCircle;
  return (
    <div className={`flex items-start gap-3 p-4 border ${styles[type]} animate-fade-in`}>
      <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
      <p className="text-sm flex-1">{message}</p>
      {onClose && <button onClick={onClose} className="opacity-60 hover:opacity-100"><X className="w-3.5 h-3.5" /></button>}
    </div>
  );
};

// ── BADGE ─────────────────────────────────────────────────────────────────────
export const StatusBadge = ({ status }) => {
  const map = {
    'for-sale': { cls: 'badge-clay', label: 'For Sale' },
    'for-rent': { cls: 'badge-sage', label: 'For Rent' },
    NEW: { cls: 'badge-clay', label: 'New' },
    CONTACTED: { cls: 'badge-charcoal', label: 'Contacted' },
    CLOSED: { cls: 'badge-sage', label: 'Closed' },
    PENDING: { cls: 'badge-clay', label: 'Pending' },
    CONFIRMED: { cls: 'badge-sage', label: 'Confirmed' },
    CANCELLED: { cls: 'badge-charcoal', label: 'Cancelled' },
  };
  const conf = map[status] || { cls: 'badge-charcoal', label: status };
  return <span className={conf.cls}>{conf.label}</span>;
};

// ── PAGINATION ────────────────────────────────────────────────────────────────
export const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination || pagination.totalPages <= 1) return null;
  const { page, totalPages, total } = pagination;
  return (
    <div className="flex items-center justify-between pt-6 border-t border-taupe/50 mt-8">
      <p className="text-xs font-mono text-charcoal/50">{total} result{total !== 1 ? 's' : ''} total</p>
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(page - 1)} disabled={!pagination.hasPrev} className="btn-outline btn-sm">Previous</button>
        <span className="px-3 text-sm font-mono text-charcoal/60">{page} / {totalPages}</span>
        <button onClick={() => onPageChange(page + 1)} disabled={!pagination.hasNext} className="btn-outline btn-sm">Next</button>
      </div>
    </div>
  );
};

// ── SKELETON ──────────────────────────────────────────────────────────────────
export const SkeletonCard = () => (
  <div className="card space-y-0">
    <div className="skeleton h-56 w-full" />
    <div className="p-4 space-y-2.5">
      <div className="skeleton h-3 w-1/3" />
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-3 w-full" />
    </div>
  </div>
);

// ── FORMAT HELPERS ────────────────────────────────────────────────────────────
export const formatPrice = (price, currency = 'NGN') => {
  const symbol = currency === 'NGN' ? '₦' : '$';
  return `${symbol}${Number(price).toLocaleString()}`;
};

export const formatDate = (date) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date));

export const formatNumber = (n) => Number(n).toLocaleString();
