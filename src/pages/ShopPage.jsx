import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, DEGREES } from '../data/demoProducts';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const { products, productsLoading } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get('category') || 'All';
  const [selectedDegree, setSelectedDegree] = useState('All Degrees');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  function handleCategoryChange(cat) {
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next);
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchDeg =
        selectedDegree === 'All Degrees' || item.degree === selectedDegree;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchDeg && matchSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return list;
  }, [products, selectedCategory, selectedDegree, searchQuery, sortBy]);

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 border-b border-border-subtle pb-5">
        <span className="mb-2 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Catalog
        </span>
        <h1 className="mb-2 font-display text-4xl font-bold text-navy-900 sm:text-5xl">
          Shop Masonic Regalia &amp; Supplies
        </h1>
        <p className="text-slate-600">
          Filter by category, degree body, or keyword to outfit yourself or
          your lodge.
        </p>
      </div>

      <div className="mb-9 grid gap-4 rounded-2xl border border-border-subtle bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                selectedCategory === cat
                  ? 'border-navy-900 bg-navy-900 text-gold-400'
                  : 'border-border-subtle bg-ivory-50 text-slate-600 hover:border-gold-500 hover:text-navy-900'
              }`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3.5">
          <div className="flex min-w-[240px] flex-1 items-center gap-2.5 rounded-xl border border-border-subtle bg-ivory-50 px-4 py-2">
            <Search size={17} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search aprons, jewels, rings..."
              className="w-full bg-transparent text-base outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            className="rounded-xl border border-border-subtle bg-ivory-50 px-4 py-2 text-base font-semibold outline-none focus:border-gold-500"
            value={selectedDegree}
            onChange={(e) => setSelectedDegree(e.target.value)}
          >
            {DEGREES.map((deg) => (
              <option key={deg} value={deg}>
                {deg}
              </option>
            ))}
          </select>

          <select
            className="rounded-xl border border-border-subtle bg-ivory-50 px-4 py-2 text-base font-semibold outline-none focus:border-gold-500"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {productsLoading ? (
        <p className="text-slate-600">Loading products...</p>
      ) : filteredProducts.length === 0 ? (
        <div className="grid place-items-center gap-4 rounded-2xl border border-border-subtle bg-white p-14 text-center shadow-sm">
          <p className="text-lg text-slate-600">
            No regalia items match your filters.
          </p>
          <button
            className="rounded-full bg-navy-900 px-5 py-2 text-sm font-semibold text-gold-400"
            onClick={() => {
              handleCategoryChange('All');
              setSelectedDegree('All Degrees');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
