import React from 'react';
import { motion } from 'motion/react';
import { Star, Heart, Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, addToCart }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all group"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-slate-400 hover:text-rose-500 transition-colors">
          <Heart className="w-5 h-5" />
        </button>
        <div className="absolute bottom-4 left-4">
          <span className="px-2 py-1 bg-emerald-600 text-white text-[10px] font-bold rounded uppercase tracking-wider">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-medium text-slate-600">{product.rating}</span>
        </div>
        <h3 className="font-bold text-lg text-slate-900 mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-emerald-700">৳{product.price.toLocaleString()}</span>
          <button 
            onClick={() => addToCart(product)}
            className="p-2 bg-slate-900 text-white rounded-lg hover:bg-emerald-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
