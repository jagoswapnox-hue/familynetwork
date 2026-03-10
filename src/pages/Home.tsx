import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Target, Zap, Heart, Award, CheckCircle, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useDatabase } from '../context/DatabaseContext';

const banners = [
  {
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1920",
    tagline: "একটি পরিবার, একটি নেটওয়ার্ক, অসীম সম্ভাবনা",
    title: "শুধু ইনকাম নয় — দক্ষতা, নেতৃত্ব ও আত্মবিশ্বাস গড়ে তোলার একটি প্ল্যাটফর্ম",
    subtitle: "ফ্যামিলি নেটওয়ার্কের সাথে আপনার জীবনের নতুন অধ্যায় শুরু করুন। আমরা বিশ্বাস করি প্রতিটি মানুষের মধ্যে একজন লিডার লুকিয়ে আছে।"
  },
  {
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1920",
    tagline: "প্রফেশনাল স্কিল ডেভেলপমেন্ট",
    title: "আপনার ক্যারিয়ারকে নিয়ে যান নতুন উচ্চতায়",
    subtitle: "ডিজিটাল মার্কেটিং, লিডারশিপ এবং কমিউনিকেশন স্কিল শিখে নিজেকে প্রস্তুত করুন আগামী দিনের জন্য।"
  },
  {
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=1920",
    tagline: "সাপোর্টিভ কমিউনিটি",
    title: "একা নয়, আমরা সবাই মিলে জয়ের পথে এগিয়ে যাই",
    subtitle: "আমাদের শক্তিশালী নেটওয়ার্কের অংশ হোন, যেখানে সবাই সবাইকে সাহায্য করে এবং একসাথে বেড়ে ওঠে।"
  }
];

