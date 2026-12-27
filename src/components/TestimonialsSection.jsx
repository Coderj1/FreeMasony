import { Link } from 'react-router-dom';
import { Quote, Sparkles } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'Our entire incoming officer line wore Hiram’s Craft collars and lambskin aprons for the December installation. The sky-blue moiré silk and bullion tassels are museum-grade.',
    author: 'W. Bro. Edward Thorne, PM',
    lodge: 'Concordia Lodge No. 48',
  },
  {
    quote:
      'As Lodge Secretary, ordering custom-numbered aprons and presentation Bibles used to take months. Everything arrived boxed, crisp, and ready for our Third Degree.',
    author: 'Bro. Samuel Adeyemi',
    lodge: 'St. George’s Lodge No. 114',
  },
  {
    quote:
      'The hand-turned rosewood gavel has remarkable weight and balance. It commands the East with quiet dignity.',
    author: 'R.W. Bro. Alistair Finch',
    lodge: 'Corinthian Chapter No. 19',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="mb-1.5 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Fraternal Trust
          </span>
          <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
            Words from the Lodges We Outfit
          </h2>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <blockquote
            key={item.author}
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 shadow-sm sm:p-7"
          >
            <div>
              <Quote size={24} className="mb-3 text-gold-500" />
              <p className="mb-6 text-base leading-relaxed text-slate-700">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>
            <footer className="border-t border-ivory-100 pt-4">
              <div className="font-display text-xl font-bold text-navy-900">
                {item.author}
              </div>
              <div className="font-crest text-xs uppercase tracking-wider text-gold-600">
                {item.lodge}
              </div>
            </footer>
          </blockquote>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-gold-400/40 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 p-7 text-white shadow-xl sm:p-10">
        <div className="max-w-2xl">
          <div className="mb-2 inline-flex items-center gap-2 font-crest text-xs uppercase tracking-[0.18em] text-gold-400">
            <Sparkles size={15} /> Custom Lodge Consecrations &amp; Officer Sets
          </div>
          <h3 className="mb-2 font-display text-3xl font-bold">
            Outfitting a New Lodge or Incoming Officer Line?
          </h3>
          <p className="text-slate-200">
            Request bespoke lodge crest embroidery, bulk apron pricing, or
            complete sets of officer jewels and collars.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-3.5 font-bold text-navy-950 shadow-md transition hover:-translate-y-0.5"
          >
            Request Lodge Quote
          </Link>
          <Link
            to="/shop"
            className="rounded-xl border border-gold-400/45 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
          >
            Browse Catalog
          </Link>
        </div>
      </div>
    </section>
  );
}
