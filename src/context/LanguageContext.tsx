import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'bn' | 'en';

interface Translations {
  [key: string]: {
    bn: string;
    en: string;
  };
}

const translations: Translations = {
  dashboard: { bn: 'ড্যাশবোর্ড', en: 'Dashboard' },
  courses: { bn: 'কোর্সসমূহ', en: 'Courses' },
  profile: { bn: 'প্রোফাইল', en: 'Profile' },
  admin: { bn: 'অ্যাডমিন', en: 'Admin' },
  login: { bn: 'লগইন', en: 'Login' },
  register: { bn: 'রেজিস্ট্রেশন', en: 'Register' },
  logout: { bn: 'লগআউট', en: 'Logout' },
  totalIncome: { bn: 'মোট আয়', en: 'Total Income' },
  referralIncome: { bn: 'রেফারেল আয়', en: 'Referral Income' },
  teamIncome: { bn: 'টিম আয়', en: 'Team Income' },
  levelIncome: { bn: 'লেভেল আয়', en: 'Level Income' },
  bonusIncome: { bn: 'বোনাস আয়', en: 'Bonus Income' },
  withdrawBalance: { bn: 'উত্তোলন ব্যালেন্স', en: 'Withdraw Balance' },
  totalMembers: { bn: 'মোট মেম্বার', en: 'Total Members' },
  leaderLimit: { bn: 'লিডার লিমিট', en: 'Leader Limit' },
  rank: { bn: 'র‍্যাংক', en: 'Rank' },
  referralLink: { bn: 'রেফারেল লিংক', en: 'Referral Link' },
  copyLink: { bn: 'লিংক কপি করুন', en: 'Copy Link' },
  withdraw: { bn: 'উত্তোলন করুন', en: 'Withdraw' },
  recentTransactions: { bn: 'সাম্প্রতিক লেনদেন', en: 'Recent Transactions' },
  editProfile: { bn: 'প্রোফাইল এডিট করুন', en: 'Edit Profile' },
  saveChanges: { bn: 'সেভ করুন', en: 'Save Changes' },
  cancel: { bn: 'বাতিল', en: 'Cancel' },
  name: { bn: 'নাম', en: 'Name' },
  email: { bn: 'ইমেইল', en: 'Email' },
  phone: { bn: 'ফোন নম্বর', en: 'Phone Number' },
  avatarUrl: { bn: 'ছবির ইউআরএল', en: 'Avatar URL' },
  settings: { bn: 'সেটিংস', en: 'Settings' },
  home: { bn: 'হোম', en: 'Home' },
  founder: { bn: 'ফাউন্ডার', en: 'Founder' },
  buyNow: { bn: 'এখনই কিনুন', en: 'Buy Now' },
  price: { bn: 'মূল্য', en: 'Price' },
  stock: { bn: 'স্টক', en: 'Stock' },
  description: { bn: 'বিবরণ', en: 'Description' },
};

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('bn');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'bn' || savedLang === 'en')) {
      setLanguage(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'bn' ? 'en' : 'bn';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
