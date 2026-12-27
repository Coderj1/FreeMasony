import { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  CreditCard,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  isFlutterwaveConfigured,
  launchFlutterwavePayment,
} from '../lib/flutterwave';

export default function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const { user, profile } = useAuth();

  const [checkoutMode, setCheckoutMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderStatus, setOrderStatus] = useState(null);
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    lodgeName: '',
    shippingAddress: '',
    currency: 'USD',
  });

  useEffect(() => {
    if (user || profile) {
      setForm((prev) => ({
        ...prev,
        customerName: prev.customerName || profile?.full_name || '',
        customerEmail: prev.customerEmail || user?.email || profile?.email || '',
        lodgeName: prev.lodgeName || profile?.lodge_name || '',
      }));
    }
  }, [user, profile]);

  if (!isCartOpen) return null;

  async function saveOrderToSupabase({
    paymentReference,
    transactionId,
    paymentStatus,
  }) {
    if (!isSupabaseConfigured || !supabase) {
      return { id: `DEMO-${Date.now()}` };
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user?.id || null,
        customer_name: form.customerName,
        customer_email: form.customerEmail,
        customer_phone: form.customerPhone || null,
        lodge_name: form.lodgeName || null,
        shipping_address: form.shippingAddress,
        total_amount: cartSubtotal,
        currency: form.currency,
        payment_provider: 'flutterwave',
        payment_reference: paymentReference,
        transaction_id: transactionId ? String(transactionId) : null,
        payment_status: paymentStatus,
        status: paymentStatus === 'paid' ? 'processing' : 'pending',
      })
      .select()
      .single();

    if (orderError) throw orderError;

    const itemsPayload = cart.map((item) => ({
      order_id: order.id,
      product_id: String(item.id).startsWith('demo-') ? null : item.id,
      product_name: item.name,
      quantity: item.quantity,
      unit_price: Number(item.price),
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(itemsPayload);

    if (itemsError) throw itemsError;
    return order;
  }

  async function handleCheckoutSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    setSubmitting(true);
    setOrderStatus(null);
    const txRef = `HC-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    if (isFlutterwaveConfigured) {
      try {
        await launchFlutterwavePayment({
          amount: cartSubtotal,
          currency: form.currency,
          email: form.customerEmail,
          name: form.customerName,
          phone: form.customerPhone,
          lodgeName: form.lodgeName,
          txRef,
          onSuccess: async (flwResponse) => {
            try {
              const isPaid =
                flwResponse.status === 'successful' ||
                flwResponse.status === 'completed';
              await saveOrderToSupabase({
                paymentReference: flwResponse.tx_ref || txRef,
                transactionId: flwResponse.transaction_id,
                paymentStatus: isPaid ? 'paid' : flwResponse.status || 'pending',
              });
              clearCart();
              setCheckoutMode(false);
              setOrderStatus({
                success: true,
                message: `Payment successful! Ref: ${
                  flwResponse.tx_ref || txRef
                }. Your order has been recorded.`,
              });
            } catch (err) {
              setOrderStatus({
                success: false,
                message: `Payment succeeded, but saving order failed: ${err.message}`,
              });
            } finally {
              setSubmitting(false);
            }
          },
          onClose: () => {
            setSubmitting(false);
          },
        });
      } catch (err) {
        setOrderStatus({
          success: false,
          message: err.message || 'Could not launch Flutterwave checkout.',
        });
        setSubmitting(false);
      }
    } else {
      try {
        await saveOrderToSupabase({
          paymentReference: txRef,
          transactionId: `TEST-${Date.now()}`,
          paymentStatus: 'paid',
        });
        clearCart();
        setCheckoutMode(false);
        setOrderStatus({
          success: true,
          message: isSupabaseConfigured
            ? `Order saved to Supabase (Simulated Flutterwave Ref: ${txRef}). Add VITE_FLUTTERWAVE_PUBLIC_KEY in .env for live Flutterwave modal.`
            : `Demo order placed (Ref: ${txRef}). Add Supabase & Flutterwave keys in .env for live checkout.`,
        });
      } catch (err) {
        setOrderStatus({
          success: false,
          message: err.message || 'Failed to place order.',
        });
      } finally {
        setSubmitting(false);
      }
    }
  }

  const inputClass =
    'w-full rounded-lg border border-border-subtle bg-ivory-50 px-3.5 py-2 text-base focus:border-gold-500 focus:bg-white focus:outline-none';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy-950/65 backdrop-blur-xs"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col gap-5 overflow-y-auto border-l-2 border-gold-500 bg-white p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <h3 className="font-display text-2xl font-bold text-navy-900">
            {checkoutMode ? 'Flutterwave Checkout' : 'Your Regalia Cart'}
          </h3>
          <button
            className="grid place-items-center rounded-lg border border-border-subtle p-1.5 text-navy-900 transition hover:bg-ivory-50"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        {orderStatus && (
          <div
            className={`flex items-start gap-2.5 rounded-xl p-3.5 text-sm ${
              orderStatus.success
                ? 'bg-emerald-50 text-emerald-800'
                : 'bg-red-50 text-red-800'
            }`}
          >
            {orderStatus.success ? (
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            ) : (
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
            )}
            <span>{orderStatus.message}</span>
          </div>
        )}

        {!checkoutMode ? (
          <>
            <div className="flex flex-1 flex-col gap-4">
              {cart.length === 0 ? (
                <p className="text-slate-600">Your cart is currently empty.</p>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.selectedOption || ''}-${idx}`}
                    className="flex gap-3.5 border-b border-ivory-100 pb-4"
                  >
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="h-18 w-18 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-display text-lg font-bold text-navy-900">
                        {item.name}
                      </h4>
                      {(item.selectedOption || item.customNote) && (
                        <div className="text-xs text-slate-600">
                          {item.selectedOption}
                          {item.selectedOption && item.customNote ? ' • ' : ''}
                          {item.customNote}
                        </div>
                      )}
                      <div className="text-sm font-bold text-gold-600">
                        ${(Number(item.price) * item.quantity).toFixed(2)}
                      </div>
                      <div className="mt-2 inline-flex items-center gap-2.5">
                        <button
                          className="grid h-6 w-6 place-items-center rounded border border-border-subtle bg-ivory-50"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              -1,
                              item.selectedOption || '',
                              item.customNote || ''
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          className="grid h-6 w-6 place-items-center rounded border border-border-subtle bg-ivory-50"
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              1,
                              item.selectedOption || '',
                              item.customNote || ''
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                    <button
                      className="self-start rounded-lg border border-border-subtle p-1.5 text-slate-600 hover:border-red-400 hover:text-red-600"
                      onClick={() =>
                        removeFromCart(
                          item.id,
                          item.selectedOption || '',
                          item.customNote || ''
                        )
                      }
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-border-subtle pt-4">
                <div className="mb-4 flex items-center justify-between text-lg font-bold text-navy-900">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                <button
                  className="w-full rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-5 py-3 font-bold text-navy-950 shadow-md transition hover:shadow-lg"
                  onClick={() => {
                    setOrderStatus(null);
                    setCheckoutMode(true);
                  }}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        ) : (
          <form className="grid gap-3.5" onSubmit={handleCheckoutSubmit}>
            <label className="grid gap-1 text-sm font-semibold">
              Full Name *
              <input
                required
                type="text"
                placeholder="Bro. John Smith"
                className={inputClass}
                value={form.customerName}
                onChange={(e) =>
                  setForm({ ...form, customerName: e.target.value })
                }
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Email Address *
              <input
                required
                type="email"
                placeholder="john@lodge.org"
                className={inputClass}
                value={form.customerEmail}
                onChange={(e) =>
                  setForm({ ...form, customerEmail: e.target.value })
                }
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Phone Number *
              <input
                required
                type="tel"
                placeholder="+1 555 234 5678"
                className={inputClass}
                value={form.customerPhone}
                onChange={(e) =>
                  setForm({ ...form, customerPhone: e.target.value })
                }
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Lodge Name &amp; Number (Optional)
              <input
                type="text"
                placeholder="St. John's Lodge No. 1"
                className={inputClass}
                value={form.lodgeName}
                onChange={(e) =>
                  setForm({ ...form, lodgeName: e.target.value })
                }
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Currency
              <select
                className={inputClass}
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
              >
                <option value="USD">USD ($)</option>
                <option value="NGN">NGN (₦)</option>
                <option value="GBP">GBP (£)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GHS">GHS (₵)</option>
                <option value="KES">KES (KSh)</option>
              </select>
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Shipping Address *
              <textarea
                required
                rows={3}
                placeholder="Street, City, State / Postal Code, Country"
                className={inputClass}
                value={form.shippingAddress}
                onChange={(e) =>
                  setForm({ ...form, shippingAddress: e.target.value })
                }
              />
            </label>

            <div className="my-1 flex items-center justify-between text-lg font-bold text-navy-900">
              <span>Order Total ({form.currency})</span>
              <span>{cartSubtotal.toFixed(2)}</span>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 px-5 py-3 font-bold text-navy-950 shadow-md transition hover:shadow-lg disabled:opacity-60"
              disabled={submitting}
            >
              <CreditCard size={18} />
              {submitting
                ? 'Processing...'
                : isFlutterwaveConfigured
                ? 'Pay with Flutterwave'
                : 'Complete Test Payment'}
            </button>
            <button
              type="button"
              className="rounded-full border border-border-subtle bg-ivory-50 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-gold-500"
              onClick={() => setCheckoutMode(false)}
            >
              Back to Cart
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
