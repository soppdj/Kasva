// TypeScript Definitions for Kasva

export type SubscriptionPlan = 'free' | 'pro' | 'lifetime';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  currency: string;
  plan: SubscriptionPlan;
  telegram_chat_id?: string;
  telegram_bot_token?: string;
  telegram_bot_username?: string;
  telegram_connected: boolean;
  reminder_enabled: boolean;
  reminder_frequency: '1x' | '2x' | '3x';
  reminder_times: string[]; // e.g. ["20:00"]
  created_at: string;
}

export interface Wallet {
  id: string;
  user_id: string;
  name: string;
  icon: string;
  color: string;
  balance: number;
  is_default: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  user_id?: string | null;
  name: string;
  emoji: string;
  color: string;
  type: 'income' | 'expense' | 'both';
  is_system: boolean;
  created_at: string;
}

export interface Budget {
  id: string;
  user_id: string;
  category_id: string;
  amount: number;
  month: string; // YYYY-MM
  created_at: string;
  // Computed fields
  category?: Category;
  spent?: number;
  remaining?: number;
  percentage?: number;
  status?: 'safe' | 'warning' | 'exceeded'; // safe < 80%, warning >= 80%, exceeded >= 100%
}

export type TransactionType = 'income' | 'expense' | 'transfer';

export interface Transaction {
  id: string;
  user_id: string;
  wallet_id: string;
  to_wallet_id?: string | null;
  category_id?: string | null;
  type: TransactionType;
  amount: number;
  date: string; // YYYY-MM-DD
  notes: string;
  source: 'web' | 'telegram';
  receipt_url?: string;
  created_at: string;
  // Joined fields
  wallet?: Wallet;
  to_wallet?: Wallet;
  category?: Category;
}

export interface AIAdviceLog {
  id: string;
  user_id: string;
  trigger_type: 'surge_50_percent' | 'expense_over_80_percent_income' | 'large_single_expense' | 'manual';
  message: string;
  recommendation: string;
  created_at: string;
}

export type FilterPeriod = 'today' | 'week' | 'month' | 'year' | 'custom';
