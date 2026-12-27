import { useState } from 'react';
import { Ruler, Sparkles, Truck, Layers } from 'lucide-react';

export default function ProductInfoTabs({ product, profile }) {
  const [activeTab, setActiveTab] = useState('specs');

  const tabs = [
    { id: 'specs', label: 'Specifications', icon: Layers },
    { id: 'sizing', label: 'Sizing & Etiquette', icon: Ruler },
    { id: 'care', label: 'Care & Preservation', icon: Sparkles },
    { id: 'shipping', label: 'Shipping & Bulk Orders', icon: Truck },
  ];

  return (
    <section className="mt-12 rounded-3xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="mb-6 flex flex-wrap gap-2.5 border-b border-border-subtle pb-4">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'border-navy-900 bg-navy-900 text-gold-400'
                  : 'border-border-subtle bg-ivory-50 text-slate-600 hover:border-gold-500 hover:text-navy-900'
              }`}
            >
              <Icon size={15} />
              {t.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'specs' && (
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h3 className="mb-4 font-display text-2xl font-bold text-navy-900">
              Atelier Specifications
            </h3>
            <dl className="divide-y divide-ivory-100 rounded-2xl border border-border-subtle bg-ivory-50 px-5">
              <div className="flex flex-wrap justify-between gap-2 py-3.5">
                <dt className="font-semibold text-slate-600">Degree Body</dt>
                <dd className="font-bold text-navy-900">{product.degree}</dd>
              </div>
              {profile.specs.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap justify-between gap-2 py-3.5"
                >
                  <dt className="font-semibold text-slate-600">{row.label}</dt>
                  <dd className="font-semibold text-navy-900">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-gold-500/35 bg-navy-950 p-6 text-white sm:p-7">
            <div>
              <span className="mb-2 inline-block font-crest text-xs uppercase tracking-[0.18em] text-gold-400">
                Masonic Context
              </span>
              <h4 className="mb-3 font-display text-2xl font-bold text-white">
                Tradition &amp; Ceremonial Use
              </h4>
              <p className="text-base leading-relaxed text-slate-200">
                {profile.ritualContext}
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 text-sm text-gold-400">
              SKU / Ref: <span className="font-mono">{product.slug}</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sizing' && (
        <div className="max-w-3xl space-y-3">
          <h3 className="font-display text-2xl font-bold text-navy-900">
            Sizing, Fit &amp; Lodge Dress Etiquette
          </h3>
          <p className="text-lg leading-relaxed text-slate-700">
            {profile.sizingGuide}
          </p>
          <p className="text-base text-slate-600">
            Unsure about your Grand Lodge&apos;s exact jurisdiction dimensions?
            Include your Lodge Name &amp; Number in the customization field
            above or at checkout and our outfitters will verify proportions
            before dispatch.
          </p>
        </div>
      )}

      {activeTab === 'care' && (
        <div className="max-w-3xl space-y-3">
          <h3 className="font-display text-2xl font-bold text-navy-900">
            Care &amp; Long-Term Preservation
          </h3>
          <p className="text-lg leading-relaxed text-slate-700">
            {profile.careInstructions}
          </p>
        </div>
      )}

      {activeTab === 'shipping' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border-subtle bg-ivory-50 p-6">
            <h4 className="mb-2 font-display text-2xl font-bold text-navy-900">
              Dispatch &amp; Insured Delivery
            </h4>
            <p className="text-slate-700">
              In-stock regalia dispatches within 1–2 business days in protective
              archival packaging. Custom lodge embroidery or engraving adds 3–5
              business days.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-ivory-50 p-6">
            <h4 className="mb-2 font-display text-2xl font-bold text-navy-900">
              Lodge Secretary Bulk Orders
            </h4>
            <p className="text-slate-700">
              Ordering 5 or more sets for an installation or new lodge
              consecration? Contact our outfitter desk for tiered lodge
              discounts and consolidated shipping.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
