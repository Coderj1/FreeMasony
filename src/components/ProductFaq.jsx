import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Are your aprons and jewels compliant with Craft, York Rite, and Scottish Rite standards?',
    a: 'Yes. Every piece is proportioned to match traditional Craft, Royal Arch, and Scottish Rite specifications. You can also specify your Grand Lodge jurisdiction in the customization note.',
  },
  {
    q: 'Can I add my Lodge Name and Number to an order?',
    a: 'Yes—enter your Lodge Name & Number in the personalization box on this page or during checkout. Custom bullion embroidery or plaque engraving is available on most aprons, collars, and gavels.',
  },
  {
    q: 'How are payments processed?',
    a: 'Payments are securely processed through Flutterwave, supporting Visa/Mastercard, bank transfer, USSD, and mobile money across multiple currencies (USD, NGN, GBP, EUR, GHS, KES).',
  },
  {
    q: 'What if an item does not fit or needs exchange?',
    a: 'Unworn, non-customized regalia may be exchanged within 30 days of delivery. Contact our outfitter desk with your order reference for prompt assistance.',
  },
];

export default function ProductFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mt-12 rounded-3xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="mb-6">
        <span className="mb-1 inline-block font-crest text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          Buyer Questions
        </span>
        <h2 className="font-display text-3xl font-bold text-navy-900">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="divide-y divide-ivory-100">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="py-4">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 text-left font-display text-xl font-bold text-navy-900"
              >
                <span>{item.q}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-gold-600 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-600">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
