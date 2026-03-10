import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';

interface CheckoutModalProps {
  showCheckout: boolean;
  setShowCheckout: (show: boolean) => void;
  orderPlaced: boolean;
  handleCheckout: (e: React.FormEvent) => void;
  cartTotal: number;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  showCheckout,
  setShowCheckout,
  orderPlaced,
  handleCheckout,
  cartTotal
}) => {
  return (
    <AnimatePresence>
      {showCheckout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !orderPlaced && setShowCheckout(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
          >
            {orderPlaced ? (
              <div className="p-12 text-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </motion.div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Order Placed!</h2>
                <p className="text-slate-500 mb-8">
                  Thank you for shopping with Amar Shop. Your order has been received and is being processed.
                </p>
                <div className="bg-slate-50 p-4 rounded-2xl text-sm text-slate-600">
                  Order ID: #AS-{Math.floor(Math.random() * 1000000)}
                </div>
              </div>
            ) : (
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-slate-900">Checkout</h2>
                  <button onClick={() => setShowCheckout(false)} className="p-2 hover:bg-slate-100 rounded-full">
                    <X className="w-6 h-6 text-slate-400" />
                  </button>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                      <input required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="John Doe" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                      <input required type="tel" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="017XXXXXXXX" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Delivery Address</label>
                    <textarea required rows={3} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none" placeholder="House, Road, Area, City" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Payment Method</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="relative flex items-center p-4 border-2 border-emerald-600 bg-emerald-50 rounded-xl cursor-pointer">
                        <input type="radio" name="payment" defaultChecked className="hidden" />
                        <span className="font-bold text-emerald-800">Cash on Delivery</span>
                      </label>
                      <label className="relative flex items-center p-4 border-2 border-slate-200 rounded-xl cursor-not-allowed opacity-50">
                        <input type="radio" name="payment" disabled className="hidden" />
                        <span className="font-bold text-slate-400">bKash / Nagad</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-emerald-200 transition-all"
                    >
                      Confirm Order (৳{(cartTotal + 60).toLocaleString()})
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
