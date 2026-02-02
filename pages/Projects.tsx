
import React from 'react';

const Projects = () => {
  return (
    <div className="pt-40 pb-24 container mx-auto px-8">
      <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">PROJECTS</h2>
      <h1 className="text-6xl font-display font-black text-brand-blue mb-12">Engineered Proof.</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative group overflow-hidden h-[600px]">
            <img src="./assets/images/project-01.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Project"/>
            <div className="absolute inset-0 bg-brand-blue/30"></div>
            <div className="absolute bottom-0 left-0 p-12 text-white">
                <p className="text-[10px] tracking-widest uppercase font-bold text-brand-gold mb-2">HOSPITALITY</p>
                <h3 className="text-4xl font-display font-black">Azure Bay Resort</h3>
                <p className="text-white/60 mt-4 max-w-sm">Solution: Coastal Pro SPC System</p>
            </div>
        </div>
        <div className="relative group overflow-hidden h-[600px]">
            <img src="./assets/images/project-02.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Project"/>
            <div className="absolute inset-0 bg-brand-blue/30"></div>
            <div className="absolute bottom-0 left-0 p-12 text-white">
                <p className="text-[10px] tracking-widest uppercase font-bold text-brand-gold mb-2">COMMERCIAL</p>
                <h3 className="text-4xl font-display font-black">TechHub Office Park</h3>
                <p className="text-white/60 mt-4 max-w-sm">Solution: Urban Commercial Pro</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
