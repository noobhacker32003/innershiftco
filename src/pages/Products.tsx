import React, { useState } from 'react';
import { Section } from '../components/Section';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../types';
import { Filter, ChevronDown } from 'lucide-react';

const CATEGORIES = ['All', 'Productivity', 'Apparel', 'Wellness', 'Education'];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');

  const filteredProducts = PRODUCTS.filter(p => 
    activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <div className="pt-20">
      <Section subtitle="The Collection" title="PREMIUM TOOLS FOR MASTERY">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-10">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center space-x-2">
                <Filter size={16} />
                <span>Categories</span>
              </h4>
              <div className="space-y-4">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`block text-sm font-bold uppercase tracking-widest transition-colors ${
                      activeCategory === cat ? 'text-brand-orange' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Sort By</h4>
              <div className="relative group">
                <button className="w-full bg-brand-gray border border-white/10 px-4 py-3 text-xs font-bold uppercase tracking-widest flex items-center justify-between">
                  <span>{sortBy}</span>
                  <ChevronDown size={14} />
                </button>
                <div className="absolute top-full left-0 w-full bg-brand-gray border border-white/10 mt-1 hidden group-hover:block z-20">
                  {['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest'].map(opt => (
                    <button 
                      key={opt}
                      onClick={() => setSortBy(opt)}
                      className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 bg-brand-orange/10 border border-brand-orange/20 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand-orange">Limited Offer</h4>
              <p className="text-xs text-white/60 leading-relaxed">Get 15% off when you bundle 3 or more items. Discount applied at checkout.</p>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            <div className="flex justify-between items-center mb-10 text-xs font-bold uppercase tracking-widest text-white/40">
              <span>Showing {filteredProducts.length} Products</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Products;
