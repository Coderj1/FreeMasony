import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ShoppingCart,
  Users,
  Mail,
  Plus,
  Pencil,
  Trash2,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, DEGREES } from '../data/demoProducts';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const EMPTY_PRODUCT = {
  name: '',
  category: 'Aprons',
  degree: 'Craft',
  price: '',
  stock_qty: 10,
  image_url: '',
  description: '',
  in_stock: true,
  featured: false,
};

const DEMO_ORDERS = [
  {
    id: 'ord-demo-101',
    customer_name: 'Bro. Arthur Pendelton',
    customer_email: 'arthur@lodge12.org',
    lodge_name: 'Unity Lodge No. 12',
    total_amount: 290.0,
    currency: 'USD',
    payment_reference: 'HC-DEMO-1001',
    payment_status: 'paid',
    status: 'processing',
    created_at: new Date().toISOString(),
    order_items: [
      {
        id: 'oi-1',
        product_name: 'Master Mason Lambskin Apron',
        quantity: 2,
        unit_price: 145,
      },
    ],
  },
];

const DEMO_USERS = [
  {
    id: 'usr-demo-1',
    full_name: 'Demo Admin',
    email: 'admin@lodge.org',
    lodge_name: "St. John's Lodge No. 1",
    role: 'admin',
    created_at: new Date().toISOString(),
  },
  {
    id: 'usr-demo-2',
    full_name: 'Bro. Arthur Pendelton',
    email: 'arthur@lodge12.org',
    lodge_name: 'Unity Lodge No. 12',
    role: 'member',
    created_at: new Date().toISOString(),
  },
];

