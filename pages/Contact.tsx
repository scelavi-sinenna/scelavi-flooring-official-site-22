
import React from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">GET IN TOUCH</h2>
            <h1 className="text-5xl md:text-7xl font-display font-black text-brand-blue leading-tight mb-12">
              Start a Project <br/><span className="text-brand-gold text-4xl md:text-6xl italic font-light">Conversation.</span>
            </h1>
            <p className="text-xl text-brand-blue/60 mb-16 leading-relaxed max-w-lg">
                Our technical teams are ready to assist with specifications, samples, and logistics planning for your next project.
            </p>

            <div className="space-y-10">
                <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-brand-blue flex items-center justify-center shrink-0">
                        <MapPin className="text-brand-gold" size={20}/>
                    </div>
                    <div>
                        <h4 className="font-bold text-brand-blue mb-1 uppercase tracking-widest text-xs">Global HQ & Manufacturing</h4>
                        <p className="text-brand-blue/50 text-sm">Industrial Avenue 88, Surface Park <br/>Anhui Province, China</p>
                    </div>
                </div>
                <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-brand-blue flex items-center justify-center shrink-0">
                        <Mail className="text-brand-gold" size={20}/>
                    </div>
                    <div>
                        <h4 className="font-bold text-brand-blue mb-1 uppercase tracking-widest text-xs">Project Inquiry</h4>
                        <p className="text-brand-blue/50 text-sm">projects@scelavi.com</p>
                    </div>
                </div>
            </div>
          </div>

          <div className="bg-brand-grey p-8 lg:p-16 border border-brand-blue/5">
            <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold tracking-widest text-brand-blue/40 uppercase">Full Name</label>
                        <input type="text" className="w-full bg-white border border-brand-blue/10 px-6 py-4 outline-none focus:border-brand-gold transition-colors" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold tracking-widest text-brand-blue/40 uppercase">Email Address</label>
                        <input type="email" className="w-full bg-white border border-brand-blue/10 px-6 py-4 outline-none focus:border-brand-gold transition-colors" placeholder="john@company.com" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-brand-blue/40 uppercase">Project Category</label>
                    <select className="w-full bg-white border border-brand-blue/10 px-6 py-4 outline-none focus:border-brand-gold transition-colors appearance-none">
                        <option>Hospitality / Resort</option>
                        <option>Commercial / Retail</option>
                        <option>High-end Residential</option>
                        <option>Industrial / Tech</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-brand-blue/40 uppercase">Message</label>
                    <textarea rows={5} className="w-full bg-white border border-brand-blue/10 px-6 py-4 outline-none focus:border-brand-gold transition-colors" placeholder="Describe your project requirements..."></textarea>
                </div>
                <button className="w-full py-6 bg-brand-blue text-white font-bold tracking-[0.3em] text-[11px] hover:bg-brand-gold hover:text-brand-blue transition-all">
                    SUBMIT INQUIRY
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
