export const flutterwavePublicKey = import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY;

export const isFlutterwaveConfigured = Boolean(
  flutterwavePublicKey && !flutterwavePublicKey.includes('xxxxxxxx')
);

let scriptPromise = null;

export function loadFlutterwaveScript() {
  if (typeof window !== 'undefined' && window.FlutterwaveCheckout) {
    return Promise.resolve(window.FlutterwaveCheckout);
  }
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.flutterwave.com/v3.js';
      script.async = true;
      script.onload = () => {
        if (window.FlutterwaveCheckout) {
          resolve(window.FlutterwaveCheckout);
        } else {
          reject(new Error('FlutterwaveCheckout did not initialize.'));
        }
      };
      script.onerror = () =>
        reject(new Error('Failed to load Flutterwave checkout script.'));
      document.body.appendChild(script);
    });
  }
  return scriptPromise;
}

export async function launchFlutterwavePayment({
  amount,
  currency = 'USD',
  email,
  name,
  phone = '',
  txRef,
  lodgeName = '',
  onSuccess,
  onClose,
}) {
  const FlutterwaveCheckout = await loadFlutterwaveScript();

  FlutterwaveCheckout({
    public_key: flutterwavePublicKey,
    tx_ref: txRef,
    amount: Number(amount.toFixed(2)),
    currency,
    payment_options: 'card, mobilemoney, ussd, banktransfer',
    customer: {
      email,
      phone_number: phone,
      name,
    },
    meta: {
      lodge_name: lodgeName || 'N/A',
    },
    customizations: {
      title: "Hiram's Craft",
      description: 'Masonic Regalia & Lodge Supplies',
    },
    callback: (response) => {
      if (onSuccess) onSuccess(response);
    },
    onclose: () => {
      if (onClose) onClose();
    },
  });
}
