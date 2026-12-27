import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';

export default function SignInPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signIn({ email, password });
      navigate('/shop');
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'w-full rounded-lg border border-border-subtle bg-ivory-50 px-3.5 py-2.5 text-base focus:border-gold-500 focus:bg-white focus:outline-none';

  return (
    <main className="mx-auto grid max-w-7xl place-items-center px-6 py-16 sm:px-10">
      <div className="grid w-full max-w-md gap-5 rounded-2xl border border-border-subtle border-t-4 border-t-gold-500 bg-white p-9 shadow-xl">
        <div>
          <h1 className="font-display text-4xl font-bold text-navy-900">
            Sign In
          </h1>
          <p className="text-slate-600">
            Access your lodge member account or admin dashboard.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="rounded-xl bg-blue-50 p-3.5 text-sm text-blue-800">
            Demo Mode: Use any email containing <code>admin</code> (e.g.{' '}
            <code>admin@lodge.org</code>) to preview the Admin Dashboard.
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-1 text-sm font-semibold">
            Email Address
            <input
              required
              type="email"
              placeholder="brother@lodge.org"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Password
            <input
              required
              type="password"
              placeholder="••••••••"
              className={inputClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-3 font-bold text-navy-950 shadow-md transition hover:shadow-lg disabled:opacity-60"
            disabled={loading}
          >
            <LogIn size={16} />
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-bold text-navy-900 underline">
            Create one here
          </Link>
        </p>
      </div>
    </main>
  );
}
