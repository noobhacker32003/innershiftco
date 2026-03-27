import React from 'react';
import { Section } from '../components/Section';
import { Target, Shield, Zap, Award, Users, CheckCircle } from 'lucide-react';

const Mission = () => {
  return (
    <div className="pt-20">
      <Section subtitle="Our Mission" title="THE INNERSHIFT PHILOSOPHY">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <h3 className="text-4xl font-display font-bold uppercase tracking-widest leading-none">
              WE BELIEVE IN THE <br /> <span className="text-brand-orange">POWER OF DISCIPLINE.</span>
            </h3>
            <p className="text-xl text-white/60 leading-relaxed">
              InnerShiftCo was born from the realization that most men are living far below their potential. We don't believe in hacks or shortcuts. We believe in the compounding power of daily discipline and the tools that facilitate it.
            </p>
            <div className="space-y-6">
              {[
                { title: "Radical Responsibility", desc: "You are the architect of your own life. No excuses, only results." },
                { title: "Constant Evolution", desc: "If you're not growing, you're dying. We push for 1% daily improvement." },
                { title: "The Stoic Path", desc: "Control what you can, accept what you can't, and act with virtue." }
              ].map((item, i) => (
                <div key={i} className="flex space-x-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-brand-orange/20 text-brand-orange flex items-center justify-center font-black">0{i+1}</div>
                  <div>
                    <h4 className="text-lg font-bold uppercase tracking-widest mb-1">{item.title}</h4>
                    <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <img 
              src="https://picsum.photos/seed/philosophy/800/1000?grayscale" 
              alt="Philosophy" 
              className="w-full h-auto grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      <Section className="bg-brand-gray" subtitle="The Vision" title="A GLOBAL BROTHERHOOD">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Users size={32} />, title: "Community", desc: "Connecting 100,000+ men globally by 2030 to support each other's growth." },
            { icon: <Target size={32} />, title: "Impact", desc: "Providing the tools and education to help men reclaim their focus and purpose." },
            { icon: <Award size={32} />, title: "Legacy", desc: "Building a brand that stands for excellence and integrity for generations." }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-6 p-10 border border-white/5 bg-brand-black">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-orange text-white">
                {item.icon}
              </div>
              <h4 className="text-xl font-display font-bold uppercase tracking-widest">{item.title}</h4>
              <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Mission;
