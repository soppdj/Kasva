import { UserProfile, Wallet, Category, Budget, Transaction, AIAdviceLog } from './types';

export const INITIAL_PROFILE: UserProfile = {
  id: 'usr_budi_01',
  email: 'budi.santoso@gmail.com',
  full_name: 'Budi Santoso',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  currency: 'IDR',
  plan: 'pro',
  telegram_chat_id: '984512344',
  telegram_bot_token: '7182938472:AAFlw9-xKlpoqwe810293jsd819',
  telegram_bot_username: 'kasva_budi_bot',
  telegram_connected: true,
  reminder_enabled: true,
  reminder_frequency: '2x',
  reminder_times: ['12:30', '20:00'],
  created_at: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
};

export const INITIAL_WALLETS: Wallet[] = [
  {
    id: 'wal_bca',
    user_id: 'usr_budi_01',
    name: 'Bank BCA',
    icon: '🏦',
    color: '#3B82F6',
    balance: 3000000,
    is_default: true,
    created_at: new Date(Date.now() - 60 * 24 * 60 * 1000).toISOString(),
  },
  {
    id: 'wal_gopay',
    user_id: 'usr_budi_01',
    name: 'GoPay',
    icon: '📱',
    color: '#06B6D4',
    balance: 750000,
    is_default: false,
    created_at: new Date(Date.now() - 60 * 24 * 60 * 1000).toISOString(),
  },
  {
    id: 'wal_cash',
    user_id: 'usr_budi_01',
    name: 'Cash / Dompet',
    icon: '💵',
    color: '#10B981',
    balance: 500000,
    is_default: false,
    created_at: new Date(Date.now() - 60 * 24 * 60 * 1000).toISOString(),
  },
];

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat_makanan', name: 'Makanan & Minuman', emoji: '🍜', color: '#F59E0B', type: 'expense', is_system: true, created_at: new Date().toISOString() },
  { id: 'cat_transport', name: 'Transportasi', emoji: '🚗', color: '#3B82F6', type: 'expense', is_system: true, created_at: new Date().toISOString() },
  { id: 'cat_hiburan', name: 'Hiburan', emoji: '🎮', color: '#8B5CF6', type: 'expense', is_system: true, created_at: new Date().toISOString() },
  { id: 'cat_tagihan', name: 'Tagihan & Utilitas', emoji: '🏠', color: '#EF4444', type: 'expense', is_system: true, created_at: new Date().toISOString() },
  { id: 'cat_kesehatan', name: 'Kesehatan', emoji: '💊', color: '#10B981', type: 'expense', is_system: true, created_at: new Date().toISOString() },
  { id: 'cat_belanja', name: 'Belanja', emoji: '👕', color: '#EC4899', type: 'expense', is_system: true, created_at: new Date().toISOString() },
  { id: 'cat_pendidikan', name: 'Pendidikan', emoji: '📚', color: '#6366F1', type: 'expense', is_system: true, created_at: new Date().toISOString() },
  { id: 'cat_gaji', name: 'Gaji Bulanan', emoji: '💰', color: '#10B981', type: 'income', is_system: true, created_at: new Date().toISOString() },
  { id: 'cat_freelance', name: 'Freelance & Side Job', emoji: '💼', color: '#06B6D4', type: 'income', is_system: true, created_at: new Date().toISOString() },
];

export const currentMonthStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export const INITIAL_BUDGETS: Budget[] = [
  { id: 'bud_1', user_id: 'usr_budi_01', category_id: 'cat_makanan', amount: 600000, month: currentMonthStr(), created_at: new Date().toISOString() },
  { id: 'bud_2', user_id: 'usr_budi_01', category_id: 'cat_transport', amount: 400000, month: currentMonthStr(), created_at: new Date().toISOString() },
  { id: 'bud_3', user_id: 'usr_budi_01', category_id: 'cat_hiburan', amount: 200000, month: currentMonthStr(), created_at: new Date().toISOString() },
  { id: 'bud_4', user_id: 'usr_budi_01', category_id: 'cat_tagihan', amount: 1000000, month: currentMonthStr(), created_at: new Date().toISOString() },
  { id: 'bud_5', user_id: 'usr_budi_01', category_id: 'cat_kesehatan', amount: 300000, month: currentMonthStr(), created_at: new Date().toISOString() },
];

