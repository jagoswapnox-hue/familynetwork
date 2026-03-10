export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: 'user' | 'seller' | 'admin' | 'blocked';
  phone?: string;
  address?: string;
  avatar?: string;
  referralCode: string;
  referredBy?: string;
  totalIncome: number;
  referralIncome: number;
  teamIncome: number;
  levelIncome: number;
  bonusIncome: number;
  withdrawBalance: number;
  totalMembers: number;
  leaderLimit: number;
  rank: 'Member' | 'Starter Leader' | 'Bronze Leader' | 'Silver Leader' | 'Gold Leader' | 'Diamond Leader';
}

export interface Transaction {
  id: number;
  userId: number;
  source: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface WithdrawRequest {
  id: number;
  userId: number;
  amount: number;
  method: 'bkash' | 'nagad' | 'bank';
  accountDetails: string;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
}

export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  date: string;
  isRead: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  image?: string;
}

export interface Product {
  id: number;
  seller_id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price?: number;
  stock: number;
  image: string;
  images?: string; // JSON string
  is_featured: boolean;
  is_approved: boolean;
  category_name?: string;
  created_at: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: number;
  user_id: number;
  total_amount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  payment_method: 'bkash' | 'nagad' | 'rocket' | 'cod';
  payment_status: 'paid' | 'unpaid';
  shipping_address: string;
  created_at: string;
}
