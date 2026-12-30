import { useEffect, useState } from 'react';
import { CheckCircle2, Lock, ShieldCheck, X } from 'lucide-react';
import type { PaymentMethod, PaymentTransaction, StudentProfile } from '../types';
import { formatDisplayDate } from '../utils/safeUrl';

interface CheckoutModalProps {
  open: boolean;
  profile: StudentProfile;
  onClose: () => void;
  onVerified: (tx: PaymentTransaction, autoRenew: boolean) => void;
}

const METHODS: PaymentMethod[] = [
  'UPI',
  'Google Pay',
  'PhonePe',
  'Debit Card',
  'Credit Card',
  'Net Banking',
];

interface RazorpaySuccessPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function CheckoutModal({ open, profile, onClose, onVerified }: CheckoutModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('UPI');
  const [autoRenewConsent, setAutoRenewConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [gatewayMode, setGatewayMode] = useState<'sandbox' | 'live'>('sandbox');
  const [receipt, setReceipt] = useState<PaymentTransaction | null>(null);

  useEffect(() => {
    if (!open) {
      setErrorMsg('');
      setReceipt(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    fetch('/api/payments/config')
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && data?.gatewayMode) {
          setGatewayMode(data.gatewayMode);
        }
      })
      .catch(() => {
        if (!cancelled) setGatewayMode('sandbox');
      });

    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open) return null;

  const verifyWithServer = async (payload: {
    orderId: string;
    paymentId?: string;
    signature: string;
    method: PaymentMethod;
  }) => {
    const verifyRes = await fetch('/api/payments/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await verifyRes.json();
    if (!verifyRes.ok || !data?.verified) {
      throw new Error(data?.error || 'Payment verification failed.');
    }

    const p = data.payment;
    const tx: PaymentTransaction = {
      transactionId: p.transactionId,
      orderId: p.orderId,
      studentName: profile.fullName || p.studentName,
      studentEmail: profile.email || p.studentEmail,
      planName: p.planName,
      amountInr: p.amountInr,
      method: selectedMethod,
      status: 'Success',
      startDate: p.startDate,
      expiryDate: p.expiryDate,
      mode: p.mode,
    };
    setReceipt(tx);
    onVerified(tx, Boolean(p.autoRenew));
  };

  const handlePay = async () => {
    setErrorMsg('');
    setLoading(true);

    try {
      const orderRes = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: 'student-portfolio-premium',
          studentName: profile.fullName,
          studentEmail: profile.email,
          autoRenewConsent,
        }),
      });
      const order = await orderRes.json();
      if (!orderRes.ok || !order?.orderId) {
        throw new Error(order?.error || 'Could not start payment checkout.');
      }

      if (order.mode === 'live' && order.keyId) {
        // Load official Razorpay checkout script dynamically
        await new Promise<void>((resolve, reject) => {
          if (window.Razorpay) {
            resolve();
            return;
          }
          const script = document.createElement('script');
          script.src = 'https://checkout.razorpay.com/v1/checkout.js';
          script.async = true;
          script.onload = () => resolve();
          script.onerror = () => reject(new Error('Failed to load Razorpay Checkout script.'));
          document.body.appendChild(script);
        });

        const rzp = new window.Razorpay!({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency,
          name: 'Students Portfolio Hub',
          description: 'Student Portfolio Premium — 1 Month',
          order_id: order.orderId,
          prefill: {
            name: profile.fullName,
            email: profile.email,
          },
          theme: { color: '#0B172A' },
          handler: async (resp: RazorpaySuccessPayload) => {
            try {
              await verifyWithServer({
                orderId: resp.razorpay_order_id,
                paymentId: resp.razorpay_payment_id,
                signature: resp.razorpay_signature,
                method: selectedMethod,
              });
            } catch (err) {
              setErrorMsg(err instanceof Error ? err.message : 'Verification failed.');
            } finally {
              setLoading(false);
            }
          },
          modal: {
            ondismiss: () => setLoading(false),
          },
        });
        rzp.open();
        return;
      }

      // Sandbox test verification flow (server-signed HMAC token)
      await verifyWithServer({
        orderId: order.orderId,
        signature: order.sandboxToken,
        method: selectedMethod,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Payment could not be completed.');
    } finally {
      if (gatewayMode !== 'live') setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B172A]/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0B172A] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 id="checkout-title" className="font-display text-lg font-bold">
              {receipt ? 'Payment Success' : 'Razorpay Secure Checkout'}
            </h2>
            <p className="text-xs text-slate-300">
              Student Portfolio Premium · ₹99 / month
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {receipt ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B172A]">
                    Premium Membership Activated
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Your payment has been verified securely by our backend server.
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-slate-200 border border-slate-200 rounded-xl text-sm">
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Transaction ID</dt>
                  <dd className="font-mono text-xs font-medium text-[#0B172A] break-all text-right">
                    {receipt.transactionId}
                  </dd>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Payment Method</dt>
                  <dd className="font-medium text-[#0B172A]">{receipt.method}</dd>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Subscription Start Date</dt>
                  <dd className="font-medium text-[#0B172A] tabular-nums">
                    {formatDisplayDate(receipt.startDate)}
                  </dd>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Expiry Date</dt>
                  <dd className="font-medium text-[#0B172A] tabular-nums">
                    {formatDisplayDate(receipt.expiryDate)}
                  </dd>
                </div>
                <div className="px-4 py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Membership Status</dt>
                  <dd className="font-semibold text-emerald-700">Active</dd>
                </div>
              </dl>

              {receipt.mode === 'sandbox' && (
                <p className="text-xs text-slate-500">
                  Sandbox test verification completed. No real money was charged. Add
                  Razorpay live or test keys on the server to process real transactions.
                </p>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors"
              >
                Continue to Student Dashboard
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between py-3 px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm">
                <div>
                  <p className="font-semibold text-[#0B172A]">Student Portfolio Premium</p>
                  <p className="text-xs text-slate-500">30-day access · {profile.email}</p>
                </div>
                <p className="font-display text-xl font-bold text-[#0B172A] tabular-nums">₹99</p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-700">Select Payment Method</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {METHODS.map((method) => {
                    const active = selectedMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setSelectedMethod(method)}
                        className={`px-3 py-2.5 text-xs font-medium rounded-lg border transition-colors ${
                          active
                            ? 'bg-[#0B172A] text-white border-[#0B172A]'
                            : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRenewConsent}
                  onChange={(e) => setAutoRenewConsent(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <span>
                  Optional: Enable monthly recurring reminders. We will never charge your
                  account automatically without your explicit confirmation.
                </span>
              </label>

              {errorMsg && (
                <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                  {errorMsg}
                </p>
              )}

              <button
                type="button"
                disabled={loading}
                onClick={handlePay}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                {loading
                  ? 'Verifying Payment...'
                  : gatewayMode === 'live'
                    ? 'Pay ₹99 via Razorpay'
                    : 'Complete Verified Test Payment (₹99)'}
              </button>

              <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {gatewayMode === 'live'
                  ? 'Payments verified server-side using HMAC-SHA256 signature validation.'
                  : 'Server sandbox mode active (no card charged). Configure server keys for live Razorpay.'}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
