import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Product, Order, Transaction, WithdrawRequest, Notification } from '../types';
import toast from 'react-hot-toast';

export interface Banner {
  id: number;
  image: string;
  title: string;
  type: string;
}

export interface Announcement {
  id: number;
  text: string;
  type: string;
  active: boolean;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  email: string;
  registrationFee: number;
  referralCommission: number;
  defaultLeaderLimit: number;
}

interface DatabaseContextType {
  users: User[];
  products: Product[];
  orders: Order[];
  transactions: Transaction[];
  withdrawRequests: WithdrawRequest[];
  notifications: Notification[];
  banners: Banner[];
  announcements: Announcement[];
  siteSettings: SiteSettings;
  registerUser: (data: any) => Promise<User>;
  loginUser: (email: string, password: string) => Promise<User>;
  updateLeaderLimit: (userId: number, limit: number) => void;
  updateUserRole: (userId: number, role: string) => void;
  updateProfile: (userId: number, data: Partial<User>) => void;
  toggleUserBlock: (userId: number) => void;
  addProduct: (product: any) => void;
  updateProduct: (product: any) => void;
  deleteProduct: (id: number) => void;
  placeOrder: (order: any) => void;
  requestWithdraw: (userId: number, amount: number, method: any, details: string) => void;
  approveWithdraw: (requestId: number) => void;
  rejectWithdraw: (requestId: number) => void;
  markNotificationRead: (id: number) => void;
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  updateBanner: (banner: Banner) => void;
  deleteBanner: (id: number) => void;
  addAnnouncement: (announcement: Omit<Announcement, 'id'>) => void;
  updateAnnouncement: (announcement: Announcement) => void;
  deleteAnnouncement: (id: number) => void;
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

const initialProducts: Product[] = [
  {
    id: 1,
    seller_id: 1,
    category_id: 1,
    name: 'ডিজিটাল মার্কেটিং মাস্টারক্লাস',
    slug: 'digital-marketing-masterclass',
    description: 'সম্পূর্ণ ডিজিটাল মার্কেটিং শিখুন।',
    price: 1500,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=800',
    is_featured: true,
    is_approved: true,
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    seller_id: 1,
    category_id: 2,
    name: 'লিডারশিপ ট্রেনিং প্যাকেজ',
    slug: 'leadership-training-package',
    description: 'কিভাবে একজন সফল লিডার হবেন।',
    price: 2500,
    stock: 50,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
    is_featured: true,
    is_approved: true,
    created_at: new Date().toISOString()
  },
  {
    id: 3,
    seller_id: 1,
    category_id: 3,
    name: 'প্রিমিয়াম মেম্বারশিপ',
    slug: 'premium-membership',
    description: 'আমাদের এক্সক্লুসিভ মেম্বারশিপ প্যাকেজ।',
    price: 5000,
    stock: 1000,
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800',
    is_featured: true,
    is_approved: true,
    created_at: new Date().toISOString()
  }
];

const initialUsers: User[] = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@familynetwork.com',
    role: 'admin',
    referralCode: 'ADMIN100',
    totalIncome: 0,
    referralIncome: 0,
    teamIncome: 0,
    levelIncome: 0,
    bonusIncome: 0,
    withdrawBalance: 0,
    totalMembers: 0,
    leaderLimit: 1000,
    rank: 'Diamond Leader'
  }
];

