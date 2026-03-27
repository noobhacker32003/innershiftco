import React from 'react';
import { Section } from '../components/Section';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-20">
      <Section subtitle="Contact Us" title="GET IN TOUCH">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="text-3xl font-display font-bold uppercase tracking-widest leading-tight">
                HAVE A QUESTION? <br /> <span className="text-brand-orange">WE'RE HERE TO HELP.</span>
              </h3>
              <p className="text-lg text-white/60 leading-relaxed">
                Whether you have a question about an order, want to inquire about bulk purchases, or just want to share your progress, we'd love to hear from you.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Mail />, title: "Email Us", detail: "support@innershiftco.com", desc: "Response within 24 hours" },
                { icon: <Phone />, title: "Call Us", detail: "+44 (0) 20 7946 0000", desc: "Mon-Fri, 9am - 5pm GMT" },
                { icon: <MapPin />, title: "Visit Us", detail: "123 Discipline Way, London, UK", desc: "By appointment only" }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-brand-orange/20 text-brand-orange flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-1">{item.title}</h4>
                    <p className="text-lg font-display font-bold text-white">{item.detail}</p>
                    <p className="text-xs text-white/40 font-bold uppercase tracking-widest mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-gray border border-white/5 p-10 space-y-8">
            <h3 className="text-2xl font-display font-bold uppercase tracking-widest">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Name</label>
                  <input type="text" className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email Address</label>
                  <input type="email" className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Subject</label>
                <select className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange">
                  <option>Order Inquiry</option>
                  <option>Bulk/Corporate Order</option>
                  <option>Product Question</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Message</label>
                <textarea rows={6} className="w-full bg-brand-black border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-orange"></textarea>
              </div>
              <button className="btn-primary w-full flex items-center justify-center space-x-2">
                <MessageSquare size={18} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Contact;
