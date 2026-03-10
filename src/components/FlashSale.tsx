import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer } from 'lucide-react';

export const FlashSale = () => {
  const [timeLeft, setTimeLeft] = React.useState({
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59, hours: prev.hours };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-brand-gold/10 border border-brand-gold/20 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex items-center space-x-6">
        <div className="w-16 h-16 bg-brand-gold rounded-2xl flex items-center justify-center text-slate-900 shadow-lg shadow-brand-gold/20">
          <Timer className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Flash Sale Ending Soon!</h2>
          <p className="text-slate-600">Get up to 50% off on selected rural products.</p>
        </div>
      </div>

      <div className="flex space-x-4">
        {[
          { label: 'Hours', value: timeLeft.hours },
          { label: 'Mins', value: timeLeft.minutes },
          { label: 'Secs', value: timeLeft.seconds },
        ].map((unit, i) => (
          <div key={i} className="text-center">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl font-black text-brand-green shadow-sm border border-brand-gold/20">
              {unit.value.toString().padStart(2, '0')}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-2 block">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
