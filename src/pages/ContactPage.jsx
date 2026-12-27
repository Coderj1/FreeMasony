import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    lodgeName: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('contact_messages').insert({
          name: form.name,
          email: form.email,
          lodge_name: form.lodgeName || null,
          subject: form.subject,
          message: form.message,
        });
        if (error) throw error;
      }

      setStatus({
        success: true,
        message: isSupabaseConfigured
          ? 'Your inquiry has been received and saved. Our lodge outfitters will respond shortly.'
          : 'Message received (Demo Mode). Connect Supabase to store inquiries in contact_messages.',
      });
      setForm({
        name: '',
        email: '',
        lodgeName: '',
        subject: '',
        message: '',
      });
    } catch (err) {
      setStatus({
        success: false,
        message: err.message || 'Failed to send message.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    'w-full rounded-lg border border-border-subtle bg-ivory-50 px-3.5 py-2.5 text-base focus:border-gold-500 focus:bg-white focus:outline-none';

  return (
    <main className="mx-auto max-w-7xl px-6 py-14 sm:px-10">
      <div className="mb-10 border-b border-border-subtle pb-6">
        <span className="mb-2 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Lodge Support
        </span>
        <h1 className="mb-2 font-display text-4xl font-bold text-navy-900 sm:text-5xl">
          Contact Hiram&apos;s Craft
        </h1>
        <p className="text-slate-600">
          Questions about custom lodge embroidery, sizing, or bulk officer
          orders? Send us a message below.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.35fr]">
        <div className="grid gap-5 rounded-2xl border border-gold-400/35 bg-gradient-to-br from-navy-950 to-navy-800 p-8 text-white shadow-sm">
          <h3 className="font-display text-3xl font-bold text-gold-400">
            Outfitter Desk
          </h3>
          <p className="text-slate-200">
            Available Monday through Friday for lodge secretaries, treasurers,
            and individual brethren.
          </p>

          <div className="flex items-center gap-3 text-base">
            <Mail size={18} className="text-gold-400" />
            <span>support@hiramscraft.example</span>
          </div>
          <div className="flex items-center gap-3 text-base">
            <Phone size={18} className="text-gold-400" />
            <span>+1 (555) 357-1717</span>
          </div>
          <div className="flex items-center gap-3 text-base">
            <MapPin size={18} className="text-gold-400" />
            <span>1717 Freemasons Row, Suite 33</span>
          </div>
        </div>

        <form
          className="grid gap-5 rounded-2xl border border-border-subtle bg-white p-8 shadow-sm"
          onSubmit={handleSubmit}
        >
          {status && (
            <div
              className={`flex items-start gap-2.5 rounded-xl p-4 text-sm ${
                status.success
                  ? 'bg-emerald-50 text-emerald-800'
                  : 'bg-red-50 text-red-800'
              }`}
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              <span>{status.message}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold">
              Your Name *
              <input
                required
                type="text"
                placeholder="Bro. William Preston"
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              Email Address *
              <input
                required
                type="email"
                placeholder="william@lodge.org"
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold">
              Lodge Name &amp; Number
              <input
                type="text"
                placeholder="Antiquity Lodge No. 2"
                className={inputClass}
                value={form.lodgeName}
                onChange={(e) =>
                  setForm({ ...form, lodgeName: e.target.value })
                }
              />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              Subject *
              <input
                required
                type="text"
                placeholder="Custom Apron Embroidery"
                className={inputClass}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </label>
          </div>

          <label className="grid gap-1.5 text-sm font-semibold">
            Message *
            <textarea
              required
              rows={5}
              placeholder="Tell us about your regalia requirements or order inquiry..."
              className={inputClass}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>

          <button
            type="submit"
            className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-7 py-3 font-bold text-navy-950 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60"
            disabled={submitting}
          >
            <Send size={16} />
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </main>
  );
}
