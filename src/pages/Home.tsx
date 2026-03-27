import React from 'react';
import { ArrowRight, Shield, Zap, Target, Award, Users, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Section } from '../components/Section';
import { ProductCard } from '../components/ProductCard';
import { ReviewCard } from '../components/ReviewCard';
import { PRODUCTS, REVIEWS } from '../types';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/hero/1920/1080?grayscale" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-8"
          >
            <span className="text-brand-orange text-xs font-bold uppercase tracking-[0.4em] block">
              Redefine Your Limits
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-[0.85]">
              SHIFT YOUR <br />
              <span className="text-brand-orange">NARRATIVE.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-lg">
              Premium tools and apparel designed for the modern man who demands more from himself. Discipline is the only shortcut.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/products" className="btn-primary flex items-center justify-center space-x-2">
                <span>Shop Collection</span>
                <ArrowRight size={20} />
              </Link>
              <Link to="/mission" className="btn-outline flex items-center justify-center">
                Our Mission
              </Link>
            </div>
            
            <div className="flex items-center space-x-8 pt-8 border-t border-white/10">
              <div className="flex flex-col">
                <span className="text-2xl font-display font-bold">15K+</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Active Members</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-display font-bold">4.9/5</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Average Rating</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-display font-bold">24H</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Fast Shipping</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <Section className="bg-brand-gray" subtitle="The Challenge" title="STOP DRIFTING. START DRIVING.">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <p className="text-xl text-white/70 leading-relaxed">
              Most men live lives of quiet desperation, drifting from one distraction to the next. We provide the structure you need to break the cycle.
            </p>
            <div className="space-y-6">
              {[
                { icon: <Target className="text-brand-orange" />, title: "Lack of Focus", desc: "The world is designed to distract you. We help you reclaim your attention." },
                { icon: <Zap className="text-brand-orange" />, title: "Inconsistent Habits", desc: "Motivation is a myth. Systems and discipline are the only things that last." },
                { icon: <Shield className="text-brand-orange" />, title: "Weak Mindset", desc: "Build the mental fortitude to handle any challenge life throws your way." }
              ].map((item, i) => (
                <div key={i} className="flex space-x-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-brand-black border border-white/5 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold uppercase tracking-widest mb-1">{item.title}</h4>
                    <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 border border-brand-orange/20 translate-x-4 translate-y-4 z-0" />
            <img 
              src="https://picsum.photos/seed/focus/800/1000?grayscale" 
              alt="Focus" 
              className="relative z-10 w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      {/* Benefits Section */}
      <Section subtitle="Why InnerShift" title="ENGINEERED FOR EXCELLENCE" centered>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Award size={32} />, title: "Premium Quality", desc: "We don't cut corners. Every product is built to last a lifetime." },
            { icon: <Users size={32} />, title: "Strong Community", desc: "Join a brotherhood of men dedicated to constant improvement." },
            { icon: <CheckCircle size={32} />, title: "Proven Systems", desc: "Our tools are based on psychological principles of habit formation." },
            { icon: <Zap size={32} />, title: "Instant Impact", desc: "Start seeing results from day one with our structured programs." }
          ].map((benefit, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-brand-gray border border-white/5 p-10 text-center space-y-6"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-orange text-white">
                {benefit.icon}
              </div>
              <h4 className="text-xl font-display font-bold uppercase tracking-widest">{benefit.title}</h4>
              <p className="text-sm text-white/40 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Featured Products */}
      <Section className="bg-brand-black" subtitle="The Collection" title="ESSENTIAL TOOLS">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/products" className="btn-outline inline-flex items-center space-x-2">
            <span>View All Products</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </Section>

      {/* Social Proof */}
      <Section className="bg-brand-gray" subtitle="The Brotherhood" title="WHAT THEY'RE SAYING">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map(review => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </Section>

      {/* Brand Mission */}
      <Section className="relative overflow-hidden" subtitle="Our Purpose" title="BEYOND THE PRODUCT">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
             <img 
              src="https://picsum.photos/seed/mission/800/600?grayscale" 
              alt="Mission" 
              className="w-full h-auto grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-8 order-1 lg:order-2">
            <h3 className="text-3xl font-display font-bold uppercase tracking-widest leading-tight">
              WE ARE NOT JUST A BRAND. <br />
              <span className="text-brand-orange">WE ARE A MOVEMENT.</span>
            </h3>
            <p className="text-lg text-white/60 leading-relaxed">
              InnerShiftCo was founded on the belief that every man has a higher version of himself waiting to be unlocked. Our mission is to provide the physical and mental tools necessary to bridge that gap.
            </p>
            <Link to="/about" className="btn-primary inline-block">Read Our Story</Link>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-brand-orange text-white text-center">
        <div className="max-w-4xl mx-auto space-y-10">
          <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none">
            READY TO SHIFT <br /> YOUR LIFE?
          </h2>
          <p className="text-xl font-bold uppercase tracking-widest opacity-80">
            Join 15,000+ men on the path to self-mastery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link to="/products" className="bg-white text-brand-orange px-12 py-5 font-black uppercase tracking-[0.2em] text-sm hover:bg-brand-black hover:text-white transition-all">
              Shop Now
            </Link>
            <Link to="/contact" className="border-2 border-white px-12 py-5 font-black uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-brand-orange transition-all">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="py-12 bg-brand-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 opacity-30 grayscale">
          <span className="text-xl font-display font-black tracking-tighter">FORBES</span>
          <span className="text-xl font-display font-black tracking-tighter">GQ</span>
          <span className="text-xl font-display font-black tracking-tighter">MEN'S HEALTH</span>
          <span className="text-xl font-display font-black tracking-tighter">WIRED</span>
          <span className="text-xl font-display font-black tracking-tighter">ENTREPRENEUR</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
