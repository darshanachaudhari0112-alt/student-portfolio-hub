import { useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, Mail, MessageCircle } from 'lucide-react';
import { SUPPORT_FAQS } from '../data/sampleData';

export function SupportPage() {
  const [openFaq, setOpenFaq] = useState<string>(SUPPORT_FAQS[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Portfolio Builder');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [ticketConfirmation, setTicketConfirmation] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setTicketConfirmation(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not send your message.');
      }
      setTicketConfirmation(`Ticket ${data.ticketId} received. ${data.message}`);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit form.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm text-[#0B172A] bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20';

  return (
    <div className="bg-white min-h-[75vh]">
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-2xl space-y-2 pb-10 border-b border-slate-200">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
            Contact &amp; Support
          </h1>
          <p className="text-base text-slate-600">
            Have a question about building your portfolio, uploading projects, or managing
            your ₹99 Premium subscription? Reach out anytime.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-xl font-bold text-[#0B172A]">
              Send us a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu.in"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={inputClass}
                >
                  <option>Portfolio Builder</option>
                  <option>Premium Membership (₹99/month)</option>
                  <option>Razorpay Payment Issue</option>
                  <option>College Partnership</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Message
                </label>
                <textarea
                  id="c-message"
                  required
                  minLength={10}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  className={inputClass}
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                  {errorMsg}
                </p>
              )}

              {ticketConfirmation && (
                <p className="text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-3 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                  <span>{ticketConfirmation}</span>
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] disabled:opacity-60 transition-colors"
              >
                {submitting ? 'Sending...' : 'Submit Message'}
              </button>
            </form>

            {/* Direct Email & WhatsApp channels */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="mailto:support@studentsportfoliohub.in"
                className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-[#F8FAFC] flex items-start gap-3 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#0B172A]">Email Support</p>
                  <p className="text-xs text-slate-600 mt-0.5">support@studentsportfoliohub.in</p>
                </div>
              </a>

              <a
                href="https://wa.me/919800000000?text=Hello%20Students%20Portfolio%20Hub%20Support"
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-[#F8FAFC] flex items-start gap-3 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#0B172A]">WhatsApp Support</p>
                  <p className="text-xs text-slate-600 mt-0.5">+91 98000 00000</p>
                </div>
              </a>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-xl font-bold text-[#0B172A]">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {SUPPORT_FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left font-medium text-sm sm:text-base text-[#0B172A] hover:text-[#2563EB] transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180 text-[#2563EB]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
