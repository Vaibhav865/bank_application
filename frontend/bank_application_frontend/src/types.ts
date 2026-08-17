export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatarUrl: string;
  memberSince: string;
  verified: boolean;
}

export interface BankAccount {
  id: string;
  name: string;
  number: string;
  balance: number;
}

export interface Transaction {
  id: string;
  date: string;
  time: string;
  description: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
  type: string;
  fromAccount: string;
  toAccount: string;
  toAvatarUrl?: string;
  isCredit: boolean;
}

export interface LoanApplication {
  id: string;
  customerName: string;
  type: 'Mortgage' | 'Personal' | 'Auto' | 'Business';
  amount: number;
  duration: number;
  purpose: string;
  monthlyIncome: number;
  employmentType: string;
  status: 'In Review' | 'Awaiting Docs' | 'Approved' | 'Rejected';
  date: string;
  avatarInitials: string;
}

export interface NotificationItem {
  id: string;
  type: 'info' | 'warning' | 'success';
  message: string;
  time: string;
}

export interface AppSettings {
  darkMode: boolean;
  emailNotifications: boolean;
  smsAlerts: boolean;
  language: string;
  privacy: string;
}

export type ScreenType =
  | 'login'
  | 'dashboard'
  | 'transfer'
  | 'apply-loan'
  | 'pending-loans'
  | 'transactions'
  | 'settings';
