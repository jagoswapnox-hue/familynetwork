import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { LogIn, Loader2, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import toast from 'react-hot-toast';
import { motion } from 'motion/react';

const loginSchema = z.object({
  emailOrPhone: z.string().min(1, 'ইমেইল বা মোবাইল নম্বর দিন'),
  password: z.string().min(6, 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে'),
});

type LoginForm = z.infer<typeof loginSchema>;

export const Login = () => {
  const { login } = useAuth();
  const { loginUser } = useDatabase();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    try {
      const user = await loginUser(data.emailOrPhone, data.password);
      login('mock-token', user);
      toast.success('লগইন সফল হয়েছে!');
      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.message || 'ইমেইল বা পাসওয়ার্ড ভুল হয়েছে');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Content */}
      <div className="lg:w-1/2 bg-slate-900 p-8 sm:p-12 lg:p-24 flex flex-col justify-center text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-brand-blue/20 rounded-full -ml-32 -mt-32 md:-ml-48 md:-mt-48 blur-2xl md:blur-3xl" />
        <div className="relative z-10 space-y-8 md:space-y-12">
          <div className="inline-block p-3 md:p-4 bg-brand-gold/20 rounded-2xl text-brand-gold">
            <ShieldCheck className="w-8 h-8 md:w-10 md:h-10" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
            আপনার <span className="text-brand-gold">সফলতার</span> ড্যাশবোর্ডে ফিরুন
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-300 leading-relaxed max-w-xl">
            আপনার টিম ম্যানেজমেন্ট, ইনকাম রিপোর্ট ও ট্রেনিং এক্সেস করতে এখনই লগইন করুন।
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="lg:w-1/2 bg-white p-8 sm:p-12 lg:p-24 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full space-y-8 md:space-y-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 md:mb-4">লগইন করুন</h2>
            <p className="text-slate-500 text-base md:text-lg">আপনার অ্যাকাউন্টে প্রবেশ করতে তথ্য দিন।</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-slate-700 uppercase tracking-widest">ইমেইল বা মোবাইল নম্বর</label>
              <input 
                {...register('emailOrPhone')}
                className="w-full px-4 py-3 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all text-sm md:text-base"
                placeholder="example@mail.com বা 01407361122"
              />
              {errors.emailOrPhone && <p className="text-red-500 text-xs md:text-sm font-bold">{errors.emailOrPhone.message}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs md:text-sm font-bold text-slate-700 uppercase tracking-widest">পাসওয়ার্ড</label>
                <Link to="#" className="text-xs md:text-sm font-bold text-brand-blue hover:underline">পাসওয়ার্ড ভুলে গেছেন?</Link>
              </div>
              <input 
                {...register('password')}
                type="password"
                className="w-full px-4 py-3 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all text-sm md:text-base"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-red-500 text-xs md:text-sm font-bold">{errors.password.message}</p>}
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 md:py-5 bg-brand-blue text-white rounded-xl md:rounded-2xl font-black text-lg md:text-xl shadow-xl shadow-brand-blue/20 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2 md:space-x-3"
            >
              {isLoading ? <Loader2 className="w-5 h-5 md:w-6 md:h-6 animate-spin" /> : (
                <>
                  <span>লগইন করুন</span>
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-slate-500 text-sm md:text-base">
            নতুন মেম্বার হতে চান? <Link to="/register" className="text-brand-green font-bold hover:underline">এখনই যোগ দিন</Link>
          </p>

          <div className="mt-6 p-4 md:p-6 bg-blue-50 rounded-2xl border border-blue-100 text-center space-y-2">
            <p className="text-sm md:text-base text-blue-800 font-bold mb-2">ডেমো দেখার জন্য অ্যাডমিন লগইন:</p>
            <p className="font-mono text-blue-900 bg-white px-3 py-1 rounded inline-block text-sm md:text-base">admin@familynetwork.com</p>
            <p className="text-xs md:text-sm text-blue-600 font-medium">যেকোনো পাসওয়ার্ড দিয়ে লগইন করুন</p>
            
            <div className="mt-4 pt-4 border-t border-blue-200">
              <p className="text-sm md:text-base text-blue-800 font-bold mb-2">নতুন অ্যাকাউন্ট খোলার জন্য ডেমো রেফার কোড:</p>
              <p className="font-mono text-emerald-700 bg-emerald-100 px-3 py-1 rounded inline-block font-black text-sm md:text-base">ADMIN100</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
