import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t-4 border-gold-500 bg-navy-950 px-4 pt-14 pb-7 text-slate-400 sm:px-6 lg:px-8">
      <div className="mx-auto mb-10 grid max-w-[1440px] gap-10 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2.5 font-crest text-lg font-bold text-gold-400">
            <Compass size={20} />
            <span>Hiram&apos;s Craft</span>
          </div>
          <p className="max-w-sm text-base leading-relaxed">
            Authentic Masonic regalia, officer jewels, ritual volumes, and
            bespoke lodge furnishings crafted with respect for tradition.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="mb-1 font-crest text-sm font-semibold uppercase tracking-widest text-white">
            Store
          </h4>
          <Link to="/shop" className="transition hover:text-gold-400">
            All Regalia
          </Link>
          <Link
            to="/shop?category=Aprons"
            className="transition hover:text-gold-400"
          >
            Aprons
          </Link>
          <Link
            to="/shop?category=Jewels+%26+Collars"
            className="transition hover:text-gold-400"
          >
            Jewels &amp; Collars
          </Link>
          <Link
            to="/shop?category=Lodge+Furniture"
            className="transition hover:text-gold-400"
          >
            Lodge Furniture
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="mb-1 font-crest text-sm font-semibold uppercase tracking-widest text-white">
            Information
          </h4>
          <Link to="/about" className="transition hover:text-gold-400">
            About Us
          </Link>
          <Link to="/contact" className="transition hover:text-gold-400">
            Contact Lodge Supply
          </Link>
          <Link to="/signin" className="transition hover:text-gold-400">
            Member Sign In
          </Link>
          <Link to="/signup" className="transition hover:text-gold-400">
            Create Account
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] border-t border-white/10 pt-5 text-center text-sm">
        © {CURRENT_YEAR} Hiram&apos;s Craft Masonic Supplies • Powered by Vite,
        React, Supabase &amp; Flutterwave
      </div>
    </footer>
  );
}
