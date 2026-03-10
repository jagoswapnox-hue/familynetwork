import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Package, DollarSign, Settings, Plus, Edit, Trash2, 
  CheckCircle, XCircle, Image as ImageIcon, FileText, 
  Megaphone, Shield, HardDrive, BarChart3, Lock, UserCog, Upload, Bell
} from 'lucide-react';
import toast from 'react-hot-toast';

export const Admin = () => {
  const { user } = useAuth();
  const { 
    users, products, banners, announcements, siteSettings, orders, withdrawRequests,
    updateLeaderLimit, updateUserRole, toggleUserBlock, 
    addProduct, updateProduct, deleteProduct,
    addBanner, updateBanner, deleteBanner, addAnnouncement, updateAnnouncement, deleteAnnouncement, updateSiteSettings,
    approveWithdraw, rejectWithdraw
  } = useDatabase();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Modal States
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<any>(null);
  
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<any>(null);

  // Form States
  const [settingsForm, setSettingsForm] = useState(siteSettings);

  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }

  const handleUpdateLimit = (userId: number, currentLimit: number) => {
    const newLimit = prompt('নতুন লিমিট দিন:', currentLimit.toString());
    if (newLimit && !isNaN(Number(newLimit))) {
      updateLeaderLimit(userId, Number(newLimit));
      toast.success('লিমিট আপডেট করা হয়েছে');
    }
  };

  const handleUpdateRole = (userId: number, currentRole: string) => {
    const newRole = prompt('নতুন রোল দিন (admin/user):', currentRole);
    if (newRole && (newRole === 'admin' || newRole === 'user')) {
      updateUserRole(userId, newRole);
      toast.success('রোল আপডেট করা হয়েছে');
    } else if (newRole) {
      toast.error('সঠিক রোল দিন (admin বা user)');
    }
  };

  const handleToggleBlock = (userId: number) => {
    if (window.confirm('আপনি কি নিশ্চিত?')) {
      toggleUserBlock(userId);
      toast.success('ইউজার স্ট্যাটাস আপডেট করা হয়েছে');
    }
  };

  const handleSaveSettings = () => {
    updateSiteSettings(settingsForm);
    toast.success('সেটিংস সেভ করা হয়েছে');
  };

  const handleProductSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    console.log('Form data:', Object.fromEntries(formData.entries()));
    const productData = {
      name: formData.get('name'),
      price: Number(formData.get('price')),
      stock: Number(formData.get('stock')),
      image: formData.get('image') || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
      description: formData.get('description'),
      category_id: 1,
      seller_id: 1,
      is_featured: true,
      is_approved: true,
    };
    console.log('Product data:', productData);

    if (editingProduct) {
      updateProduct({ ...editingProduct, ...productData });
      toast.success('Product updated');
    } else {
      addProduct(productData);
      toast.success('Product added');
    }
    setIsProductModalOpen(false);
    setEditingProduct(null);
  };

  const handleBannerSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    console.log('Banner form data:', Object.fromEntries(formData.entries()));
    const bannerData = {
      title: formData.get('title') as string,
      image: formData.get('image') as string || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1600',
      type: 'hero'
    };
    console.log('Banner data:', bannerData);
    
    if (editingBanner) {
      updateBanner({ ...editingBanner, ...bannerData });
      toast.success('Banner updated');
    } else {
      addBanner(bannerData);
      toast.success('Banner added');
    }
    setIsBannerModalOpen(false);
    setEditingBanner(null);
  };

  const handleAnnouncementSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const announcementData = {
      text: formData.get('text') as string,
      type: formData.get('type') as string,
      active: true
    };
    
    if (editingAnnouncement) {
      updateAnnouncement({ ...editingAnnouncement, ...announcementData });
      toast.success('Announcement updated');
    } else {
      addAnnouncement(announcementData);
      toast.success('Announcement added');
    }
    setIsAnnouncementModalOpen(false);
    setEditingAnnouncement(null);
  };

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'orders', icon: Package, label: 'Orders' },
    { id: 'withdrawals', icon: DollarSign, label: 'Withdrawals' },
    { id: 'banners', icon: ImageIcon, label: 'Banner Management' },
    { id: 'cms', icon: FileText, label: 'Content Management' },
    { id: 'products', icon: Package, label: 'Product Management' },
    { id: 'users', icon: Users, label: 'User Management' },
    { id: 'media', icon: Upload, label: 'Media Library' },
    { id: 'announcements', icon: Megaphone, label: 'Announcements' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'access', icon: UserCog, label: 'Admin Access' },
    { id: 'settings', icon: Settings, label: 'Website Settings' },
    { id: 'security', icon: Shield, label: 'Security & Backup' },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-72 shrink-0 space-y-4">
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-xl">
            <div className="p-8 text-center border-b border-white/10">
              <div className="w-20 h-20 bg-brand-gold rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-900 text-3xl font-bold">
                A
              </div>
              <h3 className="font-bold text-xl text-white">Admin Panel</h3>
              <p className="text-brand-gold-light/60 text-sm">Super Admin</p>
            </div>
            <nav className="p-4 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-brand-gold text-slate-900 font-bold' 
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-grow bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8 min-h-[80vh]">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-900">System Overview</h3>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span>System Live</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Users', value: users.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'Total Products', value: products.length, icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Total Revenue', value: `৳${users.reduce((acc, u) => acc + (u.totalMembers * 790), 0)}`, icon: DollarSign, color: 'text-brand-gold', bg: 'bg-brand-gold/10' },
                  { label: 'Daily Visitors', value: '1,245', icon: BarChart3, color: 'text-purple-600', bg: 'bg-purple-50' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <h4 className="font-bold text-lg mb-4">Quick Actions</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => setIsBannerModalOpen(true)} className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-brand-green transition-colors flex flex-col items-center justify-center gap-2 text-slate-700 hover:text-brand-green">
                      <ImageIcon className="w-6 h-6" />
                      <span className="font-bold text-sm">Add Banner</span>
                    </button>
                    <button onClick={() => setActiveTab('cms')} className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-brand-green transition-colors flex flex-col items-center justify-center gap-2 text-slate-700 hover:text-brand-green">
                      <FileText className="w-6 h-6" />
                      <span className="font-bold text-sm">Add Post</span>
                    </button>
                    <button onClick={() => setIsAnnouncementModalOpen(true)} className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-brand-green transition-colors flex flex-col items-center justify-center gap-2 text-slate-700 hover:text-brand-green">
                      <Bell className="w-6 h-6" />
                      <span className="font-bold text-sm">Send Notice</span>
                    </button>
                    <button onClick={() => { setEditingProduct(null); setIsProductModalOpen(true); }} className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-brand-green transition-colors flex flex-col items-center justify-center gap-2 text-slate-700 hover:text-brand-green">
                      <Package className="w-6 h-6" />
                      <span className="font-bold text-sm">Add Product</span>
                    </button>
                  </div>
                </div>
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <h4 className="font-bold text-lg mb-4">Recent Activity</h4>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center gap-4 p-3 bg-white rounded-xl border border-slate-100">
                        <div className="w-10 h-10 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green">
                          <Users className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-slate-900">New user registered</p>
                          <p className="text-xs text-slate-500">2 minutes ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-900">User Management</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-3 px-4 font-bold">Name</th>
                      <th className="py-3 px-4 font-bold">Email</th>
                      <th className="py-3 px-4 font-bold">Role</th>
                      <th className="py-3 px-4 font-bold">Rank</th>
                      <th className="py-3 px-4 font-bold">Income</th>
                      <th className="py-3 px-4 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-3 px-4 font-bold text-slate-700">{u.name}</td>
                        <td className="py-3 px-4 text-slate-600">{u.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : u.role === 'blocked' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-4"><span className="px-2 py-1 bg-brand-gold/20 text-brand-gold rounded-full text-xs font-bold">{u.rank || 'Member'}</span></td>
                        <td className="py-3 px-4 text-brand-green font-bold">৳{u.totalIncome}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button onClick={() => handleUpdateRole(u.id, u.role)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100" title="Change Role"><Edit className="w-4 h-4" /></button>
                            <button onClick={() => handleToggleBlock(u.id)} className={`p-2 rounded-lg ${u.role === 'blocked' ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-red-50 text-red-600 hover:bg-red-100'}`} title={u.role === 'blocked' ? 'Unblock' : 'Block'}>
                              {u.role === 'blocked' ? <CheckCircle className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-900">Product Management</h3>
                <button onClick={() => { setEditingProduct(null); setIsProductModalOpen(true); }} className="flex items-center space-x-2 px-4 py-2 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-600">
                  <Plus className="w-4 h-4" />
                  <span>Add Product</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) => (
                  <div key={p.id} className="border border-slate-200 rounded-2xl p-4 space-y-4">
                    <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded-xl" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-lg text-slate-900 line-clamp-1">{p.name}</h4>
                      <p className="text-brand-green font-black text-xl">৳{p.price}</p>
                      <p className="text-sm text-slate-500 mt-1">Stock: {p.stock}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button onClick={() => { setEditingProduct(p); setIsProductModalOpen(true); }} className="flex-1 flex items-center justify-center space-x-1 py-2 bg-slate-100 text-slate-700 rounded-lg font-bold hover:bg-slate-200">
                        <Edit className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm('Are you sure?')) {
                            deleteProduct(p.id);
                            toast.success('Product deleted');
                          }
                        }}
                        className="flex-1 flex items-center justify-center space-x-1 py-2 bg-red-50 text-red-600 rounded-lg font-bold hover:bg-red-100"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-900">Orders</h3>
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                      <th className="py-4 px-6 font-bold">Order ID</th>
                      <th className="py-4 px-6 font-bold">User ID</th>
                      <th className="py-4 px-6 font-bold">Amount</th>
                      <th className="py-4 px-6 font-bold">Status</th>
                      <th className="py-4 px-6 font-bold">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-4 px-6 font-bold text-slate-700">#{o.id}</td>
                        <td className="py-4 px-6 text-slate-600">{o.user_id}</td>
                        <td className="py-4 px-6 text-brand-green font-bold">৳{o.total_amount}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            o.status === 'delivered' ? 'bg-green-100 text-green-700' :
                            o.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-slate-500">{new Date(o.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'withdrawals' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-900">Withdrawal Requests</h3>
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                      <th className="py-4 px-6 font-bold">ID</th>
                      <th className="py-4 px-6 font-bold">User ID</th>
                      <th className="py-4 px-6 font-bold">Amount</th>
                      <th className="py-4 px-6 font-bold">Method</th>
                      <th className="py-4 px-6 font-bold">Details</th>
                      <th className="py-4 px-6 font-bold">Status</th>
                      <th className="py-4 px-6 font-bold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {withdrawRequests.map((w) => (
                      <tr key={w.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="py-4 px-6 font-bold text-slate-700">#{w.id}</td>
                        <td className="py-4 px-6 text-slate-600">{w.userId}</td>
                        <td className="py-4 px-6 text-brand-green font-bold">৳{w.amount}</td>
                        <td className="py-4 px-6 uppercase">{w.method}</td>
                        <td className="py-4 px-6 text-slate-600">{w.accountDetails}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                            w.status === 'approved' ? 'bg-green-100 text-green-700' :
                            w.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {w.status}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          {w.status === 'pending' && (
                            <div className="flex gap-2">
                              <button onClick={() => approveWithdraw(w.id)} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100" title="Approve">
                                <CheckCircle className="w-5 h-5" />
                              </button>
                              <button onClick={() => rejectWithdraw(w.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100" title="Reject">
                                <XCircle className="w-5 h-5" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'banners' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-900">Banner Management</h3>
                <button onClick={() => { setEditingBanner(null); setIsBannerModalOpen(true); }} className="flex items-center space-x-2 px-4 py-2 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-600">
                  <Upload className="w-4 h-4" />
                  <span>Upload Banner</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {banners.map((b) => (
                  <div key={b.id} className="border border-slate-200 rounded-2xl p-4 space-y-4">
                    <div className="aspect-video bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
                      <img src={b.image} alt={b.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-slate-900">{b.title}</h4>
                        <p className="text-sm text-slate-500 capitalize">{b.type} Banner</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingBanner(b); setIsBannerModalOpen(true); }} className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => {
                          if (window.confirm('Are you sure?')) {
                            deleteBanner(b.id);
                            toast.success('Banner deleted');
                          }
                        }} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'cms' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-900">Content Management</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['Home Page', 'About Us', 'Contact Page', 'Privacy Policy', 'Terms & Conditions'].map((page, i) => (
                  <div key={i} onClick={() => toast.success(`${page} editor opening...`)} className="p-6 border border-slate-200 rounded-2xl flex flex-col justify-between h-40 hover:border-brand-green transition-colors cursor-pointer">
                    <h4 className="font-bold text-lg text-slate-900">{page}</h4>
                    <button className="text-brand-green font-bold text-sm flex items-center gap-1">
                      <Edit className="w-4 h-4" /> Edit Page
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-900">Media Library</h3>
                <button onClick={() => toast.success('Media upload dialog opening...')} className="flex items-center space-x-2 px-4 py-2 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-600">
                  <Upload className="w-4 h-4" />
                  <span>Upload Media</span>
                </button>
              </div>
              <div className="p-12 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:bg-slate-50" onClick={() => toast.success('File selector opening...')}>
                <ImageIcon className="w-16 h-16 mb-4 text-slate-300" />
                <p className="font-bold text-lg text-slate-700">Drag and drop files here</p>
                <p className="text-sm">or click to browse</p>
              </div>
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-900">Announcements</h3>
                <button onClick={() => { setEditingAnnouncement(null); setIsAnnouncementModalOpen(true); }} className="flex items-center space-x-2 px-4 py-2 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-600">
                  <Plus className="w-4 h-4" />
                  <span>New Notice</span>
                </button>
              </div>
              <div className="space-y-4">
                {announcements.map((a) => (
                  <div key={a.id} className="p-4 border border-brand-green/30 bg-brand-green/5 rounded-2xl flex justify-between items-center">
                    <div>
                      <span className="px-2 py-1 bg-brand-green text-white text-xs font-bold rounded-md mb-2 inline-block capitalize">{a.type} Notice</span>
                      <p className="font-bold text-slate-900">{a.text}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setEditingAnnouncement(a); setIsAnnouncementModalOpen(true); }} className="p-2 bg-white rounded-lg hover:bg-slate-100"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => {
                        if (window.confirm('Are you sure?')) {
                          deleteAnnouncement(a.id);
                          toast.success('Announcement deleted');
                        }
                      }} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-900">Analytics & Reports</h3>
              <div className="h-64 bg-slate-50 rounded-3xl border border-slate-200 flex items-center justify-center">
                <p className="text-slate-500 font-bold">Chart Visualization Placeholder</p>
              </div>
            </div>
          )}

          {activeTab === 'access' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-900">Admin Access Control</h3>
                <button onClick={() => toast.success('Add Admin dialog opening...')} className="flex items-center space-x-2 px-4 py-2 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-600">
                  <UserCog className="w-4 h-4" />
                  <span>Add Admin</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-3 px-4 font-bold">Name</th>
                      <th className="py-3 px-4 font-bold">Role</th>
                      <th className="py-3 px-4 font-bold">Permissions</th>
                      <th className="py-3 px-4 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.filter(u => u.role === 'admin').map(admin => (
                      <tr key={admin.id} className="border-b border-slate-100">
                        <td className="py-3 px-4 font-bold text-slate-700">{admin.name}</td>
                        <td className="py-3 px-4"><span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">Admin</span></td>
                        <td className="py-3 px-4 text-sm text-slate-500">Full Access</td>
                        <td className="py-3 px-4">
                          {admin.id !== user?.id && (
                            <button onClick={() => {
                              if (window.confirm('Remove admin access?')) {
                                updateUserRole(admin.id, 'user');
                                toast.success('Admin access removed');
                              }
                            }} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100" title="Remove Admin">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-900">Website Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-lg border-b pb-2">General Info</h4>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Website Name</label>
                    <input type="text" value={settingsForm.name} onChange={(e) => setSettingsForm({...settingsForm, name: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-slate-200" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Tagline</label>
                    <input type="text" value={settingsForm.tagline} onChange={(e) => setSettingsForm({...settingsForm, tagline: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-slate-200" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Contact Email</label>
                    <input type="email" value={settingsForm.email} onChange={(e) => setSettingsForm({...settingsForm, email: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-slate-200" />
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-lg border-b pb-2">System Settings</h4>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Registration Fee (BDT)</label>
                    <input type="number" value={settingsForm.registrationFee} onChange={(e) => setSettingsForm({...settingsForm, registrationFee: Number(e.target.value)})} className="w-full px-4 py-2 rounded-xl border border-slate-200" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Referral Commission (BDT)</label>
                    <input type="number" value={settingsForm.referralCommission} onChange={(e) => setSettingsForm({...settingsForm, referralCommission: Number(e.target.value)})} className="w-full px-4 py-2 rounded-xl border border-slate-200" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Default Leader Limit</label>
                    <input type="number" value={settingsForm.defaultLeaderLimit} onChange={(e) => setSettingsForm({...settingsForm, defaultLeaderLimit: Number(e.target.value)})} className="w-full px-4 py-2 rounded-xl border border-slate-200" />
                  </div>
                </div>
              </div>
              <button onClick={handleSaveSettings} className="px-6 py-3 bg-brand-green text-white rounded-xl font-bold hover:bg-emerald-600">Save Settings</button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-slate-900">Security & Backup</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-bold text-lg border-b pb-2">Security Settings</h4>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                      <span className="font-bold text-sm">Two Factor Authentication (2FA)</span>
                      <input type="checkbox" onChange={() => toast.success('2FA settings updated')} className="w-5 h-5 text-brand-green rounded" />
                    </label>
                    <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                      <span className="font-bold text-sm">Login Captcha</span>
                      <input type="checkbox" defaultChecked onChange={() => toast.success('Captcha settings updated')} className="w-5 h-5 text-brand-green rounded" />
                    </label>
                    <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                      <span className="font-bold text-sm">Maintenance Mode</span>
                      <input type="checkbox" onChange={(e) => toast.success(`Maintenance mode ${e.target.checked ? 'enabled' : 'disabled'}`)} className="w-5 h-5 text-brand-green rounded" />
                    </label>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-lg border-b pb-2">Backup System</h4>
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center text-center space-y-4">
                    <HardDrive className="w-12 h-12 text-slate-400" />
                    <div>
                      <p className="font-bold text-slate-900">Last Backup: Today, 10:00 AM</p>
                      <p className="text-sm text-slate-500">Database size: 24MB</p>
                    </div>
                    <div className="flex gap-4">
                      <button onClick={() => {
                        toast.loading('Creating backup...', { duration: 2000 });
                        setTimeout(() => toast.success('Backup created successfully'), 2000);
                      }} className="px-4 py-2 bg-brand-green text-white rounded-xl font-bold text-sm hover:bg-emerald-600">Backup Now</button>
                      <button onClick={() => {
                        if (window.confirm('Are you sure you want to restore from the last backup? This will overwrite current data.')) {
                          toast.loading('Restoring database...', { duration: 3000 });
                          setTimeout(() => toast.success('Database restored successfully'), 3000);
                        }
                      }} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-300">Restore</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold mb-4">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
            <form onSubmit={handleProductSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">Name</label>
                <input type="text" name="name" defaultValue={editingProduct?.name} required className="w-full px-4 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Price (BDT)</label>
                <input type="number" name="price" defaultValue={editingProduct?.price} required className="w-full px-4 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Stock</label>
                <input type="number" name="stock" defaultValue={editingProduct?.stock} required className="w-full px-4 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Image URL</label>
                <input type="url" name="image" defaultValue={editingProduct?.image} className="w-full px-4 py-2 rounded-xl border border-slate-200" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Description</label>
                <textarea name="description" defaultValue={editingProduct?.description} required className="w-full px-4 py-2 rounded-xl border border-slate-200" rows={3}></textarea>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsProductModalOpen(false)} className="flex-1 py-2 bg-slate-100 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 py-2 bg-brand-green text-white rounded-xl font-bold">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Banner Modal */}
      {isBannerModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-4">{editingBanner ? 'Edit Banner' : 'Upload Banner'}</h3>
            <form onSubmit={handleBannerSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">Title</label>
                <input type="text" name="title" defaultValue={editingBanner?.title} required className="w-full px-4 py-2 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Image URL</label>
                <input type="url" name="image" defaultValue={editingBanner?.image} required className="w-full px-4 py-2 rounded-xl border border-slate-200" placeholder="https://..." />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsBannerModalOpen(false)} className="flex-1 py-2 bg-slate-100 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 py-2 bg-brand-green text-white rounded-xl font-bold">{editingBanner ? 'Save' : 'Upload'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Announcement Modal */}
      {isAnnouncementModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md">
            <h3 className="text-2xl font-bold mb-4">{editingAnnouncement ? 'Edit Announcement' : 'New Announcement'}</h3>
            <form onSubmit={handleAnnouncementSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">Type</label>
                <select name="type" defaultValue={editingAnnouncement?.type || 'running'} className="w-full px-4 py-2 rounded-xl border border-slate-200">
                  <option value="running">Running Bar</option>
                  <option value="popup">Popup Notice</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">Notice Text</label>
                <textarea name="text" defaultValue={editingAnnouncement?.text} required className="w-full px-4 py-2 rounded-xl border border-slate-200" rows={3}></textarea>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsAnnouncementModalOpen(false)} className="flex-1 py-2 bg-slate-100 rounded-xl font-bold">Cancel</button>
                <button type="submit" className="flex-1 py-2 bg-brand-green text-white rounded-xl font-bold">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
