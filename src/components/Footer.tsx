import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 md:pt-16 pb-6 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <div className="space-y-4 md:space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-green rounded-lg md:rounded-xl flex items-center justify-center shadow-lg shadow-brand-green/20">
                <span className="text-white font-bold text-lg md:text-xl">FN</span>
              </div>
              <span className="text-xl md:text-2xl font-bold text-white">ফ্যামিলি নেটওয়ার্ক</span>
            </Link>
            <p className="text-sm md:text-base text-slate-400 leading-relaxed">
              একটি পরিবার, একটি নেটওয়ার্ক, অসীম সম্ভাবনা। আমরা বিশ্বাস করি প্রতিটি মানুষের মধ্যে একজন লিডার লুকিয়ে আছে।
            </p>
            <div className="flex space-x-3 md:space-x-4">
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-brand-green transition-colors">
                <Facebook className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-brand-blue transition-colors">
                <Instagram className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="w-8 h-8 md:w-10 md:h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-brand-gold transition-colors">
                <Twitter className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base md:text-lg mb-4 md:mb-6">দ্রুত লিংক</h3>
            <ul className="space-y-2 md:space-y-4 text-sm md:text-base">
              <li><Link to="/" className="hover:text-brand-gold transition-colors">হোম</Link></li>
              <li><Link to="/about" className="hover:text-brand-gold transition-colors">আমাদের সম্পর্কে</Link></li>
              <li><Link to="/how-it-works" className="hover:text-brand-gold transition-colors">কিভাবে কাজ করে</Link></li>
              <li><Link to="/income-system" className="hover:text-brand-gold transition-colors">ইনকাম সিস্টেম</Link></li>
              <li><Link to="/action-plan" className="hover:text-brand-gold transition-colors">অ্যাকশন প্ল্যান</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold text-base md:text-lg mb-4 md:mb-6">রিসোর্স</h3>
            <ul className="space-y-2 md:space-y-4 text-sm md:text-base">
              <li><Link to="/training" className="hover:text-brand-gold transition-colors">ট্রেনিং মডিউল</Link></li>
              <li><Link to="/success-stories" className="hover:text-brand-gold transition-colors">সফলতার গল্প</Link></li>
              <li><Link to="/faq" className="hover:text-brand-gold transition-colors">সাধারণ জিজ্ঞাসা</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">গোপনীয়তা নীতি</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">শর্তাবলী</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-base md:text-lg mb-4 md:mb-6">যোগাযোগ</h3>
            <ul className="space-y-2 md:space-y-4 text-sm md:text-base">
              <li className="flex items-start space-x-2 md:space-x-3">
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-brand-gold shrink-0 mt-0.5" />
                <span>ঢাকা, বাংলাদেশ</span>
              </li>
              <li className="flex items-center space-x-2 md:space-x-3">
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-brand-gold shrink-0" />
                <span>01407361122</span>
              </li>
              <li className="flex items-center space-x-2 md:space-x-3">
                <Mail className="w-4 h-4 md:w-5 md:h-5 text-brand-gold shrink-0" />
                <span className="break-all">carefamilynetwork@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center md:text-left">
          <p className="text-xs md:text-sm text-slate-500">
            © ২০২৬ ফ্যামিলি নেটওয়ার্ক। সর্বস্বত্ব সংরক্ষিত। সোহেল রানা কর্তৃক নির্মিত।
          </p>
          <div className="flex items-center space-x-4 md:space-x-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Bkash_logo.png/1200px-Bkash_logo.png" alt="bKash" className="h-4 md:h-6 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Nagad_logo.png/1200px-Nagad_logo.png" alt="Nagad" className="h-4 md:h-6 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/MasterCard_Logo.svg/1200px-MasterCard_Logo.svg.png" alt="Mastercard" className="h-4 md:h-6 grayscale hover:grayscale-0 transition-all" />
          </div>
        </div>
      </div>
    </footer>
  );
};
