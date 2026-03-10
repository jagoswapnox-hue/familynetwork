import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, Users, Package, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const IncomeSystem = () => {
  const streams = [
    {
      title: '১. ডিরেক্ট রেফারেল বোনাস (Direct Referral Bonus)',
      desc: 'আপনার রেফারেল লিংকের মাধ্যমে সরাসরি কেউ যোগ দিলে আপনি একটি নির্দিষ্ট বোনাস পাবেন।',
      icon: DollarSign,
      color: 'text-brand-green',
      bg: 'bg-emerald-50',
      details: 'এটি আপনার তাৎক্ষণিক আয়ের উৎস। আপনি যত বেশি মানুষকে সরাসরি যুক্ত করবেন, আপনার বোনাস তত বাড়বে।'
    },
    {
      title: '২. টিম কমিশন (Team Commission)',
      desc: 'আপনার টিমের সদস্যরা যখন কাজ করবে, তাদের কাজের একটি নির্দিষ্ট অংশ আপনি কমিশন হিসেবে পাবেন।',
      icon: Users,
      color: 'text-brand-blue',
      bg: 'bg-blue-50',
      details: 'এটি প্যাসিভ ইনকামের একটি চমৎকার সুযোগ। আপনার টিম যত বড় ও দক্ষ হবে, আপনার কমিশন তত বাড়বে।'
    },
    {
      title: '৩. প্রোডাক্ট সেল প্রফিট (Product Sale Profit)',
      desc: 'ফ্যামিলি নেটওয়ার্কের প্রোডাক্টগুলো সরাসরি বিক্রির মাধ্যমে আপনি লাভ করতে পারবেন।',
      icon: Package,
      color: 'text-brand-gold',
      bg: 'bg-amber-50',
      details: 'আমাদের প্রতিটি প্রোডাক্টের গায়ে একটি নির্দিষ্ট প্রফিট মার্জিন থাকে যা সরাসরি আপনার অ্যাকাউন্টে জমা হবে।'
    },
    {
      title: '৪. লিডারশিপ বোনাস (Leadership Bonus)',
      desc: 'একটি নির্দিষ্ট লিডারশিপ লেভেলে পৌঁছালে আপনি মাসিক বা বাৎসরিক বোনাস পাবেন।',
      icon: Award,
      color: 'text-brand-green',
      bg: 'bg-emerald-50',
      details: 'এটি আপনার লিডারশিপের স্বীকৃতি। সিলভার, গোল্ড ও ডায়মন্ড লিডারদের জন্য রয়েছে বিশেষ বোনাস ও সুযোগ-সুবিধা।'
    }
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="relative h-[30vh] md:h-[40vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=1920" 
            alt="Income System Background" 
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
            ইনকাম সিস্টেম
          </motion.h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto">
            আপনার পরিশ্রমের সঠিক মূল্যায়ন এবং আয়ের বহুমুখী সুযোগ।
          </p>
        </div>
      </section>

      {/* Income Streams Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
          {streams.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 md:p-12 rounded-3xl md:rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group"
            >
              <div className={`w-16 h-16 md:w-20 md:h-20 ${item.bg} rounded-2xl md:rounded-3xl flex items-center justify-center mb-6 md:mb-8 group-hover:scale-110 transition-transform`}>
                <item.icon className={`w-8 h-8 md:w-10 md:h-10 ${item.color}`} />
              </div>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-4 md:mb-6">{item.title}</h3>
              <p className="text-base md:text-xl text-slate-600 leading-relaxed mb-4 md:mb-6 font-medium">
                {item.desc}
              </p>
              <p className="text-sm md:text-lg text-slate-500 leading-relaxed">
                {item.details}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Our System? */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 mb-4 md:mb-6">কেন আমাদের সিস্টেম সেরা?</h2>
            <p className="text-base md:text-xl text-slate-500">আমরা স্বচ্ছতা ও দীর্ঘমেয়াদী সফলতায় বিশ্বাস করি।</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'স্বচ্ছ হিসাব', desc: 'আপনার প্রতিটি কমিশনের হিসাব ড্যাশবোর্ডে রিয়েল-টাইমে দেখতে পাবেন।' },
              { title: 'সহজ উইথড্র', desc: 'বিকাশ, নগদ বা রকেটের মাধ্যমে খুব সহজেই আপনার ইনকাম উইথড্র করতে পারবেন।' },
              { title: 'আনলিমিটেড সুযোগ', desc: 'ইনকামের কোনো সর্বোচ্চ সীমা নেই, আপনার পরিশ্রমই আপনার আয়ের সীমা নির্ধারণ করবে।' },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-6 md:p-10 rounded-3xl md:rounded-[2.5rem] border border-slate-100 shadow-sm">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-4 md:mb-6">
                  <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-brand-green" />
                </div>
                <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-4">{feature.title}</h4>
                <p className="text-sm md:text-base text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full -ml-24 -mt-24 md:-ml-32 md:-mt-32 blur-2xl md:blur-3xl" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-4 md:mb-8">আপনি কি আপনার ইনকাম যাত্রা শুরু করতে চান?</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 md:mb-12 max-w-2xl mx-auto">
            আজই রেজিস্ট্রেশন করুন এবং আমাদের ইনকাম সিস্টেমের পূর্ণ সুবিধা নিন।
          </p>
          <Link to="/register" className="inline-block px-8 py-4 md:px-12 md:py-6 bg-brand-gold text-slate-900 rounded-full font-black text-lg md:text-2xl shadow-xl hover:scale-105 transition-transform">
            এখনই রেজিস্ট্রেশন করুন →
          </Link>
        </div>
      </section>
    </div>
  );
};
