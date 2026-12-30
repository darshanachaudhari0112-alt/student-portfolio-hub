import type { AppRoute } from '../types';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenAdmin: () => void;
}

export function Footer({ onNavigate, onOpenAdmin }: FooterProps) {
  const go = (route: AppRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-lg font-bold text-white tracking-tight">
              Students Portfolio Hub
            </p>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Show Your Skills. Share Your Work. Build Your Future. A dedicated portfolio
              platform built for BSc CS, BCA, MSc CS, MCA, and Engineering students.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button type="button" onClick={() => go('home')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('projects')} className="hover:text-white transition-colors">
                  Explore Projects
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('builder')} className="hover:text-white transition-colors">
                  Portfolio Builder
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('pricing')} className="hover:text-white transition-colors">
                  Premium Plan
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Workspace</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button type="button" onClick={() => go('dashboard')} className="hover:text-white transition-colors">
                  Student Dashboard
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenAdmin} className="hover:text-white transition-colors">
                  Admin Dashboard
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('support')} className="hover:text-white transition-colors">
                  Help &amp; FAQ
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Student Support</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="mailto:support@studentsportfoliohub.in" className="hover:text-white transition-colors">
                  support@studentsportfoliohub.in
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919800000000"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: +91 98000 00000
                </a>
              </li>
              <li className="text-xs text-slate-500 pt-1">
                Mon–Sat · 10:00 AM – 6:30 PM IST
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Students Portfolio Hub. All rights reserved.</p>
          <p>Demo metrics and sample records are shown for platform preview.</p>
        </div>
      </div>
    </footer>
  );
}
