import React from 'react';
import { ShoppingCart, Star, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-brand-gray border border-white/5 overflow-hidden"
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
        {product.isBestSeller && (
          <span className="bg-brand-orange text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1">
            Best Seller
          </span>
        )}
        {product.isLimited && (
          <span className="bg-white text-brand-black text-[10px] font-bold uppercase tracking-widest px-2 py-1">
            Limited Edition
          </span>
        )}
      </div>

      {/* Image */}
      <Link to={`/products/${product.slug}`} className="relative aspect-[3/4] block overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-brand-black/40 transition-colors" />
        
        {/* Quick Add Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="absolute bottom-0 left-0 w-full bg-brand-orange text-white py-4 font-bold uppercase tracking-widest translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center space-x-2"
        >
          <ShoppingCart size={18} />
          <span>Add to Cart</span>
        </button>
      </Link>

      {/* Content */}
      <div className="p-6 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{product.category}</span>
          <div className="flex items-center text-brand-orange">
            <Star size={12} fill="currentColor" />
            <span className="text-[10px] font-bold ml-1">4.9</span>
          </div>
        </div>
        <Link to={`/products/${product.slug}`}>
          <h3 className="text-lg font-display font-bold text-white group-hover:text-brand-orange transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-white/50 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        <div className="pt-4 flex items-center justify-between">
          <span className="text-xl font-display font-bold text-white">${product.price}</span>
          <Link to={`/products/${product.slug}`} className="text-white/30 hover:text-white transition-colors">
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
