
import React from 'react';
import { Shield, Zap, Award, CheckCircle } from 'lucide-react';

const WhyScelavi = () => {
  return (
    <div className="pt-32 pb-24">
      <section className="container mx-auto px-8 mb-24">
        <div className="max-w-4xl">
          <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">WHY SCELAVI</h2>
          <h1 className="text-5xl md:text-7xl font-display font-black text-brand-blue leading-tight mb-12">
            The Difference Between <br/>
            <span className="text-brand-gold">Material and Assurance.</span>
          </h1>
          <p className="text-2xl font-light text-brand-blue/70 leading-relaxed">
            Most suppliers provide flooring materials. We provide a system-level solution that eliminates the variables between design intent and on-site reality.
          </p>
        </div>
      </section>

      <section className="bg-brand-blue text-white py-32 mb-32">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <img src="./assets/images/factory-control.jpg" className="w-full aspect-[4/5] object-cover border-l-8 border-brand-gold" alt="Manufacturing Control" />
            </div>
            <div>
                <h2 className="text-3xl font-display font-bold mb-10">Manufacturing Control in Depth</h2>
                <div className="space-y-12">
                    <div className="flex gap-6">
                        <div className="shrink-0 w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold">01</div>
                        <div>
                            <h3 className="text-xl font-bold mb-3">Early-Stage Risk Analysis</h3>
                            <p className="text-white/50 text-sm leading-relaxed">Analyzing specifications against site conditions before production starts to identify potential failures.</p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="shrink-0 w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold">02</div>
                        <div>
                            <h3 className="text-xl font-bold mb-3">Batch Repeatability</h3>
                            <p className="text-white/50 text-sm leading-relaxed">Sophisticated automated lines ensure that 10,000sqm looks and performs exactly like the 1sqm sample approved by the architect.</p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="shrink-0 w-12 h-12 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold">03</div>
                        <div>
                            <h3 className="text-xl font-bold mb-3">System Integration</h3>
                            <p className="text-white/50 text-sm leading-relaxed">Our flooring systems are tested as a complete unit — including underlays and clicking systems — to ensure long-term stability.</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-8 py-20 text-center">
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-brand-blue mb-8">Built to Control the Gap</h2>
            <p className="text-brand-blue/60 mb-12">
                SCELAVI was founded to solve the execution gap. By managing the entire chain from European design workshops to Chinese precision manufacturing, we provide the predictability that large-scale commercial developers demand.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="p-6 bg-brand-grey">
                    <p className="text-3xl font-black text-brand-gold mb-2">99.8%</p>
                    <p className="text-[10px] font-bold tracking-widest text-brand-blue/40 uppercase">Spec Match</p>
                </div>
                <div className="p-6 bg-brand-grey">
                    <p className="text-3xl font-black text-brand-gold mb-2">0</p>
                    <p className="text-[10px] font-bold tracking-widest text-brand-blue/40 uppercase">On-Site Failures</p>
                </div>
                <div className="p-6 bg-brand-grey">
                    <p className="text-3xl font-black text-brand-gold mb-2">48h</p>
                    <p className="text-[10px] font-bold tracking-widest text-brand-blue/40 uppercase">Tech Support</p>
                </div>
                <div className="p-6 bg-brand-grey">
                    <p className="text-3xl font-black text-brand-gold mb-2">ISO</p>
                    <p className="text-[10px] font-bold tracking-widest text-brand-blue/40 uppercase">Gold Standard</p>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default WhyScelavi;
