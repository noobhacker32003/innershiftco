import React from 'react';
import { Section } from '../components/Section';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';

const EventsServices = () => {
  return (
    <div className="pt-20">
      <Section subtitle="Events & Services" title="EXPERIENCE THE SHIFT">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="text-3xl font-display font-bold uppercase tracking-widest leading-tight">
                UPCOMING <br /> <span className="text-brand-orange">RETREATS & WORKSHOPS</span>
              </h3>
              <p className="text-lg text-white/60 leading-relaxed">
                Join us for immersive experiences designed to push your physical and mental boundaries. From weekend workshops to week-long retreats, we bring the community together for growth.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { 
                  title: "Iron Mindset Weekend", 
                  date: "May 15-17, 2026", 
                  location: "London, UK", 
                  price: "£499",
                  image: "https://picsum.photos/seed/event1/800/500?grayscale"
                },
                { 
                  title: "The Peak Performance Retreat", 
                  date: "July 10-17, 2026", 
                  location: "Swiss Alps", 
                  price: "£2,499",
                  image: "https://picsum.photos/seed/event2/800/500?grayscale"
                }
              ].map((event, i) => (
                <div key={i} className="group bg-brand-gray border border-white/5 overflow-hidden flex flex-col md:flex-row">
                  <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-8 flex-grow space-y-4">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xl font-display font-bold uppercase tracking-widest">{event.title}</h4>
                      <span className="text-brand-orange font-bold">{event.price}</span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-widest text-white/40">
                      <div className="flex items-center space-x-2"><Calendar size={12} /> <span>{event.date}</span></div>
                      <div className="flex items-center space-x-2"><MapPin size={12} /> <span>{event.location}</span></div>
                    </div>
                    <button className="text-white text-xs font-bold uppercase tracking-widest flex items-center space-x-2 group-hover:text-brand-orange transition-colors">
                      <span>Book Your Spot</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="text-3xl font-display font-bold uppercase tracking-widest leading-tight">
                PRIVATE <br /> <span className="text-brand-orange">COACHING & CONSULTING</span>
              </h3>
              <p className="text-lg text-white/60 leading-relaxed">
                One-on-one sessions with our lead mentors to audit your life, systems, and mindset. Tailored strategies for high-performers.
              </p>
            </div>

            <div className="bg-brand-gray border border-white/5 p-10 space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-brand-orange/20 rounded-full flex items-center justify-center text-brand-orange">
                  <Clock size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold uppercase tracking-widest">Strategy Audit</h4>
                  <p className="text-sm text-white/40">60-Minute Deep Dive Session</p>
                </div>
              </div>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="flex items-center space-x-3"><CheckCircle size={16} className="text-brand-orange" /> <span>Comprehensive Life Audit</span></li>
                <li className="flex items-center space-x-3"><CheckCircle size={16} className="text-brand-orange" /> <span>Custom Productivity Framework</span></li>
                <li className="flex items-center space-x-3"><CheckCircle size={16} className="text-brand-orange" /> <span>Mindset Barrier Identification</span></li>
                <li className="flex items-center space-x-3"><CheckCircle size={16} className="text-brand-orange" /> <span>Actionable 90-Day Roadmap</span></li>
              </ul>
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-2xl font-display font-bold">£199</span>
                <button className="btn-primary py-3 px-6 text-xs">Book Session</button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

const CheckCircle = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default EventsServices;
