import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../CartContext';
import { cn } from '../lib/utils';

export const Layout = () => {
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Sticky Cart Trigger (Mobile) */}
      <button 
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 z-40 lg:hidden bg-brand-orange text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <ShoppingCart size={24} />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-white text-brand-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-brand-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-gray z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h2 className="text-xl font-display font-bold uppercase tracking-widest">Your Cart</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-white/50 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <ShoppingCart size={48} className="text-white/10" />
                    <p className="text-white/50 font-bold uppercase tracking-widest text-sm">Your cart is empty</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="btn-primary py-3 px-6 text-xs"
                    >
                      Shop Now
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex space-x-4 border-b border-white/5 pb-6">
                      <div className="w-20 h-24 bg-brand-black overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow space-y-1">
                        <div className="flex justify-between">
                          <h3 className="text-sm font-bold uppercase tracking-widest">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-white/20 hover:text-brand-orange transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-white/40 font-bold uppercase tracking-widest">{item.category}</p>
                        <div className="pt-4 flex items-center justify-between">
                          <div className="flex items-center space-x-3 bg-brand-black px-2 py-1 border border-white/5">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-white/50 hover:text-white"><Minus size={12} /></button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-white/50 hover:text-white"><Plus size={12} /></button>
                          </div>
                          <span className="text-sm font-bold">${item.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-brand-black border-t border-white/5 space-y-4">
                  <div className="flex justify-between text-sm uppercase tracking-widest font-bold">
                    <span className="text-white/50">Subtotal</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm uppercase tracking-widest font-bold">
                    <span className="text-white/50">Shipping</span>
                    <span className="text-brand-orange">FREE</span>
                  </div>
                  <div className="pt-4 flex justify-between text-xl font-display font-bold uppercase tracking-widest">
                    <span>Total</span>
                    <span>${totalPrice}</span>
                  </div>
                  <button className="btn-primary w-full mt-4">Checkout Now</button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-grow pt-20">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
