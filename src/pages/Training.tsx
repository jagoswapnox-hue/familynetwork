import React from 'react';
import { motion } from 'motion/react';
import { Play, Calendar, Video, Users, Download, Lock, CheckCircle, ArrowRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Training = () => {
  const trainingModules = [
    {
      title: 'মডিউল ১: নেটওয়ার্ক মার্কেটিংয়ের ভিত্তি',
      duration: '৪৫ মিনিট',
      lessons: 5,
      icon: Video,
      color: 'text-brand-green',
      bg: 'bg-emerald-50'
    },
    {
      title: 'মডিউল ২: ডিজিটাল প্রেজেন্স ও সোশ্যাল মিডিয়া',
      duration: '১ ঘণ্টা ২০ মিনিট',
      lessons: 8,
      icon: Users,
      color: 'text-brand-blue',
      bg: 'bg-blue-50'
    },
    {
      title: 'মডিউল ৩: লিডারশিপ ও টিম ম্যানেজমেন্ট',
      duration: '১ ঘণ্টা ৪৫ মিনিট',
      lessons: 10,
      icon: Award,
      color: 'text-brand-gold',
      bg: 'bg-amber-50'
    }
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="relative h-[30vh] md:h-[40vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1920" 
            alt="Training Background" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 md:mb-6"
          >
            ট্রেনিং ও রিসোর্স
          </motion.h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto">
            আপনার দক্ষতা বৃদ্ধির জন্য আমাদের বিশেষ ট্রেনিং প্রোগ্রাম।
          </p>
        </div>
      </section>

      {/* Video Training Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-2 md:mb-4">ভিডিও ট্রেনিং</h2>
            <p className="text-base md:text-xl text-slate-500">আপনার সুবিধামতো সময়ে দেখে শিখুন।</p>
          </div>
          <Link to="/register" className="text-brand-green font-bold flex items-center space-x-2 hover:underline text-sm md:text-base">
            <span>সব মডিউল দেখুন</span>
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {trainingModules.map((module, i) => (
            <div key={i} className="bg-white rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all flex flex-col">
              <div className={`h-40 md:h-48 ${module.bg} flex items-center justify-center relative overflow-hidden shrink-0`}>
                <module.icon className={`w-16 h-16 md:w-20 md:h-20 ${module.color} opacity-20 group-hover:scale-110 transition-transform duration-500`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className={`w-6 h-6 md:w-8 md:h-8 ${module.color} fill-current ml-1`} />
                  </div>
                </div>
              </div>
              <div className="p-6 md:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-4">{module.title}</h3>
                  <div className="flex items-center space-x-4 text-xs md:text-sm text-slate-500 mb-6">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{module.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Video className="w-4 h-4" />
                      <span>{module.lessons} লেসন</span>
                    </span>
                  </div>
                </div>
                <button className="w-full py-3 bg-slate-50 text-slate-400 rounded-xl font-bold flex items-center justify-center space-x-2 cursor-not-allowed text-sm md:text-base">
                  <Lock className="w-4 h-4" />
                  <span>লক করা (মেম্বারদের জন্য)</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Sessions & Webinars */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="space-y-8 md:space-y-10 order-2 lg:order-1">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-4">লাইভ সেশন ও ওয়েবিনার</h2>
                <p className="text-base md:text-xl text-slate-600 leading-relaxed">
                  সরাসরি লিডারদের কাছ থেকে শিখুন এবং আপনার প্রশ্নের উত্তর পান। আমাদের সাপ্তাহিক লাইভ সেশনে অংশগ্রহণ করুন।
                </p>
              </div>
              <div className="space-y-4 md:space-y-6">
                {[
                  { time: 'প্রতি শুক্রবার রাত ৯:০০', title: 'উইকলি লিডারশিপ সেশন' },
                  { time: 'প্রতি সোমবার রাত ৮:৩০', title: 'ডিজিটাল স্কিল ওয়ার্কশপ' },
                  { time: 'প্রতি বুধবার রাত ৯:৩০', title: 'কিউএ সেশন (প্রশ্ন-উত্তর)' },
                ].map((session, i) => (
                  <div key={i} className="flex items-center space-x-4 md:space-x-6 p-4 md:p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                      <Calendar className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm font-bold text-brand-blue uppercase tracking-widest mb-1">{session.time}</p>
                      <h4 className="text-lg md:text-xl font-black text-slate-900">{session.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="absolute -inset-2 md:-inset-4 bg-brand-gold/10 rounded-3xl md:rounded-[3rem] blur-xl md:blur-2xl" />
              <img 
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000" 
                alt="Live Session" 
                className="relative rounded-3xl md:rounded-[3rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mentoring & PDF */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
          <div className="bg-brand-green p-8 md:p-12 rounded-3xl md:rounded-[3rem] text-white space-y-6 md:space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full -mr-24 -mt-24 md:-mr-32 md:-mt-32 blur-2xl md:blur-3xl" />
            <h3 className="text-2xl md:text-3xl font-black">মেন্টরিং প্রোগ্রাম</h3>
            <p className="text-base md:text-xl text-white/80 leading-relaxed">
              অভিজ্ঞ লিডারদের সরাসরি তত্ত্বাবধানে নিজের দক্ষতা বৃদ্ধি করুন। আমাদের মেন্টরিং প্রোগ্রাম আপনাকে দ্রুত সফল হতে সাহায্য করবে।
            </p>
            <button className="px-6 py-3 md:px-8 md:py-4 bg-white text-brand-green rounded-full font-black text-base md:text-lg shadow-xl hover:scale-105 transition-transform">
              আবেদন করুন
            </button>
          </div>
          <div className="bg-brand-gold p-8 md:p-12 rounded-3xl md:rounded-[3rem] text-slate-900 space-y-6 md:space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-white/20 rounded-full -mr-24 -mt-24 md:-mr-32 md:-mt-32 blur-2xl md:blur-3xl" />
            <h3 className="text-2xl md:text-3xl font-black">ডাউনলোডযোগ্য PDF</h3>
            <p className="text-base md:text-xl text-slate-800 leading-relaxed">
              অ্যাকশন প্ল্যান, মার্কেটিং গাইড ও লিডারশিপ চেকলিস্ট ডাউনলোড করে নিন। অফলাইনেও আপনার প্রস্তুতি চালিয়ে যান।
            </p>
            <button className="px-6 py-3 md:px-8 md:py-4 bg-slate-900 text-white rounded-full font-black text-base md:text-lg shadow-xl hover:scale-105 transition-transform flex items-center space-x-2">
              <Download className="w-4 h-4 md:w-5 md:h-5" />
              <span>রিসোর্স দেখুন</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
