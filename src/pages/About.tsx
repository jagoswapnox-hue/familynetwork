import React from 'react';
import { motion } from 'motion/react';
import { Heart, Target, Users, Zap, ShieldCheck } from 'lucide-react';

export const About = () => {
  return (
    <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1920" 
            alt="About Background" 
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
            আমাদের সম্পর্কে
          </motion.h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto">
            ফ্যামিলি নেটওয়ার্ক: একটি পরিবার, একটি নেটওয়ার্ক, অসীম সম্ভাবনা।
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="space-y-6 md:space-y-8">
            <div className="inline-block p-3 md:p-4 bg-brand-green/10 rounded-2xl text-brand-green">
              <Heart className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900">ফাউন্ডারের গল্প: সোহেল রানা</h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed">
              ফ্যামিলি নেটওয়ার্কের যাত্রা শুরু হয়েছিল একটি সাধারণ স্বপ্ন থেকে—কিভাবে সাধারণ মানুষকে অসাধারণ লিডারে পরিণত করা যায়। সোহেল রানা বিশ্বাস করতেন যে, সঠিক দিকনির্দেশনা এবং একটি সাপোর্টিভ কমিউনিটি থাকলে যে কেউ তার জীবনের মোড় ঘুরিয়ে দিতে পারে।
            </p>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed">
              বইয়ের পাতায় লেখা সেই স্বপ্ন আজ বাস্তবে রূপ নিয়েছে। হাজার হাজার মানুষ আজ ফ্যামিলি নেটওয়ার্কের মাধ্যমে তাদের দক্ষতা বৃদ্ধি করছে এবং নিজেদের একটি শক্তিশালী নেটওয়ার্ক গড়ে তুলছে।
            </p>
            <div className="bg-slate-50 p-5 md:p-6 rounded-2xl border border-slate-100 mt-4 md:mt-6">
              <p className="text-sm sm:text-base md:text-lg text-slate-700 italic leading-relaxed">
                "ফ্যামিলি নেটওয়ার্ক কেবল একটি ব্যবসার নাম নয়, এটি একটি স্বপ্ন। আমার লক্ষ্য হলো বাংলাদেশের প্রতিটি কোণায় এমন লিডার তৈরি করা যারা কেবল নিজেদের ভাগ্য পরিবর্তন করবে না, বরং সমাজের জন্য অনুপ্রেরণা হবে। আমরা এখানে একে অপরের হাত ধরে এগিয়ে যাই।"
              </p>
              <div className="mt-3 md:mt-4">
                <p className="font-black text-lg md:text-xl text-slate-900">সোহেল রানা</p>
                <p className="text-brand-green font-bold text-sm md:text-base">ফাউন্ডার, ফ্যামিলি নেটওয়ার্ক</p>
              </div>
            </div>
          </div>
          <div className="relative mt-8 lg:mt-0">
            <div className="absolute -inset-2 md:-inset-4 bg-brand-blue/10 rounded-[2rem] md:rounded-[3rem] blur-xl md:blur-2xl" />
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
              alt="Founder" 
              className="relative rounded-[2rem] md:rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="bg-white p-8 md:p-12 rounded-3xl md:rounded-[3rem] shadow-sm border border-slate-100">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 md:mb-8">
                <Target className="w-6 h-6 md:w-8 md:h-8 text-brand-green" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 mb-4 md:mb-6">আমাদের লক্ষ্য</h3>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed">
                আমাদের লক্ষ্য হলো বাংলাদেশের প্রতিটি কোণায় এমন লিডার তৈরি করা যারা কেবল নিজেদের ভাগ্য পরিবর্তন করবে না, বরং সমাজের জন্য অনুপ্রেরণা হবে। আমরা প্রতিটি সদস্যকে দক্ষ করে তোলার মাধ্যমে একটি স্বাবলম্বী প্রজন্ম গড়তে চাই।
              </p>
            </div>
            <div className="bg-white p-8 md:p-12 rounded-3xl md:rounded-[3rem] shadow-sm border border-slate-100">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-6 md:mb-8">
                <Zap className="w-6 h-6 md:w-8 md:h-8 text-brand-blue" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 mb-4 md:mb-6">কেন আমরা আলাদা?</h3>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed">
                ফ্যামিলি নেটওয়ার্ক কেবল একটি ইনকাম প্ল্যাটফর্ম নয়। এটি একটি লার্নিং হাব। আমরা এখানে কেবল টাকা উপার্জনের পথ দেখাই না, বরং কিভাবে একজন ভালো মানুষ ও দক্ষ লিডার হওয়া যায় সেই শিক্ষা দিই। আমাদের সাপোর্টিভ টিম কালচারই আমাদের সবচেয়ে বড় শক্তি।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who is it for? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 md:space-y-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900">এটি কাদের জন্য?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {[
            { title: 'শিক্ষার্থী', desc: 'যারা পড়াশোনার পাশাপাশি নিজেদের স্কিল ডেভেলপ করতে চায়।' },
            { title: 'চাকরিজীবী', desc: 'যারা সাইড ইনকামের পাশাপাশি লিডারশিপ শিখতে চায়।' },
            { title: 'গৃহিণী', desc: 'যারা ঘরে বসেই নিজেদের একটি পরিচয় গড়তে চায়।' },
            { title: 'তরুণ উদ্যোক্তা', desc: 'যারা নেটওয়ার্ক মার্কেটিংয়ের সঠিক কৌশল শিখতে চায়।' },
          ].map((item, i) => (
            <div key={i} className="p-6 md:p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 rounded-xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-brand-green" />
              </div>
              <h4 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-4">{item.title}</h4>
              <p className="text-sm md:text-base text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Emotional Leadership Message */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full -ml-24 -mt-24 md:-ml-32 md:-mt-32 blur-2xl md:blur-3xl" />
          <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-black mb-6 md:mb-8 leading-tight">
            "আপনার বর্তমান অবস্থা আপনার শেষ গন্তব্য নয়। আপনি যদি শিখতে প্রস্তুত থাকেন, তবে আকাশই আপনার সীমানা।"
          </h2>
          <p className="text-lg md:text-xl text-brand-gold font-bold">— সোহেল রানা</p>
        </div>
      </section>
    </div>
  );
};
