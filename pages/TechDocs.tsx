
import React from 'react';
import { Download, FileText } from 'lucide-react';

const TechDocs = () => {
  const docs = [
    { name: "2024 General Catalog", size: "12.4 MB" },
    { name: "Installation Guide - SPC Click", size: "3.1 MB" },
    { name: "Technical Data Sheet - Urban Pro", size: "1.2 MB" },
    { name: "Maintenance & Care Protocol", size: "0.8 MB" },
    { name: "Fire Safety Certification", size: "2.2 MB" }
  ];

  return (
    <div className="pt-40 pb-24 container mx-auto px-8">
      <h2 className="text-sm font-bold tracking-[0.4em] text-brand-gold uppercase mb-6">TECHNICAL CENTER</h2>
      <h1 className="text-6xl font-display font-black text-brand-blue mb-20">Resource Library.</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-8 space-y-4">
            {docs.map(doc => (
                <div key={doc.name} className="flex justify-between items-center p-8 bg-brand-grey border border-brand-blue/5 hover:border-brand-gold transition-all group">
                    <div className="flex gap-6 items-center">
                        <FileText className="text-brand-blue/20 group-hover:text-brand-gold transition-colors" size={32}/>
                        <div>
                            <h3 className="font-bold text-brand-blue">{doc.name}</h3>
                            <p className="text-[10px] text-brand-blue/40 uppercase tracking-widest mt-1">PDF DOCUMENT • {doc.size}</p>
                        </div>
                    </div>
                    <button className="p-4 bg-white shadow-sm hover:bg-brand-blue hover:text-white transition-all">
                        <Download size={18}/>
                    </button>
                </div>
            ))}
        </div>
        <div className="lg:col-span-4">
            <div className="p-12 bg-brand-blue text-white">
                <h3 className="text-2xl font-display font-bold mb-6">Project Portal</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-8">
                    Registered distributors and architects can access our full BIM library and specialized laboratory reports here.
                </p>
                <button className="w-full py-4 bg-brand-gold text-brand-blue font-bold tracking-widest text-[10px]">ACCESS PORTAL</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TechDocs;
