import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, ScrollText, Compass, Crown, ArrowRight } from 'lucide-react';

const ERAS = [
  {
    id: '1390',
    year: 'c. 1390',
    title: 'Medieval Operative Guilds & The Regius Poem',
    subtitle: 'Stonecraft, Cathedrals & The Old Charges',
    icon: Landmark,
    summary:
      'Long before modern lodges, master stonemasons traveled across Europe building Gothic cathedrals. In their wooden work-sheds—called "lodges"—they wore protective white leather aprons and passed down geometry, moral conduct, and trade secrets recorded in manuscripts like the Regius Poem.',
    regaliaNote:
      'Origin of the pure white lambskin apron, originally worn to shield the craftsman from rough ashlar dust.',
    categoryLink: '/shop?category=Aprons',
    categoryLabel: 'Explore Traditional Aprons',
  },
  {
    id: '1717',
    year: '1717',
    title: 'Goose & Gridiron Tavern, London',
    subtitle: 'Birth of the Premier Grand Lodge',
    icon: Compass,
    summary:
      'On St. John the Baptist’s Day (June 24, 1717), four London lodges gathered at the Goose and Gridiron Alehouse in St. Paul’s Churchyard to form the first Grand Lodge—marking the formal transition from operative stone masonry to speculative, philosophical Freemasonry.',
    regaliaNote:
      'Standardized officer jewels—the Square, Level, and Plumb—were adopted to distinguish lodge leadership.',
    categoryLink: '/shop?category=Jewels+%26+Collars',
    categoryLabel: 'View Officer Jewels & Collars',
  },
  {
    id: '1723',
    year: '1723',
    title: "Anderson's Constitutions",
    subtitle: 'A System of Morality & Universal Brotherhood',
    icon: ScrollText,
    summary:
      'Rev. James Anderson published The Constitutions of the Free-Masons in 1723, codifying lodge governance, the Three Craft Degrees (Entered Apprentice, Fellowcraft, Master Mason), and the principle that brethren meet upon the level regardless of creed or station.',
    regaliaNote:
      'Ceremonial presentation volumes and Master’s rosewood gavels became central fixtures of lodge openings.',
    categoryLink: '/shop?category=Books+%26+Rituals',
    categoryLabel: 'Browse Ritual Volumes',
  },
  {
    id: '1813',
    year: '1813 — Today',
    title: 'United Grand Lodge & Appendant Rites',
    subtitle: 'Sky-Blue Moiré Silk & Global Lodge Traditions',
    icon: Crown,
    summary:
      'The 1813 union of the "Antients" and "Moderns" Grand Lodges unified Craft rituals and established the iconic sky-blue borders, silver bullion tassels, and rosette emblems of the Master Mason apron—alongside York Rite and Scottish Rite regalia.',
    regaliaNote:
      'Every Hiram’s Craft apron and 32° signet piece honors these exact nineteenth-century proportions.',
    categoryLink: '/shop',
    categoryLabel: 'Shop Full Heritage Catalog',
  },
];

export default function HistoricTimeline() {
  const [activeId, setActiveId] = useState('1717');
  const activeEra = ERAS.find((e) => e.id === activeId) || ERAS[1];
  const ActiveIcon = activeEra.icon;

  return (
    <section className="relative overflow-hidden bg-navy-950 px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,162,39,0.12),transparent_45%)]" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-gold-500/25 pb-6">
          <div>
            <span className="mb-2 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Historical Chronicle
            </span>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Seven Centuries of Masonic Craft
            </h2>
          </div>
          <p className="max-w-xl text-base text-slate-300 sm:text-lg">
            Select a milestone below to trace how medieval cathedral guild
            garments evolved into today&apos;s ceremonial regalia.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.3fr] lg:gap-10">
          <div className="grid gap-3">
            {ERAS.map((era) => {
              const Icon = era.icon;
              const isSelected = era.id === activeId;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setActiveId(era.id)}
                  className={`flex items-start gap-4 rounded-2xl border p-4 text-left transition sm:p-5 ${
                    isSelected
                      ? 'border-gold-400 bg-white/10 shadow-lg'
                      : 'border-white/10 bg-white/[0.03] hover:border-gold-500/45 hover:bg-white/[0.06]'
                  }`}
                >
                  <div
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border ${
                      isSelected
                        ? 'border-gold-400 bg-gold-500/20 text-gold-400'
                        : 'border-white/15 bg-white/5 text-slate-300'
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="font-crest text-xs font-bold tracking-[0.15em] text-gold-400">
                      {era.year}
                    </div>
                    <div className="font-display text-xl font-bold text-white sm:text-2xl">
                      {era.title}
                    </div>
                    <div className="text-sm text-slate-300">{era.subtitle}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-gold-400/35 bg-gradient-to-br from-navy-900 to-navy-800 p-7 shadow-2xl sm:p-10">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-500/10 px-4 py-1 font-crest text-xs font-semibold uppercase tracking-widest text-gold-400">
                <ActiveIcon size={15} />
                {activeEra.year} • {activeEra.subtitle}
              </div>

              <h3 className="mb-4 font-display text-3xl font-bold text-white sm:text-4xl">
                {activeEra.title}
              </h3>

              <p className="mb-6 text-lg leading-relaxed text-slate-200">
                {activeEra.summary}
              </p>

              <div className="mb-8 rounded-2xl border border-gold-500/30 bg-navy-950/60 p-5">
                <div className="mb-1 font-crest text-xs font-bold uppercase tracking-widest text-gold-400">
                  Regalia Connection
                </div>
                <p className="text-base text-slate-200">
                  {activeEra.regaliaNote}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <Link
                to={activeEra.categoryLink}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-3 font-bold text-navy-950 shadow-md transition hover:-translate-y-0.5"
              >
                {activeEra.categoryLabel} <ArrowRight size={17} />
              </Link>
              <Link
                to="/about"
                className="text-sm font-semibold text-gold-400 underline-offset-4 hover:underline"
              >
                Read Full Heritage Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
