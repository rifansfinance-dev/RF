
export type RequestStatus = 'pending' | 'processing' | 'contacted' | 'completed' | 'rejected';

export interface CustomerRequest {
  id: string;
  userId: string;
  userName: string;
  type: string;
  subType: string;
  date: string;
  status: RequestStatus;
  description: string;
  // Added amount property to support financial data in requests used in api.ts
  amount?: string;
}

export interface UserProfile {
  fullName: string;
  nationalId: string;
  mobile: string;
  fileNumber?: string;
  joinDate: string;
}

// Added ServiceItem interface to fix errors in Services.tsx
export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  tags: string;
  link: string;
}

// Added PerformanceItem interface to fix errors in Performance.tsx
export interface PerformanceItem {
  label: string;
  value: number;
  displayValue: string;
}

// Added StatItem interface to fix errors in Performance.tsx
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

// Added FAQItem interface to fix errors in FAQ.tsx
export interface FAQItem {
  question: string;
  answer: string;
}

// Added ProductItem interface to fix errors in Products.tsx and CheckoutModal.tsx
export interface ProductItem {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  recommended?: boolean;
}

// Added UserProduct interface to fix errors in CustomerDashboard.tsx
export interface UserProduct {
  id: string;
  name: string;
  status: string;
}

// Added UserDocument interface to fix errors in CustomerDashboard.tsx
export interface UserDocument {
  id: string;
  name: string;
  type: string;
  url: string;
}
