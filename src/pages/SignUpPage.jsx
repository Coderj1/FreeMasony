import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SignUpPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    lodgeName: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const res = await signUp(form);
      if (res?.session || res?.demo) {
        navigate('/shop');
      } else {
        setSuccessMsg(
          'Account created! Please check your email inbox to confirm your registration before signing in.'
        );
      }
    } catch (err) {
      setError(err.message || 'Could not create account.');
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
            Create Account
          </h1>
          <p className="text-slate-600">
            Register for faster lodge checkout and order tracking.
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3.5 text-sm text-emerald-800">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-1 text-sm font-semibold">
            Full Name *
            <input
              required
              type="text"
              placeholder="Bro. Thomas Dunckerley"
              className={inputClass}
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Lodge Name &amp; Number (Optional)
            <input
              type="text"
              placeholder="Somerset House Lodge No. 4"
              className={inputClass}
              value={form.lodgeName}
              onChange={(e) => setForm({ ...form, lodgeName: e.target.value })}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Email Address *
            <input
              required
              type="email"
              placeholder="brother@lodge.org"
              className={inputClass}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label className="grid gap-1 text-sm font-semibold">
            Password * (min 6 characters)
            <input
              required
              minLength={6}
              type="password"
              placeholder="••••••••"
              className={inputClass}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>
          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-3 font-bold text-navy-950 shadow-md transition hover:shadow-lg disabled:opacity-60"
            disabled={loading}
          >
            <UserPlus size={16} />
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Already registered?{' '}
          <Link to="/signin" className="font-bold text-navy-900 underline">
            Sign in here
          </Link>
        </p>
      </div>
    </main>
  );
}