const initialBanners: Banner[] = [
  { id: 1, image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1600', title: 'Welcome to Family Network', type: 'hero' }
];

const initialAnnouncements: Announcement[] = [
  { id: 1, text: 'Welcome to Family Network! Special offer going on.', type: 'running', active: true }
];

const initialSettings: SiteSettings = {
  name: 'Family Network',
  tagline: 'Learn, Lead, Earn',
  email: 'carefamilynetwork@gmail.com',
  registrationFee: 790,
  referralCommission: 99,
  defaultLeaderLimit: 10
};

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('fn_db_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('fn_db_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('fn_db_orders');
    return saved ? JSON.parse(saved) : [];
  });
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('fn_db_transactions');
    return saved ? JSON.parse(saved) : [];
  });
  const [withdrawRequests, setWithdrawRequests] = useState<WithdrawRequest[]>(() => {
    const saved = localStorage.getItem('fn_db_withdraws');
    return saved ? JSON.parse(saved) : [];
  });
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('fn_db_notifications');
    return saved ? JSON.parse(saved) : [];
  });
  const [banners, setBanners] = useState<Banner[]>(() => {
    const saved = localStorage.getItem('fn_db_banners');
    return saved ? JSON.parse(saved) : initialBanners;
  });
  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('fn_db_announcements');
    return saved ? JSON.parse(saved) : initialAnnouncements;
  });
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('fn_db_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  useEffect(() => {
    localStorage.setItem('fn_db_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('fn_db_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('fn_db_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('fn_db_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('fn_db_withdraws', JSON.stringify(withdrawRequests));
  }, [withdrawRequests]);

  useEffect(() => {
    localStorage.setItem('fn_db_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('fn_db_banners', JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem('fn_db_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('fn_db_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  const registerUser = async (data: any): Promise<User> => {
    // Check if email or mobile exists
    if (users.find(u => u.email === data.email)) {
      throw new Error('এই ইমেইলটি ইতিমধ্যে ব্যবহৃত হয়েছে।');
    }
    if (users.find(u => u.phone === data.mobile)) {
      throw new Error('এই মোবাইল নম্বরটি ইতিমধ্যে ব্যবহৃত হয়েছে।');
    }

    // Validate referral code
    const referrer = users.find(u => u.referralCode === data.referId);
    if (!referrer) {
      throw new Error('সঠিক রেফারেল কোড দিন।');
    }

    if (referrer.totalMembers >= referrer.leaderLimit) {
      throw new Error('এই রেফারেল কোডের লিমিট শেষ হয়ে গেছে।');
    }

    // Create new user
    const newUser: User = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      password: data.password,
      role: 'user',
      phone: data.mobile,
      referralCode: `FN${Math.floor(1000 + Math.random() * 9000)}`,
      referredBy: data.referId,
      totalIncome: 0,
      referralIncome: 0,
      teamIncome: 0,
      levelIncome: 0,
      bonusIncome: 0,
      withdrawBalance: 0,
      totalMembers: 0,
      leaderLimit: siteSettings.defaultLeaderLimit,
      rank: 'Member'
    };

    let updatedUsers = [...users, newUser];
    let newTransactions: Transaction[] = [];
    let newNotifications: Notification[] = [];

    // Multi-level commission logic
    let currentReferrerCode = data.referId;
    const commissions = [siteSettings.referralCommission, 30, 20, 10];
    
    for (let level = 0; level < 4; level++) {
      if (!currentReferrerCode) break;
      
      const referrerIndex = updatedUsers.findIndex(u => u.referralCode === currentReferrerCode);
      if (referrerIndex === -1) break;
      
      const referrer = updatedUsers[referrerIndex];
      const commission = commissions[level];
      
      // Update referrer income
      const updatedReferrer = { ...referrer };
      updatedReferrer.totalIncome += commission;
      updatedReferrer.withdrawBalance += commission;
      
      if (level === 0) {
        updatedReferrer.referralIncome += commission;
        updatedReferrer.totalMembers += 1;
      } else {
        updatedReferrer.levelIncome += commission;
        updatedReferrer.teamIncome += commission;
      }

      // Rank & Limit Update Logic
      const oldRank = updatedReferrer.rank;
      if (updatedReferrer.totalMembers >= 500) {
        updatedReferrer.rank = 'Diamond Leader';
        updatedReferrer.leaderLimit = 999999;
      } else if (updatedReferrer.totalMembers >= 100) {
        updatedReferrer.rank = 'Gold Leader';
        updatedReferrer.leaderLimit = 999999;
      } else if (updatedReferrer.totalMembers >= 50) {
        updatedReferrer.rank = 'Silver Leader';
        updatedReferrer.leaderLimit = 100;
      } else if (updatedReferrer.totalMembers >= 20) {
        updatedReferrer.rank = 'Bronze Leader';
        updatedReferrer.leaderLimit = 30;
      } else if (updatedReferrer.totalMembers >= 5) {
        updatedReferrer.rank = 'Starter Leader';
      }

      if (oldRank !== updatedReferrer.rank) {
        newNotifications.push({
          id: Date.now() + level + 100,
          userId: referrer.id,
          title: 'র‍্যাংক আপগ্রেড!',
          message: `অভিনন্দন! আপনি এখন ${updatedReferrer.rank}।`,
          type: 'info',
          date: new Date().toISOString(),
          isRead: false
        });
      }

      updatedUsers[referrerIndex] = updatedReferrer;

      // Add transaction
      newTransactions.push({
        id: Date.now() + level,
        userId: referrer.id,
        source: `Level ${level + 1} Commission from ${data.name}`,
        amount: commission,
        date: new Date().toISOString(),
        status: 'completed'
      });

      // Add notification
      newNotifications.push({
        id: Date.now() + level + 200,
        userId: referrer.id,
        title: 'নতুন কমিশন প্রাপ্তি!',
        message: `আপনি ${data.name} এর জয়েনিং থেকে ৳${commission} কমিশন পেয়েছেন।`,
        type: 'success',
        date: new Date().toISOString(),
        isRead: false
      });

      currentReferrerCode = referrer.referredBy;
    }

    setUsers(updatedUsers);
    setTransactions([...transactions, ...newTransactions]);
    setNotifications([...notifications, ...newNotifications]);
    
    return newUser;
  };

  const loginUser = async (emailOrPhone: string, password: string): Promise<User> => {
    const user = users.find(u => u.email === emailOrPhone || u.phone === emailOrPhone);
    if (!user) {
      throw new Error('ইমেইল/মোবাইল নম্বর বা পাসওয়ার্ড ভুল হয়েছে');
    }
    if (user.password && user.password !== password) {
      throw new Error('ইমেইল/মোবাইল নম্বর বা পাসওয়ার্ড ভুল হয়েছে');
    }
    // Check if blocked
    if (user.role === 'blocked') {
      throw new Error('আপনার অ্যাকাউন্টটি ব্লক করা হয়েছে।');
    }
    return user;
  };

  const updateLeaderLimit = (userId: number, limit: number) => {
    setUsers(users.map(u => u.id === userId ? { ...u, leaderLimit: limit } : u));
  };

  const updateUserRole = (userId: number, role: 'user' | 'admin' | 'seller' | 'blocked') => {
    setUsers(users.map(u => u.id === userId ? { ...u, role } : u));
  };

  const updateProfile = (userId: number, data: Partial<User>) => {
    setUsers(users.map(u => u.id === userId ? { ...u, ...data } : u));
  };

  const toggleUserBlock = (userId: number) => {
    setUsers(users.map(u => {
      if (u.id === userId) {
        return { ...u, role: u.role === 'blocked' ? 'user' : 'blocked' };
      }
      return u;
    }));
  };

  const addProduct = (product: any) => {
    console.log('Adding product:', product);
    setProducts(prev => {
      const newProducts = [...prev, { ...product, id: Date.now(), created_at: new Date().toISOString() }];
      console.log('New products list:', newProducts);
      return newProducts;
    });
  };

  const updateProduct = (product: any) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const placeOrder = (order: any) => {
    setOrders(prev => [...prev, { ...order, id: Date.now(), created_at: new Date().toISOString() }]);
  };

  const requestWithdraw = (userId: number, amount: number, method: any, details: string) => {
    const user = users.find(u => u.id === userId);
    if (!user || user.withdrawBalance < amount) {
      throw new Error('অপর্যাপ্ত ব্যালেন্স');
    }

    // Deduct balance immediately
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, withdrawBalance: u.withdrawBalance - amount } : u));

    const newRequest: WithdrawRequest = {
      id: Date.now(),
      userId,
      amount,
      method,
      accountDetails: details,
      status: 'pending',
      date: new Date().toISOString()
    };
    setWithdrawRequests(prev => [...prev, newRequest]);
    
    setTransactions(prev => [...prev, {
      id: Date.now() + 1,
      userId,
      source: 'Withdraw Request',
      amount: -amount,
      date: new Date().toISOString(),
      status: 'pending'
    }]);
  };

  const approveWithdraw = (requestId: number) => {
    const req = withdrawRequests.find(r => r.id === requestId);
    if (!req) return;

    setWithdrawRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'approved' } : r));
    
    setTransactions(prev => prev.map(t => 
      t.userId === req.userId && t.source === 'Withdraw Request' && t.amount === -req.amount && t.status === 'pending'
        ? { ...t, status: 'completed' } : t
    ));

    setNotifications(prev => [...prev, {
      id: Date.now(),
      userId: req.userId,
      title: 'উইথড্রয়াল সফল!',
      message: `আপনার ৳${req.amount} উইথড্রয়াল রিকোয়েস্ট অ্যাপ্রুভ করা হয়েছে।`,
      type: 'success',
      date: new Date().toISOString(),
      isRead: false
    }]);
  };

  const rejectWithdraw = (requestId: number) => {
    const req = withdrawRequests.find(r => r.id === requestId);
    if (!req) return;

    // Refund balance
    setUsers(prev => prev.map(u => u.id === req.userId ? { ...u, withdrawBalance: u.withdrawBalance + req.amount } : u));
    setWithdrawRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'rejected' } : r));
    
    setTransactions(prev => prev.map(t => 
      t.userId === req.userId && t.source === 'Withdraw Request' && t.amount === -req.amount && t.status === 'pending'
        ? { ...t, status: 'failed' } : t
    ));

    setNotifications(prev => [...prev, {
      id: Date.now(),
      userId: req.userId,
      title: 'উইথড্রয়াল বাতিল!',
      message: `আপনার ৳${req.amount} উইথড্রয়াল রিকোয়েস্ট বাতিল করা হয়েছে।`,
      type: 'error',
      date: new Date().toISOString(),
      isRead: false
    }]);
  };

  const markNotificationRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const addBanner = (banner: Omit<Banner, 'id'>) => {
    setBanners(prev => [...prev, { ...banner, id: Date.now() }]);
  };

  const updateBanner = (banner: Banner) => {
    setBanners(prev => prev.map(b => b.id === banner.id ? banner : b));
  };

  const deleteBanner = (id: number) => {
    setBanners(prev => prev.filter(b => b.id !== id));
  };

  const addAnnouncement = (announcement: Omit<Announcement, 'id'>) => {
    setAnnouncements(prev => [...prev, { ...announcement, id: Date.now() }]);
  };

  const updateAnnouncement = (announcement: Announcement) => {
    setAnnouncements(prev => prev.map(a => a.id === announcement.id ? announcement : a));
  };

  const deleteAnnouncement = (id: number) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  };

  const updateSiteSettings = (settings: Partial<SiteSettings>) => {
    setSiteSettings(prev => ({ ...prev, ...settings }));
  };

  return (
    <DatabaseContext.Provider value={{
      users, products, orders, transactions, withdrawRequests, notifications,
      banners, announcements, siteSettings,
      registerUser, loginUser, updateLeaderLimit, updateUserRole, updateProfile, toggleUserBlock,
      addProduct, updateProduct, deleteProduct, placeOrder,
      requestWithdraw, approveWithdraw, rejectWithdraw, markNotificationRead,
      addBanner, updateBanner, deleteBanner, addAnnouncement, updateAnnouncement, deleteAnnouncement, updateSiteSettings
    }}>
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) throw new Error('useDatabase must be used within DatabaseProvider');
  return context;
};
