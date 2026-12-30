import { useMemo, useState } from 'react';
import { Award, CheckCircle2, FileText, Pencil, Search } from 'lucide-react';
import { MONTHLY_REVENUE_DEMO } from '../data/sampleData';
import type {
  AdminStudentRecord,
  PaymentTransaction,
  StudentProfile,
  StudentProject,
  SubscriptionState,
} from '../types';
import { formatDisplayDate, formatInr } from '../utils/safeUrl';
import { PortfolioPreview } from './PortfolioPreview';

interface DashboardPageProps {
  mode: 'student' | 'admin';
  onModeChange: (mode: 'student' | 'admin') => void;
  profile: StudentProfile;
  communityProjects: StudentProject[];
  subscription: SubscriptionState;
  paymentHistory: PaymentTransaction[];
  adminStudents: AdminStudentRecord[];
  onEditPortfolio: () => void;
  onStartCheckout: () => void;
  onCancelAutoRenew: () => void;
}

export function DashboardPage({
  mode,
  onModeChange,
  profile,
  communityProjects,
  subscription,
  paymentHistory,
  adminStudents,
  onEditPortfolio,
  onStartCheckout,
  onCancelAutoRenew,
}: DashboardPageProps) {
  const [studentView, setStudentView] = useState<'overview' | 'preview' | 'billing'>('overview');
  const [adminSearch, setAdminSearch] = useState('');
  const [adminFilter, setAdminFilter] = useState<'All' | 'Premium' | 'Free' | 'Expired'>('All');
  const [statusNotice, setStatusNotice] = useState('');

  const isActive = subscription.status === 'Active';

  const myTransactions = useMemo(
    () =>
      paymentHistory.filter(
        (tx) =>
          tx.studentEmail.toLowerCase() === profile.email.toLowerCase() ||
          tx.studentName.toLowerCase() === profile.fullName.toLowerCase(),
      ),
    [paymentHistory, profile.email, profile.fullName],
  );

  const filteredStudents = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    return adminStudents.filter((s) => {
      if (adminFilter !== 'All' && s.membership !== adminFilter) return false;
      if (!q) return true;
      return (
        s.fullName.toLowerCase().includes(q) ||
        s.college.toLowerCase().includes(q) ||
        s.course.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
      );
    });
  }, [adminStudents, adminSearch, adminFilter]);

  const adminMetrics = useMemo(() => {
    const premiumCount = adminStudents.filter((s) => s.membership === 'Premium').length;
    const totalPayments = paymentHistory.reduce(
      (sum, tx) => sum + (tx.status === 'Success' ? tx.amountInr : 0),
      0,
    );
    const decemberBase = MONTHLY_REVENUE_DEMO[MONTHLY_REVENUE_DEMO.length - 1].amount;
    return {
      registeredStudents: adminStudents.length,
      portfoliosCount: adminStudents.length,
      uploadedProjects: communityProjects.length,
      premiumMembers: premiumCount,
      monthlyRevenue: decemberBase + (isActive ? 99 : 0),
      verifiedTransactions: totalPayments,
    };
  }, [adminStudents, communityProjects.length, paymentHistory, isActive]);

  const maxRevenue = Math.max(...MONTHLY_REVENUE_DEMO.map((m) => m.amount), adminMetrics.monthlyRevenue);

  const handleCancelClick = () => {
    onCancelAutoRenew();
    setStatusNotice('Recurring renewal cancelled. Access remains valid until expiry date.');
    window.setTimeout(() => setStatusNotice(''), 3500);
  };

  return (
    <div className="bg-[#F8FAFC] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-12">
        {/* Header + Role Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B172A]">
              {mode === 'student' ? 'Student Dashboard' : 'Admin Dashboard'}
            </h1>
            <p className="text-sm text-slate-600">
              {mode === 'student'
                ? 'Manage your portfolio, projects, certificates, resume, and subscription.'
                : 'Overview of registered students, portfolios, memberships, and revenue (demo records).'}
            </p>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-200/80 rounded-lg self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onModeChange('student')}
              className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'student'
                  ? 'bg-white text-[#0B172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B172A]'
              }`}
            >
              Student View
            </button>
            <button
              type="button"
              onClick={() => onModeChange('admin')}
              className={`px-4 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'admin'
                  ? 'bg-white text-[#0B172A] shadow-sm'
                  : 'text-slate-600 hover:text-[#0B172A]'
              }`}
            >
              Admin Console
            </button>
          </div>
        </div>

        {mode === 'student' ? (
          <div className="mt-8 space-y-8">
            {/* Sub-navigation tabs */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5" role="tablist">
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'preview', label: 'Portfolio Preview' },
                    { id: 'billing', label: 'Membership & Payments' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={studentView === tab.id}
                    onClick={() => setStudentView(tab.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                      studentView === tab.id
                        ? 'bg-[#0B172A] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onEditPortfolio}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit Portfolio
              </button>
            </div>

            {studentView === 'overview' && (
              <>
                {/* Key Stats Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">My Projects</p>
                    <p className="font-display text-2xl font-bold text-[#0B172A] mt-1 tabular-nums">
                      {profile.projects.length}
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">My Certificates</p>
                    <p className="font-display text-2xl font-bold text-[#0B172A] mt-1 tabular-nums">
                      {profile.certificates.length}
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">Technical Skills</p>
                    <p className="font-display text-2xl font-bold text-[#0B172A] mt-1 tabular-nums">
                      {profile.skills.length}
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-5">
                    <p className="text-xs text-slate-500">Membership Status</p>
                    <p
                      className={`font-display text-2xl font-bold mt-1 ${
                        isActive ? 'text-emerald-700' : 'text-[#0B172A]'
                      }`}
                    >
                      {subscription.status}
                    </p>
                  </div>
                </div>

                {/* Profile, Projects, Credentials, Resume */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                        {profile.photoUrl && (
                          <img
                            src={profile.photoUrl}
                            alt={profile.fullName}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-display text-lg font-bold text-[#0B172A] truncate">
                          {profile.fullName}
                        </h2>
                        <p className="text-sm text-slate-600">{profile.course}</p>
                        <p className="text-xs text-slate-500 truncate">{profile.collegeName}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-2 text-sm">
                      <h3 className="text-xs font-semibold text-slate-500">My Resume</h3>
                      <div className="flex items-center justify-between gap-3 py-2.5 px-3.5 bg-[#F8FAFC] border border-slate-200 rounded-lg">
                        <span className="inline-flex items-center gap-2 text-xs text-[#0B172A] truncate">
                          <FileText className="w-4 h-4 text-[#2563EB] shrink-0" />
                          <span className="truncate">{profile.resumeFileName || 'No resume uploaded'}</span>
                        </span>
                        <button
                          type="button"
                          onClick={onEditPortfolio}
                          className="text-xs font-semibold text-[#2563EB] hover:underline shrink-0"
                        >
                          Update
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-2">
                      <h3 className="text-xs font-semibold text-slate-500">Membership Plan</h3>
                      <p className="text-sm font-semibold text-[#0B172A]">
                        {subscription.planName}
                        {isActive ? ' · ₹99/month' : ' · ₹0'}
                      </p>
                      {subscription.expiryDate && (
                        <p className="text-xs text-slate-500 tabular-nums">
                          Valid through {formatDisplayDate(subscription.expiryDate)}
                        </p>
                      )}
                      {!isActive && (
                        <button
                          type="button"
                          onClick={onStartCheckout}
                          className="mt-2 w-full py-2.5 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors"
                        >
                          Upgrade to Premium — ₹99/month
                        </button>
                      )}
                    </div>
                  </section>

                  <section className="lg:col-span-7 space-y-6">
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-base font-bold text-[#0B172A]">
                          My Projects
                        </h2>
                        <button
                          type="button"
                          onClick={onEditPortfolio}
                          className="text-xs font-semibold text-[#2563EB] hover:underline"
                        >
                          Manage projects
                        </button>
                      </div>
                      <ul className="divide-y divide-slate-100">
                        {profile.projects.map((proj) => (
                          <li key={proj.id} className="py-3 flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm font-semibold text-[#0B172A]">{proj.title}</p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {proj.category} · {proj.technologies.join(', ')}
                              </p>
                            </div>
                            <span className="text-xs font-mono text-slate-500 shrink-0 tabular-nums">
                              {proj.createdAt}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                      <h2 className="font-display text-base font-bold text-[#0B172A]">
                        My Certificates
                      </h2>
                      <ul className="divide-y divide-slate-100">
                        {profile.certificates.map((cert) => (
                          <li key={cert.id} className="py-3 flex items-start justify-between gap-4">
                            <div className="flex items-start gap-2.5">
                              <Award className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                              <div>
                                <p className="text-sm font-semibold text-[#0B172A]">{cert.title}</p>
                                <p className="text-xs text-slate-500">
                                  {cert.issuer} · ID {cert.credentialId}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs text-slate-500 tabular-nums shrink-0">
                              {cert.date}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </div>
              </>
            )}

            {studentView === 'preview' && (
              <PortfolioPreview profile={profile} isPremium={isActive} />
            )}

            {studentView === 'billing' && (
              <div className="space-y-6">
                <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-slate-500">Current Membership</p>
                    <h2 className="font-display text-2xl font-bold text-[#0B172A]">
                      {subscription.planName}
                    </h2>
                    <p className="text-sm text-slate-600 tabular-nums">
                      Status:{' '}
                      <strong className={isActive ? 'text-emerald-700' : 'text-[#0B172A]'}>
                        {subscription.status}
                      </strong>
                      {subscription.expiryDate
                        ? ` · Expiry: ${formatDisplayDate(subscription.expiryDate)}`
                        : ' · No active renewal'}
                    </p>
                    <p className="text-xs text-slate-500">
                      Auto-renewal: {subscription.autoRenew ? 'Enabled (opt-in)' : 'Disabled — manual renewal only'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {!isActive ? (
                      <button
                        type="button"
                        onClick={onStartCheckout}
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors"
                      >
                        {subscription.status === 'Expired' ? 'Renew Membership (₹99)' : 'Subscribe Now (₹99/mo)'}
                      </button>
                    ) : (
                      <>
                        {subscription.autoRenew && (
                          <button
                            type="button"
                            onClick={handleCancelClick}
                            className="px-4 py-2.5 text-sm font-medium text-red-700 bg-white border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                          >
                            Cancel Recurring
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={onStartCheckout}
                          className="px-4 py-2.5 text-sm font-semibold text-[#0B172A] bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                          Extend 30 Days (₹99)
                        </button>
                      </>
                    )}
                  </div>
                </section>

                {statusNotice && (
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    {statusNotice}
                  </p>
                )}

                <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200">
                    <h3 className="font-display text-base font-bold text-[#0B172A]">
                      Payment History
                    </h3>
                  </div>
                  {myTransactions.length === 0 ? (
                    <div className="p-8 text-center space-y-2">
                      <p className="text-sm text-slate-600">No payments recorded for your account yet.</p>
                      <button
                        type="button"
                        onClick={onStartCheckout}
                        className="text-xs font-semibold text-[#2563EB] hover:underline"
                      >
                        Upgrade to Student Portfolio Premium — ₹99/month
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                            <th className="py-3 px-5">Transaction ID</th>
                            <th className="py-3 px-5">Method</th>
                            <th className="py-3 px-5">Start Date</th>
                            <th className="py-3 px-5">Expiry Date</th>
                            <th className="py-3 px-5 text-right">Amount</th>
                            <th className="py-3 px-5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {myTransactions.map((tx) => (
                            <tr key={tx.transactionId}>
                              <td className="py-3 px-5 font-mono text-xs text-[#0B172A]">
                                {tx.transactionId}
                              </td>
                              <td className="py-3 px-5 text-slate-700">{tx.method}</td>
                              <td className="py-3 px-5 text-slate-600 tabular-nums">
                                {formatDisplayDate(tx.startDate)}
                              </td>
                              <td className="py-3 px-5 text-slate-600 tabular-nums">
                                {formatDisplayDate(tx.expiryDate)}
                              </td>
                              <td className="py-3 px-5 text-right font-semibold text-[#0B172A] tabular-nums">
                                {formatInr(tx.amountInr)}
                              </td>
                              <td className="py-3 px-5 text-xs font-semibold text-emerald-700">
                                {tx.status}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </div>
            )}
          </div>
        ) : (
          /* Admin Dashboard */
          <div className="mt-8 space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: 'Registered Students', value: String(adminMetrics.registeredStudents) },
                { label: 'Student Portfolios', value: String(adminMetrics.portfoliosCount) },
                { label: 'Uploaded Projects', value: String(adminMetrics.uploadedProjects) },
                { label: 'Premium Members', value: String(adminMetrics.premiumMembers) },
                { label: 'Monthly Revenue', value: formatInr(adminMetrics.monthlyRevenue) },
                { label: 'Ledger Payments', value: formatInr(adminMetrics.verifiedTransactions) },
              ].map((stat) => (
                <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500">{stat.label}</p>
                  <p className="font-display text-2xl font-bold text-[#0B172A] mt-1 tabular-nums">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Monthly Revenue Bar Chart */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
                <div>
                  <h2 className="font-display text-base font-bold text-[#0B172A]">
                    Monthly Revenue Trend (Demo Data)
                  </h2>
                  <p className="text-xs text-slate-500">Subscription revenue in INR across the last 6 months</p>
                </div>
                <p className="font-mono text-sm font-semibold text-[#0B172A] tabular-nums">
                  Dec: {formatInr(adminMetrics.monthlyRevenue)}
                </p>
              </div>
              <div className="h-44 flex items-end gap-4 sm:gap-8 px-2 border-b border-slate-200">
                {MONTHLY_REVENUE_DEMO.map((entry, idx) => {
                  const val =
                    idx === MONTHLY_REVENUE_DEMO.length - 1
                      ? adminMetrics.monthlyRevenue
                      : entry.amount;
                  const pct = Math.max(12, Math.round((val / maxRevenue) * 100));
                  return (
                    <div key={entry.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[11px] font-mono text-slate-600 tabular-nums hidden sm:block">
                        {formatInr(val)}
                      </span>
                      <div
                        className={`w-full max-w-[56px] rounded-t-md transition-all ${
                          idx === MONTHLY_REVENUE_DEMO.length - 1
                            ? 'bg-[#2563EB]'
                            : 'bg-[#0B172A]'
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-4 sm:gap-8 px-2 pt-2.5 text-xs font-medium text-slate-500">
                {MONTHLY_REVENUE_DEMO.map((entry) => (
                  <div key={entry.month} className="flex-1 text-center">
                    {entry.month}
                  </div>
                ))}
              </div>
            </section>

            {/* Student Directory & Subscription Expiry */}
            <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h2 className="font-display text-base font-bold text-[#0B172A]">
                  Registered Students &amp; Subscription Expiry
                </h2>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={adminSearch}
                      onChange={(e) => setAdminSearch(e.target.value)}
                      placeholder="Search students..."
                      className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    {(['All', 'Premium', 'Free', 'Expired'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setAdminFilter(status)}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                          adminFilter === status
                            ? 'bg-[#0B172A] text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-5">Student</th>
                      <th className="py-3 px-5">College &amp; Course</th>
                      <th className="py-3 px-5 text-right">Projects</th>
                      <th className="py-3 px-5">Membership</th>
                      <th className="py-3 px-5">Expiry Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((stu) => (
                      <tr key={stu.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-5">
                          <p className="font-semibold text-[#0B172A]">{stu.fullName}</p>
                          <p className="text-xs text-slate-500">{stu.email}</p>
                        </td>
                        <td className="py-3 px-5">
                          <p className="text-slate-700">{stu.college}</p>
                          <p className="text-xs text-slate-500">
                            {stu.course} · {stu.year}
                          </p>
                        </td>
                        <td className="py-3 px-5 text-right font-mono tabular-nums text-slate-700">
                          {stu.projectCount}
                        </td>
                        <td className="py-3 px-5 text-xs font-semibold">
                          <span
                            className={
                              stu.membership === 'Premium'
                                ? 'text-emerald-700'
                                : stu.membership === 'Expired'
                                  ? 'text-red-700'
                                  : 'text-slate-600'
                            }
                          >
                            {stu.membership}
                          </span>
                        </td>
                        <td className="py-3 px-5 text-xs text-slate-600 tabular-nums">
                          {stu.expiryDate === '—' ? '—' : formatDisplayDate(stu.expiryDate)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Payment Transactions Table */}
            <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="font-display text-base font-bold text-[#0B172A]">
                  Recent Payment Transactions
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-5">Transaction ID</th>
                      <th className="py-3 px-5">Student</th>
                      <th className="py-3 px-5">Method</th>
                      <th className="py-3 px-5">Period</th>
                      <th className="py-3 px-5 text-right">Amount</th>
                      <th className="py-3 px-5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {paymentHistory.map((tx) => (
                      <tr key={tx.transactionId} className="hover:bg-slate-50/70">
                        <td className="py-3 px-5 font-mono text-xs text-[#0B172A]">
                          {tx.transactionId}
                        </td>
                        <td className="py-3 px-5">
                          <p className="font-medium text-[#0B172A]">{tx.studentName}</p>
                          <p className="text-xs text-slate-500">{tx.studentEmail}</p>
                        </td>
                        <td className="py-3 px-5 text-slate-700">{tx.method}</td>
                        <td className="py-3 px-5 text-xs text-slate-600 tabular-nums">
                          {formatDisplayDate(tx.startDate)} – {formatDisplayDate(tx.expiryDate)}
                        </td>
                        <td className="py-3 px-5 text-right font-semibold text-[#0B172A] tabular-nums">
                          {formatInr(tx.amountInr)}
                        </td>
                        <td className="py-3 px-5 text-xs font-semibold text-emerald-700">
                          {tx.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
