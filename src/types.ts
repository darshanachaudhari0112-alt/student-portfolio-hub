export type AppRoute =
  | 'home'
  | 'projects'
  | 'builder'
  | 'pricing'
  | 'dashboard'
  | 'support';

export type ProjectCategory =
  | 'Web Development'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Cybersecurity'
  | 'Python'
  | 'Data Science'
  | 'Mobile Applications';

export type PortfolioTemplate = 'executive' | 'minimal' | 'midnight';

export type PaymentMethod =
  | 'UPI'
  | 'Google Pay'
  | 'PhonePe'
  | 'Debit Card'
  | 'Credit Card'
  | 'Net Banking';

export interface StudentProject {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: string[];
  studentName: string;
  studentCollege: string;
  studentCourse: string;
  imageUrl?: string;
  visualVariant?: 'ml' | 'python' | 'data' | 'web' | 'ai' | 'cyber' | 'mobile';
  githubUrl: string;
  liveDemoUrl: string;
  createdAt: string;
}

export interface StudentCertificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  fileName?: string;
}

export interface StudentAchievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  detail: string;
}

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  slug: string;
  photoUrl: string;
  collegeName: string;
  course: string;
  academicYear: string;
  location: string;
  about: string;
  skills: string[];
  githubUrl: string;
  linkedinUrl: string;
  resumeFileName: string;
  resumeDataUrl?: string;
  template: PortfolioTemplate;
  projects: StudentProject[];
  certificates: StudentCertificate[];
  achievements: StudentAchievement[];
}

export interface SubscriptionState {
  status: 'Free' | 'Active' | 'Expired';
  planName: string;
  priceInr: number;
  startDate: string | null;
  expiryDate: string | null;
  autoRenew: boolean;
  lastTransactionId: string | null;
  gatewayMode: 'sandbox' | 'live';
}

export interface PaymentTransaction {
  transactionId: string;
  orderId: string;
  studentName: string;
  studentEmail: string;
  planName: string;
  amountInr: number;
  method: PaymentMethod;
  status: 'Success' | 'Pending' | 'Failed';
  startDate: string;
  expiryDate: string;
  mode: 'sandbox' | 'live';
}

export interface AdminStudentRecord {
  id: string;
  fullName: string;
  email: string;
  college: string;
  course: string;
  year: string;
  portfolioSlug: string;
  projectCount: number;
  membership: 'Premium' | 'Free' | 'Expired';
  expiryDate: string;
  joinedDate: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}
