export type Page = 'home' | 'products' | 'apply' | 'resources';

export interface LoanParams {
  amount: number;
  term: number;
  type?: 'personal' | 'home' | 'business';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatar: string;
  imageAlt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'application' | 'repayment' | 'eligibility';
}

export interface ContactMessage {
  fullName: string;
  email: string;
  topic: string;
  message: string;
}

export interface ApplicationData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  requestedAmount: number;
  employmentStatus: string;
  annualIncome: number;
  documentsUploaded: {
    govId: boolean;
    incomeProof: boolean;
    addressProof: boolean;
  };
}
