import React from 'react';
import { Section } from '../components/Section';
import { Award, Users, Shield, Zap } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-20">
      <Section subtitle="Our Story" title="BORN FROM DISCIPLINE">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <p className="text-xl text-white/60 leading-relaxed">
              InnerShiftCo was founded in 2024 by a group of men who were tired of the "soft" approach to personal development. We saw a world that was making men weaker, and we decided to build a brand that would make them stronger.
            </p>
            <p className="text-lg text-white/40 leading-relaxed">
              We started with a single product: The Discipline Journal. We didn't know if anyone else wanted it, but we knew we needed it. From those humble beginnings, we've grown into a global community of high-performers.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
              <div>
                <h4 className="text-4xl font-display font-black text-brand-orange">2024</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Founded</p>
              </div>
              <div>
                <h4 className="text-4xl font-display font-black text-brand-orange">15K+</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Members</p>
              </div>
              <div>
                <h4 className="text-4xl font-display font-black text-brand-orange">50+</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Products</p>
              </div>
              <div>
                <h4 className="text-4xl font-display font-black text-brand-orange">12</h4>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Countries</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/about/800/1000?grayscale" 
              alt="About Us" 
              className="w-full h-auto grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      <Section className="bg-brand-gray" subtitle="The Team" title="LED BY EXPERIENCE">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: "Marcus Thorne", role: "Founder & Lead Mentor", image: "https://picsum.photos/seed/team1/600/800?grayscale" },
            { name: "David Miller", role: "Head of Product Design", image: "https://picsum.photos/seed/team2/600/800?grayscale" },
            { name: "James Harrison", role: "Community Director", image: "https://picsum.photos/seed/team3/600/800?grayscale" }
          ].map((member, i) => (
            <div key={i} className="group space-y-6">
              <div className="aspect-[3/4] overflow-hidden bg-brand-black">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-display font-bold uppercase tracking-widest">{member.name}</h4>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default About;
