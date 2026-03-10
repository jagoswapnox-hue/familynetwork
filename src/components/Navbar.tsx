import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Heart, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { language, toggleLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center shadow-lg shadow-brand-green/20">
              <span className="text-white font-bold text-xl">FN</span>
            </div>
            <span className="text-2xl font-bold text-slate-900 hidden sm:block">ফ্যামিলি নেটওয়ার্ক</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8 ml-8">
            <Link to="/" className="text-sm font-bold text-slate-600 hover:text-brand-green transition-colors">{language === 'en' ? 'Home' : 'হোম'}</Link>
            <Link to="/about" className="text-sm font-bold text-slate-600 hover:text-brand-green transition-colors">{language === 'en' ? 'About Us' : 'আমাদের সম্পর্কে'}</Link>
            <Link to="/how-it-works" className="text-sm font-bold text-slate-600 hover:text-brand-green transition-colors">{language === 'en' ? 'How it Works' : 'কিভাবে কাজ করে'}</Link>
            <Link to="/income-system" className="text-sm font-bold text-slate-600 hover:text-brand-green transition-colors">{language === 'en' ? 'Income System' : 'ইনকাম সিস্টেম'}</Link>
            <Link to="/action-plan" className="text-sm font-bold text-slate-600 hover:text-brand-green transition-colors">{language === 'en' ? '30 Days Plan' : '৩০ দিনের প্ল্যান'}</Link>
            <Link to="/training" className="text-sm font-bold text-slate-600 hover:text-brand-green transition-colors">{language === 'en' ? 'Training' : 'ট্রেনিং'}</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleLanguage} 
              className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors text-sm font-bold text-slate-700"
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'BN' : 'EN'}</span>
            </button>
            <div className="hidden md:flex items-center space-x-4 border-l pl-4 ml-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <Link to="/dashboard" className="text-sm font-bold text-brand-blue hover:underline">
                    {language === 'en' ? 'Dashboard' : 'ড্যাশবোর্ড'}
                  </Link>
                  <button onClick={logout} className="text-sm font-bold text-red-600 hover:text-red-700">
                    {language === 'en' ? 'Logout' : 'লগআউট'}
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-bold text-slate-700 hover:text-brand-green">{language === 'en' ? 'Login' : 'লগইন'}</Link>
                  <Link to="/register" className="btn-primary text-sm shadow-lg shadow-brand-green/20">{language === 'en' ? 'Join Now' : 'এখনই যোগ দিন'}</Link>
                </>
              )}
            </div>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-bold text-slate-700 border-b border-slate-50">{language === 'en' ? 'Home' : 'হোম'}</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-bold text-slate-700 border-b border-slate-50">{language === 'en' ? 'About Us' : 'আমাদের সম্পর্কে'}</Link>
              <Link to="/how-it-works" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-bold text-slate-700 border-b border-slate-50">{language === 'en' ? 'How it Works' : 'কিভাবে কাজ করে'}</Link>
              <Link to="/income-system" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-bold text-slate-700 border-b border-slate-50">{language === 'en' ? 'Income System' : 'ইনকাম সিস্টেম'}</Link>
              <Link to="/action-plan" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-bold text-slate-700 border-b border-slate-50">{language === 'en' ? '30 Days Plan' : '৩০ দিনের প্ল্যান'}</Link>
              <Link to="/training" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-bold text-slate-700 border-b border-slate-50">{language === 'en' ? 'Training' : 'ট্রেনিং'}</Link>
              
              {user ? (
                <div className="pt-4 space-y-3">
                  <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="block w-full text-center py-3 bg-brand-blue text-white rounded-xl font-black text-lg shadow-lg shadow-brand-blue/20">{language === 'en' ? 'Dashboard' : 'ড্যাশবোর্ড'}</Link>
                  <button onClick={() => { logout(); setIsMenuOpen(false); }} className="block w-full text-center py-3 text-red-600 font-bold text-base">{language === 'en' ? 'Logout' : 'লগআউট'}</button>
                </div>
              ) : (
                <div className="pt-4 space-y-3">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block w-full text-center py-3 border border-slate-200 rounded-xl font-bold text-base">{language === 'en' ? 'Login' : 'লগইন'}</Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="block w-full text-center py-3 bg-brand-green text-white rounded-xl font-black text-lg shadow-lg shadow-brand-green/20">{language === 'en' ? 'Join Now' : 'এখনই যোগ দিন'}</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
