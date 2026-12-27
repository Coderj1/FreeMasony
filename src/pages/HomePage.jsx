import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Award, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/demoProducts';
import ProductCard from '../components/ProductCard';
import HistoricTimeline from '../components/HistoricTimeline';
import SymbolismShowcase from '../components/SymbolismShowcase';
import TestimonialsSection from '../components/TestimonialsSection';

export default function HomePage() {
  const { products, productsLoading } = useStore();
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      <section className="relative overflow-hidden border-b-4 border-gold-500 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-8 py-24 text-white sm:px-6 lg:px-8 lg:py-28">
        <div className="pointer-events-none absolute inset-4 rounded-2xl border border-gold-400/15" />

        <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <span className="mb-3 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Est. Craftsmanship &amp; Tradition • Anno Lucis
            </span>
            <h1 className="mb-5 font-display text-4xl font-bold leading-[1.06] text-white sm:text-5xl lg:text-6xl">
              Authentic Masonic Regalia &amp; Lodge Supplies
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-200 sm:text-xl">
              Handcrafted lambskin aprons, officer collars, presentation
              volumes, and lodge furnishings made to traditional specifications
              for Craft, Scottish Rite, and York Rite lodges.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-7 py-3.5 text-base font-bold text-navy-950 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Shop All Regalia
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-xl border border-gold-400/45 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-gold-400/10"
              >
                Our Historic Heritage
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-gold-400/40 bg-white/5 p-7 shadow-2xl backdrop-blur-md sm:p-8">
            <div className="mb-2 font-crest text-xs uppercase tracking-[0.18em] text-gold-400">
              Lodge Standard
            </div>
            <h3 className="mb-4 border-b border-gold-400/25 pb-3 font-display text-2xl font-bold text-white">
              Why Lodges Choose Hiram&apos;s Craft
            </h3>
            <ul className="grid gap-3 text-base text-slate-200">
              <li>✦ Genuine lambskin &amp; heavyweight moiré silk</li>
              <li>✦ Custom lodge name &amp; number embroidery</li>
              <li>✦ Bulk lodge officer regalia outfitting</li>
              <li>✦ Secure payments powered by Flutterwave</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Browse by Category
            </h2>
            <p className="text-slate-600">
              Select a regalia discipline to explore our full inventory.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 border-b border-gold-500/60 pb-0.5 font-bold text-navy-800 transition hover:text-gold-600"
          >
            View Full Shop <ArrowRight size={16} />
          </Link>
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:justify-center md:overflow-visible md:pb-0">
          {CATEGORIES.filter((c) => c !== 'All').map((category) => (
            <Link
              key={category}
              to={`/shop?category=${encodeURIComponent(category)}`}
              className="group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-navy-900/10 bg-white px-4 py-2 font-display text-sm font-semibold text-navy-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500 hover:bg-navy-900 hover:text-white hover:shadow-md md:px-5 md:py-2.5 md:text-base"
            >
              {/* Subtle gold dot accent that glows on hover */}
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500 transition-transform duration-200 group-hover:scale-125" />
              <span>{category}</span>
              <ArrowRight
                size={14}
                className="text-gold-600 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-gold-400"
              />
            </Link>
          ))}
        </div>

        <div className="my-12 flex items-center gap-4 text-gold-600">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/45 to-transparent" />
          <span>✦</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-500/45 to-transparent" />
        </div>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Featured Regalia
            </h2>
            <p className="text-slate-600">
              Heirloom-grade aprons, jewels, and ceremonial furnishings.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 border-b border-gold-500/60 pb-0.5 font-bold text-navy-800 transition hover:text-gold-600"
          >
            Explore All <ArrowRight size={16} />
          </Link>
        </div>

        {productsLoading ? (
          <p className="text-slate-600">Loading regalia catalog...</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
            <Award size={26} className="mb-3 text-gold-500" />
            <h4 className="mb-1.5 font-display text-2xl font-bold text-navy-900">
              Grand Lodge Standards
            </h4>
            <p className="text-slate-600">
              Proportioned and embroidered to match recognized Craft, York, and
              Scottish Rite specifications.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
            <ShieldCheck size={26} className="mb-3 text-gold-500" />
            <h4 className="mb-1.5 font-display text-2xl font-bold text-navy-900">
              Verified Flutterwave Checkout
            </h4>
            <p className="text-slate-600">
              Pay seamlessly via card, bank transfer, or mobile money with full
              order tracking.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
            <Truck size={26} className="mb-3 text-gold-500" />
            <h4 className="mb-1.5 font-display text-2xl font-bold text-navy-900">
              Worldwide Lodge Delivery
            </h4>
            <p className="text-slate-600">
              Protective presentation packaging shipped directly to individual
              brethren or Lodge Secretaries.
            </p>
          </div>
        </div>
      </section>

      <HistoricTimeline />
      <SymbolismShowcase />
      <TestimonialsSection />
    </div>
  );
}
