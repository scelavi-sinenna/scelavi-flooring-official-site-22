
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Download, Shield, Droplets } from 'lucide-react';

const SolutionDetail = () => {
  const { id } = useParams();
  
  // Simplified data for demo
  const solutionData: any = {
    "urban-commercial-pro": {
        title: "Urban Commercial Pro",
        hero: "solution-urban.jpg",
        desc: "Designed for the rigors of high-traffic urban environments. This series combines a 0.7mm wear layer with a high-density core to withstand retail chains and office hubs.",
        specs: ["0.7mm Wear Layer", "High Density SPC Core", "Class 34 Heavy Commercial Rating"]
    },
    "coastal-pro": {
        title: "Coastal Pro",
        hero: "solution-coastal.jpg",
        desc: "Specialized moisture-lock click systems combined with inorganic core materials to prevent warping in humid tropical or coastal climates.",
        specs: ["100% Waterproof", "Anti-Fungal Treatment", "UV Resistant Finish"]
    },
    "nordic-aesthetic": {
        title: "Nordic Aesthetic",
        hero: "solution-nordic.jpg",
        desc: "Light-toned palettes inspired by Scandinavian minimalism. Focuses on low-gloss finishes and subtle grain patterns for boutique hotels.",
        specs: ["Super Matte Finish", "Ultra-wide Plank Options", "Sound Dampening Underlay"]
    },
    "north-american-natural-home": {
        title: "North American Natural Home",
        hero: "solution-na-home.jpg",
        desc: "Capturing the authentic warmth of reclaimed oak and walnut. Optimized for multi-family residential developments and single homes.",
        specs: ["Deep Embossed Texture", "Warm Underfoot Feel", "Low VOC Emission"]
    }
  };

  const data = solutionData[id || "urban-commercial-pro"];

  return (
    <div className="pt-24 pb-24">
      <div className="relative h-[60vh] flex items-end bg-brand-blue overflow-hidden mb-24">
        <img src={`./assets/images/${data.hero}`} className="absolute inset-0 w-full h-full object-cover opacity-60" alt={data.title} />
        <div className="container mx-auto px-8 relative z-10 pb-16">
            <Link to="/solutions" className="text-brand-gold text-[10px] font-bold tracking-widest mb-6 inline-block">← BACK TO COLLECTIONS</Link>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white">{data.title}</h1>
        </div>
      </div>

      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-7">
                <h2 className="text-3xl font-display font-bold text-brand-blue mb-8">Performance Profile</h2>
                <p className="text-xl text-brand-blue/60 leading-relaxed mb-12">
                    {data.desc}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {data.specs.map((spec: string) => (
                        <div key={spec} className="flex gap-4 items-center p-6 bg-brand-grey border-l-4 border-brand-gold">
                            <CheckCircle className="text-brand-gold shrink-0" size={20}/>
                            <span className="font-bold text-brand-blue text-sm uppercase tracking-wider">{spec}</span>
                        </div>
                    ))}
                </div>

                <div className="flex gap-6">
                    <button className="px-10 py-5 bg-brand-blue text-white font-bold tracking-widest text-[10px] flex items-center gap-3 hover:bg-brand-gold transition-all">
                        <Download size={16}/> DOWNLOAD SPEC SHEET
                    </button>
                    <Link to="/contact" className="px-10 py-5 border border-brand-blue text-brand-blue font-bold tracking-widest text-[10px] flex items-center gap-3 hover:bg-brand-blue hover:text-white transition-all">
                        REQUEST SAMPLE
                    </Link>
                </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
                <div className="p-10 border border-brand-blue/5 bg-white shadow-2xl">
                    <h3 className="text-xl font-bold text-brand-blue mb-6">Technical Advantages</h3>
                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <Shield className="text-brand-gold shrink-0" size={24}/>
                            <div>
                                <h4 className="font-bold mb-1">Impact Resistant</h4>
                                <p className="text-xs text-brand-blue/50">High-density core resists indentation from heavy furniture and equipment.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <Droplets className="text-brand-gold shrink-0" size={24}/>
                            <div>
                                <h4 className="font-bold mb-1">Stain Resistant</h4>
                                <p className="text-xs text-brand-blue/50">Enhanced UV coating prevents permanent staining from common commercial spills.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SolutionDetail;
