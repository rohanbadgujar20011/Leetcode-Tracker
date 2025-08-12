import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(name, email, password);
      toast.success('Account created');
      navigate('/');
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Register failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center auth-hero">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">Join and track your problem-solving journey.</p>
        </div>
        <form onSubmit={submit} className="card p-6 space-y-4">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-transparent" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-transparent" value={email} onChange={(e) => setEmail(e.target.value)} required type="email" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-transparent" value={password} onChange={(e) => setPassword(e.target.value)} required type="password" placeholder="••••••••" />
          </div>
          <button className="btn btn-primary w-full" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
          <p className="text-xs text-center">Have an account? <Link className="text-emerald-600" to="/login">Log in</Link></p>
        </form>
      </div>
    </div>
  );
}