export const Home = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const { products } = useDatabase();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center overflow-hidden bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBanner}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={banners[currentBanner].image} 
              alt="Professional Banner" 
              className="w-full h-full object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/60 to-slate-900" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentBanner}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <span className="inline-block px-3 py-1.5 md:px-5 md:py-2 bg-brand-green/20 text-brand-green rounded-full text-xs md:text-sm font-bold mb-4 md:mb-6 border border-brand-green/30 backdrop-blur-sm">
                {banners[currentBanner].tagline}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6 leading-tight drop-shadow-lg">
                {banners[currentBanner].title.split('আত্মবিশ্বাস').map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && <span className="text-brand-gold">আত্মবিশ্বাস</span>}
                  </React.Fragment>
                ))}
              </h1>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-200 mb-6 md:mb-10 leading-relaxed font-medium drop-shadow-md max-w-2xl">
                {banners[currentBanner].subtitle}
              </p>
              <div className="flex flex-col sm:flex-row items-start gap-3 md:gap-4">
                <Link to="/register" className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 bg-brand-green text-white rounded-full font-bold text-sm md:text-base shadow-2xl shadow-brand-green/30 hover:shadow-[0_10px_30px_rgba(34,_197,_94,_0.4)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>এখনই যোগ দিন</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </Link>
                <Link to="/action-plan" className="w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 bg-white/10 text-white border border-white/20 backdrop-blur-md rounded-full font-bold text-sm md:text-base hover:bg-white/20 hover:shadow-[0_10px_30px_rgba(255,_255,_255,_0.1)] hover:-translate-y-1 transition-all duration-300 text-center">
                  ৩০ দিনের অ্যাকশন প্ল্যান দেখুন
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
          
          {/* Banner Indicators */}
          <div className="absolute bottom-6 md:bottom-10 left-4 sm:left-6 lg:left-8 flex gap-2 md:gap-3 z-20">
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentBanner(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentBanner === idx ? 'bg-brand-gold w-8' : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4 md:mb-6">আমাদের ভিশন</h2>
            <p className="text-base md:text-xl text-slate-500">আমরা একটি দক্ষ ও স্বাবলম্বী প্রজন্ম গড়ার লক্ষ্যে কাজ করছি।</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { title: 'দক্ষতা বৃদ্ধি', desc: 'প্রতিটি সদস্যকে আধুনিক ডিজিটাল স্কিল ও প্রফেশনাল দক্ষতায় গড়ে তোলা।', icon: Target, color: 'text-brand-green', bg: 'bg-emerald-50' },
              { title: 'টিম কালচার', desc: 'একটি শক্তিশালী ও সাপোর্টিভ টিম কালচার তৈরি করা যেখানে সবাই সবাইকে সাহায্য করবে।', icon: Users, color: 'text-brand-blue', bg: 'bg-blue-50' },
              { title: 'ডিজিটাল স্কিল', desc: 'অনলাইন দুনিয়ায় নিজেকে উপস্থাপনের সঠিক কৌশল ও ডিজিটাল মার্কেটিং শেখানো।', icon: Zap, color: 'text-brand-gold', bg: 'bg-amber-50' },
              { title: 'লিডারশিপ', desc: 'দীর্ঘমেয়াদী লিডার তৈরি করা যারা অন্যদের পথ দেখাতে সক্ষম হবে।', icon: Award, color: 'text-brand-green', bg: 'bg-emerald-50' },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 md:p-10 rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-[0_10px_30px_rgba(0,_0,_0,_0.05)] hover:shadow-[0_20px_40px_rgba(8,_112,_184,_0.1)] transition-all duration-300 transform-gpu hover:-translate-y-2 hover:rotate-1 group"
              >
                <div className={`w-12 h-12 md:w-16 md:h-16 ${item.bg} rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                  <item.icon className={`w-6 h-6 md:w-8 md:h-8 ${item.color}`} />
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-3 md:mb-4">{item.title}</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="space-y-8 md:space-y-10 order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900">আমাদের মূল মূল্যবোধ</h2>
            <div className="space-y-4 md:space-y-6">
              {[
                { title: 'সততা', desc: 'আমরা প্রতিটি কাজে স্বচ্ছতা ও সততা বজায় রাখি।' },
                { title: 'পরিশ্রম', desc: 'সফলতার কোনো শর্টকাট নেই, আমরা পরিশ্রমে বিশ্বাসী।' },
                { title: 'টিমওয়ার্ক', desc: 'একা নয়, আমরা সবাই মিলে জয়ের পথে এগিয়ে যাই।' },
                { title: 'শিখে এগিয়ে যাওয়া', desc: 'শেখার কোনো শেষ নেই, আমরা প্রতিদিন নতুন কিছু শিখি।' },
                { title: 'দীর্ঘমেয়াদী ভিশন', desc: 'আমরা কেবল আজকের কথা ভাবি না, আগামী দিনের স্বপ্ন দেখি।' },
              ].map((value, i) => (
                <div key={i} className="flex items-start space-x-3 md:space-x-4">
                  <div className="mt-1">
                    <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl font-bold text-slate-900">{value.title}</h4>
                    <p className="text-sm md:text-base text-slate-500">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="absolute -inset-2 md:-inset-4 bg-brand-gold/20 rounded-[2rem] md:rounded-[3rem] blur-xl md:blur-2xl" />
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000" 
              alt="Team Collaboration" 
              className="relative rounded-[2rem] md:rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4 md:mb-6">আমাদের প্যাকেজ ও সার্ভিস</h2>
            <p className="text-base md:text-xl text-slate-500">আপনার ক্যারিয়ার ও ব্যবসার জন্য প্রয়োজনীয় সব কিছু এক জায়গায়।</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((product) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-[0_10px_30px_rgba(0,_0,_0,_0.05)] hover:shadow-[0_20px_40px_rgba(8,_112,_184,_0.1)] transition-all duration-300 transform-gpu hover:-translate-y-2 hover:rotate-1 overflow-hidden group flex flex-col"
              >
                <div className="relative h-48 md:h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-green">
                    {product.category_id === 1 ? 'ডিজিটাল' : product.category_id === 2 ? 'সার্ভিস' : 'মেম্বারশিপ'}
                  </div>
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 md:mb-3 line-clamp-2">{product.name}</h3>
                  <p className="text-sm md:text-base text-slate-500 mb-4 md:mb-6 line-clamp-2 flex-grow">{product.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl md:text-3xl font-black text-brand-green">৳{product.price}</span>
                    <button className="w-10 h-10 md:w-12 md:h-12 bg-slate-900 text-white rounded-full flex items-center justify-center hover:bg-brand-green hover:scale-110 transition-all shadow-lg">
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Preview */}
      <section className="bg-brand-blue py-16 md:py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-10 md:mb-16">সফলতার গল্প</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10, rotateX: 5, rotateY: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-3xl md:rounded-[2rem] border border-white/20 text-left shadow-lg hover:shadow-2xl hover:bg-white/20 transition-all duration-300 transform-gpu"
              >
                <div className="flex items-center space-x-4 mb-4 md:mb-6">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-300 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Member" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="font-bold text-lg md:text-xl">সদস্য নাম {i}</p>
                    <p className="text-brand-gold font-medium text-sm md:text-base">সিলভার লিডার</p>
                  </div>
                </div>
                <p className="text-sm md:text-base text-slate-200 italic leading-relaxed mb-4 md:mb-6">
                  "ফ্যামিলি নেটওয়ার্কে আসার আগে আমি জানতাম না কিভাবে টিম পরিচালনা করতে হয়। আজ আমি ২০০ জনের একটি টিম লিড করছি। এটি আমার জীবনের সেরা সিদ্ধান্ত।"
                </p>
                <div className="flex text-brand-gold">
                  {[1, 2, 3, 4, 5].map(s => <Zap key={s} className="w-3 h-3 md:w-4 md:h-4 fill-current" />)}
                </div>
              </motion.div>
            ))}
          </div>
          <Link to="/success-stories" className="inline-block mt-10 md:mt-16 text-brand-gold font-bold hover:underline text-lg md:text-xl">
            সব গল্প দেখুন →
          </Link>
        </div>
      </section>

      {/* Join CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-green rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-24 text-center relative overflow-hidden shadow-2xl shadow-brand-green/40">
          <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-white/10 rounded-full -mr-32 -mt-32 md:-mr-48 md:-mt-48 blur-2xl md:blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-brand-gold/20 rounded-full -ml-32 -mb-32 md:-ml-48 md:-mb-48 blur-2xl md:blur-3xl" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-8">আপনি কি লিডার হতে প্রস্তুত?</h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 mb-8 md:mb-12">
              আজই আমাদের কমিউনিটিতে যোগ দিন এবং আপনার দক্ষতা ও ইনকাম বৃদ্ধি করুন।
            </p>
            <Link to="/register" className="inline-block px-8 py-4 md:px-12 md:py-6 bg-brand-gold text-slate-900 rounded-full font-black text-lg md:text-2xl shadow-xl hover:shadow-[0_10px_30px_rgba(252,_211,_77,_0.4)] hover:-translate-y-2 transition-all duration-300 transform-gpu">
              এখনই রেজিস্ট্রেশন করুন
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
