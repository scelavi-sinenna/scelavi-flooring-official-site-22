
import React from 'react';

const Insights = () => {
  return (
    <div className="pt-40 pb-24 container mx-auto px-8">
      <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">INSIGHTS</h2>
      <h1 className="text-6xl font-display font-black text-brand-blue mb-12">Industrial Intelligence.</h1>
      <p className="text-brand-blue/50 max-w-xl mb-20">Market trends, technical deep-dives, and manufacturing innovations from the SCELAVI engineering team.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {[1,2,3].map(i => (
          <div key={i} className="group cursor-pointer">
            <div className="aspect-video bg-brand-grey mb-6 overflow-hidden">
                <img src={`./assets/images/insight-0${i}.jpg`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Insight"/>
            </div>
            <p className="text-[10px] font-bold tracking-widest text-brand-gold mb-3 uppercase">Technical Analysis • Oct 2024</p>
            <h3 className="text-xl font-bold text-brand-blue group-hover:text-brand-gold transition-colors">The Physics of Sound Transmission in Multi-Family Developments.</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Insights;
