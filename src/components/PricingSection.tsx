import { Check, Minus, ShieldCheck } from 'lucide-react';
import { PREMIUM_BENEFITS } from '../data/sampleData';
import type { SubscriptionState } from '../types';

interface PricingSectionProps {
  subscription: SubscriptionState;
  onSubscribe: () => void;
  onManageSubscription: () => void;
}

const COMPARISON_ROWS = [
  { feature: 'Basic Student Portfolio Page', free: 'Included', premium: 'Included' },
  { feature: 'Number of Uploaded Projects', free: 'Up to 3 projects', premium: 'Unlimited projects' },
  { feature: 'Certificates & Achievements', free: 'Up to 2 entries', premium: 'Unlimited uploads' },
  { feature: 'Personalized Portfolio URL', free: 'Standard ID link', premium: 'Custom name URL' },
  { feature: 'Portfolio Templates', free: 'Executive only', premium: 'All 3 premium templates' },
  { feature: 'Directory & Recruiter Visibility', free: 'Standard listing', premium: 'Priority placement' },
  { feature: 'Career & Interview Resources', free: 'Limited', premium: 'Full library access' },
  { feature: 'Exclusive Internship Resources', free: 'Not included', premium: 'Included' },
];

export function PricingSection({
  subscription,
  onSubscribe,
  onManageSubscription,
}: PricingSectionProps) {
  const isActive = subscription.status === 'Active';

  return (
    <div className="bg-white min-h-[75vh]">
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-sm font-medium text-[#2563EB]">Simple, transparent student pricing</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
            Choose the plan that fits your career stage
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Start free with a structured student profile, or upgrade to Student Portfolio
            Premium for ₹99/month. We never charge automatically without your consent.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Free Tier */}
          <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-8 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0B172A]">Free Starter</h2>
                <p className="text-sm text-slate-600 mt-1">
                  For students creating their very first online portfolio.
                </p>
              </div>
              <div className="flex items-baseline gap-1.5 pt-2">
                <span className="font-display text-4xl font-bold text-[#0B172A] tabular-nums">₹0</span>
                <span className="text-sm text-slate-500">/ forever</span>
              </div>
              <ul className="space-y-3 pt-4 border-t border-slate-200 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>Core student portfolio page with live preview</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>Upload up to 3 projects and 2 certificates</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span>Executive White &amp; Navy template</span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-400">
                  <Minus className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Custom portfolio URL &amp; internship resources</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onManageSubscription}
              className="w-full py-3 px-5 text-sm font-semibold text-[#0B172A] bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {isActive ? 'View Dashboard' : 'Current Free Plan'}
            </button>
          </div>

          {/* Highlighted Premium Tier */}
          <div className="lg:col-span-7 bg-[#0B172A] text-white border border-[#19325B] rounded-2xl p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-blue-300">Student Portfolio Premium</p>
                <span className="text-xs text-slate-300">Recommended for placement season</span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold text-white tabular-nums">₹99</span>
                <span className="text-base text-slate-300">/ Month</span>
              </div>

              <p className="text-sm text-slate-300 max-w-lg">
                Everything you need to build a credible digital identity and share your
                strongest engineering work with hiring teams.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-5 border-t border-slate-700/80 text-sm text-slate-100">
                {PREMIUM_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              {isActive ? (
                <button
                  type="button"
                  onClick={onManageSubscription}
                  className="w-full py-3.5 px-6 text-sm font-semibold text-[#0B172A] bg-white rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Membership Active — Manage Subscription
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onSubscribe}
                  className="w-full py-3.5 px-6 text-sm font-semibold text-[#0B172A] bg-white rounded-lg hover:bg-slate-100 transition-colors tracking-wide"
                >
                  SUBSCRIBE NOW
                </button>
              )}

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  Verified by Razorpay backend check
                </span>
                <span aria-hidden="true">·</span>
                <span>UPI · GPay · PhonePe · Cards · Net Banking</span>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-[#0B172A] mb-6">
            Free vs Premium comparison
          </h2>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">Feature</th>
                  <th className="py-3.5 px-5">Free Starter</th>
                  <th className="py-3.5 px-5 text-[#0B172A]">Premium (₹99/mo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-5 font-medium text-[#0B172A]">{row.feature}</td>
                    <td className="py-3.5 px-5 text-slate-600">{row.free}</td>
                    <td className="py-3.5 px-5 font-semibold text-[#2563EB]">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
