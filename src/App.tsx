import React, { useState, useMemo, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Search } from 'lucide-react';

// Types & Constants
import { Product, CartItem, UserProfile, ViewMode, AuthMode } from './types';
import { initialProducts } from './data';
import { promoSlides } from './constants';
import { cn } from './lib/utils';

// Components
import { PromoSlider } from './components/PromoSlider';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { Footer } from './components/Footer';
import { CartSidebar } from './components/CartSidebar';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ProductModal } from './components/ProductModal';

export default function App() {
  const [allProducts, setAllProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [currentPromo, setCurrentPromo] = useState(0);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  
  // Auth State
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  
  // Admin Dashboard State
  const [view, setView] = useState<ViewMode>('shop');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  
  // Form States
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', phone: '' });

  // Auto-play promo slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promoSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Admin Login Check
    if (authMode === 'login' && authForm.email === 'admin@amarshop.bd' && authForm.password === 'admin123') {
      setUser({ name: 'Admin User', email: 'admin@amarshop.bd', phone: '01700000000' });
      setIsAdmin(true);
      setShowAuthModal(false);
      setAuthForm({ name: '', email: '', password: '', phone: '' });
      return;
    }

    if (authMode === 'signup') {
      setAuthMode('verify');
      return;
    }
    
    if (authMode === 'verify') {
      if (verificationCode.length === 6) {
        setIsVerifying(true);
        setTimeout(() => {
          setUser({ name: authForm.name, email: authForm.email, phone: authForm.phone });
          setShowAuthModal(false);
          setIsVerifying(false);
          setAuthMode('login');
          setAuthForm({ name: '', email: '', password: '', phone: '' });
          setVerificationCode('');
        }, 1500);
      }
      return;
    }

    // Regular User Login
    setUser({ name: 'Sajid Albab', email: authForm.email, phone: '01712345678' });
    setShowAuthModal(false);
    setAuthForm({ name: '', email: '', password: '', phone: '' });
  };

  const handleLogout = () => {
    setUser(null);
    setIsAdmin(false);
    setView('shop');
    setIsMoreMenuOpen(false);
  };

  const categories = ['All', ...Array.from(new Set(allProducts.map(p => p.category)))];

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [allProducts, searchQuery, selectedCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    setTimeout(() => {
      setOrderPlaced(false);
      setShowCheckout(false);
      setCart([]);
      setIsCartOpen(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <PromoSlider currentPromo={currentPromo} setCurrentPromo={setCurrentPromo} />
      <Navbar 
        user={user}
        isAdmin={isAdmin}
        view={view}
        setView={setView}
        cartCount={cartCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        setIsCartOpen={setIsCartOpen}
        setIsMoreMenuOpen={setIsMoreMenuOpen}
        isMoreMenuOpen={isMoreMenuOpen}
        setShowAuthModal={setShowAuthModal}
        setAuthMode={setAuthMode}
        handleLogout={handleLogout}
      />

      {view === 'shop' ? (
        <>
          <Hero />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Our Products</h2>
                <p className="text-slate-500">Handpicked quality products just for you.</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-all",
                      selectedCategory === category 
                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200" 
                        : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} addToCart={addToCart} />
                ))}
              </AnimatePresence>
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">No products found</h3>
                <p className="text-slate-500">Try adjusting your search or category filter.</p>
              </div>
            )}
          </main>
        </>
      ) : (
        <AdminDashboard 
          allProducts={allProducts}
          setAllProducts={setAllProducts}
          setEditingProduct={setEditingProduct}
          setShowProductModal={setShowProductModal}
        />
      )}

      <Footer />

      <CartSidebar 
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cart={cart}
        cartCount={cartCount}
        cartTotal={cartTotal}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        setShowCheckout={setShowCheckout}
      />

      <CheckoutModal 
        showCheckout={showCheckout}
        setShowCheckout={setShowCheckout}
        orderPlaced={orderPlaced}
        handleCheckout={handleCheckout}
        cartTotal={cartTotal}
      />

      <AuthModal 
        showAuthModal={showAuthModal}
        setShowAuthModal={setShowAuthModal}
        authMode={authMode}
        setAuthMode={setAuthMode}
        authForm={authForm}
        setAuthForm={setAuthForm}
        handleAuthSubmit={handleAuthSubmit}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        verificationCode={verificationCode}
        setVerificationCode={setVerificationCode}
        isVerifying={isVerifying}
      />

      <ProductModal 
        showProductModal={showProductModal}
        setShowProductModal={setShowProductModal}
        editingProduct={editingProduct}
        allProducts={allProducts}
        setAllProducts={setAllProducts}
      />
    </div>
  );
}
