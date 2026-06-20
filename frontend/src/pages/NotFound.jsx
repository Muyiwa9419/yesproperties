import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-7xl font-500 text-clay-200 mb-2">404</p>
      <h1 className="font-display text-xl font-600 text-charcoal mb-2">Page not found</h1>
      <p className="text-sm text-charcoal/50 mb-6 max-w-sm">The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="btn-primary btn-md">Back to home</Link>
    </div>
  );
}
