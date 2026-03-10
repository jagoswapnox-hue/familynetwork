import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  Package, 
  Layers, 
  Ticket, 
  Image as ImageIcon, 
  Settings, 
  CreditCard,
  LogOut,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  DollarSign,
  UserCheck,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';

export const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [stats, setStats] = React.useState<any>(null);

  React.useEffect(() => {
    fetch('/api/admin/stats', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('fn_token')}` }
    }).then(res => res.json()).then(setStats);
  }, []);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Users, label: 'User Management', path: '/admin/users' },
    { icon: UserCheck, label: 'Seller Verification', path: '/admin/sellers' },
    { icon: Package, label: 'Product Control', path: '/admin/products' },
    { icon: Layers, label: 'Categories', path: '/admin/categories' },
    { icon: ShoppingBag, label: 'Order Management', path: '/admin/orders' },
    { icon: CreditCard, label: 'Financial Control', path: '/admin/finance' },
    { icon: Ticket, label: 'Coupon System', path: '/admin/coupons' },
    { icon: ImageIcon, label: 'Banner Management', path: '/admin/banners' },
    { icon: Settings, label: 'Platform Settings', path: '/admin/settings' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Admin Sidebar */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-xl">
            <div className="p-8 text-center border-b border-white/10">
              <div className="w-20 h-20 bg-brand-gold rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-900 text-3xl font-bold">
                A
              </div>
              <h3 className="font-bold text-xl text-white">Admin Panel</h3>
              <p className="text-brand-gold-light/60 text-sm">Family Network Control</p>
            </div>
            <nav className="p-4">
              {menuItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all mb-1 ${
                    location.pathname === item.path 
                      ? 'bg-brand-gold text-slate-900 font-bold' 
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-30" />
                </Link>
              ))}
              <button 
                onClick={logout}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all mt-4"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-bold">Logout</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Admin Content */}
        <main className="flex-1 space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-slate-900">System Overview</h1>
            <div className="flex items-center space-x-2 text-sm text-slate-500">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span>System Live</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Total Revenue', value: stats?.totalRevenue?.sum ? `৳${stats.totalRevenue.sum}` : '৳0', icon: DollarSign, trend: '+12.5%', isUp: true },
              { label: 'Active Sellers', value: stats?.totalSellers?.count || '0', icon: UserCheck, trend: '+3', isUp: true },
              { label: 'Total Products', value: stats?.totalProducts?.count || '0', icon: Package, trend: '+18', isUp: true },
              { label: 'Total Customers', value: stats?.totalUsers?.count || '0', icon: Users, trend: '+42', isUp: true },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-green">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className={`flex items-center text-xs font-bold ${stat.isUp ? 'text-emerald-600' : 'text-red-600'}`}>
                    {stat.isUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                    {stat.trend}
                  </div>
                </div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Recent Activity & Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-lg text-slate-900">Pending Product Approvals</h3>
                <Link to="/admin/products" className="text-brand-green text-sm font-bold hover:underline">View All</Link>
              </div>
              <div className="p-6 space-y-4">
                {[
                  { name: 'Organic Honey Jar', seller: 'Village Farms', date: '2 hours ago' },
                  { name: 'Handmade Clay Pot', seller: 'Artisan Hub', date: '5 hours ago' },
                  { name: 'Pure Mustard Oil', seller: 'Rural Spices', date: '1 day ago' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white rounded-xl border border-slate-200" />
                      <div>
                        <p className="font-bold text-slate-900">{item.name}</p>
                        <p className="text-xs text-slate-500">by {item.seller} • {item.date}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-lg hover:bg-emerald-600 transition-colors">Approve</button>
                      <button className="px-3 py-1.5 bg-slate-200 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-300 transition-colors">Review</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
              <h3 className="font-bold text-lg text-slate-900 mb-6">System Alerts</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-amber-900">Withdrawal Request</p>
                    <p className="text-xs text-amber-700">5 sellers requested withdrawals totaling ৳12,500</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <Users className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-blue-900">New Seller Signups</p>
                    <p className="text-xs text-blue-700">3 new sellers are waiting for verification</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
