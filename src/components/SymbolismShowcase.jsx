import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Shield, Scale, Hammer, BookOpen, ArrowRight } from 'lucide-react';

const SYMBOLS = [
  {
    key: 'square-compasses',
    name: 'Square & Compasses',
    badge: 'Emblem of Morality & Restraint',
    icon: Compass,
    meaning:
      'The Square teaches Masons to square their actions by virtue and fairness; the Compasses remind brethren to circumscribe their desires and keep passions within due bounds.',
    craftDetail:
      'Precision-cast on Past Master jewels, lodge collars, and gilded presentation covers.',
    shopUrl: '/shop?category=Jewels+%26+Collars',
  },
  {
    key: 'lambskin',
    name: 'The White Lambskin Apron',
    badge: 'Badge of a Mason',
    icon: Shield,
    meaning:
      'Presented upon initiation, the pure lambskin apron symbolizes innocence and integrity—traditionally regarded as more honorable than any royal order or star.',
    craftDetail:
      'Available in plain white Entered Apprentice linen and sky-blue moiré silk Master Mason editions.',
    shopUrl: '/shop?category=Aprons',
  },
  {
    key: 'level-plumb',
    name: 'The Level & The Plumb',
    badge: 'Officer Jewels of Equality & Uprightness',
    icon: Scale,
    meaning:
      'Worn by the Senior and Junior Wardens, the Level reminds brethren that all meet upon equal footing, while the Plumb signifies upright conduct before God and neighbor.',
    craftDetail:
      'Rhodium- and silver-plated officer jewels balanced for ceremonial collar suspension.',
    shopUrl: '/shop?category=Jewels+%26+Collars',
  },
  {
    key: 'gavel',
    name: 'The Master’s Gavel',
    badge: 'Working Tool of Order & Discipline',
    icon: Hammer,
    meaning:
      'Derived from the common gavel used to chip rough edges off stone, it symbolizes divesting the mind of vices and maintaining order during lodge labor.',
    craftDetail:
      'Hand-turned from solid rosewood with polished brass ferrules and sounding blocks.',
    shopUrl: '/shop?category=Lodge+Furniture',
  },
  {
    key: 'vsl',
    name: 'Volume of the Sacred Law',
    badge: 'First Great Light in Masonry',
    icon: BookOpen,
    meaning:
      'Resting open upon the lodge altar whenever a lodge is at labor, it serves as the moral and spiritual compass guiding every Mason’s conduct.',
    craftDetail:
      'Full-grain leather presentation editions with ribbon markers and gilded page edges.',
    shopUrl: '/shop?category=Books+%26+Rituals',
  },
];

export default function SymbolismShowcase() {
  const [selected, setSelected] = useState(SYMBOLS[0]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="mb-1.5 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Allegory &amp; Craft
          </span>
          <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            Working Tools &amp; Sacred Symbolism
          </h2>
        </div>
        <p className="max-w-lg text-slate-600">
          Explore the meaning behind the emblems stitched and cast into every
          piece we produce.
        </p>
      </div>

      <div className="grid gap-6 rounded-3xl border border-border-subtle bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <div className="flex flex-col gap-2.5">
          {SYMBOLS.map((sym) => {
            const Icon = sym.icon;
            const active = sym.key === selected.key;
            return (
              <button
                key={sym.key}
                type="button"
                onClick={() => setSelected(sym)}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-white shadow-md'
                    : 'border-border-subtle bg-ivory-50 text-navy-900 hover:border-gold-500'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`grid h-10 w-10 place-items-center rounded-xl ${
                      active
                        ? 'bg-gold-500/20 text-gold-400'
                        : 'bg-white text-gold-600'
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="font-display text-xl font-bold">
                      {sym.name}
                    </div>
                    <div
                      className={`text-xs ${
                        active ? 'text-gold-400' : 'text-slate-600'
                      }`}
                    >
                      {sym.badge}
                    </div>
                  </div>
                </div>
                <ArrowRight
                  size={16}
                  className={active ? 'text-gold-400' : 'text-slate-400'}
                />
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-ivory-50 p-6 sm:p-8">
          <div>
            <span className="mb-3 inline-block rounded-full bg-navy-900 px-3.5 py-1 font-crest text-[11px] font-semibold uppercase tracking-widest text-gold-400">
              {selected.badge}
            </span>
            <h3 className="mb-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              {selected.name}
            </h3>
            <p className="mb-6 text-lg leading-relaxed text-slate-700">
              {selected.meaning}
            </p>
            <div className="mb-6 rounded-xl border border-gold-500/35 bg-white p-4">
              <div className="mb-1 font-crest text-xs font-bold uppercase tracking-wider text-gold-600">
                Atelier Specification
              </div>
              <p className="text-base text-slate-600">{selected.craftDetail}</p>
            </div>
          </div>

          <Link
            to={selected.shopUrl}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 font-semibold text-gold-400 transition hover:bg-navy-800 hover:text-white"
          >
            Shop Matching Regalia <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
