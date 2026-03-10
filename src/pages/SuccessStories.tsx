import React from 'react';
import { motion } from 'motion/react';
import { Quote, Heart, Award, Star, Zap } from 'lucide-react';

export const SuccessStories = () => {
  const stories = [
    {
      name: 'আরিফুল ইসলাম',
      role: 'গোল্ড লিডার',
      story: 'ফ্যামিলি নেটওয়ার্কে আসার আগে আমি একজন সাধারণ শিক্ষার্থী ছিলাম। আজ আমি ৫০০ জনের একটি টিম পরিচালনা করছি এবং মাসে একটি সম্মানজনক আয় করছি। এটি কেবল ইনকাম নয়, আমার আত্মবিশ্বাস বহুগুণ বাড়িয়ে দিয়েছে।',
      commission: 'প্রথম কমিশন: ৫,০০০ টাকা',
      change: 'পরিবর্তন: লাজুক থেকে একজন আত্মবিশ্বাসী লিডার।',
      image: 'https://i.pravatar.cc/150?u=1'
    },
    {
      name: 'ফারজানা আক্তার',
      role: 'সিলভার লিডার',
      story: 'গৃহিণী হিসেবে আমার নিজের কোনো পরিচয় ছিল না। ফ্যামিলি নেটওয়ার্ক আমাকে সেই সুযোগ করে দিয়েছে। ঘরে বসেই আমি আজ একজন সফল উদ্যোক্তা। আমার পরিবার আজ আমার জন্য গর্বিত।',
      commission: 'প্রথম কমিশন: ৩,২০০ টাকা',
      change: 'পরিবর্তন: স্বাবলম্বী ও আত্মমর্যাদাশীল নারী।',
      image: 'https://i.pravatar.cc/150?u=2'
    },
    {
      name: 'রাশেদ চৌধুরী',
      role: 'প্লাটিনাম লিডার',
      story: 'চাকরির পাশাপাশি আমি ফ্যামিলি নেটওয়ার্ক শুরু করেছিলাম। আজ আমার টিম সারা বাংলাদেশে ছড়িয়ে আছে। লিডারশিপ ট্রেনিংগুলো আমার পেশাগত জীবনেও অনেক কাজে লেগেছে।',
      commission: 'প্রথম কমিশন: ৭,৫০০ টাকা',
      change: 'পরিবর্তন: দক্ষ টিম ম্যানেজমেন্ট ও নেটওয়ার্কিং।',
      image: 'https://i.pravatar.cc/150?u=3'
    }
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="relative h-[30vh] md:h-[40vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1920" 
            alt="Success Stories Background" 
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
            সফলতার গল্প
          </motion.h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto">
            আমাদের মেম্বারদের জীবনের মোড় ঘুরিয়ে দেওয়ার অনুপ্রেরণামূলক গল্প।
          </p>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {stories.map((story, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl md:rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-2xl transition-all"
            >
              <div className="p-6 md:p-10 space-y-6 md:space-y-8 flex-1">
                <div className="flex items-center space-x-4 md:space-x-6">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-slate-100 overflow-hidden ring-4 ring-brand-gold/20 group-hover:ring-brand-gold transition-all shrink-0">
                    <img src={story.image} alt={story.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-slate-900">{story.name}</h3>
                    <p className="text-sm md:text-base text-brand-blue font-bold">{story.role}</p>
                  </div>
                </div>
                <div className="relative">
                  <Quote className="w-8 h-8 md:w-12 md:h-12 text-brand-gold/10 absolute -top-4 -left-4 md:-top-6 md:-left-6" />
                  <p className="text-base md:text-xl text-slate-600 leading-relaxed italic relative z-10">
                    "{story.story}"
                  </p>
                </div>
                <div className="space-y-3 md:space-y-4 pt-4 md:pt-6 border-t border-slate-50">
                  <div className="flex items-center space-x-2 md:space-x-3 text-sm md:text-base text-brand-green font-bold">
                    <Star className="w-4 h-4 md:w-5 md:h-5 fill-current shrink-0" />
                    <span>{story.commission}</span>
                  </div>
                  <div className="flex items-center space-x-2 md:space-x-3 text-sm md:text-base text-brand-blue font-bold">
                    <Zap className="w-4 h-4 md:w-5 md:h-5 fill-current shrink-0" />
                    <span>{story.change}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {[
              { label: 'সক্রিয় মেম্বার', value: '৫,০০০+' },
              { label: 'সফল লিডার', value: '৫০০+' },
              { label: 'মোট কমিশন', value: '৫০ লক্ষ+' },
              { label: 'জেলা কভারড', value: '৬৪' },
            ].map((stat, i) => (
              <div key={i} className="space-y-1 md:space-y-2">
                <p className="text-3xl sm:text-4xl md:text-6xl font-black text-brand-green">{stat.value}</p>
                <p className="text-sm md:text-lg text-slate-500 font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-brand-gold rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-20 relative overflow-hidden shadow-2xl shadow-brand-gold/20">
          <div className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-white/20 rounded-full -ml-24 -mt-24 md:-ml-32 md:-mt-32 blur-2xl md:blur-3xl" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 mb-4 md:mb-8">পরবর্তী সফলতার গল্পটি হতে পারে আপনার!</h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-800 mb-8 md:mb-12 max-w-2xl mx-auto">
            আজই আমাদের সাথে যোগ দিন এবং আপনার জীবনের নতুন অধ্যায় শুরু করুন।
          </p>
          <button className="px-8 py-4 md:px-12 md:py-6 bg-slate-900 text-white rounded-full font-black text-lg md:text-2xl shadow-xl hover:scale-105 transition-transform">
            এখনই রেজিস্ট্রেশন করুন →
          </button>
        </div>
      </section>
    </div>
  );
};
