import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart } = useStore();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[0_10px_28px_rgba(10,19,41,0.06)] transition duration-200 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-[0_18px_40px_rgba(10,19,41,0.12)]">
      <Link
        to={`/product/${product.slug}`}
        className="relative block overflow-hidden bg-ivory-100"
      >
        <img
          src={
            product.image_url ||
            'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80'
          }
          alt={product.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full border border-gold-400/40 bg-navy-950/85 px-3 py-0.5 text-xs font-semibold tracking-wide text-gold-400 backdrop-blur-sm">
          {product.degree}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-1.5 flex items-center justify-between font-crest text-[11px] font-bold uppercase tracking-[0.12em] text-gold-600">
          <span>{product.category}</span>
          <span>{product.in_stock ? 'Available' : 'Sold Out'}</span>
        </div>

        <Link to={`/product/${product.slug}`}>
          <h3 className="mb-2 font-display text-2xl font-bold leading-snug text-navy-900 transition group-hover:text-gold-600">
            {product.name}
          </h3>
        </Link>

        <p className="mb-5 flex-1 text-base leading-relaxed text-slate-600">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-3 border-t border-ivory-100 pt-4">
          <span className="font-display text-2xl font-bold text-navy-900">
            ${Number(product.price).toFixed(2)}
          </span>
          <div className="flex items-center gap-3">
            <Link
              to={`/product/${product.slug}`}
              className="text-sm font-semibold text-slate-600 transition hover:text-gold-600"
            >
              Details
            </Link>
            <button
              className="rounded-lg border border-gold-500/40 bg-navy-900 px-4 py-2 text-sm font-semibold text-gold-400 transition hover:bg-navy-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!product.in_stock}
              onClick={() => addToCart(product)}
            >
              {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
