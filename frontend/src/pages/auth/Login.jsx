import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { Button, Input } from '../../components/ui';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login(form);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}`);
      const redirect = location.state?.from || (user.role === 'ADMIN' ? '/admin' : user.role === 'AGENT' ? '/agent' : '/');
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-plaster px-6 py-16">
      <div className="w-full max-w-sm">
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-10">
          <div className="w-9 h-9 bg-charcoal flex items-center justify-center">
            <span className="text-plaster font-display font-700 text-sm">Y</span>
          </div>
          <span className="font-display font-600 text-lg text-charcoal">YES Properties</span>
        </Link>

        <div className="card p-8">
          <h1 className="font-display text-2xl font-500 text-charcoal mb-1.5 text-center">Welcome back</h1>
          <p className="text-sm text-charcoal/50 mb-7 text-center">Sign in to manage your saved properties</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <div className="relative">
              <Input label="Password" type={showPassword ? 'text' : 'password'} value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-[34px] text-charcoal/40 hover:text-charcoal/70">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <Button type="submit" variant="primary" size="lg" loading={isLoading} className="w-full">Sign in</Button>
          </form>

          <p className="text-center text-sm text-charcoal/50 mt-7">
            New here? <Link to="/register" className="text-clay-600 hover:text-clay-700 font-medium">Create an account</Link>
          </p>

          <div className="mt-8 p-4 bg-plaster-dark border border-taupe/60">
            <p className="text-xs font-mono uppercase tracking-wide text-charcoal/50 mb-2">Demo accounts</p>
            <div className="space-y-1 text-xs text-charcoal/60">
              <p><span className="font-600 text-charcoal">Admin:</span> admin@yesproperties.com / Admin@123</p>
              <p><span className="font-600 text-charcoal">Agent:</span> agent@yesproperties.com / Agent@123</p>
              <p><span className="font-600 text-charcoal">Client:</span> client@yesproperties.com / Client@123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