export default function AdminPage() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { products, createProduct, updateProduct, deleteProduct } = useStore();

  const [tab, setTab] = useState('products');
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [orders, setOrders] = useState(DEMO_ORDERS);
  const [usersList, setUsersList] = useState(DEMO_USERS);
  const [messages, setMessages] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);

  async function loadAdminData() {
    if (!isSupabaseConfigured || !supabase || !isAdmin) return;
    setDataLoading(true);
    try {
      const [ordersRes, usersRes, msgRes] = await Promise.all([
        supabase
          .from('orders')
          .select('*, order_items(*)')
          .order('created_at', { ascending: false }),
        supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('contact_messages')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      if (!ordersRes.error && ordersRes.data) setOrders(ordersRes.data);
      if (!usersRes.error && usersRes.data) setUsersList(usersRes.data);
      if (!msgRes.error && msgRes.data) setMessages(msgRes.data);
    } finally {
      setDataLoading(false);
    }
  }

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    }
  }, [isAdmin]);

  if (authLoading) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-14 sm:px-10">
        <p>Checking admin permissions...</p>
      </main>
    );
  }

  if (!user || !isAdmin) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-14 sm:px-10">
        <div className="grid place-items-center gap-4 rounded-2xl border border-border-subtle bg-white p-14 text-center shadow-sm">
          <ShieldAlert size={40} className="text-gold-500" />
          <h2 className="font-display text-3xl font-bold">
            Admin Access Required
          </h2>
          <p className="max-w-xl text-slate-600">
            {!user
              ? 'Please sign in with an administrator account to manage products, orders, and users.'
              : `Your account is currently a standard member. In Supabase SQL Editor, run: update public.profiles set role = 'admin' where email = '${user.email}';`}
          </p>
          <Link
            to="/signin"
            className="rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-3 font-bold text-navy-950"
          >
            Go to Sign In
          </Link>
        </div>
      </main>
    );
  }

  function startEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      degree: product.degree,
      price: String(product.price),
      stock_qty: product.stock_qty ?? 10,
      image_url: product.image_url || '',
      description: product.description,
      in_stock: product.in_stock,
      featured: product.featured,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleProductSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      if (editingId) {
        await updateProduct(editingId, form);
        setFeedback({ success: true, text: 'Product updated successfully.' });
      } else {
        await createProduct(form);
        setFeedback({ success: true, text: 'Product added to catalog.' });
      }
      setForm(EMPTY_PRODUCT);
      setEditingId(null);
    } catch (err) {
      setFeedback({ success: false, text: err.message || 'Operation failed.' });
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProduct(id, name) {
    if (!window.confirm(`Delete "${name}" from the catalog?`)) return;
    try {
      await deleteProduct(id);
      setFeedback({ success: true, text: `Deleted "${name}".` });
    } catch (err) {
      setFeedback({ success: false, text: err.message || 'Delete failed.' });
    }
  }

  async function handleOrderStatusChange(orderId, newStatus) {
    if (!isSupabaseConfigured || !supabase) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      return;
    }
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);
    if (!error) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    }
  }

  async function handleUserRoleToggle(targetUser) {
    const nextRole = targetUser.role === 'admin' ? 'member' : 'admin';
    if (!isSupabaseConfigured || !supabase) {
      setUsersList((prev) =>
        prev.map((u) => (u.id === targetUser.id ? { ...u, role: nextRole } : u))
      );
      return;
    }
    const { error } = await supabase
      .from('profiles')
      .update({ role: nextRole })
      .eq('id', targetUser.id);
    if (!error) {
      setUsersList((prev) =>
        prev.map((u) => (u.id === targetUser.id ? { ...u, role: nextRole } : u))
      );
    }
  }

  const inputClass =
    'w-full rounded-lg border border-border-subtle bg-ivory-50 px-3.5 py-2 text-base focus:border-gold-500 focus:bg-white focus:outline-none';

  const tabClass = (key) =>
    `inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
      tab === key
        ? 'border-navy-900 bg-navy-900 text-gold-400'
        : 'border-border-subtle bg-white text-slate-600 hover:border-gold-500'
    }`;

  return (
    <main className="mx-auto max-w-7xl px-6 py-14 sm:px-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="mb-1 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Grand Master Controls
          </span>
          <h1 className="font-display text-4xl font-bold text-navy-900">
            Admin Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            className={tabClass('products')}
            onClick={() => setTab('products')}
          >
            <Package size={15} /> Products ({products.length})
          </button>
          <button className={tabClass('orders')} onClick={() => setTab('orders')}>
            <ShoppingCart size={15} /> Orders ({orders.length})
          </button>
          <button className={tabClass('users')} onClick={() => setTab('users')}>
            <Users size={15} /> Users ({usersList.length})
          </button>
          <button
            className={tabClass('messages')}
            onClick={() => setTab('messages')}
          >
            <Mail size={15} /> Messages ({messages.length})
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`mb-6 flex items-start gap-2.5 rounded-xl p-4 text-sm ${
            feedback.success
              ? 'bg-emerald-50 text-emerald-800'
              : 'bg-red-50 text-red-800'
          }`}
        >
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <span>{feedback.text}</span>
        </div>
      )}

      {tab === 'products' && (
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.3fr]">
          <form
            className="grid gap-4 rounded-2xl border border-border-subtle bg-white p-7 shadow-sm"
            onSubmit={handleProductSubmit}
          >
            <h3 className="font-display text-2xl font-bold text-navy-900">
              {editingId ? 'Modify Product' : 'Add New Product'}
            </h3>

            <label className="grid gap-1 text-sm font-semibold">
              Product Name *
              <input
                required
                type="text"
                placeholder="Worshipful Master Apron"
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1 text-sm font-semibold">
                Category
                <select
                  className={inputClass}
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-1 text-sm font-semibold">
                Degree
                <select
                  className={inputClass}
                  value={form.degree}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                >
                  {DEGREES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1 text-sm font-semibold">
                Price (USD) *
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="145.00"
                  className={inputClass}
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </label>

              <label className="grid gap-1 text-sm font-semibold">
                Stock Quantity
                <input
                  type="number"
                  min="0"
                  className={inputClass}
                  value={form.stock_qty}
                  onChange={(e) =>
                    setForm({ ...form, stock_qty: e.target.value })
                  }
                />
              </label>
            </div>

            <label className="grid gap-1 text-sm font-semibold">
              Image URL
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                className={inputClass}
                value={form.image_url}
                onChange={(e) =>
                  setForm({ ...form, image_url: e.target.value })
                }
              />
            </label>

            <label className="grid gap-1 text-sm font-semibold">
              Description *
              <textarea
                required
                rows={3}
                placeholder="Craftsmanship details, materials, dimensions..."
                className={inputClass}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </label>

            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.in_stock}
                  onChange={(e) =>
                    setForm({ ...form, in_stock: e.target.checked })
                  }
                />
                In Stock
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                Featured on Home
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-6 py-2.5 font-bold text-navy-950 shadow-md disabled:opacity-60"
                disabled={saving}
              >
                <Plus size={16} />
                {saving
                  ? 'Saving...'
                  : editingId
                  ? 'Save Changes'
                  : 'Add Product'}
              </button>
              {editingId && (
                <button
                  type="button"
                  className="rounded-full border border-border-subtle bg-ivory-50 px-4 py-2 text-sm font-semibold text-slate-600"
                  onClick={() => {
                    setEditingId(null);
                    setForm(EMPTY_PRODUCT);
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
            <h3 className="mb-4 font-display text-2xl font-bold text-navy-900">
              Catalog Inventory
            </h3>
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ivory-100 font-crest text-xs uppercase tracking-wider text-slate-600">
                  <th className="px-3 py-3">Product</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3">Price</th>
                  <th className="px-3 py-3">Stock</th>
                  <th className="px-3 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-ivory-100 align-top"
                  >
                    <td className="px-3 py-3.5">
                      <strong className="text-base text-navy-900">
                        {p.name}
                      </strong>
                      <div className="text-xs text-slate-600">{p.degree}</div>
                    </td>
                    <td className="px-3 py-3.5">{p.category}</td>
                    <td className="px-3 py-3.5 font-semibold">
                      ${Number(p.price).toFixed(2)}
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          p.in_stock
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {p.in_stock ? `${p.stock_qty ?? 'Yes'} in stock` : 'Out'}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex gap-2">
                        <button
                          className="rounded-lg border border-border-subtle p-1.5 text-navy-900 hover:border-gold-500"
                          title="Edit product"
                          onClick={() => startEdit(p)}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          className="rounded-lg border border-border-subtle p-1.5 text-navy-900 hover:border-red-500 hover:text-red-600"
                          title="Delete product"
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
          <h3 className="mb-4 font-display text-2xl font-bold text-navy-900">
            Customer &amp; Lodge Orders
          </h3>
          {dataLoading ? (
            <p className="text-slate-600">Loading orders...</p>
          ) : orders.length === 0 ? (
            <p className="text-slate-600">No orders placed yet.</p>
          ) : (
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ivory-100 font-crest text-xs uppercase tracking-wider text-slate-600">
                  <th className="px-3 py-3">Customer / Lodge</th>
                  <th className="px-3 py-3">Items</th>
                  <th className="px-3 py-3">Payment (Flutterwave)</th>
                  <th className="px-3 py-3">Total</th>
                  <th className="px-3 py-3">Fulfillment Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-ivory-100 align-top"
                  >
                    <td className="px-3 py-3.5">
                      <strong className="text-base text-navy-900">
                        {order.customer_name}
                      </strong>
                      <div className="text-xs text-slate-600">
                        {order.customer_email}
                      </div>
                      {order.lodge_name && (
                        <div className="text-xs text-slate-600">
                          {order.lodge_name}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3.5">
                      {order.order_items?.map((item) => (
                        <div key={item.id} className="text-xs text-slate-600">
                          {item.quantity}× {item.product_name}
                        </div>
                      ))}
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          order.payment_status === 'paid'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {order.payment_status}
                      </span>
                      <div className="mt-1 text-xs text-slate-600">
                        {order.payment_reference || 'N/A'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5 font-bold">
                      {order.currency || 'USD'}{' '}
                      {Number(order.total_amount).toFixed(2)}
                    </td>
                    <td className="px-3 py-3.5">
                      <select
                        className="rounded-lg border border-border-subtle bg-ivory-50 px-2.5 py-1.5 text-sm font-semibold"
                        value={order.status}
                        onChange={(e) =>
                          handleOrderStatusChange(order.id, e.target.value)
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'users' && (
        <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
          <h3 className="mb-4 font-display text-2xl font-bold text-navy-900">
            Registered Members &amp; Admins
          </h3>
          {dataLoading ? (
            <p className="text-slate-600">Loading users...</p>
          ) : usersList.length === 0 ? (
            <p className="text-slate-600">No registered users yet.</p>
          ) : (
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ivory-100 font-crest text-xs uppercase tracking-wider text-slate-600">
                  <th className="px-3 py-3">Name</th>
                  <th className="px-3 py-3">Email</th>
                  <th className="px-3 py-3">Lodge</th>
                  <th className="px-3 py-3">Role</th>
                  <th className="px-3 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map((u) => (
                  <tr
                    key={u.id}
                    className="border-b border-ivory-100 align-top"
                  >
                    <td className="px-3 py-3.5">
                      <strong className="text-base text-navy-900">
                        {u.full_name || 'Unnamed Member'}
                      </strong>
                    </td>
                    <td className="px-3 py-3.5">{u.email}</td>
                    <td className="px-3 py-3.5">{u.lodge_name || '—'}</td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          u.role === 'admin'
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      <button
                        className="rounded-full border border-border-subtle bg-ivory-50 px-3.5 py-1 text-xs font-semibold text-navy-900 transition hover:border-gold-500"
                        onClick={() => handleUserRoleToggle(u)}
                      >
                        Make {u.role === 'admin' ? 'Member' : 'Admin'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'messages' && (
        <div className="overflow-x-auto rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
          <h3 className="mb-4 font-display text-2xl font-bold text-navy-900">
            Contact Form Inquiries
          </h3>
          {messages.length === 0 ? (
            <p className="text-slate-600">No contact messages yet.</p>
          ) : (
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ivory-100 font-crest text-xs uppercase tracking-wider text-slate-600">
                  <th className="px-3 py-3">Sender</th>
                  <th className="px-3 py-3">Subject</th>
                  <th className="px-3 py-3">Message</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr
                    key={m.id}
                    className="border-b border-ivory-100 align-top"
                  >
                    <td className="px-3 py-3.5">
                      <strong className="text-base text-navy-900">
                        {m.name}
                      </strong>
                      <div className="text-xs text-slate-600">{m.email}</div>
                      {m.lodge_name && (
                        <div className="text-xs text-slate-600">
                          {m.lodge_name}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-3.5 font-semibold">{m.subject}</td>
                    <td className="px-3 py-3.5 text-slate-600">{m.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </main>
  );
}
