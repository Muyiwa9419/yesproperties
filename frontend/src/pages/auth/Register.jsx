import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/ui';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

export default function Register() {
  const navigate = useNavigate();
  const { register, isLoading } = useAuthStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    try {
      const user = await register(form);
      toast.success(`Welcome, ${user.name.split(' ')[0]}!`);
      navigate('/');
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
          <h1 className="font-display text-2xl font-500 text-charcoal mb-1.5 text-center">Create your account</h1>
          <p className="text-sm text-charcoal/50 mb-7 text-center">Save properties and track your inquiries</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <Input label="Email address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} error={error} required />
            <Input label="Confirm password" type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required />
            <Button type="submit" variant="primary" size="lg" loading={isLoading} className="w-full">Create account</Button>
          </form>

          <p className="text-center text-sm text-charcoal/50 mt-7">
            Already have an account? <Link to="/login" className="text-clay-600 hover:text-clay-700 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
