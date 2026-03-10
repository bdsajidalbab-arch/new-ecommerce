import React from 'react';
import { 
  ShoppingBag, 
  Search, 
  ShoppingCart, 
  User, 
  MoreVertical, 
  Menu,
  Package,
  Settings,
  LogOut,
  Lock,
  UserPlus,
  Truck,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, ViewMode } from '../types';
import { cn } from '../lib/utils';

interface NavbarProps {
  user: UserProfile | null;
  isAdmin: boolean;
  view: ViewMode;
  setView: (view: ViewMode) => void;
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsMoreMenuOpen: (open: boolean) => void;
  isMoreMenuOpen: boolean;
  setShowAuthModal: (open: boolean) => void;
  setAuthMode: (mode: 'login' | 'signup' | 'verify') => void;
  handleLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  isAdmin,
  view,
  setView,
  cartCount,
  searchQuery,
  setSearchQuery,
  setIsCartOpen,
  setIsMoreMenuOpen,
  isMoreMenuOpen,
  setShowAuthModal,
  setAuthMode,
  handleLogout
}) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-2 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-emerald-800">Amar Shop</span>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={() => user ? setIsMoreMenuOpen(!isMoreMenuOpen) : setShowAuthModal(true)}
              className={cn(
                "p-2 rounded-full transition-colors flex items-center gap-2",
                user ? "bg-emerald-50 text-emerald-600 px-3" : "hover:bg-slate-100 text-slate-600"
              )}
            >
              <User className="w-6 h-6" />
              {user && <span className="text-sm font-bold hidden sm:inline">{user.name.split(' ')[0]}</span>}
            </button>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-slate-600" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                className={cn(
                  "p-2 rounded-full transition-colors",
                  isMoreMenuOpen ? "bg-emerald-50 text-emerald-600" : "hover:bg-slate-100 text-slate-600"
                )}
              >
                <MoreVertical className="w-6 h-6" />
              </button>
              
              <AnimatePresence>
                {isMoreMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsMoreMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-20"
                    >
                      {user ? (
                        <>
                          <div className="px-4 py-3 border-b border-slate-100">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Logged in as</p>
                            <p className="font-bold text-slate-900">{user.name}</p>
                            <p className="text-xs text-slate-500">{user.email}</p>
                          </div>
                          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                            <Package className="w-4 h-4 text-emerald-500" />
                            My Orders
                          </button>
                          {isAdmin && (
                            <button 
                              onClick={() => { setView(view === 'shop' ? 'admin' : 'shop'); setIsMoreMenuOpen(false); }}
                              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-emerald-600 font-bold hover:bg-emerald-50 transition-colors"
                            >
                              <Settings className="w-4 h-4 text-emerald-500" />
                              {view === 'shop' ? 'Admin Dashboard' : 'Back to Shop'}
                            </button>
                          )}
                          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                            <Settings className="w-4 h-4 text-emerald-500" />
                            Account Settings
                          </button>
                          <div className="border-t border-slate-100 my-1" />
                          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-rose-600 hover:bg-rose-50 transition-colors">
                            <LogOut className="w-4 h-4" />
                            Logout
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => { setShowAuthModal(true); setAuthMode('login'); setIsMoreMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                            <Lock className="w-4 h-4 text-emerald-500" />
                            Login to Account
                          </button>
                          <button onClick={() => { setShowAuthModal(true); setAuthMode('signup'); setIsMoreMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                            <UserPlus className="w-4 h-4 text-emerald-500" />
                            Create New Account
                          </button>
                        </>
                      )}
                      <div className="border-t border-slate-100 my-1" />
                      <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                        <Truck className="w-4 h-4 text-emerald-500" />
                        Track My Order
                      </button>
                      <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                        <HelpCircle className="w-4 h-4 text-emerald-500" />
                        Help Center
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <button className="md:hidden p-2 hover:bg-slate-100 rounded-full transition-colors">
              <Menu className="w-6 h-6 text-slate-600" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
