import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[400px] flex items-center overflow-hidden bg-slate-900">
      <img 
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1920&auto=format&fit=crop"
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        referrerPolicy="no-referrer"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Premium Products for <span className="text-emerald-400">Your Lifestyle</span>
          </h1>
          <p className="text-lg text-slate-300 mb-8">
            Discover the best of Bangladeshi marketplace. From traditional crafts to modern gadgets, we have it all.
          </p>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-full font-semibold transition-all flex items-center gap-2 group">
            Shop Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
