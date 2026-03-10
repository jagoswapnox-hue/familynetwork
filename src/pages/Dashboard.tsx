import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Users, 
  TrendingUp, 
  DollarSign, 
  BookOpen, 
  Bell, 
  Link as LinkIcon, 
  Award, 
  ChevronRight,
  Zap,
  CheckCircle,
  Calendar,
  LayoutDashboard,
  ShieldCheck,
  CreditCard,
  History
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export const Dashboard = () => {
  const { user: authUser } = useAuth();
  const { users, transactions, withdrawRequests, notifications, requestWithdraw, markNotificationRead, updateProfile } = useDatabase();
  const [activeTab, setActiveTab] = useState('overview');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState('bkash');
  const [withdrawDetails, setWithdrawDetails] = useState('');

  const user = users.find(u => u.id === authUser?.id) || authUser;
  
  const userTransactions = transactions.filter(t => t.userId === user?.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const userWithdraws = withdrawRequests.filter(w => w.userId === user?.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const userNotifications = notifications.filter(n => n.userId === user?.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const unreadCount = userNotifications.filter(n => !n.isRead).length;

  const teamMembers = users.filter(u => u.referredBy === user?.referralCode);

  const stats = [
    { label: 'টিম মেম্বার', value: user?.totalMembers?.toString() || '0', icon: Users, color: 'text-brand-blue', bg: 'bg-blue-50' },
    { label: 'মোট ইনকাম', value: `৳${user?.totalIncome || 0}`, icon: DollarSign, color: 'text-brand-green', bg: 'bg-emerald-50' },
    { label: 'লিডারশিপ লেভেল', value: user?.rank || 'Member', icon: Award, color: 'text-brand-gold', bg: 'bg-amber-50' },
    { label: 'রেফারেল ইনকাম', value: `৳${user?.referralIncome || 0}`, icon: TrendingUp, color: 'text-brand-blue', bg: 'bg-blue-50' },
  ];

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (amount < 500) {
      toast.error('সর্বনিম্ন ৫০০ টাকা উত্তোলন করা যাবে।');
      return;
    }
    try {
      requestWithdraw(user!.id, amount, withdrawMethod, withdrawDetails);
      toast.success('উত্তোলন রিকোয়েস্ট সফলভাবে পাঠানো হয়েছে।');
      setWithdrawAmount('');
      setWithdrawDetails('');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const chartData = [
    { name: 'Jan', income: 4000, team: 24 },
    { name: 'Feb', income: 3000, team: 13 },
    { name: 'Mar', income: 2000, team: 98 },
    { name: 'Apr', income: 2780, team: 39 },
    { name: 'May', income: 1890, team: 48 },
    { name: 'Jun', income: 2390, team: 38 },
    { name: 'Jul', income: 3490, team: 43 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm p-6 md:p-10 space-y-6 md:space-y-8"
          >
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">প্রোফাইল সেটআপ</h2>
            <form 
              className="space-y-4 md:space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name') as string;
                const email = formData.get('email') as string;
                const phone = formData.get('phone') as string;
                const avatar = formData.get('avatar') as string;
                
                updateProfile(user!.id, { name, email, phone, avatar });
                toast.success('প্রোফাইল আপডেট হয়েছে');
              }}
            >
              <div className="flex flex-col items-center mb-8">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-brand-green/20 mb-4">
                  <img 
                    src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=0D8ABC&color=fff`} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">পুরো নাম</label>
                  <input name="name" type="text" defaultValue={user?.name || ''} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">ইমেইল</label>
                  <input name="email" type="email" defaultValue={user?.email || ''} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">ফোন নম্বর</label>
                  <input name="phone" type="tel" defaultValue={user?.phone || ''} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">প্রোফাইল পিকচার URL</label>
                  <input name="avatar" type="url" defaultValue={user?.avatar || ''} placeholder="https://example.com/image.jpg" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all" />
                </div>
              </div>
              <button type="submit" className="px-8 py-4 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-600 transition-all duration-300 shadow-lg shadow-brand-green/30 hover:shadow-[0_10px_30px_rgba(34,_197,_94,_0.4)] hover:-translate-y-1 transform-gpu">
                সেভ করুন
              </button>
            </form>
          </motion.div>
        );
      case 'team':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm p-6 md:p-10 space-y-6 md:space-y-8"
          >
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">আপনার টিম লিস্ট</h2>
            <div className="overflow-x-auto -mx-6 md:mx-0 px-6 md:px-0">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500">
                    <th className="py-4 px-4 font-bold">নাম</th>
                    <th className="py-4 px-4 font-bold">যোগদানের তারিখ</th>
                    <th className="py-4 px-4 font-bold">লেভেল</th>
                    <th className="py-4 px-4 font-bold">স্ট্যাটাস</th>
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.length > 0 ? teamMembers.map((member, i) => (
                    <tr key={member.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4 flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center font-bold">
                          {member.name.charAt(0)}
                        </div>
                        <span className="font-bold text-slate-700">{member.name}</span>
                      </td>
                      <td className="py-4 px-4 text-slate-600">{new Date().toLocaleDateString()}</td>
                      <td className="py-4 px-4 text-slate-600">{member.rank}</td>
                      <td className="py-4 px-4">
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">অ্যাক্টিভ</span>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-500">এখনো কোনো টিম মেম্বার নেই</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        );
      case 'income':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 md:space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <div className="bg-brand-green text-white p-6 md:p-8 rounded-3xl md:rounded-[2rem] shadow-lg shadow-brand-green/20">
                <p className="text-white/80 font-bold mb-1 md:mb-2 text-sm md:text-base">মোট ইনকাম</p>
                <h3 className="text-3xl md:text-4xl font-black">৳{user?.totalIncome || 0}</h3>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[2rem] border border-slate-100 shadow-sm">
                <p className="text-slate-500 font-bold mb-1 md:mb-2 text-sm md:text-base">উত্তোলনযোগ্য ব্যালেন্স</p>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900">৳{user?.withdrawBalance || 0}</h3>
                <button onClick={() => setActiveTab('withdraw')} className="mt-4 px-6 py-2 bg-slate-900 text-white rounded-lg font-bold text-sm hover:bg-slate-800 transition-colors">
                  উত্তোলন করুন
                </button>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[2rem] border border-slate-100 shadow-sm">
                <p className="text-slate-500 font-bold mb-1 md:mb-2 text-sm md:text-base">লেভেল ইনকাম</p>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900">৳{user?.levelIncome || 0}</h3>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[2rem] border border-slate-100 shadow-sm">
                <p className="text-slate-500 font-bold mb-1 md:mb-2 text-sm md:text-base">বোনাস ইনকাম</p>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900">৳{user?.bonusIncome || 0}</h3>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm p-6 md:p-10">
              <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 md:mb-6">সাম্প্রতিক লেনদেন</h3>
              <div className="space-y-3 md:space-y-4">
                {userTransactions.length > 0 ? userTransactions.slice(0, 5).map((t) => (
                  <div key={t.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${t.amount > 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                        <DollarSign className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{t.source}</p>
                        <p className="text-sm text-slate-500">{new Date(t.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`font-black ${t.amount > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {t.amount > 0 ? '+' : ''}৳{Math.abs(t.amount)}
                    </span>
                  </div>
                )) : (
                  <p className="text-slate-500 text-center py-4">কোনো লেনদেন পাওয়া যায়নি</p>
                )}
              </div>
            </div>
          </motion.div>
        );
      case 'withdraw':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 md:space-y-8"
          >
            <div className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm p-6 md:p-10">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-6">উত্তোলন রিকোয়েস্ট</h2>
              <div className="mb-8 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                <p className="text-emerald-800 font-bold mb-2">উত্তোলনযোগ্য ব্যালেন্স</p>
                <h3 className="text-4xl font-black text-emerald-600">৳{user?.withdrawBalance || 0}</h3>
              </div>
              
              <form onSubmit={handleWithdraw} className="space-y-6 max-w-xl">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">উত্তোলনের পরিমাণ (৳)</label>
                  <input 
                    type="number" 
                    required
                    min="500"
                    max={user?.withdrawBalance}
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all" 
                    placeholder="সর্বনিম্ন ৫০০ টাকা"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">পেমেন্ট মেথড</label>
                  <select 
                    value={withdrawMethod}
                    onChange={(e) => setWithdrawMethod(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all"
                  >
                    <option value="bkash">বিকাশ</option>
                    <option value="nagad">নগদ</option>
                    <option value="bank">ব্যাংক ট্রান্সফার</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">অ্যাকাউন্ট ডিটেইলস (নম্বর/হিসাব)</label>
                  <input 
                    type="text" 
                    required
                    value={withdrawDetails}
                    onChange={(e) => setWithdrawDetails(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all" 
                    placeholder="আপনার অ্যাকাউন্ট নম্বর দিন"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={!withdrawAmount || Number(withdrawAmount) > (user?.withdrawBalance || 0)}
                  className="w-full py-4 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-brand-green/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  উত্তোলন রিকোয়েস্ট পাঠান
                </button>
              </form>
            </div>

            <div className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm p-6 md:p-10">
              <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 md:mb-6">উত্তোলনের ইতিহাস</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-500">
                      <th className="py-4 px-4 font-bold">তারিখ</th>
                      <th className="py-4 px-4 font-bold">মেথড</th>
                      <th className="py-4 px-4 font-bold">অ্যাকাউন্ট</th>
                      <th className="py-4 px-4 font-bold">পরিমাণ</th>
                      <th className="py-4 px-4 font-bold">স্ট্যাটাস</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userWithdraws.length > 0 ? userWithdraws.map((w) => (
                      <tr key={w.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-4 text-slate-600">{new Date(w.date).toLocaleDateString()}</td>
                        <td className="py-4 px-4 text-slate-600 uppercase">{w.method}</td>
                        <td className="py-4 px-4 text-slate-600">{w.accountDetails}</td>
                        <td className="py-4 px-4 font-bold text-slate-900">৳{w.amount}</td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            w.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                            w.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {w.status === 'approved' ? 'অ্যাপ্রুভড' : w.status === 'rejected' ? 'বাতিল' : 'পেন্ডিং'}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-slate-500">কোনো উত্তোলনের ইতিহাস নেই</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        );
      case 'notifications':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm p-6 md:p-10 space-y-6 md:space-y-8"
          >
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">নোটিফিকেশন</h2>
            <div className="space-y-3 md:space-y-4">
              {userNotifications.length > 0 ? userNotifications.map((notif) => (
                <div 
                  key={notif.id} 
                  onClick={() => !notif.isRead && markNotificationRead(notif.id)}
                  className={`flex items-start space-x-4 p-6 rounded-2xl border transition-colors cursor-pointer ${
                    notif.isRead ? 'bg-slate-50 border-slate-100' : 'bg-white border-brand-green/30 shadow-md'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    notif.type === 'success' ? 'bg-emerald-100 text-emerald-600' :
                    notif.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                    notif.type === 'error' ? 'bg-red-100 text-red-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    <Bell className="w-6 h-6" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <p className={`font-bold text-lg ${notif.isRead ? 'text-slate-700' : 'text-slate-900'}`}>{notif.title}</p>
                      {!notif.isRead && <span className="w-3 h-3 bg-brand-green rounded-full"></span>}
                    </div>
                    <p className={`mt-1 ${notif.isRead ? 'text-slate-500' : 'text-slate-700'}`}>{notif.message}</p>
                    <p className="text-slate-400 text-sm mt-2">{new Date(notif.date).toLocaleString()}</p>
                  </div>
                </div>
              )) : (
                <p className="text-slate-500 text-center py-8">কোনো নোটিফিকেশন নেই</p>
              )}
            </div>
          </motion.div>
        );
      case 'leadership':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 md:space-y-8"
          >
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl md:rounded-[2.5rem] p-6 md:p-10 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-brand-gold/20 rounded-full -mr-24 -mt-24 md:-mr-32 md:-mt-32 blur-2xl md:blur-3xl" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 text-center md:text-left">
                <div>
                  <p className="text-brand-gold font-bold mb-1 md:mb-2 uppercase tracking-widest text-sm">বর্তমান লেভেল</p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 md:mb-4">{user?.rank || 'Member'}</h2>
                  <p className="text-slate-300 max-w-md text-base md:text-lg">আপনি চমৎকার কাজ করছেন! আপনার বর্তমান মেম্বার লিমিট: {user?.leaderLimit || 10} জন।</p>
                </div>
                <div className="w-24 h-24 md:w-32 md:h-32 bg-brand-gold/20 rounded-full flex items-center justify-center border-4 border-brand-gold/50 shrink-0">
                  <Award className="w-12 h-12 md:w-16 md:h-16 text-brand-gold" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {[
                { level: 'ব্রোঞ্জ', req: '১০ জন মেম্বার', status: 'সম্পন্ন', active: false },
                { level: 'সিলভার', req: '৫০ জন মেম্বার', status: 'বর্তমান', active: true },
                { level: 'গোল্ড', req: '২০০ জন মেম্বার', status: 'পরবর্তী লক্ষ্য', active: false },
              ].map((lvl, i) => (
                <div key={i} className={`p-6 md:p-8 rounded-3xl md:rounded-[2rem] border-2 transition-all ${
                  lvl.active ? 'bg-brand-gold/10 border-brand-gold shadow-lg shadow-brand-gold/10' : 'bg-white border-slate-100 shadow-sm'
                }`}>
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center mb-4 md:mb-6 ${
                    lvl.active ? 'bg-brand-gold text-slate-900' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <Award className="w-6 h-6 md:w-7 h-7" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-1 md:mb-2">{lvl.level}</h3>
                  <p className="text-sm md:text-base text-slate-500 font-medium mb-4 md:mb-6">{lvl.req}</p>
                  <span className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold ${
                    lvl.status === 'সম্পন্ন' ? 'bg-emerald-100 text-emerald-700' :
                    lvl.status === 'বর্তমান' ? 'bg-brand-gold text-slate-900' :
                    'bg-slate-100 text-slate-500'
                  }`}>{lvl.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'overview':
      default:
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 md:space-y-10"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 md:gap-6">
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-1 md:mb-2">স্বাগতম, {user?.name?.split(' ')[0] || 'লিডার'}!</h1>
                <p className="text-base md:text-xl text-slate-500">আজকের দিনটি আপনার সফলতার নতুন ধাপ হোক।</p>
              </div>
              <div className="flex items-center space-x-3 md:space-x-4">
                <div className="flex -space-x-2 md:-space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="Team" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <p className="text-xs md:text-sm font-bold text-slate-500">টিমে নতুন ৪ জন যুক্ত হয়েছে</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-5 md:p-8 rounded-2xl md:rounded-[2rem] border border-slate-100 shadow-[0_10px_30px_rgba(0,_0,_0,_0.05)] hover:shadow-[0_20px_40px_rgba(8,_112,_184,_0.1)] transition-all duration-300 transform-gpu hover:-translate-y-2 hover:rotate-1 group">
                  <div className={`w-10 h-10 md:w-14 md:h-14 ${stat.bg} rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <stat.icon className={`w-5 h-5 md:w-7 md:h-7 ${stat.color}`} />
                  </div>
                  <p className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest mb-1 md:mb-2">{stat.label}</p>
                  <p className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <div className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-[0_10px_30px_rgba(0,_0,_0,_0.05)] hover:shadow-[0_20px_40px_rgba(8,_112,_184,_0.1)] transition-all duration-300 transform-gpu hover:-translate-y-1">
                <h3 className="text-xl font-black text-slate-900 mb-6">মাসিক ইনকাম চার্ট</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }}
                      />
                      <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={4} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-[0_10px_30px_rgba(0,_0,_0,_0.05)] hover:shadow-[0_20px_40px_rgba(8,_112,_184,_0.1)] transition-all duration-300 transform-gpu hover:-translate-y-1">
                <h3 className="text-xl font-black text-slate-900 mb-6">টিম গ্রোথ চার্ট</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: '#f8fafc' }}
                      />
                      <Bar dataKey="team" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Progress & Live Sessions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              <div className="lg:col-span-2 bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm p-6 md:p-10 space-y-6 md:space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <h3 className="text-xl md:text-2xl font-black text-slate-900">লিডারশিপ প্রগ্রেস</h3>
                  <span className="px-3 py-1 md:px-4 md:py-1 bg-brand-gold/20 text-brand-gold rounded-full text-xs md:text-sm font-black">গোল্ড লেভেলে ৮০% বাকি</span>
                </div>
                <div className="space-y-6">
                  <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '20%' }}
                      className="h-full bg-brand-green rounded-full shadow-lg shadow-brand-green/20"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      { label: '৫০ জন ডিরেক্ট মেম্বার', done: true },
                      { label: '৫০০ জন টিম মেম্বার', done: false },
                      { label: '৫ জন সিলভার লিডার তৈরি', done: false },
                      { label: '১০টি ট্রেনিং সেশন সম্পন্ন', done: true },
                    ].map((task, i) => (
                      <div key={i} className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${task.done ? 'bg-brand-green text-white' : 'bg-slate-200 text-slate-400'}`}>
                          <CheckCircle className="w-4 h-4" />
                        </div>
                        <span className={`font-bold ${task.done ? 'text-slate-900' : 'text-slate-400'}`}>{task.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-brand-blue rounded-3xl md:rounded-[2.5rem] p-6 md:p-10 text-white space-y-6 md:space-y-8 relative overflow-hidden shadow-xl shadow-brand-blue/20">
                <div className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 bg-white/10 rounded-full -mr-16 -mt-16 md:-mr-24 md:-mt-24 blur-2xl md:blur-3xl" />
                <h3 className="text-xl md:text-2xl font-black">লাইভ সেশন নোটিফিকেশন</h3>
                <div className="space-y-4 md:space-y-6">
                  <div className="p-5 md:p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 space-y-2 md:space-y-3">
                    <div className="flex items-center space-x-2 text-brand-gold">
                      <Zap className="w-3 h-3 md:w-4 md:h-4 fill-current" />
                      <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">আজ রাত ৯:০০</span>
                    </div>
                    <h4 className="text-lg md:text-xl font-bold leading-tight">উইকলি লিডারশিপ মাস্টারক্লাস</h4>
                    <button className="w-full py-2.5 md:py-3 bg-white text-brand-blue rounded-xl font-black text-sm shadow-xl hover:scale-105 transition-transform">
                      জয়েন করুন
                    </button>
                  </div>
                  <div className="flex items-center space-x-3 md:space-x-4 p-3 md:p-4 bg-white/5 rounded-2xl border border-white/10">
                    <Calendar className="w-5 h-5 md:w-6 md:h-6 text-brand-gold shrink-0" />
                    <div>
                      <p className="text-[10px] md:text-xs font-bold text-white/60 uppercase tracking-widest">আগামীকাল রাত ৮:৩০</p>
                      <p className="font-bold text-sm md:text-base">ডিজিটাল মার্কেটিং ওয়ার্কশপ</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-80 shrink-0 space-y-6 md:space-y-8">
          <div className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
            <div className="p-6 md:p-10 text-center border-b border-slate-50">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-100 rounded-full mx-auto mb-4 md:mb-6 overflow-hidden ring-4 ring-brand-green/10">
                <img src={`https://i.pravatar.cc/150?u=${user?.id || '1'}`} alt="Profile" referrerPolicy="no-referrer" />
              </div>
              <h3 className="text-xl md:text-2xl font-black text-slate-900">{user?.name || 'ব্যবহারকারী নাম'}</h3>
              <p className="text-brand-green font-bold text-sm md:text-base">{user?.rank || 'Member'}</p>
            </div>
            <nav className="p-4 md:p-6 space-y-1 md:space-y-2">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${activeTab === 'overview' ? 'bg-brand-green/10 text-brand-green' : 'hover:bg-slate-50'}`}
              >
                <div className="flex items-center space-x-4">
                  <LayoutDashboard className={`w-5 h-5 ${activeTab === 'overview' ? 'text-brand-green' : 'text-slate-400 group-hover:text-brand-green'}`} />
                  <span className={`font-bold ${activeTab === 'overview' ? 'text-brand-green' : 'text-slate-600 group-hover:text-slate-900'}`}>ড্যাশবোর্ড</span>
                </div>
                <ChevronRight className={`w-4 h-4 ${activeTab === 'overview' ? 'text-brand-green' : 'text-slate-300 group-hover:text-brand-green'}`} />
              </button>
              
              {[
                { id: 'profile', icon: User, label: 'প্রোফাইল সেটআপ' },
                { id: 'team', icon: Users, label: 'টিম লিস্ট' },
                { id: 'income', icon: DollarSign, label: 'ইনকাম রিপোর্ট' },
                { id: 'withdraw', icon: CreditCard, label: 'উত্তোলন' },
                { id: 'notifications', icon: Bell, label: 'নোটিফিকেশন', badge: unreadCount },
                { id: 'leadership', icon: Award, label: 'লিডারশিপ লেভেল' },
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${activeTab === item.id ? 'bg-brand-green/10 text-brand-green' : 'hover:bg-slate-50'}`}
                >
                  <div className="flex items-center space-x-4">
                    <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-brand-green' : 'text-slate-400 group-hover:text-brand-green'}`} />
                    <span className={`font-bold ${activeTab === item.id ? 'text-brand-green' : 'text-slate-600 group-hover:text-slate-900'}`}>{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.badge > 0 && (
                      <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{item.badge}</span>
                    )}
                    <ChevronRight className={`w-4 h-4 ${activeTab === item.id ? 'text-brand-green' : 'text-slate-300 group-hover:text-brand-green'}`} />
                  </div>
                </button>
              ))}
              
              <Link 
                to="/training" 
                className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <BookOpen className="w-5 h-5 text-slate-400 group-hover:text-brand-green" />
                  <span className="font-bold text-slate-600 group-hover:text-slate-900">ট্রেনিং এক্সেস</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-brand-green" />
              </Link>
              {user?.role === 'admin' && (
                <Link 
                  to="/admin" 
                  className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-all group bg-red-50"
                >
                  <div className="flex items-center space-x-4">
                    <ShieldCheck className="w-5 h-5 text-red-400 group-hover:text-red-600" />
                    <span className="font-bold text-red-600 group-hover:text-red-700">অ্যাডমিন প্যানেল</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-red-300 group-hover:text-red-600" />
                </Link>
              )}
            </nav>
          </div>

            <div className="bg-brand-gold p-6 md:p-8 rounded-3xl md:rounded-[2.5rem] text-slate-900 space-y-4 md:space-y-6 relative overflow-hidden shadow-xl shadow-brand-gold/20">
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-white/20 rounded-full -mr-12 -mt-12 md:-mr-16 md:-mt-16 blur-xl md:blur-2xl" />
              <h4 className="text-lg md:text-xl font-black flex items-center space-x-2">
                <LinkIcon className="w-4 h-4 md:w-5 md:h-5" />
                <span>রেফার কোড</span>
              </h4>
              <div className="p-3 md:p-4 bg-white/30 backdrop-blur-md rounded-xl md:rounded-2xl border border-white/40 break-all font-mono text-xs md:text-sm font-bold text-center">
                {user?.referralCode || 'N/A'}
              </div>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(user?.referralCode || '');
                  toast.success('রেফার কোড কপি করা হয়েছে!');
                }}
                className="w-full py-3 md:py-4 bg-slate-900 text-white rounded-xl md:rounded-2xl font-black text-base md:text-lg shadow-xl hover:scale-105 transition-transform"
              >
                কোড কপি করুন
              </button>
            </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