const now = new Date();
const today = now.toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
const twoDaysAgo = new Date(Date.now() - 172800000).toISOString().split('T')[0];
const threeDaysAgo = new Date(Date.now() - 259200000).toISOString().split('T')[0];
const fiveDaysAgo = new Date(Date.now() - 432000000).toISOString().split('T')[0];
const sevenDaysAgo = new Date(Date.now() - 604800000).toISOString().split('T')[0];
const tenDaysAgo = new Date(Date.now() - 864000000).toISOString().split('T')[0];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_1',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_gopay',
    category_id: 'cat_makanan',
    type: 'expense',
    amount: 35000,
    date: today,
    notes: 'Makan siang ayam geprek',
    source: 'telegram',
    created_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_2',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_gopay',
    category_id: 'cat_transport',
    type: 'expense',
    amount: 22000,
    date: today,
    notes: 'Grab ke kantor',
    source: 'telegram',
    created_at: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_3',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_cash',
    category_id: 'cat_makanan',
    type: 'expense',
    amount: 28000,
    date: yesterday,
    notes: 'Kopi Kenangan gula aren',
    source: 'telegram',
    created_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_4',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_bca',
    category_id: 'cat_kesehatan',
    type: 'expense',
    amount: 45000,
    date: yesterday,
    notes: 'Vitamin C & suplemen apotek',
    source: 'web',
    created_at: new Date(Date.now() - 26 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_5',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_bca',
    category_id: 'cat_hiburan',
    type: 'expense',
    amount: 54000,
    date: twoDaysAgo,
    notes: 'Langganan Netflix Bulanan',
    source: 'web',
    created_at: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_6',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_bca',
    category_id: 'cat_hiburan',
    type: 'expense',
    amount: 146000,
    date: threeDaysAgo,
    notes: 'Beli game Steam flash sale',
    source: 'telegram',
    created_at: new Date(Date.now() - 72 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_7',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_bca',
    category_id: 'cat_tagihan',
    type: 'expense',
    amount: 850000,
    date: fiveDaysAgo,
    notes: 'Tagihan Listrik PLN & Internet WiFi',
    source: 'web',
    created_at: new Date(Date.now() - 120 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_8',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_gopay',
    category_id: 'cat_transport',
    type: 'expense',
    amount: 186000,
    date: sevenDaysAgo,
    notes: 'Isi saldo e-money tol mingguan',
    source: 'telegram',
    created_at: new Date(Date.now() - 168 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_9',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_cash',
    category_id: 'cat_makanan',
    type: 'expense',
    amount: 407000,
    date: tenDaysAgo,
    notes: 'Belanja bahan dapur & makan malam',
    source: 'telegram',
    created_at: new Date(Date.now() - 240 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_10',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_bca',
    category_id: 'cat_gaji',
    type: 'income',
    amount: 6500000,
    date: tenDaysAgo,
    notes: 'Gaji Pokok PT Teknologi Indonesia',
    source: 'web',
    created_at: new Date(Date.now() - 240 * 3600 * 1000).toISOString(),
  },
  {
    id: 'tx_11',
    user_id: 'usr_budi_01',
    wallet_id: 'wal_bca',
    category_id: 'cat_belanja',
    type: 'expense',
    amount: 477000,
    date: tenDaysAgo,
    notes: 'Belanja perlengkapan kerja Tokopedia',
    source: 'web',
    created_at: new Date(Date.now() - 240 * 3600 * 1000).toISOString(),
  },
];

export const INITIAL_AI_LOGS: AIAdviceLog[] = [
  {
    id: 'adv_1',
    user_id: 'usr_budi_01',
    trigger_type: 'large_single_expense',
    message: 'Pengeluaran kategori Hiburan melonjak mencapai 100% dari alokasi budget bulanan Rp200.000.',
    recommendation: 'Alokasikan sisa minggu ini tanpa pengeluaran hiburan tambahan untuk menjaga kestabilan tabungan akhir bulan.',
    created_at: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
  },
  {
    id: 'adv_2',
    user_id: 'usr_budi_01',
    trigger_type: 'surge_50_percent',
    message: 'Pengeluaran Kopi & Jajan naik 65% dibandingkan minggu sebelumnya.',
    recommendation: 'Coba ganti jajan kopi harian dengan membuat kopi sendiri di kantor untuk menghemat hingga Rp500.000 per bulan.',
    created_at: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
  },
];
