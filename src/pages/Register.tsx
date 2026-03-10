import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { UserPlus, Loader2, ArrowRight, CheckCircle, Download, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';

const registerSchema = z.object({
  name: z.string().min(3, 'নাম কমপক্ষে ৩ অক্ষরের হতে হবে'),
  mobile: z.string().min(11, 'সঠিক মোবাইল নম্বর দিন (১১ ডিজিট)'),
  email: z.string().email('সঠিক ইমেইল অ্যাড্রেস দিন'),
  password: z.string().min(8, 'পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে').regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/, 'পাসওয়ার্ডে অন্তত একটি অক্ষর এবং একটি সংখ্যা থাকতে হবে'),
  referId: z.string().min(1, 'সঠিক রেফারেল কোড দিন'),
  agreeToPay: z.boolean().refine(val => val === true, {
    message: 'আপনাকে ৭৯০ টাকা পেমেন্ট করতে সম্মত হতে হবে'
  })
});

type RegisterForm = z.infer<typeof registerSchema>;

export const Register = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const { registerUser } = useDatabase();
  const { login } = useAuth();

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      const newUser = await registerUser(data);
      login('mock-token', newUser);
      setIsSuccess(true);
      toast.success('রেজিস্ট্রেশন সফল হয়েছে!');
    } catch (error: any) {
      toast.error(error.message || 'রেজিস্ট্রেশন ব্যর্থ হয়েছে');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white rounded-3xl md:rounded-[3rem] border border-slate-100 shadow-2xl p-8 md:p-12 text-center space-y-6 md:space-y-8"
        >
          <div className="w-16 h-16 md:w-24 md:h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-brand-green">
            <CheckCircle className="w-10 h-10 md:w-16 md:h-16" />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900">স্বাগতম, ফ্যামিলি নেটওয়ার্কে!</h1>
          <p className="text-base md:text-xl text-slate-600 leading-relaxed">
            আপনার রেজিস্ট্রেশন সফল হয়েছে। এখন আপনি আমাদের কমিউনিটির একজন গর্বিত সদস্য। আপনার সফলতার যাত্রা শুরু করতে নিচের গাইডটি ডাউনলোড করুন।
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pt-6 md:pt-8">
            <Link to="/action-plan" className="w-full sm:w-auto px-6 py-3 md:px-10 md:py-5 bg-brand-gold text-slate-900 rounded-full font-black text-base md:text-xl shadow-xl hover:scale-105 transition-transform flex items-center justify-center space-x-2 md:space-x-3">
              <Download className="w-5 h-5 md:w-6 md:h-6" />
              <span>৩০ দিনের প্ল্যান ডাউনলোড</span>
            </Link>
            <Link to="/dashboard" className="w-full sm:w-auto px-6 py-3 md:px-10 md:py-5 bg-brand-green text-white rounded-full font-black text-base md:text-xl hover:scale-105 transition-transform flex items-center justify-center space-x-2 md:space-x-3">
              <span>ড্যাশবোর্ডে যান</span>
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Content */}
      <div className="lg:w-1/2 bg-slate-900 p-8 sm:p-12 lg:p-24 flex flex-col justify-center text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-brand-green/20 rounded-full -ml-32 -mt-32 md:-ml-48 md:-mt-48 blur-2xl md:blur-3xl" />
        <div className="relative z-10 space-y-8 md:space-y-12">
          <div className="inline-block p-3 md:p-4 bg-brand-gold/20 rounded-2xl text-brand-gold">
            <Heart className="w-8 h-8 md:w-10 md:h-10" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
            নতুন জীবনের <span className="text-brand-gold">শুরু</span> এখান থেকেই
          </h1>
          <div className="space-y-4 md:space-y-8">
            {[
              'দক্ষতা বৃদ্ধির সেরা প্ল্যাটফর্ম',
              'সাপোর্টিভ লিডারশিপ কমিউনিটি',
              'আজীবন শেখার সুযোগ',
              'সম্মানজনক আয়ের পথ'
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-3 md:space-x-4">
                <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-brand-green shrink-0" />
                <span className="text-lg md:text-2xl font-bold text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="lg:w-1/2 bg-white p-8 sm:p-12 lg:p-24 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full space-y-8 md:space-y-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 md:mb-4">রেজিস্ট্রেশন করুন</h2>
            <p className="text-slate-500 text-base md:text-lg">আপনার তথ্য দিয়ে ফর্মটি পূরণ করুন।</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-slate-700 uppercase tracking-widest">পুরো নাম</label>
              <input 
                {...register('name')}
                className="w-full px-4 py-3 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-brand-green/20 outline-none transition-all text-sm md:text-base"
                placeholder="আপনার নাম লিখুন"
              />
              {errors.name && <p className="text-red-500 text-xs md:text-sm font-bold">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-slate-700 uppercase tracking-widest">মোবাইল নম্বর</label>
              <input 
                {...register('mobile')}
                className="w-full px-4 py-3 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-brand-green/20 outline-none transition-all text-sm md:text-base"
                placeholder="01407361122"
              />
              {errors.mobile && <p className="text-red-500 text-xs md:text-sm font-bold">{errors.mobile.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-slate-700 uppercase tracking-widest">ইমেইল অ্যাড্রেস</label>
              <input 
                {...register('email')}
                className="w-full px-4 py-3 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-brand-green/20 outline-none transition-all text-sm md:text-base"
                placeholder="example@mail.com"
              />
              {errors.email && <p className="text-red-500 text-xs md:text-sm font-bold">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-slate-700 uppercase tracking-widest">পাসওয়ার্ড</label>
              <input 
                type="password"
                {...register('password')}
                className="w-full px-4 py-3 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-brand-green/20 outline-none transition-all text-sm md:text-base"
                placeholder="কমপক্ষে ৮ অক্ষরের স্ট্রং পাসওয়ার্ড দিন"
              />
              {errors.password && <p className="text-red-500 text-xs md:text-sm font-bold">{errors.password.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-slate-700 uppercase tracking-widest">রেফার আইডি (বাধ্যতামূলক)</label>
              <input 
                {...register('referId')}
                className="w-full px-4 py-3 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-brand-green/20 outline-none transition-all text-sm md:text-base"
                placeholder="রেফারেল কোড দিন"
              />
              <p className="text-xs text-slate-500 mt-1">ডেমো দেখার জন্য ব্যবহার করুন: <span className="font-bold text-brand-green">ADMIN100</span></p>
              {errors.referId && <p className="text-red-500 text-xs md:text-sm font-bold">{errors.referId.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input 
                  type="checkbox"
                  {...register('agreeToPay')}
                  className="mt-1 w-5 h-5 rounded border-slate-300 text-brand-green focus:ring-brand-green"
                />
                <span className="text-sm md:text-base text-slate-600">
                  আমি ফ্যামিলি নেটওয়ার্কে যুক্ত হওয়ার জন্য <strong className="text-slate-900">৭৯০ টাকা</strong> পেমেন্ট করতে সম্মত হচ্ছি।
                </span>
              </label>
              {errors.agreeToPay && <p className="text-red-500 text-xs md:text-sm font-bold">{errors.agreeToPay.message}</p>}
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 md:py-5 bg-brand-green text-white rounded-xl md:rounded-2xl font-black text-lg md:text-xl shadow-xl shadow-brand-green/20 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2 md:space-x-3"
            >
              {isLoading ? <Loader2 className="w-5 h-5 md:w-6 md:h-6 animate-spin" /> : (
                <>
                  <span>সাবমিট করুন</span>
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-slate-500 text-sm md:text-base">
            ইতিমধ্যে মেম্বার? <Link to="/login" className="text-brand-blue font-bold hover:underline">লগইন করুন</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
