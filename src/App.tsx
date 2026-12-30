import { useEffect, useState } from 'react';
import { CheckoutModal } from './components/CheckoutModal';
import { DashboardPage } from './components/DashboardPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { PortfolioBuilder } from './components/PortfolioBuilder';
import { PricingSection } from './components/PricingSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SupportPage } from './components/SupportPage';
import {
  INITIAL_ADMIN_STUDENTS,
  INITIAL_COMMUNITY_PROJECTS,
  INITIAL_PAYMENT_HISTORY,
  INITIAL_STUDENT_PROFILE,
  INITIAL_SUBSCRIPTION,
} from './data/sampleData';
import type {
  AdminStudentRecord,
  AppRoute,
  PaymentTransaction,
  StudentProfile,
  StudentProject,
  SubscriptionState,
} from './types';

const STORAGE_KEY = 'sph_state_v1';

interface PersistedState {
  profile: StudentProfile;
  communityProjects: StudentProject[];
  subscription: SubscriptionState;
  paymentHistory: PaymentTransaction[];
  adminStudents: AdminStudentRecord[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.profile && parsed.communityProjects && parsed.subscription) {
        return {
          profile: parsed.profile,
          communityProjects: parsed.communityProjects,
          subscription: parsed.subscription,
          paymentHistory: parsed.paymentHistory || INITIAL_PAYMENT_HISTORY,
          adminStudents: parsed.adminStudents || INITIAL_ADMIN_STUDENTS,
        };
      }
    }
  } catch {
    // Ignore storage read errors and fall back to seed data
  }

  return {
    profile: INITIAL_STUDENT_PROFILE,
    communityProjects: INITIAL_COMMUNITY_PROJECTS,
    subscription: INITIAL_SUBSCRIPTION,
    paymentHistory: INITIAL_PAYMENT_HISTORY,
    adminStudents: INITIAL_ADMIN_STUDENTS,
  };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [dashboardMode, setDashboardMode] = useState<'student' | 'admin'>('student');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);

  const [state, setState] = useState<PersistedState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors caused by very large local image uploads
    }
  }, [state]);

  const isPremium = state.subscription.status === 'Active';

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    if (nextRoute === 'dashboard') {
      setDashboardMode('student');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAdminDashboard = () => {
    setDashboardMode('admin');
    setRoute('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProfile = (nextProfile: StudentProfile) => {
    setState((prev) => ({
      ...prev,
      profile: nextProfile,
      adminStudents: prev.adminStudents.map((stu) =>
        stu.id === nextProfile.id
          ? {
              ...stu,
              fullName: nextProfile.fullName,
              college: nextProfile.collegeName,
              course: nextProfile.course,
              year: nextProfile.academicYear,
              portfolioSlug: nextProfile.slug,
              projectCount: nextProfile.projects.length,
            }
          : stu,
      ),
    }));
  };

  const handleAddCommunityProject = (project: StudentProject) => {
    setState((prev) => ({
      ...prev,
      communityProjects: [project, ...prev.communityProjects],
    }));
  };

  const handleVerifiedPayment = (tx: PaymentTransaction, autoRenew: boolean) => {
    setState((prev) => ({
      ...prev,
      subscription: {
        status: 'Active',
        planName: tx.planName,
        priceInr: tx.amountInr,
        startDate: tx.startDate,
        expiryDate: tx.expiryDate,
        autoRenew,
        lastTransactionId: tx.transactionId,
        gatewayMode: tx.mode,
      },
      paymentHistory: [tx, ...prev.paymentHistory],
      adminStudents: prev.adminStudents.map((stu) =>
        stu.id === prev.profile.id
          ? {
              ...stu,
              membership: 'Premium',
              expiryDate: tx.expiryDate,
            }
          : stu,
      ),
    }));
  };

  const handleCancelAutoRenew = async () => {
    try {
      await fetch('/api/subscriptions/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactionId: state.subscription.lastTransactionId }),
      });
    } catch {
      // Proceed with local flag update
    }
    setState((prev) => ({
      ...prev,
      subscription: { ...prev.subscription, autoRenew: false },
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B172A]">
      <Navbar activeRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            featuredProjects={state.communityProjects}
            onNavigate={navigate}
            onStartCheckout={() => setCheckoutOpen(true)}
            onSelectProject={(project) => {
              setSelectedProject(project);
              setRoute('projects');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route === 'projects' && (
          <ProjectShowcase
            projects={state.communityProjects}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
            onOpenBuilder={() => navigate('builder')}
          />
        )}

        {route === 'builder' && (
          <PortfolioBuilder
            profile={state.profile}
            isPremium={isPremium}
            onUpdateProfile={handleUpdateProfile}
            onAddCommunityProject={handleAddCommunityProject}
            onUpgradeClick={() => setCheckoutOpen(true)}
          />
        )}

        {route === 'pricing' && (
          <PricingSection
            subscription={state.subscription}
            onSubscribe={() => setCheckoutOpen(true)}
            onManageSubscription={() => navigate('dashboard')}
          />
        )}

        {route === 'dashboard' && (
          <DashboardPage
            mode={dashboardMode}
            onModeChange={setDashboardMode}
            profile={state.profile}
            communityProjects={state.communityProjects}
            subscription={state.subscription}
            paymentHistory={state.paymentHistory}
            adminStudents={state.adminStudents}
            onEditPortfolio={() => navigate('builder')}
            onStartCheckout={() => setCheckoutOpen(true)}
            onCancelAutoRenew={handleCancelAutoRenew}
          />
        )}

        {route === 'support' && <SupportPage />}
      </main>

      <Footer onNavigate={navigate} onOpenAdmin={openAdminDashboard} />

      <CheckoutModal
        open={checkoutOpen}
        profile={state.profile}
        onClose={() => {
          setCheckoutOpen(false);
          if (state.subscription.status === 'Active' && route === 'pricing') {
            navigate('dashboard');
          }
        }}
        onVerified={handleVerifiedPayment}
      />
    </div>
  );
}
