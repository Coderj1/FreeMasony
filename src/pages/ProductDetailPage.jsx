import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ShoppingBag,
  ShieldCheck,
  Award,
  Truck,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductProfile } from '../data/productSpecs';
import ProductCard from '../components/ProductCard';
import ProductInfoTabs from '../components/ProductInfoTabs';
import ProductFaq from '../components/ProductFaq';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { products, addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState('');
  const [customNote, setCustomNote] = useState('');

  const product = products.find(
    (p) => p.slug === slug || String(p.id) === slug
  );

  if (!product) {
    return (
      <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid place-items-center gap-4 rounded-2xl border border-border-subtle bg-white p-14 text-center shadow-sm">
          <h2 className="font-display text-3xl font-bold">
            Regalia Item Not Found
          </h2>
          <p className="text-slate-600">
            The product you are looking for may have been removed or renamed.
          </p>
          <Link
            to="/shop"
            className="rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-3 font-bold text-navy-950"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const profile = getProductProfile(product);
  const activeOption = selectedOption || profile.options[0];
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <Link to="/" className="hover:text-navy-900">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-navy-900">
          Shop
        </Link>
        <span>/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-navy-900"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="font-semibold text-navy-900">{product.name}</span>
      </nav>

      <div className="grid items-start gap-8 rounded-3xl border border-border-subtle bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-ivory-50">
            <img
              src={
                product.image_url ||
                'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80'
              }
              alt={product.name}
              className="max-h-[500px] w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs sm:text-sm">
            <div className="rounded-xl border border-border-subtle bg-ivory-50 p-3">
              <Award size={18} className="mx-auto mb-1 text-gold-600" />
              <div className="font-semibold text-navy-900">Lodge Grade</div>
            </div>
            <div className="rounded-xl border border-border-subtle bg-ivory-50 p-3">
              <Truck size={18} className="mx-auto mb-1 text-gold-600" />
              <div className="font-semibold text-navy-900">Global Shipping</div>
            </div>
            <div className="rounded-xl border border-border-subtle bg-ivory-50 p-3">
              <ShieldCheck size={18} className="mx-auto mb-1 text-gold-600" />
              <div className="font-semibold text-navy-900">Flutterwave Pay</div>
            </div>
          </div>
        </div>

        <div className="py-1">
          <div className="mb-4 flex flex-wrap gap-2.5">
            <span className="rounded-full bg-navy-900 px-3.5 py-1 text-xs font-semibold tracking-wide text-gold-400">
              {product.category}
            </span>
            <span className="rounded-full border border-border-subtle bg-ivory-50 px-3.5 py-1 text-xs font-semibold text-navy-800">
              {product.degree}
            </span>
          </div>

          <h1 className="mb-3 font-display text-4xl font-bold leading-tight text-navy-900 sm:text-5xl">
            {product.name}
          </h1>
          <div className="mb-5 font-display text-3xl font-bold text-gold-600">
            ${Number(product.price).toFixed(2)}
          </div>

          <p className="mb-6 text-lg leading-relaxed text-slate-600">
            {product.description}
          </p>

          <div className="mb-6 space-y-3">
            <div className="text-sm font-bold uppercase tracking-wider text-navy-900">
              {profile.optionsLabel}
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedOption(opt)}
                  className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                    activeOption === opt
                      ? 'border-navy-900 bg-navy-900 text-gold-400'
                      : 'border-border-subtle bg-ivory-50 text-navy-900 hover:border-gold-500'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label className="grid gap-1.5 text-sm font-semibold text-navy-900">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={15} className="text-gold-600" />
                Optional Lodge Customization / Engraving Note
              </span>
              <input
                type="text"
                placeholder={profile.customPlaceholder}
                className="w-full rounded-xl border border-border-subtle bg-ivory-50 px-3.5 py-2.5 text-base font-normal focus:border-gold-500 focus:bg-white focus:outline-none"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
              />
            </label>
          </div>

          <div className="mb-7 grid gap-2.5 rounded-2xl border border-border-subtle bg-ivory-50 p-4 text-base">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="text-gold-500" />
              <span>
                {product.in_stock
                  ? `In Stock (${product.stock_qty ?? 'Available'} ready to ship)`
                  : 'Currently Out of Stock'}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={18} className="text-gold-500" />
              <span>
                Includes protective archival packaging &amp; quality guarantee
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-xl border border-border-subtle bg-ivory-50">
              <button
                type="button"
                className="h-12 w-11 text-xl font-semibold text-navy-900"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <span className="px-4 text-lg font-bold">{quantity}</span>
              <button
                type="button"
                className="h-12 w-11 text-xl font-semibold text-navy-900"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button
              className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-8 py-3.5 text-base font-bold text-navy-950 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50 sm:flex-none"
              disabled={!product.in_stock}
              onClick={() =>
                addToCart(product, quantity, {
                  selectedOption: activeOption,
                  customNote: customNote.trim(),
                })
              }
            >
              <ShoppingBag size={18} />
              {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>

      <ProductInfoTabs product={product} profile={profile} />
      <ProductFaq />

      {related.length > 0 && (
        <section className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-3xl font-bold text-navy-900">
              Related {product.category}
            </h2>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-navy-900"
            >
              <ArrowLeft size={15} /> All Regalia
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
