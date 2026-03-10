import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const FounderBanner = () => {
  const { language } = useLanguage();
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
      className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 perspective-1000"
    >
      {/* Facebook Post Aspect Ratio is typically 1.91:1 (1200x630) */}
      <div className="relative w-full aspect-[1200/630] rounded-2xl md:rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,_0,_0,_0.2)] group transition-all duration-500 hover:shadow-[0_30px_60px_rgba(8,_112,_184,_0.3)] hover:-translate-y-2 transform-gpu hover:rotate-x-2 hover:rotate-y-2">
        <img 
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=1200" 
          alt="Founder" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 md:p-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="transform-gpu"
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-2 md:mb-4 drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]">
              {language === 'en' ? 'John Doe' : 'জন ডো'}
            </h2>
            <p className="text-brand-gold text-lg md:text-2xl font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] flex items-center gap-2">
              <span className="w-8 h-1 bg-brand-gold rounded-full inline-block"></span>
              {language === 'en' ? 'Founder & CEO' : 'ফাউন্ডার এবং সিইও'}
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
