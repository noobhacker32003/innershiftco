import React from 'react';
import { Section } from '../components/Section';
import { Building2, Package, Truck, PhoneCall } from 'lucide-react';

const BulkOrders = () => {
  return (
    <div className="pt-20">
      <Section subtitle="Corporate & Bulk" title="EQUIP YOUR TEAM FOR SUCCESS">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-10">
            <p className="text-xl text-white/60 leading-relaxed">
              We partner with forward-thinking organizations to provide premium tools and apparel for their teams. Whether it's for a corporate event, employee wellness program, or client gifts, we offer tailored solutions.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: <Package />, title: "Custom Bundles", desc: "Curated sets tailored to your specific needs and goals." },
                { icon: <Building2 />, title: "Corporate Branding", desc: "Custom logo placement on select apparel and journals." },
                { icon: <Truck />, title: "Global Logistics", desc: "Reliable shipping to multiple locations worldwide." },
                { icon: <PhoneCall />, title: "Dedicated Support", desc: "A personal account manager for your entire order process." }
              ].map((item, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-10 h-10 bg-brand-orange/20 text-brand-orange flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h4 className="text-sm font-bold uppercase tracking-widest">{item.title}</h4>
                  <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-gray border border-white/5 p-10 space-y-8">
            <h3 className="text-2xl font-display font-bold uppercase tracking-widest">Inquiry Form</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Name</label>
                  <input type="text" className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Company Name</label>
                  <input type="text" className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Work Email</label>
                <input type="email" className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Estimated Quantity</label>
                <select className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange">
                  <option>20-50 units</option>
                  <option>50-100 units</option>
                  <option>100-500 units</option>
                  <option>500+ units</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Message / Requirements</label>
                <textarea rows={4} className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange"></textarea>
              </div>
              <button className="btn-primary w-full">Submit Inquiry</button>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default BulkOrders;
