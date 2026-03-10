import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  DollarSign, 
  ShoppingCart, 
  MessageSquare, 
  Settings,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const SellerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-2">
            <Link to="/seller/dashboard" className="flex items-center space-x-3 px-4 py-3 bg-brand-green text-white rounded-xl font-bold">
              <LayoutDashboard className="w-5 h-5" />
              <span>Overview</span>
            </Link>
            <Link to="/seller/products" className="flex items-center space-x-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
              <Package className="w-5 h-5" />
              <span>My Products</span>
            </Link>
            <Link to="/seller/add-product" className="flex items-center space-x-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
              <PlusCircle className="w-5 h-5" />
              <span>Add Product</span>
            </Link>
            <Link to="/seller/orders" className="flex items-center space-x-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
              <ShoppingCart className="w-5 h-5" />
              <span>Orders</span>
            </Link>
            <Link to="/seller/earnings" className="flex items-center space-x-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
              <DollarSign className="w-5 h-5" />
              <span>Earnings</span>
            </Link>
            <Link to="/seller/messages" className="flex items-center space-x-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl transition-all">
              <MessageSquare className="w-5 h-5" />
              <span>Messages</span>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Seller Dashboard</h1>
            <Link to="/seller/add-product" className="btn-primary flex items-center space-x-2">
              <PlusCircle className="w-5 h-5" />
              <span>Add New Product</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Total Sales', value: '৳45,200', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Orders', value: '28', icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Products', value: '12', icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
              { label: 'Earnings', value: '৳38,400', icon: DollarSign, color: 'text-brand-gold', bg: 'bg-brand-gold/10' },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className={`${stat.bg} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
              <h3 className="font-bold text-lg mb-6">Recent Orders</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-white rounded-lg border border-slate-200" />
                      <div>
                        <p className="font-bold text-sm">Order #FN-293{i}</p>
                        <p className="text-xs text-slate-500">2 items • ৳1,200</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded-lg uppercase">New</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
              <h3 className="font-bold text-lg mb-6">Top Products</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-white rounded-lg border border-slate-200" />
                      <div>
                        <p className="font-bold text-sm">Organic Turmeric</p>
                        <p className="text-xs text-slate-500">15 sales this week</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
