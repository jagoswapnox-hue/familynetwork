import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, MessageCircle } from 'lucide-react';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const faqs = [
    {
      question: 'কত সময় দিতে হবে?',
      answer: 'এটি সম্পূর্ণ আপনার ওপর নির্ভর করে। তবে ভালো রেজাল্ট পেতে প্রতিদিন অন্তত ১-২ ঘণ্টা সময় দেওয়া উচিত। আপনি আপনার সুবিধামতো সময়ে কাজ করতে পারেন।'
    },
    {
      question: 'কত ইনকাম সম্ভব?',
      answer: 'ইনকামের কোনো সর্বোচ্চ সীমা নেই। আপনার পরিশ্রম ও টিমের কাজের ওপর ভিত্তি করে আপনার ইনকাম নির্ধারিত হবে। আমাদের অনেক মেম্বার মাসে ৫,০০০ থেকে ৫০,০০০ টাকা পর্যন্ত আয় করছেন।'
    },
    {
      question: 'নতুন হলে কী করবেন?',
      answer: 'নতুনদের জন্য আমাদের রয়েছে বিশেষ ট্রেনিং প্রোগ্রাম ও মেন্টরিং। আপনি রেজিস্ট্রেশন করার পর আমাদের ৩০ দিনের অ্যাকশন প্ল্যান ফলো করবেন এবং ট্রেনিং ভিডিওগুলো দেখবেন।'
    },
    {
      question: 'ঝুঁকি আছে কি?',
      answer: 'ফ্যামিলি নেটওয়ার্ক একটি লার্নিং ও লিডারশিপ প্ল্যাটফর্ম। এখানে কোনো বড় বিনিয়োগের প্রয়োজন নেই, তাই আর্থিক ঝুঁকির কোনো সম্ভাবনা নেই। আপনার পরিশ্রমই আপনার একমাত্র বিনিয়োগ।'
    },
    {
      question: 'রেফার আইডি না থাকলে কী হবে?',
      answer: 'রেফার আইডি অপশনাল। আপনার যদি কোনো রেফার আইডি না থাকে, তবে আপনি সরাসরি রেজিস্ট্রেশন করতে পারবেন। সিস্টেম আপনাকে একজন মেন্টরের সাথে যুক্ত করে দেবে।'
    }
  ];

  return (
    <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
      {/* Hero Section */}
      <section className="relative h-[30vh] md:h-[40vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920" 
            alt="FAQ Background" 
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
            সাধারণ জিজ্ঞাসা (FAQ)
          </motion.h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-3xl mx-auto">
            আপনার মনে থাকা সাধারণ প্রশ্নগুলোর উত্তর এখানে পাবেন।
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 md:space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 md:p-8 flex items-center justify-between text-left group"
              >
                <div className="flex items-center space-x-3 md:space-x-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-green/10 rounded-lg md:rounded-xl flex items-center justify-center text-brand-green shrink-0">
                    <HelpCircle className="w-4 h-4 md:w-6 md:h-6" />
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 group-hover:text-brand-green transition-colors">{faq.question}</h3>
                </div>
                <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center transition-all shrink-0 ml-4 ${openIndex === i ? 'bg-brand-green text-white rotate-180' : 'bg-slate-50 text-slate-400'}`}>
                  {openIndex === i ? <Minus className="w-4 h-4 md:w-5 md:h-5" /> : <Plus className="w-4 h-4 md:w-5 md:h-5" />}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 md:p-8 pt-0 text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed border-t border-slate-50">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-brand-blue rounded-3xl md:rounded-[3rem] p-8 sm:p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full -mr-24 -mt-24 md:-mr-32 md:-mt-32 blur-2xl md:blur-3xl" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-4 md:mb-8">আরো কিছু জানতে চান?</h2>
          <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 md:mb-12 max-w-2xl mx-auto">
            আপনার যদি আরো কোনো প্রশ্ন থাকে, তবে সরাসরি আমাদের সাপোর্ট টিমের সাথে কথা বলুন।
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <button className="w-full sm:w-auto px-8 py-4 md:px-10 md:py-5 bg-brand-gold text-slate-900 rounded-full font-black text-base md:text-xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center space-x-2 md:space-x-3">
              <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
              <span>সরাসরি মেসেজ দিন</span>
            </button>
            <button className="w-full sm:w-auto px-8 py-4 md:px-10 md:py-5 bg-white/10 text-white border border-white/20 rounded-full font-black text-base md:text-xl hover:bg-white/20 transition-all">
              কল করুন: 01407361122
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
