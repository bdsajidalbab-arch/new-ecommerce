import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { promoSlides } from '../constants';
import { cn } from '../lib/utils';

interface PromoSliderProps {
  currentPromo: number;
  setCurrentPromo: React.Dispatch<React.SetStateAction<number>>;
}

export const PromoSlider: React.FC<PromoSliderProps> = ({ currentPromo, setCurrentPromo }) => {
  return (
    <div className={cn("h-10 transition-colors duration-500 flex items-center justify-center relative overflow-hidden", promoSlides[currentPromo].color)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPromo}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          className="text-white text-xs md:text-sm font-medium px-10 text-center"
        >
          {promoSlides[currentPromo].text}
        </motion.div>
      </AnimatePresence>
      <button 
        onClick={() => setCurrentPromo((prev) => (prev - 1 + promoSlides.length) % promoSlides.length)}
        className="absolute left-2 p-1 hover:bg-white/10 rounded-full text-white transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button 
        onClick={() => setCurrentPromo((prev) => (prev + 1) % promoSlides.length)}
        className="absolute right-2 p-1 hover:bg-white/10 rounded-full text-white transition-colors"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
