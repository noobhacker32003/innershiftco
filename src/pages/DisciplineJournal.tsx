import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  X, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Zap, 
  Target, 
  Clock, 
  Layout as LayoutIcon, 
  ChevronDown,
  ShoppingCart,
  Award,
  TrendingUp,
  Brain
} from 'lucide-react';
import { Section } from '../components/Section';
import { useCart } from '../CartContext';
import { PRODUCTS } from '../types';
import { cn } from '../lib/utils';

const DisciplineJournal = () => {
  const { addToCart } = useCart();
  const product = PRODUCTS.find(p => p.id === '1') || PRODUCTS[0];
  const [showSticky, setShowSticky] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowSticky(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: <LayoutIcon size={24} />, title: "Daily Planning Pages", desc: "Structured layouts to prioritize your most important tasks every morning." },
    { icon: <TrendingUp size={24} />, title: "Habit Tracker", desc: "Visual progress markers to keep your consistency streak alive." },
    { icon: <Target size={24} />, title: "Goal Setting Framework", desc: "Break down long-term visions into actionable weekly milestones." },
    { icon: <Brain size={24} />, title: "Reflection Prompts", desc: "Evening reviews to audit your performance and improve for tomorrow." },
    { icon: <Zap size={24} />, title: "Minimal Distraction", desc: "Clean, elegant design that keeps your focus where it belongs: on your goals." }
  ];

  const steps = [
    { step: "01", title: "Set Your Daily Goals", desc: "Identify your 'Big 3' tasks every morning to ensure you move the needle." },
    { step: "02", title: "Track Habits", desc: "Check off your non-negotiables throughout the day to build momentum." },
    { step: "03", title: "Reflect & Improve", desc: "Review your wins and losses at night to optimize your next 24 hours." }
  ];

  const faqs = [
    { q: "How long does the journal last?", a: "The Discipline Journal is designed for 90 days of consistent daily use. We've found this is the perfect timeframe to solidify life-changing habits." },
    { q: "Is it suitable for beginners?", a: "Absolutely. We include a comprehensive guide at the beginning of the journal to explain the framework and how to get the most out of it." },
    { q: "What is the shipping time?", a: "We ship worldwide. UK orders typically arrive in 2-3 business days. International orders take 7-10 business days." },
    { q: "Do you offer a guarantee?", a: "Yes. If you don't feel more disciplined after 30 days of consistent use, we'll give you a full refund. No questions asked." }
  ];

  return (
    <div className="bg-[#FBFBFB] text-[#1D1D1F] font-sans selection:bg-brand-orange/30">
      {/* Sticky Buy Now */}
      <AnimatePresence>
        {showSticky && (
          <motion.div 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-xl z-[100] border-b border-black/5 py-4 px-6 shadow-sm"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded" />
                <div className="hidden sm:block">
                  <p className="font-bold text-sm uppercase tracking-wider">{product.name}</p>
                  <p className="text-xs text-black/40 font-bold">$45.00 <span className="line-through ml-2">$55.00</span></p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="hidden md:block text-[10px] font-bold uppercase tracking-widest text-brand-orange animate-pulse">Limited Stock: 14 Left</span>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-brand-orange text-white px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform flex items-center space-x-2"
                >
                  <ShoppingCart size={14} />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-brand-orange/10 text-brand-orange px-4 py-1 rounded-full">
              <Award size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Trusted by 10,000+ users</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.9] text-brand-black">
              THE <br /> DISCIPLINE <br /> <span className="text-brand-orange">JOURNAL.</span>
            </h1>
            <p className="text-2xl font-display font-medium text-black/40 italic">
              Build Consistency. Master Your Mind.
            </p>
            <p className="text-lg text-black/60 leading-relaxed max-w-md">
              A premium, structured framework designed to eliminate procrastination and build the iron-clad habits of high-performers.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => addToCart(product)}
                className="bg-brand-black text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-brand-orange transition-colors shadow-xl shadow-black/10"
              >
                Start Your Journey
              </button>
              <div className="flex items-center space-x-4 px-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-8 h-8 rounded-full border-2 border-white" />
                  ))}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-black/40">
                  <div className="flex items-center text-brand-orange mb-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="currentColor" />)}
                  </div>
                  4.9/5 Rating
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-brand-orange/5 rounded-full blur-3xl z-0" />
            <img 
              src={product.image} 
              alt="The Discipline Journal" 
              className="relative z-10 w-full h-auto rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <Section className="bg-white" subtitle="The Reality" title="WHY MOST MEN FAIL.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Lack of Focus", desc: "The modern world is designed to steal your attention. Without a plan, you are just a passenger in someone else's agenda." },
            { title: "Procrastination", desc: "Waiting for 'motivation' is a trap. Discipline is doing what needs to be done, especially when you don't feel like it." },
            { title: "No Structure", desc: "Random actions lead to random results. Without a daily framework, your potential is wasted on trivial tasks." }
          ].map((item, i) => (
            <div key={i} className="space-y-4 p-8 rounded-3xl bg-[#FBFBFB] border border-black/5">
              <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center">
                <X size={24} />
              </div>
              <h4 className="text-xl font-display font-bold uppercase tracking-widest">{item.title}</h4>
              <p className="text-sm text-black/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Solution Section */}
      <section className="py-24 px-6 bg-brand-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-orange/5 blur-[120px] rounded-full translate-x-1/2" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 relative z-10">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-[0.4em]">The Solution</span>
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter leading-none">
              YOUR DAILY <br /> <span className="text-brand-orange">COMMAND CENTER.</span>
            </h2>
            <p className="text-xl text-white/60 leading-relaxed">
              The Discipline Journal isn't just a book. It's a proven operating system for your life. It bridges the gap between who you are and who you want to become.
            </p>
            <ul className="space-y-4">
              {["Build iron-clad consistency", "Master your morning routine", "Eliminate decision fatigue", "Audit your progress nightly"].map((text, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <Check className="text-brand-orange" size={20} />
                  <span className="text-lg font-medium">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative z-10">
            <img 
              src="https://picsum.photos/seed/journal-open/1000/800?grayscale" 
              alt="Journal Interior" 
              className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Section subtitle="Inside the Journal" title="DESIGNED FOR FOCUS.">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-10 rounded-3xl bg-white shadow-sm border border-black/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-brand-orange/10 text-brand-orange rounded-2xl flex items-center justify-center mb-8">
                {f.icon}
              </div>
              <h4 className="text-xl font-display font-bold uppercase tracking-widest mb-4">{f.title}</h4>
              <p className="text-sm text-black/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How It Works */}
      <Section className="bg-brand-black text-white" subtitle="The Process" title="THREE STEPS TO MASTERY.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((s, i) => (
            <div key={i} className="relative p-10 rounded-3xl bg-white/5 border border-white/10 overflow-hidden group">
              <span className="absolute -top-4 -right-4 text-8xl font-display font-black text-white/5 group-hover:text-brand-orange/10 transition-colors">{s.step}</span>
              <h4 className="text-2xl font-display font-bold uppercase tracking-widest mb-4 relative z-10">{s.title}</h4>
              <p className="text-sm text-white/50 leading-relaxed relative z-10">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Benefits Section */}
      <Section subtitle="The Result" title="WHAT YOU GAIN.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: <Zap className="text-brand-orange" />, title: "Increased Productivity", desc: "Accomplish more in 4 hours than most do in 40 by focusing on high-leverage tasks." },
            { icon: <Target className="text-brand-orange" />, title: "Better Focus", desc: "Train your brain to resist the pull of cheap dopamine and stay on task." },
            { icon: <Award className="text-brand-orange" />, title: "Strong Discipline", desc: "Build the self-trust that comes from keeping the promises you make to yourself." },
            { icon: <Clock className="text-brand-orange" />, title: "Reduced Stress", desc: "Eliminate the anxiety of 'not knowing what to do' with a clear daily roadmap." }
          ].map((b, i) => (
            <div key={i} className="flex space-x-8 p-10 rounded-3xl bg-white border border-black/5">
              <div className="flex-shrink-0 w-16 h-16 bg-[#FBFBFB] rounded-2xl flex items-center justify-center">
                {b.icon}
              </div>
              <div>
                <h4 className="text-xl font-display font-bold uppercase tracking-widest mb-2">{b.title}</h4>
                <p className="text-sm text-black/50 leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Product Preview Gallery */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 row-span-2 rounded-3xl overflow-hidden shadow-lg">
              <img src="https://picsum.photos/seed/journal-lifestyle/1200/1000?grayscale" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-square">
              <img src="https://picsum.photos/seed/journal-close/800/800?grayscale" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg aspect-square">
              <img src="https://picsum.photos/seed/journal-pen/800/800?grayscale" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Section className="bg-[#FBFBFB]" subtitle="The Brotherhood" title="REAL TRANSFORMATIONS.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Alex Rivera", role: "Tech Founder", text: "I used to struggle with shiny object syndrome. This journal forced me to pick one thing and stick to it. My business has doubled in 3 months." },
            { name: "Sarah Chen", role: "PhD Student", text: "The daily reflection prompts are a game changer. I finally feel like I'm in control of my schedule instead of my schedule controlling me." },
            { name: "Mark Thompson", role: "Sales Executive", text: "Premium quality. It feels like a high-end tool, which makes me take my planning more seriously. Best investment I've made this year." }
          ].map((t, i) => (
            <div key={i} className="p-10 rounded-3xl bg-white border border-black/5 space-y-6">
              <div className="flex text-brand-orange">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-lg italic text-black/70 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange font-bold">{t.name[0]}</div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest">{t.name}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-black/30">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Comparison Section */}
      <Section subtitle="The Choice" title="WITH VS WITHOUT.">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-px bg-black/5 rounded-3xl overflow-hidden border border-black/5">
          <div className="bg-white p-12 space-y-8">
            <h4 className="text-xl font-display font-bold uppercase tracking-widest text-black/30">Without Journal</h4>
            <ul className="space-y-4">
              {["Reactive mindset", "Constant procrastination", "Wasted potential", "High stress & anxiety", "No clear direction"].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-black/40">
                  <X size={16} className="text-red-500" />
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-brand-black p-12 space-y-8 relative">
            <div className="absolute top-4 right-4 bg-brand-orange text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1">Recommended</div>
            <h4 className="text-xl font-display font-bold uppercase tracking-widest text-white">With InnerShift</h4>
            <ul className="space-y-4">
              {["Proactive command", "Iron-clad consistency", "Daily progress", "Calm & focused mind", "Clear 90-day vision"].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-white">
                  <Check size={16} className="text-brand-orange" />
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Pricing Section */}
      <Section id="pricing" className="bg-white" subtitle="The Investment" title="MASTER YOUR TIME.">
        <div className="max-w-2xl mx-auto text-center space-y-10">
          <div className="p-12 rounded-[40px] bg-[#FBFBFB] border-2 border-brand-orange relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-brand-orange" />
            <span className="text-brand-orange text-xs font-bold uppercase tracking-widest mb-4 block">Limited Time Offer</span>
            <h3 className="text-4xl font-display font-black uppercase tracking-widest mb-2">The Discipline Journal</h3>
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className="text-5xl font-display font-black">$45.00</span>
              <span className="text-2xl text-black/20 line-through font-bold">$55.00</span>
            </div>
            <ul className="space-y-4 mb-10 text-left max-w-xs mx-auto">
              {["90-Day Structured Framework", "Premium Hardcover Finish", "Free Global Shipping", "Habit Tracking System", "Digital Companion Guide"].map((item, i) => (
                <li key={i} className="flex items-center space-x-3">
                  <Check size={16} className="text-brand-orange" />
                  <span className="text-sm font-bold uppercase tracking-widest text-black/60">{item}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => addToCart(product)}
              className="w-full bg-brand-orange text-white py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:scale-[1.02] transition-transform shadow-xl shadow-brand-orange/20"
            >
              Buy Now - Save 20%
            </button>
            <div className="mt-6 flex items-center justify-center space-x-2 text-black/40">
              <ShieldCheck size={16} />
              <span className="text-[10px] font-bold uppercase tracking-widest">30-Day Money Back Guarantee</span>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section subtitle="Questions" title="FREQUENTLY ASKED.">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-black/5">
              <button 
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-bold uppercase tracking-widest group-hover:text-brand-orange transition-colors">{faq.q}</span>
                <ChevronDown size={20} className={cn("transition-transform", activeFaq === i && "rotate-180")} />
              </button>
              <AnimatePresence>
                {activeFaq === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-black/50 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <section className="py-40 px-6 bg-brand-black text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="https://picsum.photos/seed/final/1920/1080?grayscale" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.85]">
              TAKE CONTROL <br /> OF YOUR LIFE <br /> <span className="text-brand-orange">TODAY.</span>
            </h2>
            <p className="text-xl font-bold uppercase tracking-widest opacity-60">
              Your future self is waiting for you to start.
            </p>
          </motion.div>
          <button 
            onClick={() => {
              addToCart(product);
              document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-brand-orange text-white px-16 py-6 rounded-full font-black uppercase tracking-[0.2em] text-sm hover:scale-110 transition-transform shadow-2xl shadow-brand-orange/40"
          >
            Get Your Journal Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default DisciplineJournal;
