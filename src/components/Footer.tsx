import React from 'react';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  ShoppingBag, 
  MapPin, 
  Phone, 
  Mail 
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Amar Shop</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Your one-stop destination for quality products in Bangladesh. We bring you the best from local artisans and global brands.
            </p>
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 hover:text-emerald-400 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 hover:text-emerald-400 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 hover:text-emerald-400 cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Contact Us</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Customer Service</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Shipping Info</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Returns & Refunds</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">Order Tracking</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors">FAQs</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Gulshan 1, Dhaka, Bangladesh
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400" />
                +880 1234 567890
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400" />
                support@amarshop.bd
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-xs">
          <p>© 2026 Amar Shop. All rights reserved. Built for Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
};
