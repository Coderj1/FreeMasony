import { Link } from 'react-router-dom';
import { Compass, Award, BookOpen, Users } from 'lucide-react';
import HistoricTimeline from '../components/HistoricTimeline';
import SymbolismShowcase from '../components/SymbolismShowcase';

export default function AboutPage() {
  return (
    <div>
      <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 border-b border-border-subtle pb-6">
          <span className="mb-2 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Our Heritage
          </span>
          <h1 className="mb-2 font-display text-4xl font-bold text-navy-900 sm:text-5xl">
            About Hiram&apos;s Craft
          </h1>
          <p className="max-w-3xl text-slate-600">
            Serving Craft Lodges, Royal Arch Chapters, and Scottish Rite Valleys
            with regalia crafted to honor centuries of Masonic symbolism,
            brotherly love, relief, and truth.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border-subtle border-t-4 border-t-gold-500 bg-white p-6 shadow-sm sm:p-7">
            <Compass size={28} className="mb-3 text-gold-500" />
            <h3 className="mb-2 font-display text-2xl font-bold text-navy-900">
              Traditional Proportions
            </h3>
            <p className="text-slate-600">
              Every apron, collar, and jewel is produced according to classic
              lodge dimensions, using genuine lambskin, heavyweight moiré silk,
              and precision-struck metal alloys.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle border-t-4 border-t-gold-500 bg-white p-6 shadow-sm sm:p-7">
            <Award size={28} className="mb-3 text-gold-500" />
            <h3 className="mb-2 font-display text-2xl font-bold text-navy-900">
              Custom Lodge Outfitting
            </h3>
            <p className="text-slate-600">
              From new lodge consecrations to annual officer installations, we
              provide complete officer collar sets, gavels, working tools, and
              bespoke embroidery.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle border-t-4 border-t-gold-500 bg-white p-6 shadow-sm sm:p-7">
            <BookOpen size={28} className="mb-3 text-gold-500" />
            <h3 className="mb-2 font-display text-2xl font-bold text-navy-900">
              Ritual &amp; Presentation Volumes
            </h3>
            <p className="text-slate-600">
              Leather-bound Volumes of the Sacred Law, candidate monitors, and
              archival lodge minute books designed to endure for generations.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle border-t-4 border-t-gold-500 bg-white p-6 shadow-sm sm:p-7">
            <Users size={28} className="mb-3 text-gold-500" />
            <h3 className="mb-2 font-display text-2xl font-bold text-navy-900">
              Dedicated Secretary Support
            </h3>
            <p className="text-slate-600">
              Lodge Secretaries and Treasurers can create an account to track
              regalia orders and request bulk pricing for incoming officers.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-gold-400/35 bg-gradient-to-br from-navy-950 to-navy-800 p-8 text-white sm:p-10">
          <div>
            <h2 className="mb-1 font-display text-3xl font-bold">
              Need Custom Regalia for Your Lodge?
            </h2>
            <p className="text-slate-200">
              Reach out to our outfitters for custom lodge numbers, bullion
              embroidery, or bulk officer sets.
            </p>
          </div>
          <Link
            to="/contact"
            className="rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-7 py-3.5 font-bold text-navy-950 shadow-md transition hover:shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </main>

      <HistoricTimeline />
      <SymbolismShowcase />
    </div>
  );
}
