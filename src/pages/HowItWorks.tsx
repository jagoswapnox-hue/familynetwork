import React from 'react';
import { motion } from 'motion/react';
import { UserPlus, BookOpen, MessageSquare, Users, DollarSign, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HowItWorks = () => {
  const steps = [
    {
      step: 'ধাপ ১',
      title: 'যোগ দিন (Join)',
      desc: 'ফ্যামিলি নেটওয়ার্কের মেম্বার হিসেবে রেজিস্ট্রেশন করুন। এটি আপনার সফলতার প্রথম ধাপ।',
      icon: UserPlus,
      color: 'bg-emerald-50 text-brand-green',
      details: 'আমাদের রেজিস্ট্রেশন প্রক্রিয়া খুবই সহজ। আপনার নাম, মোবাইল নম্বর ও ইমেইল দিয়ে এখনই যোগ দিন।'
    },
    {
      step: 'ধাপ ২',
      title: 'শেখা (Learn)',
      desc: 'আমাদের ট্রেনিং ও রিসোর্স থেকে নেটওয়ার্ক মার্কেটিং ও লিডারশিপের কৌশল শিখুন।',
      icon: BookOpen,
      color: 'bg-blue-50 text-brand-blue',
      details: 'আমরা আপনাকে শেখাবো কিভাবে ডিজিটাল দুনিয়ায় নিজেকে উপস্থাপন করতে হয় এবং কিভাবে একটি শক্তিশালী টিম গড়ে তুলতে হয়।'
    },
    {
      step: 'ধাপ ৩',
      title: 'আপনার গল্প বলুন (Promote)',
      desc: 'আপনার অভিজ্ঞতা ও ফ্যামিলি নেটওয়ার্কের ভিশন অন্যদের সাথে শেয়ার করুন।',
      icon: MessageSquare,
      color: 'bg-amber-50 text-brand-gold',
      details: 'আপনার সোশ্যাল মিডিয়া ও ব্যক্তিগত নেটওয়ার্ক ব্যবহার করে আমাদের ভিশন ছড়িয়ে দিন। আপনার গল্পই হবে আপনার সবচেয়ে বড় শক্তি।'
    },
    {
      step: 'ধাপ ৪',
      title: 'টিম তৈরি (Build Team)',
      desc: 'আপনার সাথে অন্যদের যুক্ত করে একটি শক্তিশালী ও দক্ষ টিম গড়ে তুলুন।',
      icon: Users,
      color: 'bg-emerald-50 text-brand-green',
      details: 'টিমওয়ার্কই হলো সফলতার চাবিকাঠি। আপনার টিমের সদস্যদের দক্ষ করে তুলুন এবং সবাই মিলে এগিয়ে যান।'
    },
    {
      step: 'ধাপ ৫',
      title: 'ইনকাম অর্জন (Earn)',
      desc: 'আপনার ও আপনার টিমের কাজের মাধ্যমে নিয়মিত কমিশন ও বোনাস অর্জন করুন।',
      icon: DollarSign,
      color: 'bg-blue-50 text-brand-blue',
      details: 'আপনার পরিশ্রমের সঠিক মূল্যায়ন পাবেন আমাদের ইনকাম সিস্টেমের মাধ্যমে। ডিরেক্ট রেফারেল থেকে শুরু করে লিডারশিপ বোনাস পর্যন্ত অনেক সুযোগ রয়েছে।'
    }
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="relative h-[30vh] md:h-[40vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1920" 
            alt="How It Works Background" 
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
            কিভাবে কাজ করে
          </motion.h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto">
            সহজ ৫টি ধাপে আপনার লিডারশিপ যাত্রা শুরু করুন।
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12 md:space-y-16">
          {steps.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 md:gap-12 lg:gap-24`}
            >
              <div className="w-full lg:w-1/2 space-y-4 md:space-y-6 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start space-x-4">
                  <span className="px-3 py-1 md:px-4 md:py-1 bg-brand-gold text-slate-900 font-black rounded-full text-xs md:text-sm uppercase tracking-widest">
                    {item.step}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900">{item.title}</h2>
                <p className="text-base md:text-xl text-slate-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
                <p className="text-sm md:text-lg text-slate-500 leading-relaxed">
                  {item.details}
                </p>
              </div>
              <div className="w-full lg:w-1/2 flex justify-center">
                <div className={`w-48 h-48 md:w-64 md:h-64 ${item.color} rounded-3xl md:rounded-[3rem] flex items-center justify-center shadow-xl group hover:scale-110 transition-transform duration-500`}>
                  <item.icon className="w-24 h-24 md:w-32 md:h-32" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-green rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full -mr-24 -mt-24 md:-mr-32 md:-mt-32 blur-2xl md:blur-3xl" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-4 md:mb-8">আপনি কি প্রথম ধাপটি নিতে প্রস্তুত?</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 md:mb-12 max-w-2xl mx-auto">
            আজই রেজিস্ট্রেশন করুন এবং আমাদের ট্রেনিং সেশনে যোগ দিন। আপনার সফলতার যাত্রা এখান থেকেই শুরু।
          </p>
          <Link to="/register" className="inline-block px-8 py-4 md:px-12 md:py-6 bg-brand-gold text-slate-900 rounded-full font-black text-lg md:text-2xl shadow-xl hover:scale-105 transition-transform">
            এখনই যোগ দিন →
          </Link>
        </div>
      </section>
    </div>
  );
};
