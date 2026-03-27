import React from 'react';
import { Section } from '../components/Section';
import { ReviewCard } from '../components/ReviewCard';
import { REVIEWS } from '../types';
import { Star } from 'lucide-react';

const Reviews = () => {
  return (
    <div className="pt-20">
      <Section subtitle="Testimonials" title="THE BROTHERHOOD SPEAKS">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3 space-y-10">
            <div className="bg-brand-gray border border-white/5 p-10 text-center space-y-6">
              <h3 className="text-6xl font-display font-black text-brand-orange">4.9</h3>
              <div className="flex justify-center space-x-2 text-brand-orange">
                {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
              </div>
              <p className="text-sm font-bold uppercase tracking-widest text-white/40">Based on 1,500+ Reviews</p>
              <div className="pt-6 border-t border-white/5 space-y-4">
                {[5, 4, 3, 2, 1].map(stars => (
                  <div key={stars} className="flex items-center space-x-4 text-[10px] font-bold uppercase tracking-widest">
                    <span className="w-4">{stars}★</span>
                    <div className="flex-grow h-1 bg-white/5 overflow-hidden">
                      <div className="h-full bg-brand-orange" style={{ width: stars === 5 ? '85%' : stars === 4 ? '10%' : '5%' }} />
                    </div>
                    <span className="w-8 text-white/40">{stars === 5 ? '85%' : stars === 4 ? '10%' : '5%'}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-10 bg-brand-orange text-white space-y-6">
              <h4 className="text-xl font-display font-bold uppercase tracking-widest">Share Your Story</h4>
              <p className="text-sm opacity-80 leading-relaxed">How has InnerShift changed your life? We want to hear from you.</p>
              <button className="w-full border-2 border-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-brand-orange transition-all">Write a Review</button>
            </div>
          </div>

          <div className="flex-grow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {REVIEWS.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))}
              {/* Duplicate reviews for visual density */}
              {REVIEWS.map(review => (
                <ReviewCard key={review.id + '-dup'} review={review} />
              ))}
            </div>
            <div className="mt-16 text-center">
              <button className="btn-outline">Load More Reviews</button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Reviews;
