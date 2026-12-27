import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DEMO_PRODUCTS } from '../data/demoProducts';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'hirams_craft_cart_v1';

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [productsLoading, setProductsLoading] = useState(isSupabaseConfigured);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  async function fetchProducts() {
    if (!isSupabaseConfigured || !supabase) {
      setProductsLoading(false);
      return;
    }
    setProductsLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false });

    if (!error && data) {
      setProducts(data);
    }
    setProductsLoading(false);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function addToCart(product, qty = 1, meta = {}) {
    const selectedOption = meta.selectedOption || '';
    const customNote = meta.customNote || '';
    setCart((prev) => {
      const existing = prev.find(
        (i) =>
          i.id === product.id &&
          (i.selectedOption || '') === selectedOption &&
          (i.customNote || '') === customNote
      );
      if (existing) {
        return prev.map((i) =>
          i === existing ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          ...product,
          quantity: qty,
          selectedOption,
          customNote,
        },
      ];
    });
    setIsCartOpen(true);
  }

  function updateQuantity(id, delta, selectedOption = '', customNote = '') {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id &&
          (item.selectedOption || '') === selectedOption &&
          (item.customNote || '') === customNote
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id, selectedOption = '', customNote = '') {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === id &&
            (item.selectedOption || '') === selectedOption &&
            (item.customNote || '') === customNote
          )
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  // Admin Product Mutations
  async function createProduct(payload) {
    const slug =
      payload.slug ||
      payload.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
        '-' +
        Math.floor(100 + Math.random() * 900);

    const record = {
      ...payload,
      slug,
      price: Number(payload.price),
      stock_qty: Number(payload.stock_qty ?? 10),
    };

    if (!isSupabaseConfigured || !supabase) {
      const created = { ...record, id: `demo-${Date.now()}` };
      setProducts((prev) => [created, ...prev]);
      return created;
    }

    const { data, error } = await supabase
      .from('products')
      .insert(record)
      .select()
      .single();
    if (error) throw error;
    setProducts((prev) => [data, ...prev]);
    return data;
  }

  async function updateProduct(id, updates) {
    const clean = {
      ...updates,
      price: Number(updates.price),
      stock_qty: Number(updates.stock_qty ?? 10),
    };

    if (!isSupabaseConfigured || !supabase) {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...clean } : p))
      );
      return;
    }

    const { data, error } = await supabase
      .from('products')
      .update(clean)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    setProducts((prev) => prev.map((p) => (p.id === id ? data : p)));
    return data;
  }

  async function deleteProduct(id) {
    if (!isSupabaseConfigured || !supabase) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      return;
    }

    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw error;
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        productsLoading,
        fetchProducts,
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        createProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
