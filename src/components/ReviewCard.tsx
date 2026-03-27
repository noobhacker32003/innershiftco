import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Review } from '../types';
import { motion } from 'motion/react';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-brand-gray border border-white/5 p-8 relative"
    >
      <Quote className="absolute top-6 right-6 text-brand-orange/10" size={48} />
      
      <div className="flex space-x-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={14} 
            className={i < review.rating ? "text-brand-orange" : "text-white/10"} 
            fill={i < review.rating ? "currentColor" : "none"}
          />
        ))}
      </div>

      <p className="text-white/80 text-lg italic leading-relaxed mb-8">
        "{review.comment}"
      </p>

      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange font-bold">
          {review.name.charAt(0)}
        </div>
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest">{review.name}</h4>
          <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold">{review.date}</span>
        </div>
      </div>
    </motion.div>
  );
};
