import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-gray border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <Link to="/" className="text-2xl font-display font-black tracking-tighter text-white">
            INNER<span className="text-brand-orange">SHIFT</span>CO
          </Link>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            Empowering men to shift their inner narrative through discipline, productivity, and premium tools for self-mastery.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-white/70 hover:text-brand-orange transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-white/70 hover:text-brand-orange transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-white/70 hover:text-brand-orange transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-white/70 hover:text-brand-orange transition-colors"><Youtube size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-display font-bold uppercase tracking-widest mb-6">Shop</h4>
          <ul className="space-y-4 text-sm text-white/50">
            <li><Link to="/products" className="hover:text-brand-orange transition-colors">All Products</Link></li>
            <li><Link to="/products" className="hover:text-brand-orange transition-colors">Best Sellers</Link></li>
            <li><Link to="/products" className="hover:text-brand-orange transition-colors">New Arrivals</Link></li>
            <li><Link to="/bulk-orders" className="hover:text-brand-orange transition-colors">Bulk Orders</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display font-bold uppercase tracking-widest mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-white/50">
            <li><Link to="/about" className="hover:text-brand-orange transition-colors">About Us</Link></li>
            <li><Link to="/mission" className="hover:text-brand-orange transition-colors">Our Mission</Link></li>
            <li><Link to="/reviews" className="hover:text-brand-orange transition-colors">Reviews</Link></li>
            <li><Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-display font-bold uppercase tracking-widest mb-6">Newsletter</h4>
          <p className="text-white/50 text-sm mb-4">Join the InnerShift community for weekly insights and exclusive offers.</p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-white/5 border border-white/10 px-4 py-2 text-sm focus:outline-none focus:border-brand-orange flex-grow"
            />
            <button className="bg-brand-orange text-white px-4 py-2 font-bold text-xs uppercase tracking-widest">Join</button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-10 text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">
        <p>© 2026 INNERSHIFTCO. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Shipping & Returns</a>
        </div>
      </div>
    </footer>
  );
};
